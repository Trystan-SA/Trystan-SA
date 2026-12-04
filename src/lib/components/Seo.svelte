<script>
  // Per-page <title>, description and Open Graph tags. app.html deliberately
  // sets none: a static <title> there comes first in <head> and wins over
  // the one a page sets. `alternates` ({ en, fr } paths) is passed on
  // bilingual pages only and adds the hreflang links.
  import { SITE } from '$lib/site.js';

  let { title, description, path, type = 'website', alternates = null } = $props();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="{SITE.url}{path}" />
  {#if alternates}
    <link rel="alternate" hreflang="en" href="{SITE.url}{alternates.en}" />
    <link rel="alternate" hreflang="fr" href="{SITE.url}{alternates.fr}" />
    <link rel="alternate" hreflang="x-default" href="{SITE.url}{alternates.en}" />
  {/if}
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content="{SITE.url}{path}" />
</svelte:head>
