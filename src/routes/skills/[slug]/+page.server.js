import { error } from '@sveltejs/kit';
import { getSkill, getRepoInfo, listSkills } from '$lib/server/skills.js';

export function load({ params }) {
  const skill = getSkill(params.slug);
  if (!skill) throw error(404, 'Skill not found');
  return { skill, repo: getRepoInfo() };
}

export function entries() {
  return listSkills().map((s) => ({ slug: s.slug }));
}
