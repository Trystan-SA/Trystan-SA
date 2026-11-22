<script>
  import { base } from '$app/paths';
  import { ARTICLES, TAGS, GUIDES } from '$lib/data.js';
  import { t } from '$lib/i18n.js';
  import { pageTitle } from '$lib/site.js';
  import Seo from '$lib/components/Seo.svelte';
  import TagPill from '$lib/components/TagPill.svelte';
  import ArticleList from '$lib/components/ArticleList.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let query = $state('');
  let activeTag = $state(null);

  const usedTags = TAGS.filter((tag) => ARTICLES.some((a) => a.tags.includes(tag.id)));
  const filtered = $derived(
    ARTICLES.filter((a) => {
      if (activeTag && !a.tags.includes(activeTag)) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!a.title.toLowerCase().includes(q) && !a.excerpt.toLowerCase().includes(q)) return false;
      }
      return true;
    })
  );

  function clearFilters() {
    query = '';
    activeTag = null;
  }
</script>

<Seo title={pageTitle($t.articles.title)} description={$t.articles.lede(ARTICLES.length, GUIDES.length)} path="/articles/" />

<section class="blueprint" style="--grid-x: 20%; --grid-y: 20%">
  <div class="container">
    <div class="page-hero">
      <div class="page-hero-copy">
        <h1 class="page-title">{$t.articles.title}</h1>
        <p class="page-lede">{$t.articles.lede(ARTICLES.length, GUIDES.length)}</p>
      </div>
    </div>
  </div>
</section>

<div class="container">
  <div class="section" style="padding-top: 56px">
    <div class="filters">
      <label class="search">
        <Icon name="search" size={18} />
        <span class="sr-only">{$t.articles.searchLabel}</span>
        <input type="search" placeholder={$t.articles.searchPlaceholder} bind:value={query} />
        {#if query}
          <button type="button" class="search-clear" aria-label={$t.articles.clearFilters} onclick={() => (query = '')}>
            <Icon name="close" size={16} />
          </button>
        {/if}
      </label>
      <div class="tags" role="group" aria-label="Topics">
        <button type="button" class="tag-pill {activeTag === null ? 'is-active' : ''}" aria-pressed={activeTag === null} onclick={() => (activeTag = null)}>
          {$t.articles.allFilter(ARTICLES.length)}
        </button>
        {#each usedTags as tag (tag.id)}
          <TagPill id={tag.id} active={activeTag === tag.id} onclick={() => (activeTag = activeTag === tag.id ? null : tag.id)} />
        {/each}
      </div>
    </div>

    {#if filtered.length}
      <ArticleList articles={filtered} headingLevel={2} />
    {:else}
      <div class="empty">
        <p>{$t.articles.noResults}</p>
        <button type="button" class="btn btn-secondary" onclick={clearFilters}>{$t.articles.clearFilters}</button>
      </div>
    {/if}

    {#if GUIDES.length}
      <h2 class="section-title section-title-sm" style="margin-top: 96px">{$t.articles.sectionGuides}</h2>
      <div class="guides-list" style="margin-top: 32px">
        {#each GUIDES as g (g.slug)}
          <a class="longform-card" href="{base}/guide/{g.slug}/">
            <h3 class="longform-card-title">{g.title}</h3>
            {#if g.subtitle}<p class="longform-card-subtitle">{g.subtitle}</p>{/if}
            <p class="longform-card-blurb">{g.blurb}</p>
            <div class="longform-card-foot">
              <span class="note-meta">{g.chapterCount} {$t.common.chapters} · {g.readTime} {$t.common.minRead}</span>
              <span class="longform-card-cta">{$t.articles.readGuide}</span>
            </div>
          </a>
        {/each}
      </div>
    {/if}
  </div>
</div>
