<script>
  // About page, served in English at /about/ and in French at /fr/about/.
  import { base } from '$app/paths';
  import { t, lang, alternates, localePath } from '$lib/i18n.js';
  import { SITE, pageTitle } from '$lib/site.js';
  import { bookHref } from '$lib/booking.js';
  import { rich } from '$lib/utils.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let { data } = $props();

  // Company logos shown next to each experience, keyed by organisation name.
  const LOGOS = {
    SoManyWays: 'somanyways.jpg',
    Criterium: 'criterium.jpg',
    'Comptoir Des Rédacteurs': 'comptoir-des-redacteurs.jpg'
  };

  const a = $derived($t.about);
  const fmtStars = (n) => n.toLocaleString($lang === 'fr' ? 'fr-FR' : 'en-US');
  const book = $derived(bookHref($lang, $t.contact.mailSubject));
</script>

<Seo
  title={pageTitle(a.seoTitle)}
  description={a.seoDescription}
  path={localePath('/about/', $lang)}
  alternates={alternates('/about/')}
/>

<section class="blueprint" style="--grid-x: 50%; --grid-y: 0%">
  <div class="container about-hero" style="padding-block: clamp(56px, 7vw, 96px) 24px">
    <div class="about-hero-copy">
      <h1 class="page-title">{a.titleStart}<span class="accent-text">{a.titleAccent}</span></h1>
      <p class="page-lede" style="color: var(--text-2)">{a.lede}</p>
    </div>
    <img class="about-photo" src="{base}/trystanx400.jpg" alt={SITE.maintainer.name} width="400" height="400" />
  </div>
</section>

<div class="container">
  <section class="split">
    <h2 class="split-title">{a.how.title}</h2>
    <div class="split-body about-prose">
      <p class="lead">{a.how.lead}</p>
      {#each a.how.paragraphs as p (p)}<p>{p}</p>{/each}
    </div>
  </section>

  <section class="split">
    <h2 class="split-title">{a.experience.title}</h2>
    <ol class="split-body xp">
      {#each a.experience.items as item (item.org)}
        <li class="xp-item">
          <div class="xp-head">
            <h3 class="xp-org">
              {#if LOGOS[item.org]}<img class="xp-logo" src="{base}/logos/{LOGOS[item.org]}" alt="" width="40" height="40" loading="lazy" decoding="async" />{/if}
              {item.org}
            </h3>
            <p class="xp-meta">{item.role} · {item.period}</p>
          </div>
          {#if item.text}<p class="xp-text">{@html rich(item.text)}</p>{/if}
          {#if item.stack}<p class="xp-stack">{item.stack}</p>{/if}
        </li>
      {/each}
    </ol>
  </section>

  <section class="split split-ruled">
    <h2 class="split-title">{a.openSource.title}</h2>
    <div class="split-body about-prose">
      <p>{a.openSource.text}</p>
      <div class="maintainer-links" lang="en">
        <a class="link-strong" href="{base}/skills/">{$t.nav.skills} →{#if data.stars.skills}<span class="link-stars">★ {fmtStars(data.stars.skills)}</span>{/if}</a>
        <a class="link-strong" href={SITE.projects.rproc} target="_blank" rel="noopener">rproc ↗{#if data.stars.rproc}<span class="link-stars">★ {fmtStars(data.stars.rproc)}</span>{/if}</a>
        <a class="link-strong" href={SITE.projects.layaCandle} target="_blank" rel="noopener">laya-candle ↗{#if data.stars.layaCandle}<span class="link-stars">★ {fmtStars(data.stars.layaCandle)}</span>{/if}</a>
        <a class="link-strong" href="{base}/articles/">{$t.nav.articles} →</a>
      </div>
    </div>
  </section>

  <section id="contact" class="split">
    <h2 class="split-title">{a.contact.title}</h2>
    <div class="split-body maintainer">
      <img class="maintainer-photo" src="{base}/trystanx400.jpg" alt="" width="72" height="72" decoding="async" />
      <div class="maintainer-body">
        <p class="maintainer-name">{SITE.maintainer.name}</p>
        <p class="maintainer-role">{a.contact.role}</p>
        <p class="maintainer-text">{a.contact.text}</p>
        <div class="maintainer-links">
          <a class="link-strong" href="mailto:{SITE.maintainer.email}">{SITE.maintainer.email}</a>
          <a class="link-strong" href={SITE.maintainer.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="link-strong" href={SITE.maintainer.github} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <div class="btn-row maintainer-actions">
          <a class="btn btn-primary" href={book}>
            {$t.nav.book}
            <Icon name="arrow" size={16} stroke={2} />
          </a>
          <a class="link-strong" href="{base}{localePath('/', $lang)}#offers">{a.contact.offers}</a>
        </div>
      </div>
    </div>
  </section>
</div>
