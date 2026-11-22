<script>
  import { base } from '$app/paths';
  import { fmtDate } from '$lib/utils.js';
  import { t } from '$lib/i18n.js';
  import TagPill from './TagPill.svelte';
  import Icon from './Icon.svelte';

  let { articles, headingLevel = 3 } = $props();
</script>

<div class="article-list">
  {#each articles as a (a.slug)}
    <a class="article-row" href="{base}/article/{a.slug}/">
      <div class="article-row-body">
        <svelte:element this={'h' + headingLevel} class="article-row-title" style="margin: 0">{a.title}</svelte:element>
        <p class="article-row-excerpt">{a.excerpt}</p>
        <div class="tags">
          {#each a.tags as tag (tag)}
            <TagPill id={tag} />
          {/each}
        </div>
      </div>
      <div class="article-row-meta">
        <time datetime={a.date}>{fmtDate(a.date, $t.dateLocale)}</time><br />
        {a.readTime} {$t.common.minRead}
      </div>
      <span class="article-row-arrow"><Icon name="arrow" size={18} /></span>
    </a>
  {/each}
</div>
