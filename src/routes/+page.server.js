import { listSkills, getRepoInfo } from '$lib/server/skills.js';
import { SITE } from '$lib/site.js';

// Star count for the stats strip, read once per build. A failed or
// rate-limited call hides the tile instead of failing the build.
let starsCache;
async function repoStars(fetch) {
  if (starsCache !== undefined) return starsCache;
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'handbook-site-build' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${SITE.repo.slug}`, { headers });
    starsCache = res.ok ? ((await res.json()).stargazers_count ?? null) : null;
  } catch {
    starsCache = null;
  }
  return starsCache;
}

export async function load({ fetch }) {
  const skills = listSkills();
  const { flow, plugin } = getRepoInfo();
  const bySlug = Object.fromEntries(skills.map((s) => [s.slug, s]));
  const pick = ({ slug, name, ask, output, group }) => ({ slug, name, ask, output, group });
  return {
    plugin,
    skillCount: skills.length,
    steps: flow.steps.map((slug) => pick(bySlug[slug])),
    alongside: flow.alongside.map(({ slug, when }) => ({ ...pick(bySlug[slug]), when })),
    stars: await repoStars(fetch)
  };
}
