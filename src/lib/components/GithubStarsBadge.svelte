<script>
  import Icon from './Icon.svelte';

  // Star count of one repository ("owner/name"), fetched client-side.
  let { repo } = $props();
  let stars = $state(null);
  let error = $state(false);

  $effect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`https://api.github.com/repos/${repo}`);
        if (!res.ok) throw new Error('gh fetch failed');
        const data = await res.json();
        if (!cancelled) stars = data.stargazers_count ?? 0;
      } catch (e) {
        if (!cancelled) error = true;
      }
    })();
    return () => {
      cancelled = true;
    };
  });
</script>

<a href={`https://github.com/${repo}`} target="_blank" rel="noopener" class="gh-star">
  <span class="gh-star-icon"><Icon name="star" size={16} stroke={1.8} /></span>
  <span>Star</span>
  {#if !error}
    <span class="gh-star-count">
      {#if stars === null}…{:else}{stars.toLocaleString('en-US')}<span class="sr-only"> stars on GitHub</span>{/if}
    </span>
  {/if}
</a>
