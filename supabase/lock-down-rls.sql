-- Coreq Systems NZ: restrict content changes to signed-in admin accounts.
-- Run in Supabase Dashboard > SQL Editor AFTER the admin users have been invited.
-- Effect:
--   * Everyone can read products, hero_slides, hero_products, settings and APPROVED gallery items.
--   * Visitors can submit gallery items only with status 'pending'.
--   * Only emails listed in public.admin_users can insert/update/delete anything or see pending items.

begin;

-- 1. Admin allow-list (no API policies: invisible and unchangeable from the website).
create table if not exists public.admin_users (email text primary key);
alter table public.admin_users enable row level security;
insert into public.admin_users (email) values
  ('eric.h@coreq.co.nz'),
  ('noah.s@coreq.co.nz')
on conflict do nothing;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. Remove whatever policies exist today on the content tables.
do $$
declare r record;
begin
  for r in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('products', 'hero', 'hero_slides', 'hero_products', 'settings', 'gallery')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- 3. Content tables: public read, admin write.
do $$
declare t text;
begin
  foreach t in array array['products', 'hero', 'hero_slides', 'hero_products', 'settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "public read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "admin write" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- 4. Gallery: approved items public, pending submissions allowed, moderation admin-only.
alter table public.gallery enable row level security;
create policy "read approved or admin" on public.gallery
  for select to anon, authenticated using (status = 'approved' or public.is_admin());
create policy "submit pending" on public.gallery
  for insert to anon, authenticated with check (status = 'pending');
create policy "admin insert" on public.gallery
  for insert to authenticated with check (public.is_admin());
create policy "admin update" on public.gallery
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin delete" on public.gallery
  for delete to authenticated using (public.is_admin());

commit;

-- Check: should list the new policies only.
select tablename, policyname, cmd, roles from pg_policies
where schemaname = 'public' and tablename in ('products', 'hero', 'hero_slides', 'hero_products', 'settings', 'gallery')
order by tablename, policyname;
