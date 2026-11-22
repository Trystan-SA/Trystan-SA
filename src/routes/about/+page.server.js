import { listSkills, getRepoInfo, GROUPS } from '$lib/server/skills.js';

export function load() {
  const skills = listSkills();
  return {
    skillCount: skills.length,
    principles: getRepoInfo().principles,
    // Skills per family, for the stacked color bar.
    families: GROUPS.map((g) => ({ id: g.id, count: skills.filter((s) => s.group === g.id).length })).filter(
      (f) => f.count > 0
    )
  };
}
