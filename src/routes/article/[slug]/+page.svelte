<script>
  import { base } from '$app/paths';
  import { onMount, tick } from 'svelte';
  import { ARTICLES } from '$lib/data.js';
  import { fmtDate, tagById } from '$lib/utils.js';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import TagPill from '$lib/components/TagPill.svelte';
  import Giscus from '$lib/components/Giscus.svelte';

  const modules = import.meta.glob('/src/content/articles/*/en.svx', { eager: true });

  let { data } = $props();
  const article = $derived(data.article);
  const Content = $derived(modules[`/src/content/articles/${article.slug}/en.svx`]?.default);

  const articleUrl = $derived(`${SITE.url}/article/${article.slug}/`);
  // A principle on the home page that cites this article as its case study.
  const principle = $derived($t.home.principles.items.find((p) => p.href === `/article/${article.slug}/`));
  const more = $derived(ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3));

  const jsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.date,
      inLanguage: 'en',
      keywords: article.tags.join(', '),
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
      author: { '@type': 'Person', name: SITE.maintainer.name, url: `${SITE.url}/about/#maintainer` },
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url }
    }).replace(/</g, '\\u003c')
  );

  let progress = $state(0);
  let activeId = $state(null);
  let toc = $state([]);
  let bodyEl = $state(null);

  // Rebuild the table of contents from the rendered headings.
  $effect(() => {
    const el = bodyEl;
    void Content;
    if (!el) return;
    tick().then(() => {
      toc = Array.from(el.querySelectorAll('h2[id], h3[id]')).map((h) => ({
        id: h.id,
        text: h.textContent?.trim() ?? '',
        level: Number(h.tagName[1])
      }));
    });
  });

  function onScroll() {
    const el = bodyEl;
    if (!el) return;
    const r = el.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, -r.top / Math.max(1, el.offsetHeight - window.innerHeight)));
    let active = null;
    el.querySelectorAll('h2[id], h3[id]').forEach((h) => {
      if (h.getBoundingClientRect().top < 140) active = h.id;
    });
    activeId = active;
  }

  onMount(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<svelte:head>
  <title>{pageTitle(article.title)}</title>
  <meta name="description" content={article.excerpt} />
  <link rel="canonical" href={articleUrl} />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:type" content="article" />
  <meta property="og:title" content={article.title} />
  <meta property="og:description" content={article.excerpt} />
  <meta property="og:url" content={articleUrl} />
  <meta property="article:published_time" content={article.date} />
  <meta property="article:author" content={SITE.maintainer.name} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={article.title} />
  <meta name="twitter:description" content={article.excerpt} />
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="reading-progress" style="transform: scaleX({progress})"></div>

<section class="blueprint article-hero" style="--grid-x: 20%; --grid-y: 10%">
  <div class="container" style="padding-bottom: 64px">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="{base}/articles/">{$t.article.crumb}</a>
      {#if article.tags[0]}
        <span aria-hidden="true">/</span>
        <span>{tagById(article.tags[0]).label}</span>
      {/if}
    </nav>
    <h1 class="page-title" style="margin-top: 32px">{article.title}</h1>
    <p class="page-lede" style="color: var(--text-2)">{article.excerpt}</p>
    <div class="byline">
      <span class="byline-person">
        <img class="byline-photo" src="{base}/trystanx60.jpg" alt="" width="40" height="40" />
        <span>
          <a class="byline-name" href="{base}/about/#maintainer">{SITE.maintainer.name}</a>
          <span class="byline-meta"><time datetime={article.date}>{fmtDate(article.date, $t.dateLocale)}</time> · {article.readTime} {$t.article.minRead}</span>
        </span>
      </span>
      <span class="tags">
        {#each article.tags as tag (tag)}<TagPill id={tag} />{/each}
      </span>
      {#if principle}
        <a class="pill-link" href="{base}/#principles">{$t.article.illustrates} {principle.title}</a>
      {/if}
    </div>

    {#if article.numbers.length}
      <dl class="stats stats-sm article-numbers">
        {#each article.numbers as n (n.label)}
          <div class="stat">
            <dt>{n.label}</dt>
            <dd>{n.value}{#if n.note}<span class="stat-note">{n.note}</span>{/if}</dd>
          </div>
        {/each}
      </dl>
    {/if}
  </div>
</section>

<div class="container">
  <div class="doc">
    {#if toc.length}
      <aside class="doc-aside">
        <nav class="toc-card" aria-label={$t.article.onThisPage}>
          <p class="toc-title">{$t.article.onThisPage}</p>
          <ol class="toc-list">
            {#each toc as item (item.id)}
              <li class={item.level === 3 ? 'is-sub' : ''}>
                <a href="#{item.id}" class={activeId === item.id ? 'is-active' : ''}>{item.text}</a>
              </li>
            {/each}
          </ol>
        </nav>
      </aside>
    {/if}

    <div class="doc-body">
      <article class="prose article-prose" bind:this={bodyEl}>
        <Content />
      </article>

      <section class="discussion" aria-labelledby="discussion-title">
        <h2 id="discussion-title">{$t.article.commentsHeading}</h2>
        <p>{$t.article.commentsText}</p>
        <Giscus theme="light" lang="en" />
      </section>
    </div>
  </div>

  {#if more.length}
    <section class="section">
      <h2 class="section-title section-title-sm">{$t.article.moreTitle}</h2>
      <ul class="more-notes">
        {#each more as a (a.slug)}
          <li>
            <a class="card-hover" href="{base}/article/{a.slug}/">
              <span class="note-title">{a.title}</span>
              <span class="note-meta">
                <time datetime={a.date}>{fmtDate(a.date, $t.dateLocale)}</time>
                <span>{a.readTime} {$t.common.minRead}</span>
              </span>
              <span class="tags">{#each a.tags as tag (tag)}<TagPill id={tag} />{/each}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/if}
</div>
