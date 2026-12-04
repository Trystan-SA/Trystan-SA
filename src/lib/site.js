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
    rproc: 'https://github.com/Trystan-SA/rproc',
    layaCandle: 'https://github.com/Trystan-SA/laya-candle'
  }
};

/** "Page title · Trystan Sarrade" */
export const pageTitle = (title) => `${title} · ${SITE.name}`;

/** mailto link to the maintainer with a subject line. */
export const mailto = (subject) => `mailto:${SITE.maintainer.email}?subject=${encodeURIComponent(subject)}`;
