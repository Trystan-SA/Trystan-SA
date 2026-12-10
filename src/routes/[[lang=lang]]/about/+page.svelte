<script>
  // About page, served in English at /about/ and in French at /fr/about/.
  import { base } from '$app/paths';
  import { t, lang, alternates, localePath } from '$lib/i18n.js';
  import { SITE, LOGOS, orgSlug, pageTitle } from '$lib/site.js';
  import { bookHref } from '$lib/booking.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';

  let { data } = $props();

  const a = $derived($t.about);
  const c = $derived($t.cases);
  const ARTICLE = '/article/never-wrote-a-single-line-of-code-in-8-months/';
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
    <h2 class="split-title">{a.experience.title}</h2>
    <div class="split-body">
      <div class="missions">
        <h3 class="missions-title">{a.missions.title}</h3>
        {#each a.missions.items as item (item.org)}
          <article id={orgSlug(item.org)} class="mission">
            <h4>{item.org} · {item.role}</h4>
            <p class="xp-meta">{item.period}</p>
            <p>{item.summary}</p>
            <details>
              <summary>{c.did}</summary>
              <ul>
                {#each item.did as line (line)}<li>{line}</li>{/each}
              </ul>
              <ul class="mission-tags">
                {#each item.stack.split(', ') as tag (tag)}<li>{tag}</li>{/each}
              </ul>
            </details>
          </article>
        {/each}
      </div>
      <ol class="xp">
        {#each a.experience.items as item (item.org)}
          {@const detail = c.items[item.org]}
          <li id={orgSlug(item.org)} class="xp-item">
            <div class="xp-head">
              <h3 class="xp-org">
                {#if LOGOS[item.org]}<img class="xp-logo" src="{base}/logos/{LOGOS[item.org]}" alt="" width="40" height="40" loading="lazy" decoding="async" />{/if}
                {item.org}
              </h3>
              <p class="xp-meta">{item.role} · {item.period}</p>
            </div>
            <p class="xp-text">{detail.context}</p>
            <div class="xp-detail">
              <h4>{c.did}</h4>
              <ul>
                {#each detail.did as line (line)}<li>{line}</li>{/each}
              </ul>
              <h4>{c.results}</h4>
              <ul>
                {#each detail.results as line (line)}<li>{line}</li>{/each}
              </ul>
            </div>
            {#if item.stack}<p class="xp-stack">{item.stack}</p>{/if}
            {#if item.org === 'SoManyWays'}<a class="link-strong xp-more" href="{base}{ARTICLE}">{c.article} →</a>{/if}
          </li>
        {/each}
      </ol>
    </div>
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
