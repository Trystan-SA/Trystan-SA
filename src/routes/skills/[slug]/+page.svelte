<script>
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import SourceFile from '$lib/components/SourceFile.svelte';
  import SampleSizeCalculator from '$lib/components/SampleSizeCalculator.svelte';

  let { data } = $props();
  const skill = $derived(data.skill);

  const title = $derived(pageTitle(`${skill.name} skill`));
  const url = $derived(`${SITE.url}/skills/${skill.slug}/`);
  const groupTitle = $derived($t.skills.groups[skill.group]?.title ?? skill.group);
  const phases = $derived(skill.sections.filter((s) => s.num !== null));
  // `output` is the file the skill writes when the README names one, else a description.
  const outputFile = $derived(/\.md$/.test(skill.output ?? '') ? skill.output : null);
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

  let copied = $state(null);
  async function copy(what, text) {
    try {
      await navigator.clipboard.writeText(text);
      copied = what;
      setTimeout(() => (copied = null), 1600);
    } catch {
      // Clipboard blocked: the text stays visible to select by hand.
    }
  }

  let showFile = $state(false);
  // Opening another skill from the pager reuses this component: fold the file again.
  $effect(() => {
    skill.slug;
    showFile = false;
  });

  let progress = $state(0);
  let bodyEl = $state(null);

  function onScroll() {
    const el = bodyEl;
    if (!el) return;
    const r = el.getBoundingClientRect();
    progress = Math.max(0, Math.min(1, -r.top / Math.max(1, el.offsetHeight - window.innerHeight)));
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
    <a class="back-link" href="{base}/skills/">← {$t.skills.back}</a>

    <div class="skill-hero">
      <div class="skill-hero-copy">
        <h1 class="page-title" style="max-width: none">{skill.name}</h1>
        <p class="skill-meta">
          <a class="skill-family" href="{base}/skills/#catalog"><span class="dot" aria-hidden="true"></span>{groupTitle}</a>
          {#if phases.length}<span class="sep" aria-hidden="true">·</span><span>{$t.skills.phases(phases.length)}</span>{/if}
          {#if outputFile}<span class="sep" aria-hidden="true">·</span><span>{$t.skills.writes} <code>{outputFile}</code></span>{/if}
        </p>
        <p class="skill-pitch">{@html skill.introHtml}</p>
        <div class="skill-actions">
          <div class="cmd-box">
            <code>{skill.command}</code>
            <button type="button" class="term-btn" onclick={() => copy('cmd', skill.command)} aria-live="polite">
              {copied === 'cmd' ? $t.skills.copied : $t.skills.copy}
            </button>
          </div>
          <a class="link-strong" href={skill.sourceUrl} target="_blank" rel="noopener">{$t.skills.sourceLink}</a>
        </div>
      </div>

      {#if skill.ask}
        <div class="skill-chat">
          <p class="chat-ask">{skill.ask}</p>
          <div class="chat-reply">
            <p>{skill.get ?? skill.summary}</p>
            {#if outputFile}<code class="chat-file">{data.repo.folder.root}{outputFile}</code>{/if}
          </div>
        </div>
      {/if}
    </div>

    {#if phases.length}
      <ol class="phase-strip" aria-label="Phases">
        {#each phases as p (p.id)}
          <li><a href="#{p.id}"><span class="phase-strip-num">{pad(p.num)}</span>{p.title}</a></li>
        {/each}
      </ol>
    {/if}
  </div>
</section>

<div class="container">
  <article class="skill-body" bind:this={bodyEl}>
    {#if skill.preambleHtml}
      <div class="prose skill-preamble">{@html skill.preambleHtml}</div>
    {/if}

    {#each skill.sections as sec (sec.id)}
      <section class="skill-section {sec.num === null ? 'is-note' : ''}">
        <h2 id={sec.id}>{#if sec.num !== null}<span class="skill-section-num">{pad(sec.num)}</span>{/if}{sec.title}</h2>
        <div class="prose">{@html sec.html}</div>
        {#if widgetAfter(sec)}
          <p class="prose" style="margin: 0 0 12px">{$t.skills.calc.intro}</p>
          <SampleSizeCalculator />
        {/if}
      </section>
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

    <div class="file-bar">
      <span class="file-bar-name">SKILL.md <span>· {$t.skills.lines(skill.lines)}</span></span>
      <span class="file-bar-actions">
        <button type="button" class="term-btn is-ghost" aria-expanded={showFile} aria-controls="skill-file" onclick={() => (showFile = !showFile)}>
          {showFile ? $t.skills.hideFile : $t.skills.viewFile}
        </button>
        <button type="button" class="term-btn" onclick={() => copy('file', skill.markdown)} aria-live="polite">
          {copied === 'file' ? $t.skills.copied : $t.skills.copy}
        </button>
      </span>
    </div>
    <div id="skill-file" class="file-open" hidden={!showFile}>
      {#if showFile}<SourceFile path={skill.path} text={skill.markdown} />{/if}
    </div>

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
