import { derived } from 'svelte/store';
import { page } from '$app/stores';
import en from './translations/en.js';
import fr from './translations/fr.js';

// English lives at the root, French under /fr/. Copy sits in translations/en.js
// and translations/fr.js and is exposed as a store, so templates read it as
// `$t.section.key`. French falls back to English for keys it does not define:
// the handbook (skills, field notes, guides) is English-only.
const merge = (target, over) => {
  if (!over || typeof over !== 'object' || Array.isArray(over)) return over ?? target;
  const out = { ...target };
  for (const key of Object.keys(over)) {
    const plain = target?.[key] && typeof target[key] === 'object' && !Array.isArray(target[key]);
    out[key] = plain ? merge(target[key], over[key]) : over[key];
  }
  return out;
};
const french = merge(en, fr);

const langOf = ($page) => {
  const path = $page.url.pathname;
  return path === '/fr' || path.startsWith('/fr/') ? 'fr' : 'en';
};

// `$app/stores` reads the page from the component context, so these stores
// derive from it at subscribe time. A module-level `derived` would be shared
// by pages rendered concurrently during prerendering and leak one page's
// language into another.
const fromPage = (pick) => ({
  subscribe: (run, invalidate) => derived(page, ($page) => pick(langOf($page))).subscribe(run, invalidate)
});

export const lang = fromPage((l) => l);

export const t = fromPage((l) => (l === 'fr' ? french : en));

/** Path of a bilingual page in a language: ('/about/', 'fr') -> '/fr/about/'. */
export const localePath = (path, l) => (l === 'fr' ? `/fr${path}` : path);

/** hreflang alternates for a bilingual page given its English path. */
export const alternates = (path) => ({ en: localePath(path, 'en'), fr: localePath(path, 'fr') });

/** Bilingual pages, by English path. Everything else is English-only. */
export const BILINGUAL = ['/', '/about/'];

/** English path of the bilingual page a URL belongs to, or null. */
export const logicalPath = (pathname) => {
  const path = pathname.replace(/^\/fr(?=\/|$)/, '') || '/';
  return BILINGUAL.includes(path) ? path : null;
};
