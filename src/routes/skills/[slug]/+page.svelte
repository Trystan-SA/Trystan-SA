<script>
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import Icon from '$lib/components/Icon.svelte';
  import SourceFile from '$lib/components/SourceFile.svelte';
  import SampleSizeCalculator from '$lib/components/SampleSizeCalculator.svelte';

  let { data } = $props();
  const skill = $derived(data.skill);

  const title = $derived(pageTitle(`${skill.name} skill`));
  const url = $derived(`${SITE.url}/skills/${skill.slug}/`);
  const groupTitle = $derived($t.skills.groups[skill.group]?.title ?? skill.group);
  const useWhen = $derived(skill.useWhen.replace(/^Use when\s*/, ''));
  const phases = $derived(skill.sections.filter((s) => s.num !== null));
  const pad = (n) => String(n).padStart(2, '0');
  // Interactive extras placed after a given section of a given skill.
  const widgetAfter = (sec) => skill.slug === 'ab-test-design' && sec.title === 'Size it';

  const jsonLd = $derived(
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: skill.name,
      description: skill.summary,
      inLanguage: 'en',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@type': 'CreativeWork', name: 'Product Engineer Skills', url: `${SITE.url}/skills/` },
      license: 'https://opensource.org/licenses/MIT',
      author: { '@type': 'Person', name: SITE.maintainer.name, url: `${SITE.url}/about/#maintainer` },
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url }
    }).replace(/</g, '\\u003c')
  );

  let copied = $state(false);
  async function copyFile() {
    try {
      await navigator.clipboard.writeText(skill.markdown);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      // Clipboard blocked: the full file is still shown at the end of the page.
    }
  }

  let progress = $state(0);
  let activeId = $state(null);
  let bodyEl = $state(null);

  function onScroll() {
    const el = bodyEl;
    if (!el) return;
    const r = el.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, -r.top / Math.max(1, el.offsetHeight - window.innerHeight)));
    let active = null;
    el.querySelectorAll('h2[id]').forEach((h) => {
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
  <title>{title}</title>
  <meta name="description" content={skill.summary} />
  <link rel="canonical" href={url} />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:type" content="article" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={skill.summary} />
  <meta property="og:url" content={url} />
  <meta name="twitter:card" content="summary" />
  {@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<div class="reading-progress" style="transform: scaleX({progress})"></div>

<section class="blueprint fam-{skill.group}" style="--grid-x: 70%; --grid-y: 5%">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb">
      <a href="{base}/skills/">{$t.nav.skills}</a>
      <span aria-hidden="true">/</span>
      <a href="{base}/skills/#catalog" style="color: var(--fam)">{groupTitle}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{skill.slug}</span>
    </nav>

    <div class="skill-hero">
      <div class="skill-hero-copy">
        <h1 class="page-title" style="max-width: none">{skill.name}</h1>
        <p class="skill-pitch">{@html skill.introHtml}</p>
        <div class="skill-actions">
          <button type="button" class="btn btn-primary" onclick={copyFile} aria-live="polite">
            <Icon name="copy" size={16} stroke={1.8} />
            {copied ? $t.skills.copiedFile : $t.skills.copyFile}
          </button>
          <code class="cmd-chip"><span>{$t.skills.invoke}</span>{skill.command}</code>
          <a class="link-strong" href={skill.sourceUrl} target="_blank" rel="noopener">{$t.skills.sourceLink}</a>
        </div>
      </div>

      {#if skill.ask || skill.get || useWhen}
        <dl class="facts">
          {#if skill.ask}
            <div><dt>{$t.skills.askLabel}</dt><dd class="ask-bubble">“{skill.ask}”</dd></div>
          {/if}
          {#if skill.get}
            <div><dt>{$t.skills.getLabel}</dt><dd>{skill.get}</dd></div>
          {/if}
          {#if useWhen}
            <div><dt>{$t.skills.useWhenLabel}</dt><dd>{useWhen}</dd></div>
          {/if}
        </dl>
      {/if}
    </div>

    {#if phases.length}
      <ol class="phase-strip" aria-label="Phases">
        {#each phases as p (p.id)}
          <li>
            <a href="#{p.id}">
              <span class="phase-strip-num">{pad(p.num)}</span>
              <span class="phase-strip-name">{p.title}</span>
            </a>
          </li>
        {/each}
      </ol>
    {/if}
  </div>
</section>

<div class="container">
  <div class="doc">
    <aside class="doc-aside">
      <nav class="toc-card" aria-label={$t.skills.inThisSkill}>
        <p class="toc-title">{$t.skills.inThisSkill}</p>
        <ol class="toc-list">
          {#each skill.sections as sec (sec.id)}
            <li>
              <a href="#{sec.id}" class={activeId === sec.id ? 'is-active' : ''}>
                <span class="toc-num">{sec.num !== null ? pad(sec.num) : '→'}</span>{sec.title}
              </a>
            </li>
          {/each}
          <li>
            <a href="#skill-file" class={activeId === 'skill-file' ? 'is-active' : ''}>
              <span class="toc-num">→</span>{$t.skills.fileTitle}
            </a>
          </li>
        </ol>
      </nav>
    </aside>

    <article class="doc-body" bind:this={bodyEl}>
      {#if skill.preambleHtml}
        <div class="prose" style="margin-bottom: 40px">{@html skill.preambleHtml}</div>
      {/if}

      {#each skill.sections as sec, i (sec.id)}
        <div class="tl">
          <div class="tl-rail">
            <span class="tl-badge {sec.num === null ? 'is-plain' : ''}">{sec.num !== null ? pad(sec.num) : '→'}</span>
            {#if i < skill.sections.length - 1}<span class="tl-line"></span>{/if}
          </div>
          <div class="tl-content">
            <h2 id={sec.id} class="tl-title">{sec.title}</h2>
            <div class="prose">{@html sec.html}</div>
            {#if widgetAfter(sec)}
              <p class="prose" style="margin: 0 0 12px">{$t.skills.calc.intro}</p>
              <SampleSizeCalculator />
            {/if}
          </div>
        </div>
      {/each}

      {#if skill.scripts.length}
        <div class="note-box">
          <p>
            <strong>{skill.scripts.length > 1 ? $t.skills.scriptsLead : $t.skills.scriptLead}</strong>
            {$t.skills.scriptsText}
          </p>
          <span class="note-box-links">
            {#each skill.scripts as script (script.name)}
              <a class="file-link" href={script.url} target="_blank" rel="noopener">{script.name} ↗</a>
            {/each}
          </span>
        </div>
      {/if}

      <section class="file-section">
        <h2 id="skill-file">{$t.skills.fileTitle}</h2>
        <p>{$t.skills.fileText}</p>
        <SourceFile path={skill.path} text={skill.markdown} />
      </section>

      {#if skill.prev || skill.next}
        <nav class="pager" aria-label={$t.skills.pagerLabel}>
          {#if skill.prev}
            <a href="{base}/skills/{skill.prev.slug}/" class="card-hover">
              <span class="pager-dir">← {$t.skills.prev}</span>
              <span class="pager-name">{skill.prev.name}</span>
            </a>
          {/if}
          {#if skill.next}
            <a href="{base}/skills/{skill.next.slug}/" class="is-next card-hover">
              <span class="pager-dir">{$t.skills.next} →</span>
              <span class="pager-name">{skill.next.name}</span>
            </a>
          {/if}
        </nav>
      {/if}
    </article>
  </div>
</div>
