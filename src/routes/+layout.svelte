<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import Icon from '$lib/components/Icon.svelte';
  import { t, lang, localePath, logicalPath } from '$lib/i18n.js';
  import { SITE } from '$lib/site.js';
  import { bookHref, calLinkOf, openBooking } from '$lib/booking.js';

  let { children, data } = $props();
  let menuOpen = $state(false);

  const path = $derived($page.url.pathname);
  const home = $derived(localePath('/', $lang));
  const aboutHref = $derived(localePath('/about/', $lang));
  // `match` lists the path prefixes that light a link up. `en` marks links
  // to the English-only handbook.
  const nav = $derived([
    { href: `${home}#offers`, label: $t.nav.offers, match: [] },
    { href: '/skills/', label: $t.nav.skills, match: ['/skills'], en: true },
    { href: '/articles/', label: $t.nav.articles, match: ['/articles', '/article', '/guide'], en: true },
    { href: aboutHref, label: $t.nav.about, match: ['/about', '/fr/about'] }
  ]);
  const isActive = (item) => item.match.some((m) => path.startsWith(m));
  // The language switch goes to the same page in the other language, or to
  // the other home page from English-only pages.
  const switchTo = $derived(logicalPath($page.url.pathname) ?? '/');
  const langs = $derived([
    { id: 'en', label: 'EN', href: localePath(switchTo, 'en') },
    { id: 'fr', label: 'FR', href: localePath(switchTo, 'fr') }
  ]);
  const numLocale = $derived($lang === 'fr' ? 'fr-FR' : 'en-US');
  const book = $derived(bookHref($lang, $t.contact.mailSubject));
  // Booking links open the calendar in a popup; a modified click (new tab) is left alone.
  const onBookClick = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const calLink = calLinkOf(event.target.closest?.('a')?.getAttribute('href'));
    if (!calLink) return;
    event.preventDefault();
    openBooking(calLink);
  };
  // The CTA band on the home page, and the feature-folder band on /skills/,
  // sit right above the footer.
  const flushFooter = $derived(path === '/' || path === '/fr/' || path === '/skills/');

  onMount(() => {
    if (!import.meta.env.PROD) return;
    // Defer GA4 until the browser is idle so it doesn't fight critical
    // resources for main-thread time or get flagged by Lighthouse for unused
    // JS within the LCP/FCP window.
    const loadGA = () => {
      if (window.__gaLoaded) return;
      window.__gaLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', 'G-523N92F8SN');
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=G-523N92F8SN';
      document.head.appendChild(s);
    };
    if ('requestIdleCallback' in window) {
      requestIdleCallback(loadGA, { timeout: 4000 });
    } else {
      setTimeout(loadGA, 2500);
    }
  });

  $effect(() => {
    // Close the mobile menu on navigation.
    $page.url.pathname;
    menuOpen = false;
  });
</script>

{#snippet socials()}
  <span class="socials">
    <a href={SITE.maintainer.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><Icon name="linkedin" size={15} /></a>
    <a href={SITE.maintainer.github} target="_blank" rel="noopener" aria-label={data.githubStars ? `GitHub, ${data.githubStars.toLocaleString(numLocale)} stars` : 'GitHub'}>
      <Icon name="github" size={15} />
      {#if data.githubStars}<span class="socials-stars"><Icon name="star" size={11} stroke={1.8} />{data.githubStars.toLocaleString(numLocale)}</span>{/if}
    </a>
  </span>
{/snippet}

<svelte:document onclick={onBookClick} />

<div class="shell">
  <div class="site-head">
  <div class="utilbar">
    <div class="container utilbar-inner">
      <span class="available">{$t.nav.available}</span>
      {@render socials()}
      {@render langSwitch()}
    </div>
  </div>
  <header class="topnav">
    <div class="container">
      <div class="topnav-inner">
        <a class="brand" href="{base}{home}">
          <span class="brand-text">
            <span class="brand-name">{SITE.name}</span>
            <span class="brand-tag">{$t.brand.tagline}</span>
          </span>
        </a>
        <nav class="nav" aria-label="Main">
          {#each nav as item (item.href)}
            <a class="nav-link {isActive(item) ? 'is-active' : ''}" href="{base}{item.href}" lang={item.en && $lang === 'fr' ? 'en' : undefined} aria-current={isActive(item) ? 'page' : undefined}>{item.label}</a>
          {/each}
          <a class="btn btn-primary nav-cta" href={book}>{$t.nav.book}</a>
        </nav>
        <button
          class="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onclick={() => (menuOpen = !menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
          {$t.nav.menu}
        </button>
      </div>
      <nav id="mobile-menu" class="nav-mobile {menuOpen ? 'is-open' : ''}" aria-label="Main">
        {#each nav as item (item.href)}
          <a href="{base}{item.href}" lang={item.en && $lang === 'fr' ? 'en' : undefined} class={isActive(item) ? 'is-active' : ''}>{item.label}</a>
        {/each}
        <div class="nav-mobile-foot">
          <a class="btn btn-primary nav-cta" href={book}>{$t.nav.book}</a>
        </div>
      </nav>
    </div>
  </header>
  </div>

  <main class="shell-main">
    {@render children()}
  </main>

  <footer class="footer {flushFooter ? 'is-flush' : ''}">
    <div class="container">
      <div class="footer-top">
        <p class="footer-tagline">{$t.footer.tagline}</p>
        <div class="footer-cols">
          <nav class="footer-col" aria-label={$t.footer.siteLabel}>
            <p class="footer-col-title">{$t.footer.siteLabel}</p>
            <a href="{base}{nav[0].href}">{nav[0].label}</a>
            <a href="{base}{aboutHref}">{$t.nav.about}</a>
          </nav>
          <nav class="footer-col" aria-label={$t.footer.handbookLabel}>
            <p class="footer-col-title">{$t.footer.handbookLabel}</p>
            <a href="{base}/skills/" lang="en">{$t.nav.skills}</a>
            <a href="{base}/articles/" lang="en">{$t.nav.articles}</a>
            <a href={SITE.repo.url} target="_blank" rel="noopener" lang="en">{$t.footer.repo}</a>
          </nav>
          <nav class="footer-col" aria-label={$t.footer.contactLabel}>
            <p class="footer-col-title">{$t.footer.contactLabel}</p>
            <a href="mailto:{SITE.maintainer.email}">{$t.footer.email}</a>
            <a href={SITE.maintainer.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
            <a href={SITE.maintainer.github} target="_blank" rel="noopener">GitHub ↗</a>
          </nav>
        </div>
      </div>
      <p class="footer-copy">© 2026 {SITE.name}. {$t.footer.licenses}</p>
      <p class="footer-wordmark" aria-hidden="true">{SITE.name}</p>
    </div>
  </footer>
</div>

{#snippet langSwitch()}
  <span class="lang-switch" role="group" aria-label={$t.nav.langLabel}>
    {#each langs as l (l.id)}
      <a href="{base}{l.href}" lang={l.id} hreflang={l.id} class={$lang === l.id ? 'is-current' : ''} aria-current={$lang === l.id ? 'true' : undefined}>{l.label}</a>
    {/each}
  </span>
{/snippet}
