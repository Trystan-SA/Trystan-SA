// Brand, canonical URL and maintainer in one place. Moving to a dedicated
// domain means changing `url` here, then adding a 301 from the old domain.
export const SITE = {
  name: 'Product Engineering Handbook',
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
  }
};

/** "Page title · Product Engineering Handbook" */
export const pageTitle = (title) => `${title} · ${SITE.name}`;
