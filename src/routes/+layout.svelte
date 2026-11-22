<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { base } from '$app/paths';
  import GithubStarsBadge from '$lib/components/GithubStarsBadge.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { t } from '$lib/i18n.js';
  import { SITE } from '$lib/site.js';

  let { children } = $props();
  let menuOpen = $state(false);

  // `match` lists the path prefixes that light a link up.
  const nav = $derived([
    { href: '/skills/', label: $t.nav.skills, match: ['/skills'] },
    { href: '/#principles', label: $t.nav.principles, match: [] },
    { href: '/articles/', label: $t.nav.articles, match: ['/articles', '/article', '/guide'] },
    { href: '/about/', label: $t.nav.about, match: ['/about'] }
  ]);
  const isActive = (item) => item.match.some((m) => $page.url.pathname.startsWith(m));
  // The CTA band on the home page sits right above the footer.
  const flushFooter = $derived($page.url.pathname === '/' || $page.url.pathname === '');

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

<div class="shell">
  <header class="topnav">
    <div class="container">
      <div class="topnav-inner">
        <a class="brand" href="{base}/">
          <span class="brand-text">
            <span class="brand-name">{SITE.name}</span>
            <span class="brand-tag">{$t.brand.tagline}</span>
          </span>
        </a>
        <nav class="nav" aria-label="Main">
          {#each nav as item (item.href)}
            <a class="nav-link {isActive(item) ? 'is-active' : ''}" href="{base}{item.href}" aria-current={isActive(item) ? 'page' : undefined}>{item.label}</a>
          {/each}
          <GithubStarsBadge repo={SITE.repo.slug} />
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
          <a href="{base}{item.href}" class={isActive(item) ? 'is-active' : ''}>{item.label}</a>
        {/each}
        <GithubStarsBadge repo={SITE.repo.slug} />
      </nav>
    </div>
  </header>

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
            {#each nav as item (item.href)}
              <a href="{base}{item.href}">{item.label}</a>
            {/each}
          </nav>
          <nav class="footer-col" aria-label={$t.footer.projectLabel}>
            <p class="footer-col-title">{$t.footer.projectLabel}</p>
            <a href={SITE.repo.url} target="_blank" rel="noopener">{$t.footer.github}</a>
            <a href="{SITE.repo.url}/issues" target="_blank" rel="noopener">{$t.footer.issues}</a>
            <a href="mailto:{SITE.maintainer.email}">{$t.footer.contact}</a>
          </nav>
        </div>
      </div>
      <p class="footer-copy">
        © 2026 {SITE.name}. {$t.footer.maintainedBy} <a href="{base}/about/#maintainer">{SITE.maintainer.name}</a>.
      </p>
      <p class="footer-wordmark" aria-hidden="true">Product Engineering</p>
    </div>
  </footer>
</div>
