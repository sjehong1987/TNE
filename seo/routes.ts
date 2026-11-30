// Per-page SEO metadata. Used by <Seo /> on the client and by scripts/prerender.mjs at build time.
export const SITE_URL = 'https://www.coreq.co.nz';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Electric Orchard Machinery NZ | Coreq Systems NZ',
    description:
      "Electric orchard lifting platforms, transport vehicles and RTK-GNSS autonomous sprayers for New Zealand growers. SUNGBOO machinery, LFP batteries and local Hawke's Bay support.",
  },
  {
    path: '/our-story',
    title: 'About Coreq Systems NZ | Electrifying NZ Orchards',
    description:
      'Coreq Systems NZ brings proven Korean electric and autonomous orchard machinery to New Zealand to tackle labour shortages, rising costs and diesel emissions.',
  },
  {
    path: '/machinery',
    title: 'Orchard Platforms & Autonomous Sprayers NZ | Coreq',
    description:
      'SUNGBOO electric orchard lifting platforms, crawler carriers, transport vehicles and the SB-1000SS RTK-GNSS autonomous sprayer, supplied and supported in New Zealand by Coreq Systems NZ.',
  },
  {
    path: '/battery-tech',
    title: 'LFP Batteries NZ: Forklift, Golf Cart & Solar | Coreq',
    description:
      'LFP (lithium iron phosphate) batteries for forklifts, golf carts and orchard machinery, plus solar, wind and custom battery packages for New Zealand businesses.',
  },
  {
    path: '/service',
    title: "Orchard Machinery Service in Hawke's Bay | Coreq Systems NZ",
    description:
      "Local technicians in Hawke's Bay, on-site demonstrations, modular EV repairs and a forklift-specialist partner network to keep your electric orchard machinery running.",
  },
  {
    path: '/gallery',
    title: 'Gallery: Electric Orchard Machinery at Work | Coreq Systems NZ',
    description:
      'Photos of SUNGBOO electric platforms, carriers and autonomous sprayers working in orchards, shared by Coreq Systems NZ and our customers.',
  },
  {
    path: '/book-demo',
    title: 'Book an On-Farm Demo | Coreq Systems NZ',
    description:
      'See an electric orchard platform or autonomous sprayer working in your own rows. Book a free demonstration with the Coreq Systems NZ team in Hawke\'s Bay.',
  },
];

export const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  title: 'Page not found | Coreq Systems NZ',
  description: 'The page you are looking for does not exist.',
  noindex: true,
};

export const ADMIN_META: RouteMeta = {
  path: '/admin',
  title: 'Admin | Coreq Systems NZ',
  description: 'Administration',
  noindex: true,
};

export const getRouteMeta = (pathname: string): RouteMeta => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (clean === '/admin') return ADMIN_META;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_META;
};

export const canonicalFor = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
