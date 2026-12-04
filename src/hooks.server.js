// Fills the %lang% placeholder in app.html so prerendered pages carry the
// right <html lang>. French pages live under /fr/, everything else is English.
export const handle = ({ event, resolve }) => {
  const { pathname } = event.url;
  const lang = pathname === '/fr' || pathname.startsWith('/fr/') ? 'fr' : 'en';
  return resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) });
};
