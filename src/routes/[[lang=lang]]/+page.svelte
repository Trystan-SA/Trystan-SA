<script>
  // Home page, served in English at / and in French at /fr/.
  import { base } from '$app/paths';
  import { t, lang, alternates, localePath } from '$lib/i18n.js';
  import { SITE, LOGOS, orgSlug } from '$lib/site.js';
  import { bookHref } from '$lib/booking.js';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Missions from '$lib/components/Missions.svelte';
  import FactoryFlow from '$lib/components/FactoryFlow.svelte';
  import LaunchFlow from '$lib/components/LaunchFlow.svelte';
  import LegacyFlow from '$lib/components/LegacyFlow.svelte';
  import ClientLogos from '$lib/components/ClientLogos.svelte';

  let { data } = $props();

  const h = $derived($t.home);
  const book = $derived(bookHref($lang, $t.contact.mailSubject));
  const numLocale = $derived($lang === 'fr' ? 'fr-FR' : 'en-US');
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

<ClientLogos />

<section class="section">
  <div class="container">
    <div class="section-head">
      <div class="section-head-main">
        <h2 class="section-title">{h.usecases.title}</h2>
      </div>
    </div>
    <div class="usecases">
      <article class="usecase tone-accent">
        <div class="usecase-copy">
          <h3>{h.usecases.launch.title}</h3>
          <p>{h.usecases.launch.text}</p>
          <ol class="usecase-steps">
            {#each h.usecases.launch.steps as step (step)}<li>{step}</li>{/each}
          </ol>
        </div>
        <LaunchFlow copy={h.usecases.launch.fig} />
      </article>
      <div class="usecase-group">
        <article class="usecase usecase-flip tone-teal">
          <div class="usecase-copy">
            <h3>{h.usecases.legacy.title}</h3>
            <p>{h.usecases.legacy.text}</p>
            <ol class="usecase-steps">
              {#each h.usecases.legacy.steps as step (step)}<li>{step}</li>{/each}
            </ol>
          </div>
          <LegacyFlow copy={h.usecases.legacy.fig} />
        </article>
        <div class="usecase-stories tone-teal">
          <aside class="usecase-story">
            <h4>{h.usecases.legacy.industry.title}</h4>
            <p class="usecase-story-result"><strong>{h.usecases.legacy.industry.figure}</strong> <span>{h.usecases.legacy.industry.result}</span></p>
            <p>{h.usecases.legacy.industry.text}</p>
            <a class="link-strong" href="https://bun.com/blog/bun-in-rust" target="_blank" rel="noopener">{h.usecases.legacy.industry.link} ↗</a>
          </aside>
          <aside class="usecase-story">
            <h4>{h.usecases.legacy.story.title}</h4>
            <p class="usecase-story-result"><strong>{h.usecases.legacy.story.figure}</strong> <span>{h.usecases.legacy.story.result}</span></p>
            <p>{h.usecases.legacy.story.text}</p>
            <a class="link-strong" href="{base}{ARTICLE}">{h.usecases.legacy.story.link} →</a>
          </aside>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">{h.profile.title}</h2>
    </div>
    <div class="profile">
      <div class="profile-id">
        <img class="profile-photo" src="{base}/trystanx400.jpg" alt="" width="160" height="160" loading="lazy" decoding="async" />
        <h3 class="profile-name">{SITE.maintainer.name}</h3>
        <p class="profile-role">{h.profile.role}</p>
        <p>{h.profile.text}</p>
        <div class="maintainer-links">
          <a class="link-strong" href={SITE.maintainer.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="link-strong" href={SITE.maintainer.github} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
      <div>
      <Missions />
      <ol class="xp">
        {#each $t.about.experience.items as item (item.org)}
          <li class="xp-item">
            <div class="xp-head">
              <h3 class="xp-org">
                {#if LOGOS[item.org]}<img class="xp-logo" src="{base}/logos/{LOGOS[item.org]}" alt="" width="40" height="40" loading="lazy" decoding="async" />{/if}
                {item.org}
              </h3>
              <p class="xp-meta">{item.role} · {item.period}</p>
            </div>
            <p class="xp-text">{item.summary}</p>
            <a class="link-strong xp-more" href="{base}{localePath('/about/', $lang)}#{orgSlug(item.org)}">{$t.cases.link}<span class="sr-only"> : {item.org}</span> →</a>
          </li>
        {/each}
      </ol>
      </div>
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
      <p class="rate-price"><strong>{h.offers.work}</strong></p>
      <a class="btn btn-primary" href={book}>
        {$t.nav.book}
        <Icon name="arrow" size={16} stroke={2} />
      </a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title">{h.proof.title}</h2>
    </div>
    <dl class="stats proof-stats">
      {#if data.githubStars}
        <div class="stat tone-amber">
          <dt>{h.proof.stats.stars}</dt>
          <dd>{data.githubStars.toLocaleString(numLocale)}</dd>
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
      <a class="feature-card gh-card card-hover" href={SITE.projects.forgebox} target="_blank" rel="noopener">
        <div class="feature-card-top"><h4>{h.expertise.forgebox.name}</h4></div>
        <p>{h.expertise.forgebox.text}</p>
        <span class="principle-link">{h.expertise.forgebox.cta}</span>
      </a>
      <a class="feature-card gh-card card-hover" href="{base}/skills/">
        <div class="feature-card-top"><h4>{h.expertise.skills.name}</h4></div>
        <span class="feature-card-big" style="color: var(--accent)">{data.skillCount} <span>{h.expertise.skills.unit}</span></span>
        <p>{h.expertise.skills.text}</p>
        {#if data.stars}<p class="feature-card-meta">{h.expertise.skills.stars(data.stars.toLocaleString(numLocale))}</p>{/if}
        <span class="principle-link">{h.expertise.skills.cta}</span>
      </a>
    </div>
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
