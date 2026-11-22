<script>
  import { tagById } from '$lib/utils.js';

  // A filter button when given `onclick`, otherwise a plain label (it often
  // sits inside a link, where a button would be invalid).
  let { id, onclick = undefined, active = false } = $props();
  const tag = $derived(tagById(id));
</script>

{#if onclick}
  <button
    type="button"
    class="tag-pill {active ? 'is-active' : ''}"
    aria-pressed={active}
    {onclick}
    style="--tag-color: {tag.color}"
  >
    <i class="tag-dot" aria-hidden="true"></i>
    {tag.label}
  </button>
{:else}
  <span class="tag-pill" style="--tag-color: {tag.color}">
    <i class="tag-dot" aria-hidden="true"></i>
    {tag.label}
  </span>
{/if}
