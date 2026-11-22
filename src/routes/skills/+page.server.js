import { listSkills, getRepoInfo, GROUPS } from '$lib/server/skills.js';

export function load() {
  const skills = listSkills();
  return {
    skills,
    groups: GROUPS.map((g) => ({ id: g.id, skills: skills.filter((s) => s.group === g.id) })).filter(
      (g) => g.skills.length > 0
    ),
    repo: getRepoInfo()
  };
}
