<script>
  import { base } from '$app/paths';
  import { t } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import Seo from '$lib/components/Seo.svelte';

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

  const groupTitle = (g) => $t.skills.groups[g]?.title ?? g;
  const groupOf = (skillSlug) => data.skills.find((s) => s.slug === skillSlug)?.group ?? 'other';
</script>

<Seo title={pageTitle($t.skills.title)} {description} path="/skills/" />

<section class="blueprint" style="--grid-x: 30%; --grid-y: 20%">
  <div class="container">
    <div class="page-hero skills-hero">
      <div class="page-hero-copy">
        <h1 class="page-title">{$t.skills.titleStart}<span class="accent-text">{$t.skills.titleAccent}</span></h1>
        <p class="page-lede">{$t.skills.intro(data.skills.length)}</p>
        <p class="skills-meta">
          {#if plugin.version}<span>v{plugin.version}</span><span class="sep" aria-hidden="true">·</span>{/if}
          <span>{$t.skills.license}</span>
          <span class="sep" aria-hidden="true">·</span>
          <a href={SITE.repo.url} target="_blank" rel="noopener">{$t.skills.sourceLink}</a>
        </p>
      </div>
      <div class="term skills-term">
        <div class="term-head">
          <div class="term-tabs">
            {#each Object.entries(installs) as [id, inst] (id)}
              <button type="button" class="term-tab" aria-pressed={tab === id} onclick={() => { tab = id; copied = false; }}>{inst.label}</button>
            {/each}
          </div>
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
</section>

<section id="catalog" class="section">
  <div class="container">
    <h2 class="section-title section-title-sm">{$t.skills.catalog.title}</h2>
    <p class="catalog-hint">{$t.skills.catalog.hint}</p>
    <div class="families">
      {#each data.groups as g (g.id)}
        <div class="family fam-{g.id}">
          <div class="family-head">
            <h3><span class="dot" aria-hidden="true"></span>{groupTitle(g.id)}</h3>
            {#if $t.skills.groups[g.id]?.hint}<p>{$t.skills.groups[g.id].hint}</p>{/if}
          </div>
          <ul class="family-skills">
            {#each g.skills as s (s.slug)}
              <li>
                <a class="skill-row" href="{base}/skills/{s.slug}/">
                  <span class="skill-row-name">{s.name}</span>
                  <span class="skill-row-ask">{s.ask ? `“${s.ask}”` : (s.get ?? s.summary)}</span>
                  <span class="skill-row-arrow" aria-hidden="true">→</span>
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

{#if data.repo.folder.rows.length}
  <section class="folder-band">
    <div class="container">
      <div class="folder-copy">
        <h2 class="section-title section-title-sm">{$t.skills.folderTitle}</h2>
        <p>{$t.skills.folderText}</p>
      </div>
      <div class="folder-tree">
        <div class="folder-root">{data.repo.folder.root}</div>
        <ul>
          {#each data.repo.folder.rows as row, i (row.file)}
            <li>
              <span class="folder-branch" aria-hidden="true">{i === data.repo.folder.rows.length - 1 ? '└──' : '├──'}</span>
              <span class="folder-file">{row.file}</span>
              <span class="folder-wire" aria-hidden="true"></span>
              <a class="folder-skill fam-{groupOf(row.skill)}" href="{base}/skills/{row.skill}/"><span class="dot" aria-hidden="true"></span>{row.skill}</a>
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </section>
{/if}
