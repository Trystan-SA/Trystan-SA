// Pulls the product-engineer-skills repo into .skills-repo/ so the /skills
// pages can be generated from it. Runs automatically before `dev` and `build`.
//
// If the network is down but a previous copy exists, the build keeps going
// with that copy. With no copy at all, it fails: shipping a site with an
// empty /skills section would be worse than a failed deploy.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const REPO = process.env.SKILLS_REPO_URL || 'https://github.com/Trystan-SA/product-engineer-skills.git';
const BRANCH = process.env.SKILLS_REPO_BRANCH || 'main';
const DIR = '.skills-repo';

const git = (...args) =>
  execFileSync('git', args, { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();

try {
  if (existsSync(`${DIR}/.git`)) {
    git('-C', DIR, 'fetch', '--depth', '1', 'origin', BRANCH);
    git('-C', DIR, 'reset', '--hard', 'FETCH_HEAD');
  } else {
    git('clone', '--depth', '1', '--branch', BRANCH, REPO, DIR);
  }
  console.log(`[skills] synced ${REPO}#${BRANCH} @ ${git('-C', DIR, 'rev-parse', '--short', 'HEAD')}`);
} catch {
  if (existsSync(`${DIR}/skills`)) {
    console.warn(`[skills] sync failed, using the cached copy in ${DIR}/`);
  } else {
    console.error(`[skills] could not fetch ${REPO} and no cached copy exists in ${DIR}/`);
    process.exit(1);
  }
}
