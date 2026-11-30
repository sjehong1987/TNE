// Data injected at build time by scripts/prerender.mjs so that pre-rendered HTML contains real content.
// In the browser this is always empty, and components fetch live data as before.
export interface PreloadedData {
  heroSlides?: any[];
  heroProducts?: any[];
  products?: any[];
}

export const getPreloaded = (): PreloadedData =>
  (typeof window === 'undefined' && (globalThis as any).__PRELOADED__) || {};
