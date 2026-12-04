import { listSkills } from '$lib/server/skills.js';
import { repoStars } from '$lib/server/stars.js';

export async function load({ fetch }) {
  return { skillCount: listSkills().length, stars: await repoStars(fetch) };
}
