// Site content: profile, articles, projects, uses, now


export const TAGS = [
  { id: 'architecture', label: 'Architecture', color: '#7c5cff' },
  { id: 'devops', label: 'DevOps', color: '#1f8a5b' },
  { id: 'ai', label: 'AI / LLMs', color: '#d97757' },
  { id: 'product', label: 'Product', color: '#2a6fdb' },
  { id: 'leadership', label: 'Leadership', color: '#c43d6e' },
  { id: 'oss', label: 'Open Source', color: '#8a6d3b' },
  { id: 'security', label: 'Security', color: '#475569' }
];

const _enMods = import.meta.glob('/src/content/articles/*/en.svx', { eager: true });

export const ARTICLES = Object.entries(_enMods)
  .map(([path, mod]) => {
    const slug = path.match(/\/([^/]+)\/en\.svx$/)[1];
    const m = mod.metadata;
    return {
      slug,
      title:     m.title,
      excerpt:   m.excerpt,
      date:      m.date,
      readTime:  m.readTime,
      tags:      m.tags ?? [],
      featured:  m.featured ?? false,
      // Optional key figures, shown as tiles: [{ value, label, note? }]
      numbers:   m.numbers ?? [],
    };
  })
  .sort((a, b) => new Date(b.date) - new Date(a.date));

// Categories group guides. No SVX body — metadata lives here.
export const CATEGORIES = [
  {
    slug: 'ai-engineering',
    title: 'AI Engineering',
    blurb: 'From first prompts to production-ready LLM systems.',
  },
  {
    slug: 'software-team-lead',
    title: 'Team Leadership',
    blurb: 'The rituals, decisions and conversations that turn a group of engineers into a team.',
  },
  {
    slug: 'devops',
    title: 'DevOps & Infrastructure',
    blurb: 'Running real systems, on real machines, without burning a hyperscaler-sized hole in your budget.',
  },
  {
    slug: 'security',
    title: 'Security',
    blurb: 'Practical, day-one controls that scale with you, not just SOC 2 theater.',
  },
  {
    slug: 'architecture',
    title: 'Software Architecture',
    blurb: 'Decisions you can defend, structures you can refactor, and the framework I use to choose between them.',
  },
];

// Guides live at guides/[category]/[order]-[slug]/{en,fr}.svx
const _enGuideMods = import.meta.glob('/src/content/guides/*/*/en.svx', { eager: true });

export const GUIDES = Object.entries(_enGuideMods)
  .map(([path, mod]) => {
    const match = path.match(/\/guides\/([^/]+)\/(\d+)-([^/]+)\/en\.svx$/);
    const [, category, orderStr, slug] = match;
    const m = mod.metadata;
    return {
      slug,
      category,
      order: parseInt(orderStr, 10),
      title:        m.title,
      subtitle:     m.subtitle,
      blurb:        m.blurb,
      date:         m.date,
      updated:      m.updated,
      readTime:     m.readTime,
      chapterCount: m.chapterCount,
      tags:         m.tags ?? [],
      relatedArticles: m.relatedArticles ?? [],
      featured:     m.featured ?? false,
    };
  })
  .sort((a, b) => a.order - b.order);


