// "Book 30 minutes" buttons. They link to a Cal.com event type, and the layout
// opens it in a popup over the page (see `openBooking`); the link itself still
// works without JavaScript or in a new tab. A language without an event type
// would fall back to an email with a subject line.
import { mailto } from './site.js';

/** Cal.com event type per language, as "user/event". Both share one for now. */
const CAL_LINKS = {
  en: 'trystan-sarrade-yo13wh/30min-en',
  fr: 'trystan-sarrade-yo13wh/30min-en'
};
const CAL_URL = 'https://cal.com/';
const NAMESPACE = 'booking';

/** Where a booking button points to in a language. */
export const bookHref = (lang, mailSubject) => (CAL_LINKS[lang] ? CAL_URL + CAL_LINKS[lang] : mailto(mailSubject));

/** The Cal.com event type behind a booking href, or null for the email fallback. */
export const calLinkOf = (href) => (href?.startsWith(CAL_URL) ? href.slice(CAL_URL.length) : null);

// Cal.com's embed loader, unminified: `Cal(...)` queues calls and loads
// embed.js on first use, so visitors who never book never download it.
function loadCal() {
  if (window.Cal) return;
  const push = (api, args) => api.q.push(args);
  window.Cal = function () {
    const cal = window.Cal;
    const args = arguments;
    if (!cal.loaded) {
      cal.ns = {};
      cal.q = cal.q || [];
      document.head.appendChild(document.createElement('script')).src = 'https://app.cal.com/embed/embed.js';
      cal.loaded = true;
    }
    if (args[0] === 'init') {
      const api = function () {
        push(api, arguments);
      };
      const namespace = args[1];
      api.q = api.q || [];
      if (typeof namespace === 'string') {
        cal.ns[namespace] = cal.ns[namespace] || api;
        push(cal.ns[namespace], args);
        push(cal, ['initNamespace', namespace]);
      } else push(cal, args);
      return;
    }
    push(cal, args);
  };
  window.Cal('init', NAMESPACE, { origin: 'https://app.cal.com' });
  window.Cal.ns[NAMESPACE]('ui', { hideEventTypeDetails: false, layout: 'month_view' });
}

/** Open the calendar of an event type in a popup over the page. */
export function openBooking(calLink) {
  loadCal();
  window.Cal.ns[NAMESPACE]('modal', { calLink, config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true' } });
}
