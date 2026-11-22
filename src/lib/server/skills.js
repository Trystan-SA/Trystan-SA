// Turns the product-engineer-skills repo (synced into .skills-repo/ by
// scripts/sync-skills.js) into page data for /skills. Server-only: with
// prerendering, this runs once at build time.
//
// Repo layout this expects:
//   skills/<name>/SKILL.md     frontmatter (name, description) + "# Title" + body
//   skills/<name>/scripts/*    optional bundled scripts
//   plugin.json                plugin name and version
//   README.md                  "What you can ask" table, typical flow, feature
//                              folder, "## Principles" list
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Marked } from 'marked';
import { SITE } from '../site.js';

export const SKILLS_REPO_SLUG = SITE.repo.slug;
export const SKILLS_REPO_URL = SITE.repo.url;

const ROOT = join(process.cwd(), '.skills-repo');
const SKILLS_DIR = join(ROOT, 'skills');

// Site-side grouping. A skill missing from this list still gets a page and
// lands in the "other" group.
export const GROUPS = [
  { id: 'discover', skills: ['user-interviews', 'usability-test-plan'] },
  { id: 'plan', skills: ['feature-brief', 'adoption-plan'] },
  { id: 'flows', skills: ['happy-path-audit', 'unhappy-paths', 'flow-test'] },
  { id: 'measure', skills: ['instrument-feature', 'ab-test-design', 'experiment-readout', 'launch-review'] },
  {
    id: 'quality',
    skills: ['design-system-extract', 'design-system-adoption', 'accessibility-audit', 'ux-review']
  },
  { id: 'other', skills: [] }
];

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const decode = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (m) => ENTITIES[m]);
const stripTags = (html) => decode(html.replace(/<[^>]+>/g, ''));

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Markdown inline syntax → plain text, for meta descriptions and cards.
function plain(markdown) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const firstSentence = (text) => text.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text;

// One id namespace per page, so headings in different sections never collide.
function idMaker() {
  const seen = new Map();
  return (text) => {
    const base = slugify(text) || 'section';
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
}

// Markdown → HTML with stable ids on every heading.
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const textOnly = { renderer: { html: ({ text }) => escapeHtml(text) } };
const inline = (markdown) => new Marked(textOnly).parseInline(markdown);

function render(markdown, makeId) {
  const marked = new Marked({ gfm: true }, textOnly);
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        return `<h${depth} id="${makeId(stripTags(inner))}">${inner}</h${depth}>\n`;
      }
    }
  });
  return marked.parse(markdown);
}

// Splits a skill body at its "## " headings (ignoring fenced code, where a
// "## " line is example content) so the page can lay each phase out on a
// timeline. Text before the first heading becomes the preamble.
function renderSections(markdown) {
  const makeId = idMaker();
  const chunks = [{ heading: null, lines: [] }];
  let fence = null;
  for (const line of markdown.split('\n')) {
    const f = line.match(/^\s*(```|~~~)/);
    if (f) fence = fence === null ? f[1] : fence === f[1] ? null : fence;
    const h = fence === null && !f && line.match(/^## +(.+)$/);
    if (h) chunks.push({ heading: h[1].trim(), lines: [] });
    else chunks[chunks.length - 1].lines.push(line);
  }
  const [pre, ...rest] = chunks;
  const preamble = pre.lines.join('\n').trim();
  const sections = rest.map(({ heading, lines }) => {
    const text = stripTags(inline(heading));
    const phase = text.match(/^Phase (\d+):\s*(.+)$/);
    return {
      id: makeId(text),
      num: phase ? Number(phase[1]) : null,
      title: phase ? phase[2] : text,
      html: render(lines.join('\n'), makeId)
    };
  });
  return { preambleHtml: preamble ? render(preamble, makeId) : '', sections };
}

// Minimal YAML frontmatter: `key: value` lines, plus folded/literal block
// scalars (`key: >`) in case a description ever spans several lines.
function parseFrontmatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: src };
  const data = {};
  const lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2];
    if (/^[>|][-+]?$/.test(value)) {
      const block = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) block.push(lines[++i].trim());
      value = block.join(value.startsWith('>') ? ' ' : '\n');
    }
    data[kv[1]] = value.replace(/^(['"])([\s\S]*)\1$/, '$2');
  }
  return { data, body: src.slice(m[0].length) };
}

function readFile(path) {
  if (!existsSync(path)) {
    throw new Error(`[skills] ${path} not found. Run \`npm run sync:skills\` first.`);
  }
  return readFileSync(path, 'utf8');
}

const blobUrl = (relPath) => `${SKILLS_REPO_URL}/blob/main/${relPath}`;
const rawUrl = (relPath) => `https://raw.githubusercontent.com/${SKILLS_REPO_SLUG}/main/${relPath}`;

// README rows like: | "How many clicks…?" | `happy-path-audit` | Step table… |
function parseAskTable(readme) {
  const rows = {};
  for (const line of readme.split('\n')) {
    const m = line.match(/^\|\s*(.+?)\s*\|\s*`([a-z0-9-]+)`\s*\|\s*(.+?)\s*\|\s*$/);
    if (m) rows[m[2]] = { ask: m[1].replace(/^"(.*)"$/, '$1'), get: m[3] };
  }
  return rows;
}

// "A typical feature goes `a` → `b` → …, with `x` whenever … and `y` on every PR…."
// Each skill in the "with …" clause keeps the condition the README gives it.
function parseFlow(readme) {
  const line = readme.split('\n').find((l) => l.startsWith('A typical feature goes'));
  if (!line) return { steps: [], alongside: [] };
  const [main, rest = ''] = line.split(', with ');
  const steps = [...main.matchAll(/`([a-z0-9-]+)`/g)].map((m) => m[1]);
  const clause = rest.match(/^[\s\S]*?\.(?=\s|$)/)?.[0] ?? '';
  const parts = clause.split(/`([a-z0-9-]+)`/);
  const alongside = [];
  for (let i = 1; i < parts.length; i += 2) {
    const when = (parts[i + 1] ?? '')
      .trim()
      .replace(/\s+and$/, '')
      .replace(/[.,;]$/, '')
      .trim();
    alongside.push({ slug: parts[i], when });
  }
  return { steps, alongside };
}

// The docs/product/<feature>/ tree under "## How the skills work together":
//   ├── brief.md            feature-brief         goal, metric, budget
function parseFeatureFolder(readme) {
  const tree = readme.match(/## How the skills work together[\s\S]*?```[^\n]*\n([\s\S]*?)```/)?.[1];
  if (!tree) return { root: null, rows: [] };
  const [first, ...lines] = tree.trimEnd().split('\n');
  const rows = lines
    .map((l) => l.match(/^[│\s]*[├└]──\s+(\S+)\s+([a-z0-9-]+)\s+(.+)$/))
    .filter(Boolean)
    .map((m) => ({ file: m[1], skill: m[2], what: m[3].trim() }));
  return { root: first.trim(), rows };
}

// "- **Count, don't guess.** Every number is labeled…" under "## Principles".
function parsePrinciples(readme) {
  const section = readme.match(/## Principles\n([\s\S]*?)(?=\n## |$)/)?.[1] ?? '';
  return [...section.matchAll(/^- \*\*(.+?)\*\*\s*(.+)$/gm)].map((m) => ({
    title: m[1].replace(/\.$/, ''),
    text: plain(m[2])
  }));
}

function parseSkill(slug, ask, plugin) {
  const relPath = `skills/${slug}/SKILL.md`;
  const source = readFile(join(ROOT, relPath));
  const { data, body } = parseFrontmatter(source);

  const match = body.match(/^\s*#\s+(.+)\n+([\s\S]*)$/);
  if (!match) throw new Error(`[skills] ${relPath} has no "# Title" after its frontmatter`);
  const [, name, rest] = match;

  // The first paragraph is the pitch: it goes in the page header, not the body.
  const cut = rest.search(/\n\s*\n/);
  const intro = cut === -1 ? rest : rest.slice(0, cut);
  const { preambleHtml, sections } = renderSections(cut === -1 ? '' : rest.slice(cut));

  // Frontmatter descriptions read "<what it does>. Use when …".
  const description = data.description ?? '';
  const useAt = description.indexOf('Use when');
  const useWhen = useAt === -1 ? '' : description.slice(useAt).trim();

  const scriptsDir = join(SKILLS_DIR, slug, 'scripts');
  const scripts = existsSync(scriptsDir)
    ? readdirSync(scriptsDir)
        .filter((f) => !f.startsWith('.') && !f.startsWith('__'))
        .sort()
        .map((f) => ({ name: `scripts/${f}`, url: blobUrl(`skills/${slug}/scripts/${f}`) }))
    : [];

  const summary = firstSentence(plain(intro));
  const get = ask[slug]?.get ?? null;
  return {
    slug,
    name: name.trim(),
    summary,
    introHtml: inline(intro),
    useWhen,
    ask: ask[slug]?.ask ?? null,
    get,
    // Replaced by the file the skill writes when the README's folder tree names one.
    output: (get ?? summary).split(',')[0].trim(),
    command: `/${plugin.name}:${slug}`,
    preambleHtml,
    sections,
    phases: sections.filter((s) => s.num !== null).length,
    group: GROUPS.find((g) => g.skills.includes(slug))?.id ?? 'other',
    scripts,
    path: relPath,
    lines: source.split('\n').length,
    markdown: source,
    sourceUrl: blobUrl(relPath),
    rawUrl: rawUrl(relPath)
  };
}

let cache = null;

function load() {
  if (cache) return cache;
  const readme = readFile(join(ROOT, 'README.md'));
  const manifest = JSON.parse(readFile(join(ROOT, 'plugin.json')));
  const plugin = { name: manifest.name, version: manifest.version };
  const ask = parseAskTable(readme);

  if (!existsSync(SKILLS_DIR)) {
    throw new Error(`[skills] ${SKILLS_DIR} not found. Run \`npm run sync:skills\` first.`);
  }
  const order = GROUPS.flatMap((g) => g.skills);
  const rank = (slug) => (order.includes(slug) ? order.indexOf(slug) : order.length);
  const skills = readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(SKILLS_DIR, d.name, 'SKILL.md')))
    .map((d) => parseSkill(d.name, ask, plugin))
    .sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug));
  const known = new Set(skills.map((s) => s.slug));

  // A skill's output is the file it writes in the feature folder; a row like
  // "experiment.md  ab-test-design  spec, then experiment-readout's results"
  // also credits the other skills its description names.
  const folder = parseFeatureFolder(readme);
  for (const row of folder.rows) {
    for (const s of skills) {
      if (s.slug === row.skill || row.what.includes(s.slug)) {
        if (!s.fileOutput) s.fileOutput = row.file;
      }
    }
  }
  for (const s of skills) {
    if (s.fileOutput) s.output = s.fileOutput;
    delete s.fileOutput;
  }

  const flow = parseFlow(readme);
  cache = {
    skills,
    plugin,
    flow: {
      steps: flow.steps.filter((s) => known.has(s)),
      alongside: flow.alongside.filter((a) => known.has(a.slug))
    },
    folder: { root: folder.root, rows: folder.rows.filter((r) => known.has(r.skill)) },
    principles: parsePrinciples(readme)
  };
  return cache;
}

const summarize = ({ introHtml, preambleHtml, sections, markdown, ...meta }) => meta;

/** Every skill, without rendered bodies. */
export function listSkills() {
  return load().skills.map(summarize);
}

/** Plugin name/version, typical flow, shared feature folder and principles from the repo. */
export function getRepoInfo() {
  const { plugin, flow, folder, principles } = load();
  return { plugin, flow, folder, principles, repoUrl: SKILLS_REPO_URL, repoSlug: SKILLS_REPO_SLUG };
}

/** One skill with its rendered body and neighbours, or null. */
export function getSkill(slug) {
  const { skills } = load();
  const i = skills.findIndex((s) => s.slug === slug);
  if (i === -1) return null;
  return {
    ...skills[i],
    prev: skills[i - 1] ? summarize(skills[i - 1]) : null,
    next: skills[i + 1] ? summarize(skills[i + 1]) : null
  };
}
