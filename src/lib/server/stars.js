import { SITE } from '$lib/site.js';

// Star count of a GitHub repo (the skills repo by default), read once per
// build. A failed or rate-limited call returns null so pages hide the count
// instead of failing the build.
const starsCache = new Map();
export async function repoStars(fetch, slug = SITE.repo.slug) {
  if (starsCache.has(slug)) return starsCache.get(slug);
  let stars = null;
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'handbook-site-build' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${slug}`, { headers });
    if (res.ok) stars = (await res.json()).stargazers_count ?? null;
  } catch {
    stars = null;
  }
  starsCache.set(slug, stars);
  return stars;
}

// Total stars across the account's own public repos (forks excluded), read
// once per build. Null when the call fails, so the count is simply hidden.
let userStarsCache;
export async function userStars(fetch, user = SITE.maintainer.github.split('/').pop()) {
  if (userStarsCache !== undefined) return userStarsCache;
  let total = null;
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'handbook-site-build' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&type=owner`, { headers });
    if (res.ok) total = (await res.json()).filter((r) => !r.fork).reduce((n, r) => n + (r.stargazers_count ?? 0), 0);
  } catch {
    total = null;
  }
  userStarsCache = total;
  return total;
}
