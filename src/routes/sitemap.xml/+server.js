import { ARTICLES } from '$lib/data.js';
import { listSkills } from '$lib/server/skills.js';
import { SITE } from '$lib/site.js';

export const prerender = true;

const today = new Date().toISOString().split('T')[0];

function routes() {
  return [
    { path: '/', priority: '1.0', changefreq: 'weekly', lastmod: today },
    { path: '/fr/', priority: '0.9', changefreq: 'weekly', lastmod: today },
    { path: '/skills/', priority: '0.9', changefreq: 'weekly', lastmod: today },
    ...listSkills().map((s) => ({
      path: `/skills/${s.slug}/`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: today
    })),
    { path: '/articles/', priority: '0.8', changefreq: 'weekly', lastmod: today },
    ...ARTICLES.map((a) => ({
      path: `/article/${a.slug}/`,
      priority: '0.7',
      changefreq: 'yearly',
      lastmod: a.date
    })),
    { path: '/about/', priority: '0.7', changefreq: 'monthly', lastmod: today },
    { path: '/fr/about/', priority: '0.6', changefreq: 'monthly', lastmod: today }
  ];
}

function url({ path, lastmod, changefreq, priority }) {
  return `
  <url>
    <loc>${SITE.url}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes().map(url).join('')}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=0, s-maxage=3600'
    }
  });
}
