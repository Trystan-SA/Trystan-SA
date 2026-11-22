<script>
  import { base } from '$app/paths';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let { data } = $props();

  const description = $derived($t.skills.lede(data.skills.length));
  const plugin = $derived(data.repo.plugin);
  const slug = SITE.repo.slug;
  const repoName = slug.split('/')[1];

  // Install terminal
  let tab = $state('claude');
  let copied = $state(false);
  const installs = $derived({
    claude: { label: 'Claude Code', lines: [`/plugin install ${plugin.name} --marketplace ${slug}`], note: $t.skills.install.notes.claude(plugin.name) },
    codex: { label: 'Codex', lines: [`codex plugin marketplace add ${slug}`, `codex plugin add ${plugin.name}@${repoName}`], note: $t.skills.install.notes.codex() },
    other: { label: $t.skills.install.other, lines: [`npx skills add ${slug}`], note: $t.skills.install.notes.other() }
  });
  const current = $derived(installs[tab]);

  async function copyInstall() {
    try {
      await navigator.clipboard.writeText(current.lines.join('\n'));
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      // Clipboard blocked: the command stays visible to select by hand.
    }
  }

  // Catalog filter
  let group = $state('all');
  const visible = $derived(group === 'all' ? data.skills : data.skills.filter((s) => s.group === group));
  const heading = $derived(group === 'all' ? $t.skills.catalog.all(data.skills.length) : $t.skills.groups[group].title);
  const hint = $derived(group === 'all' ? $t.skills.catalog.allHint : $t.skills.groups[group].hint);
  const groupTitle = (g) => $t.skills.groups[g]?.title ?? g;
</script>

<Seo title={pageTitle($t.skills.title)} {description} path="/skills/" />

<section class="blueprint" style="--grid-x: 30%; --grid-y: 20%">
  <div class="container">
    <div class="page-hero">
      <div class="page-hero-copy">
        <h1 class="page-title">{$t.skills.titleStart}<span class="accent-text">{$t.skills.titleAccent}</span></h1>
        <p class="page-lede">{description}</p>
      </div>
      <div class="hero-aside">
        <div class="term">
          <div class="term-head">
            <div class="term-tabs">
              {#each Object.entries(installs) as [id, inst] (id)}
                <button type="button" class="term-tab" aria-pressed={tab === id} onclick={() => { tab = id; copied = false; }}>{inst.label}</button>
              {/each}
            </div>
            <span class="term-label">{$t.skills.install.label}</span>
          </div>
          <pre class="term-body">{#each current.lines as line, i (i)}{i ? '\n' : ''}<span class="term-prompt">$</span> {line}{/each}</pre>
          <div class="term-foot">
            <span class="term-note">{current.note}</span>
            <button type="button" class="term-btn" onclick={copyInstall} aria-live="polite">
              {copied ? $t.skills.install.copied : $t.skills.install.copy}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="catalog" class="section">
  <div class="container">
    <div class="catalog-head">
      <div style="flex: 1 1 420px; min-width: 0">
        <h2 class="section-title section-title-sm" aria-live="polite">{heading}</h2>
        <p class="catalog-hint">{hint}</p>
      </div>
      <div class="chips" role="group" aria-label={$t.skills.catalog.filterLabel}>
        <button type="button" class="chip" aria-pressed={group === 'all'} onclick={() => (group = 'all')}>
          {$t.skills.catalog.allLabel}<span class="chip-count">{data.skills.length}</span>
        </button>
        {#each data.groups as g (g.id)}
          <button type="button" class="chip fam-{g.id}" aria-pressed={group === g.id} onclick={() => (group = g.id)}>
            <span class="dot"></span>{groupTitle(g.id)}<span class="chip-count">{g.skills.length}</span>
          </button>
        {/each}
      </div>
    </div>

    <div class="skill-grid">
      {#each visible as s (s.slug)}
        <a class="skill-card card-hover fam-{s.group}" href="{base}/skills/{s.slug}/">
          <span class="skill-card-name">{s.name}</span>
          {#if s.ask}<span class="ask-bubble">“{s.ask}”</span>{/if}
          <span class="skill-card-get">{s.get ?? s.summary}</span>
          <span class="card-foot skill-card-foot">
            <span class="skill-card-row">
              <span class="fam-label"><span class="dot"></span>{groupTitle(s.group)}</span>
              {#if s.phases}
                <span class="meter">
                  <span class="meter-bars" aria-hidden="true">
                    {#each Array.from({ length: s.phases }) as _, i (i)}<span></span>{/each}
                  </span>
                  <span class="meter-label">{$t.skills.phases(s.phases)}</span>
                </span>
              {/if}
            </span>
            <span class="cmd">{s.command}</span>
          </span>
        </a>
      {/each}
    </div>
  </div>
</section>

{#if data.repo.folder.rows.length}
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div class="section-head-main">
          <h2 class="section-title section-title-sm">{$t.skills.folderTitle}</h2>
        </div>
        <p class="section-lede">{$t.skills.folderText}</p>
      </div>
      <div class="folder">
        <div class="folder-head"><Icon name="folder" size={16} stroke={1.8} />{data.repo.folder.root}</div>
        <ul class="folder-rows">
          {#each data.repo.folder.rows as row, i (row.file)}
            {@const owner = data.skills.find((s) => s.slug === row.skill)}
            <li class="folder-row">
              <span class="folder-file"><span class="folder-branch" aria-hidden="true">{i === data.repo.folder.rows.length - 1 ? '└──' : '├──'} </span>{row.file}</span>
              <span class="folder-wire" aria-hidden="true"></span>
              <a class="folder-skill fam-{owner?.group ?? 'other'}" href="{base}/skills/{row.skill}/"><span class="dot"></span>{row.skill}</a>
              <span class="folder-what">{row.what}</span>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
{/if}
