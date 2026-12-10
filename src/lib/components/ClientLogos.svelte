<script>
  // Logo strip under the home hero: the companies I've worked for, sliding in
  // a loop. The track holds the list twice and slides by half its width, so the
  // second half takes the place of the first without a jump. A short list is
  // repeated first, so that one half stays wider than the strip.
  import { base } from '$app/paths';
  import { CLIENTS, LOGOS } from '$lib/site.js';

  /** Fewest logos in one half of the track. */
  const MIN_HALF = 10;
  /** Seconds per logo, which keeps the speed the same whatever the count. */
  const SECONDS_PER_LOGO = 3.5;
  /** Gray every logo's main colour ends up at, from 0 (black) to 1 (white). */
  const GRAY = 0.76;

  const repeats = Math.ceil(MIN_HALF / CLIENTS.length);
  const copies = Array.from({ length: repeats * 2 }, (_, i) => i);
  const duration = CLIENTS.length * repeats * SECONDS_PER_LOGO;

  // CSS filter that maps a logo's tone to GRAY, as the straight line
  // out = a·in + b built from contrast(c) then brightness(k). A logo darker
  // than GRAY keeps its white parts white; a lighter one is only dimmed.
  function grayFilter(tone) {
    const darker = tone < GRAY;
    const a = darker ? (1 - GRAY) / (1 - tone) : GRAY / tone;
    const b = darker ? 1 - a : 0;
    const k = 2 * b + a;
    const c = a / k;
    return `grayscale(1) contrast(${c.toFixed(3)}) brightness(${k.toFixed(3)})`;
  }
</script>

<section class="logos">
  <div class="container logos-inner">
    <div class="logos-viewport">
      <ul class="logos-track" style="--logos-duration: {duration}s">
        {#each copies as copy (copy)}
          {#each CLIENTS as client (client.name)}
            <li class="logos-item" class:is-copy={copy > 0} aria-hidden={copy > 0 ? 'true' : undefined}>
              <svelte:element
                this={client.url ? 'a' : 'span'}
                class="logos-entry"
                href={client.url}
                target={client.url ? '_blank' : undefined}
                rel={client.url ? 'noopener' : undefined}
                tabindex={client.url && copy > 0 ? -1 : undefined}
              >
                <img
                  src="{base}/logos/{LOGOS[client.name]}"
                  alt=""
                  width="56"
                  height="56"
                  decoding="async"
                  style="--logo-filter: {grayFilter(client.tone)}"
                />
                {client.name}
              </svelte:element>
            </li>
          {/each}
        {/each}
      </ul>
    </div>
  </div>
</section>
