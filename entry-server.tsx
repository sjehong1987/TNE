// Build-time renderer used by scripts/prerender.mjs. Not shipped to the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { initialProducts } from './services/productService';
import { initialSlides, initialHeroProducts } from './services/heroService';

export { ROUTES, NOT_FOUND_META, canonicalFor, SITE_URL } from './seo/routes';

export const fallbackData = {
  products: initialProducts,
  heroSlides: initialSlides,
  heroProducts: initialHeroProducts,
};

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
}
