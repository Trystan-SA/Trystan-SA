<script>
  import { base } from '$app/paths';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import { ARTICLES } from '$lib/data.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let { data } = $props();

  const principleCount = $derived($t.home.principles.items.length);
  const flowCounts = $derived([principleCount, data.skillCount, 0, 0]);
  // Icons and tones for the repo's principles, in README order.
  const principleLook = [
    { icon: 'chart', tone: 'accent' },
    { icon: 'code', tone: 'teal' },
    { icon: 'outcome', tone: 'amber' },
    { icon: 'lock', tone: 'pink' }
  ];
</script>

<Seo title={pageTitle($t.about.title)} description={$t.about.lede} path="/about/" />

<section class="blueprint" style="--grid-x: 50%; --grid-y: 0%">
  <div class="container" style="padding-block: clamp(56px, 7vw, 96px) 72px">
    <h1 class="page-title">{$t.about.titleStart}<span class="accent-text">{$t.about.titleAccent}</span></h1>
    <p class="page-lede" style="color: var(--text-2)">{$t.about.lede}</p>

    <ol class="flow" aria-label={$t.about.flowLabel}>
      {#each $t.about.flow as box, i (box.title)}
        {#if i > 0}<li class="flow-arrow" aria-hidden="true">→</li>{/if}
        <li class="flow-box tone-{box.tone}">
          <h2 class="flow-title"><span class="dot"></span>{box.title}</h2>
          <p class="flow-text">
            {#if i === 3}<code>docs/product/&lt;feature&gt;/</code>{': '}{/if}{box.text(flowCounts[i])}
          </p>
        </li>
      {/each}
    </ol>
  </div>
</section>

<div class="container">
  <section class="split">
    <h2 class="split-title">{$t.about.whyTitle}</h2>
    <div class="split-body about-prose">
      <p class="lead">{$t.about.whyLead}</p>
      {#each $t.about.why as p, i (i)}<p>{p}</p>{/each}
    </div>
  </section>

  {#if data.principles.length}
    <section class="split">
      <h2 class="split-title">{$t.about.principlesTitle}</h2>
      <div class="split-body feature-grid" style="grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr))">
        {#each data.principles as p, i (p.title)}
          {@const look = principleLook[i % principleLook.length]}
          <div class="feature-card tone-{look.tone}">
            <span class="icon-tile" style="width: 40px; height: 40px"><Icon name={look.icon} size={20} /></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        {/each}
      </div>
    </section>
  {/if}

  <section class="split">
    <h2 class="split-title">{$t.about.insideTitle}</h2>
    <div class="split-body feature-grid">
      <a class="feature-card card-hover" href="{base}/skills/">
        <div class="feature-card-top"><h3>{$t.nav.skills}</h3><span>MIT</span></div>
        <span class="feature-card-big" style="color: var(--accent)">{data.skillCount} <span>{$t.nav.skills.toLowerCase()}</span></span>
        <span class="fam-bar" aria-hidden="true">
          {#each data.families as f (f.id)}<span class="fam-{f.id}" style="flex: {f.count}"></span>{/each}
        </span>
        <p>{$t.about.skillsText}</p>
        <span class="principle-link">{$t.about.skillsCta}</span>
      </a>
      <a class="feature-card card-hover" href="{base}/articles/">
        <div class="feature-card-top"><h3>{$t.nav.articles}</h3><span>CC-BY 4.0</span></div>
        <span class="feature-card-big">{ARTICLES.length} <span>{$t.about.articlesUnit(ARTICLES.length)}</span></span>
        <p>{$t.about.articlesText}</p>
        <span class="principle-link">{$t.about.articlesCta}</span>
      </a>
    </div>
  </section>

  <section style="padding-top: 96px">
    <div class="contribute">
      <div class="contribute-copy">
        <h2 class="split-title" style="max-width: none">{$t.about.contributeTitle}</h2>
        <p>{$t.about.contributeText}</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-coral" href="{SITE.repo.url}/issues/new" target="_blank" rel="noopener">{$t.about.issueBtn}</a>
        <a class="btn btn-secondary" href={SITE.repo.url} target="_blank" rel="noopener">{$t.about.repoBtn}</a>
      </div>
    </div>
  </section>

  <section id="maintainer" class="split">
    <h2 class="split-title">{$t.about.maintainerTitle}</h2>
    <div class="split-body maintainer">
      <img class="maintainer-photo" src="{base}/trystanx400.jpg" alt="" width="72" height="72" decoding="async" />
      <div class="maintainer-body">
        <p class="maintainer-name">{SITE.maintainer.name}</p>
        <p class="maintainer-role">{$t.about.maintainerRole}</p>
        <p class="maintainer-text">{$t.about.maintainerText}</p>
        <div class="maintainer-links">
          <a class="link-strong" href="mailto:{SITE.maintainer.email}">{SITE.maintainer.email}</a>
          <a class="link-strong" href={SITE.maintainer.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="link-strong" href={SITE.maintainer.github} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </div>
  </section>
</div>
