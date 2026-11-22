<script>
  import { base } from '$app/paths';
  import { t } from '$lib/i18n.js';
  import { SITE } from '$lib/site.js';
  import { ARTICLES } from '$lib/data.js';
  import { fmtDate } from '$lib/utils.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import TagPill from '$lib/components/TagPill.svelte';

  let { data } = $props();

  const [featured, ...older] = ARTICLES;
  const side = older.slice(0, 2);
  const groupTitle = (g) => $t.skills.groups[g]?.title ?? g;

  let tab = $state('install');
  let copied = $state(false);
  const installCmd = $derived(`/plugin install ${data.plugin.name} --marketplace ${SITE.repo.slug}`);
  const repoName = SITE.repo.slug.split('/')[1];

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(installCmd);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      // Clipboard blocked: the command stays visible to select by hand.
    }
  }
</script>

<Seo title="{SITE.name} · {$t.home.seoTitle}" description={$t.home.bio} path="/" />

<section class="blueprint">
  <div class="container">
    <div class="hero">
      <div class="hero-copy">
        <h1 class="hero-title">{$t.home.titleStart}<span class="accent-text">{$t.home.titleAccent}</span></h1>
        <p class="hero-lede">{$t.home.bio}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="{base}/skills/">
            {$t.home.primaryBtn(data.skillCount)}
            <Icon name="arrow" size={16} stroke={2} />
          </a>
          <a class="btn btn-secondary" href="#lifecycle">{$t.home.secondaryBtn}</a>
        </div>
      </div>

      <div class="hero-aside">
        <div class="term">
          <div class="term-head">
            <div class="term-tabs">
              <button type="button" class="term-tab" aria-pressed={tab === 'install'} onclick={() => (tab = 'install')}>{$t.home.session.install}</button>
              <button type="button" class="term-tab" aria-pressed={tab === 'run'} onclick={() => (tab = 'run')}>{$t.home.session.run}</button>
            </div>
            <span class="term-label">{$t.home.session.label}</span>
          </div>
          {#if tab === 'install'}
            <pre class="term-body"><span class="term-comment"># Claude Code</span>
<span class="term-prompt">$</span> {installCmd}

<span class="term-comment"># Codex</span>
<span class="term-prompt">$</span> codex plugin marketplace add {SITE.repo.slug}
<span class="term-prompt">$</span> codex plugin add {data.plugin.name}@{repoName}

<span class="term-comment"># Any agent that reads SKILL.md</span>
<span class="term-prompt">$</span> npx skills add {SITE.repo.slug}</pre>
          {:else}
            <pre class="term-body"><span class="term-user">&gt;</span> We should build bulk invoicing
<span class="term-skill"><i style="--c: var(--term-accent)"></i><span style="color: var(--term-accent-2)">feature-brief</span></span>
  <span class="term-dim">Reading the codebase and product docs</span>
  Writing docs/product/bulk-invoicing/brief.md
    <span class="term-faint">├ Problem · Job story
    ├ Success metric + target
    ├ Click budget
    └ Kill criteria</span>

<span class="term-user">&gt;</span> How many clicks does it take to send an invoice?
<span class="term-skill"><i style="--c: var(--term-teal)"></i><span style="color: var(--term-teal-2)">happy-path-audit</span></span>
  <span class="term-dim">Tracing the flow through the code</span>
  Writing docs/product/bulk-invoicing/flow-audit.md</pre>
          {/if}
          <div class="term-foot">
            <span class="term-note">{$t.home.session.note}</span>
            <button type="button" class="term-btn" onclick={copyInstall} aria-live="polite">
              {copied ? $t.home.session.copied : $t.home.session.copy}
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-stats">
      <dl class="stats">
        <div class="stat tone-accent">
          <dt>{$t.home.stats.skills}</dt>
          <dd>{data.skillCount}</dd>
        </div>
        <div class="stat">
          <dt>{$t.home.stats.steps}</dt>
          <dd>{data.steps.length}</dd>
        </div>
        {#if data.stars}
          <div class="stat tone-amber">
            <dt>{$t.home.stats.stars}</dt>
            <dd>{data.stars.toLocaleString('en-US')}</dd>
          </div>
        {/if}
        <div class="stat">
          <dt>{$t.home.stats.notes}</dt>
          <dd>{ARTICLES.length}</dd>
        </div>
      </dl>
    </div>
  </div>
</section>

<section id="lifecycle" class="section">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{$t.home.lifecycle.title}</h2>
      </div>
      <div class="section-lede">
        <p style="margin: 0">{$t.home.lifecycle.lede(data.steps.length)}</p>
        <ul class="legend">
          {#each ['discover', 'plan', 'flows', 'measure', 'quality'] as g (g)}
            <li class="fam-{g}"><span class="dot"></span>{groupTitle(g)}</li>
          {/each}
        </ul>
      </div>
    </div>

    <ol class="steps">
      {#each data.steps as s, i (s.slug)}
        <li>
          <a class="step card-hover fam-{s.group}" href="{base}/skills/{s.slug}/">
            <span class="step-head">
              <span class="step-num">{String(i + 1).padStart(2, '0')}</span>
              <span class="step-name">{s.name}</span>
            </span>
            {#if s.ask}<span class="step-ask">“{s.ask}”</span>{/if}
            <span class="card-foot step-foot">
              <span class="step-out"><Icon name="file" size={14} stroke={1.8} /><span>{s.output}</span></span>
              <span class="fam-label"><span class="dot"></span>{groupTitle(s.group)}</span>
            </span>
          </a>
        </li>
      {/each}
    </ol>

    {#if data.alongside.length}
      <div class="alongside">
        {#each data.alongside as a (a.slug)}
          <a class="alongside-card card-hover fam-{a.group}" href="{base}/skills/{a.slug}/">
            <span class="alongside-name"><span class="dot"></span>{a.name}</span>
            <span class="alongside-when">{a.when}</span>
          </a>
        {/each}
      </div>
    {/if}
  </div>
</section>

<section id="principles" class="band">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{$t.home.principles.title}</h2>
      </div>
      <p class="section-lede">{$t.home.principles.lede}</p>
    </div>
    <ul class="principles">
      {#each $t.home.principles.items as p (p.title)}
        <li class="principle {p.tone ? `tone-${p.tone}` : ''}">
          <span class="icon-tile"><Icon name={p.icon} size={22} stroke={1.6} /></span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <a class="principle-link" href="{base}{p.href}">{p.linkLabel} →</a>
        </li>
      {/each}
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">{$t.home.notes.title}</h2>
      <a class="link-strong" href="{base}/articles/">{$t.home.notes.all(ARTICLES.length)}</a>
    </div>
    <div class="notes">
      {#if featured}
        <a class="note-featured card-hover" href="{base}/article/{featured.slug}/">
          <span class="note-title">{featured.title}</span>
          <span class="note-meta">
            <time datetime={featured.date}>{fmtDate(featured.date, $t.dateLocale)}</time>
            <span>{featured.readTime} {$t.article.minRead}</span>
          </span>
          <span class="note-excerpt">{featured.excerpt}</span>
          {#if featured.numbers.length}
            <dl class="stats stats-sm">
              {#each featured.numbers as n (n.label)}
                <div class="stat"><dt>{n.label}</dt><dd>{n.value}</dd></div>
              {/each}
            </dl>
          {/if}
        </a>
      {/if}
      {#if side.length}
        <div class="note-side">
          {#each side as a (a.slug)}
            <a class="note-card card-hover" href="{base}/article/{a.slug}/">
              <span class="note-title">{a.title}</span>
              <span class="note-meta">
                <time datetime={a.date}>{fmtDate(a.date, $t.dateLocale)}</time>
                <span>{a.readTime} {$t.article.minRead}</span>
              </span>
              <span class="note-excerpt">{a.excerpt}</span>
              <span class="tags">
                {#each a.tags as tag (tag)}<TagPill id={tag} />{/each}
              </span>
            </a>
          {/each}
        </div>
      {/if}
    </div>
  </div>
</section>

<section class="cta">
  <span class="cta-glyph" aria-hidden="true">§</span>
  <div class="container">
    <div class="cta-inner">
      <div class="cta-copy">
        <h2 class="section-title" style="max-width: 18ch">{$t.home.cta.title}</h2>
        <p>{$t.home.cta.text}</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-coral" href="{SITE.repo.url}/issues/new" target="_blank" rel="noopener">{$t.home.cta.issue}</a>
        <a class="btn btn-secondary" href={SITE.repo.url} target="_blank" rel="noopener">{$t.home.cta.repo}</a>
      </div>
    </div>
  </div>
</section>
