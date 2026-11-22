<script>
  // Per-page <title>, description and Open Graph tags. app.html deliberately
  // sets none: a static <title> there comes first in <head> and wins over
  // the one a page sets.
  import { SITE } from '$lib/site.js';

  let { title, description, path, type = 'website' } = $props();
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href="{SITE.url}{path}" />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content="{SITE.url}{path}" />
</svelte:head>
