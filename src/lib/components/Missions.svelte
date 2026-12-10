<script>
  // Short freelance contracts, kept compact next to the multi-year experiences.
  import { base } from '$app/paths';
  import { t, lang, localePath } from '$lib/i18n.js';
  import { orgSlug } from '$lib/site.js';

  const m = $derived($t.about.missions);
</script>

<div class="missions">
  <h3 class="missions-title">{m.title}</h3>
  <ul>
    {#each m.items as item (item.org)}
      <li>
        <a href="{base}{localePath('/about/', $lang)}#{orgSlug(item.org)}">
          <span><strong>{item.org}</strong> · {item.role}</span>
          <span class="xp-meta">{item.period} →</span>
          <span class="missions-summary">{item.summary}</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
