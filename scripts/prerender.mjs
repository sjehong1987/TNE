// Build step: renders every public route to static HTML so search engines and link previews
// see real content and per-page metadata without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

// Load .env* files locally the same way Vite does (Vercel injects env vars directly).
for (const f of ['.env', '.env.local', '.env.production', '.env.production.local']) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const { render, ROUTES, NOT_FOUND_META, canonicalFor, SITE_URL, fallbackData } = await import(pathToFileURL(serverEntry).href);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Inline base64 images would bloat the HTML; the browser loads the real images after start-up.
const stripDataImages = (rows) =>
  (rows || []).map((r) => {
    const out = { ...r };
    for (const k of ['image']) if (typeof out[k] === 'string' && out[k].startsWith('data:')) out[k] = undefined;
    if (Array.isArray(out.images)) out.images = out.images.filter((u) => typeof u === 'string' && !u.startsWith('data:'));
    return out;
  });

async function fetchTable(table) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key || !url.startsWith('http')) return null;
  try {
    const res = await fetch(`${url}/rest/v1/${table}?select=*&order=id.asc`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!res.ok) throw new Error(`${res.status}`);
    const rows = await res.json();
    return Array.isArray(rows) && rows.length ? rows : null;
  } catch (e) {
    console.warn(`[prerender] could not load ${table}: ${e.message}; using built-in data`);
    return null;
  }
}

const [products, heroSlides, heroProducts] = await Promise.all([
  fetchTable('products'),
  fetchTable('hero_slides'),
  fetchTable('hero_products'),
]);

globalThis.__PRELOADED__ = {
  products: stripDataImages(products || fallbackData.products),
  heroSlides: stripDataImages(heroSlides || fallbackData.heroSlides),
  heroProducts: stripDataImages(heroProducts || fallbackData.heroProducts),
};
console.log(`[prerender] data source: ${products ? 'Supabase' : 'built-in fallback'}`);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->') || !template.includes('<!--seo:start-->')) {
  throw new Error('index.html is missing the prerender placeholders');
}

const headFor = (meta) => {
  const url = canonicalFor(meta.path);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? '<meta name="robots" content="noindex, nofollow" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
  ];
  return tags.join('\n    ');
};

const page = (meta, url) =>
  template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headFor(meta))
    .replace('<!--app-html-->', render(url));

for (const meta of ROUTES) {
  const file = meta.path === '/' ? 'index.html' : `${meta.path.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), page(meta, meta.path));
  console.log(`[prerender] ${meta.path} -> ${file}`);
}

fs.writeFileSync(path.join(dist, '404.html'), page(NOT_FOUND_META, '/__not-found__'));

// Client-only shell for /admin (no content, never indexed).
fs.writeFileSync(
  path.join(dist, 'app-shell.html'),
  template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, '<title>Admin | Coreq Systems NZ</title>\n    <meta name="robots" content="noindex, nofollow" />')
    .replace('<!--app-html-->', '')
);

// Sitemap generated from the same route list.
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url>\n    <loc>${canonicalFor(r.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`[prerender] sitemap.xml with ${ROUTES.length} URLs for ${SITE_URL}`);
