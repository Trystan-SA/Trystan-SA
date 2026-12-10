// Brand, canonical URL and maintainer in one place. Moving to a dedicated
// domain means changing `url` here, then adding a 301 from the old domain.
export const SITE = {
  name: 'Trystan Sarrade',
  url: 'https://trystan-sarrade.com',
  repo: {
    slug: 'Trystan-SA/product-engineer-skills',
    url: 'https://github.com/Trystan-SA/product-engineer-skills'
  },
  maintainer: {
    name: 'Trystan Sarrade',
    email: 'trystansarrade@gmail.com',
    github: 'https://github.com/Trystan-SA',
    linkedin: 'https://www.linkedin.com/in/trystan-sarrade/'
  },
  projects: {
    forgebox: 'https://github.com/Trystan-SA/forgebox',
    rproc: 'https://github.com/Trystan-SA/rproc',
    layaCandle: 'https://github.com/Trystan-SA/laya-candle'
  }
};

/** "Page title · Trystan Sarrade" */
export const pageTitle = (title) => `${title} · ${SITE.name}`;

/** mailto link to the maintainer with a subject line. */
export const mailto = (subject) => `mailto:${SITE.maintainer.email}?subject=${encodeURIComponent(subject)}`;

/** Anchor of an organisation on the experience page. */
export const orgSlug = (org) => org.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, '-');

// Company logos shown next to each experience, keyed by organisation name.
export const LOGOS = {
  SoManyWays: 'somanyways.jpg',
  Criterium: 'criterium.png',
  'Comptoir Des Rédacteurs': 'comptoir-des-redacteurs.png',
  Hones: 'hones.svg',
  Otarie: 'otarie.png',
  Quested: 'quested.png',
  Senza: 'senza-formations.png',
  Stilrent: 'stilrent.png'
};

// Companies in the logo strip under the home hero, in order, with their
// website when they still have one. Each one needs a file in static/logos/
// and an entry in LOGOS. `tone` is the luminance of the logo's main colour
// once in grayscale, from 0 (black) to 1 (white): the strip brings every logo
// to the same gray from it (see ClientLogos.svelte).
export const CLIENTS = [
  { name: 'SoManyWays', url: 'https://www.somanyways.co/', tone: 0.36 },
  { name: 'Hones', url: 'https://www.hones.fr/', tone: 0.06 },
  { name: 'Criterium', tone: 0.12 },
  { name: 'Comptoir Des Rédacteurs', url: 'https://www.comptoirdesredacteurs.fr/', tone: 0.5 },
  { name: 'Quested', url: 'https://quested.co/', tone: 0.04 },
  { name: 'Otarie', url: 'https://otarie.studio/', tone: 0.84 },
  { name: 'Senza', url: 'https://senza-formations.com/', tone: 0.36 },
  { name: 'Stilrent', url: 'https://www.stilrent.fi/', tone: 0.42 }
];
