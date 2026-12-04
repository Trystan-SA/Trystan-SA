import { SITE } from '$lib/site.js';
import { repoStars } from '$lib/server/stars.js';

const slug = (url) => url.replace('https://github.com/', '');

// Star counts shown next to the open-source links.
export async function load({ fetch }) {
  const [skills, rproc, layaCandle] = await Promise.all([
    repoStars(fetch),
    repoStars(fetch, slug(SITE.projects.rproc)),
    repoStars(fetch, slug(SITE.projects.layaCandle))
  ]);
  return { stars: { skills, rproc, layaCandle } };
}
