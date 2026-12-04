<script>
  // Home page, served in English at / and in French at /fr/.
  import { base } from '$app/paths';
  import { t, lang, alternates, localePath } from '$lib/i18n.js';
  import { SITE } from '$lib/site.js';
  import { bookHref } from '$lib/booking.js';
  import { ARTICLES } from '$lib/data.js';
  import { fmtDate } from '$lib/utils.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import FactoryFlow from '$lib/components/FactoryFlow.svelte';
  import TagPill from '$lib/components/TagPill.svelte';

  let { data } = $props();

  const h = $derived($t.home);
  const book = $derived(bookHref($lang, $t.contact.mailSubject));
  const numLocale = $derived($lang === 'fr' ? 'fr-FR' : 'en-US');
  const [featured, ...older] = ARTICLES;
  const side = older.slice(0, 2);
  const ARTICLE = '/article/never-wrote-a-single-line-of-code-in-8-months/';
</script>

<Seo
  title="{SITE.name} · {h.seoTitle}"
  description={h.seoDescription}
  path={localePath('/', $lang)}
  alternates={alternates('/')}
/>

<section class="blueprint">
  <div class="container">
    <div class="hero">
      <div class="hero-copy">
        <h1 class="hero-title offer-title">{h.titleStart}<span class="accent-text">{h.titleAccent}</span></h1>
        <p class="hero-lede">{h.lede}</p>
        <div class="btn-row">
          <a class="btn btn-primary" href={book}>
            {$t.nav.book}
            <Icon name="arrow" size={16} stroke={2} />
          </a>
          <a class="btn btn-secondary" href="#offers">{h.secondaryBtn}</a>
        </div>
      </div>
    </div>
    <div class="hero-line">
      <FactoryFlow copy={h.factory} />
    </div>
  </div>
</section>

<section id="offers" class="section">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{h.offers.title}</h2>
      </div>
    </div>
    <div class="offers">
      {#each h.offers.items as offer (offer.verb)}
        <article class="offer tone-{offer.tone}">
          <h3 class="offer-verb">{offer.verb}</h3>
          <p class="offer-text">{offer.text}</p>
          <ul class="offer-points">
            {#each offer.points as point (point)}
              <li><Icon name="check" size={16} stroke={2} /><span>{point}</span></li>
            {/each}
          </ul>
          <p class="offer-format">{offer.format}</p>
        </article>
      {/each}
    </div>
    <div class="rate">
      <p class="rate-price"><strong>{h.offers.rate.amount}</strong><span>{h.offers.rate.label}</span></p>
      <p class="rate-text">{h.offers.rate.text}</p>
      <a class="btn btn-primary" href={book}>
        {$t.nav.book}
        <Icon name="arrow" size={16} stroke={2} />
      </a>
    </div>
  </div>
</section>

<section class="band">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{h.control.title}</h2>
      </div>
      <p class="section-lede">{h.control.lede}</p>
    </div>
    <ul class="principles">
      {#each h.control.items as item (item.title)}
        <li class="principle tone-{item.tone}">
          <span class="icon-tile"><Icon name={item.icon} size={22} stroke={1.6} /></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {#if item.link}<a class="principle-link" href="{base}/skills/">{item.link}</a>{/if}
        </li>
      {/each}
    </ul>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">{h.proof.title}</h2>
    </div>
    <dl class="stats proof-stats">
      {#if data.stars}
        <div class="stat tone-amber">
          <dt>{h.proof.stats.stars}</dt>
          <dd>{data.stars.toLocaleString(numLocale)}</dd>
        </div>
      {/if}
      <div class="stat">
        <dt>{h.proof.stats.users}</dt>
        <dd>30K+</dd>
      </div>
      <div class="stat tone-teal">
        <dt>{h.proof.stats.infra}</dt>
        <dd>−80%</dd>
      </div>
      <div class="stat">
        <dt>{h.proof.stats.training}</dt>
        <dd>4.7/5</dd>
      </div>
    </dl>
    <div class="proof-links">
      <a class="link-strong" href="{base}{ARTICLE}" lang="en">{h.proof.articleLink} →</a>
      <a class="link-strong" href="{base}{localePath('/about/', $lang)}">{h.proof.aboutLink} →</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{h.expertise.title}</h2>
      </div>
      <p class="section-lede">{h.expertise.lede}</p>
    </div>

    <h3 class="subhead">{h.expertise.openSourceTitle}</h3>
    <div class="feature-grid">
      <a class="feature-card card-hover" href="{base}/skills/">
        <div class="feature-card-top"><h4>{h.expertise.skills.name}</h4><span>{h.expertise.skills.license}</span></div>
        <span class="feature-card-big" style="color: var(--accent)">{data.skillCount} <span>{h.expertise.skills.unit}</span></span>
        <p>{h.expertise.skills.text}</p>
        {#if data.stars}<p class="feature-card-meta">{h.expertise.skills.stars(data.stars.toLocaleString(numLocale))}</p>{/if}
        <span class="principle-link">{h.expertise.skills.cta}</span>
      </a>
      {#each [{ ...h.expertise.rproc, href: SITE.projects.rproc }, { ...h.expertise.laya, href: SITE.projects.layaCandle }] as p (p.name)}
        <a class="feature-card card-hover" href={p.href} target="_blank" rel="noopener">
          <div class="feature-card-top"><h4>{p.name}</h4><span>{p.tag}</span></div>
          <p>{p.text}</p>
          <span class="principle-link">{p.cta}</span>
        </a>
      {/each}
    </div>

    <div class="subhead-row">
      <h3 class="subhead" lang={$lang === 'fr' ? 'en' : undefined}>{h.expertise.notesTitle}</h3>
      <a class="link-strong" href="{base}/articles/">{h.expertise.notesAll(ARTICLES.length)}</a>
    </div>
    <div class="notes" lang="en">
      {#if featured}
        <a class="note-featured card-hover" href="{base}/article/{featured.slug}/">
          <span class="note-title">{featured.title}</span>
          <span class="note-meta">
            <time datetime={featured.date}>{fmtDate(featured.date, 'en-US')}</time>
            <span>{featured.readTime} min read</span>
          </span>
          <span class="note-excerpt">{featured.excerpt}</span>
        </a>
      {/if}
      {#if side.length}
        <div class="note-side">
          {#each side as a (a.slug)}
            <a class="note-card card-hover" href="{base}/article/{a.slug}/">
              <span class="note-title">{a.title}</span>
              <span class="note-meta">
                <time datetime={a.date}>{fmtDate(a.date, 'en-US')}</time>
                <span>{a.readTime} min read</span>
              </span>
              <span class="tags">
                {#each a.tags as tag (tag)}<TagPill id={tag} />{/each}
              </span>
            </a>
          {/each}
        </div>
      {/if}
    </div>

    <p class="regie-note">{h.regie}</p>
  </div>
</section>

<section class="cta">
  <span class="cta-glyph" aria-hidden="true">§</span>
  <div class="container">
    <div class="cta-inner">
      <div class="cta-copy">
        <h2 class="section-title" style="max-width: 18ch">{h.cta.title}</h2>
        <p>{h.cta.text}</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-primary" href={book}>{$t.nav.book}</a>
        <a class="btn btn-secondary" href={SITE.maintainer.linkedin} target="_blank" rel="noopener">{h.cta.linkedin}</a>
      </div>
    </div>
  </div>
</section>
