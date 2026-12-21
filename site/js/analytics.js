// Visitor analytics (Umami Cloud, cookie-free) plus a count of contact taps. Loaded on the homepage and blog.
(function () {
  // Website ID from cloud.umami.is > Settings > Websites. It is public.
  const UMAMI_ID = '42660ac2-28de-487e-a267-1aa07eeef51e';

  // Which tap this link is, or null for links we don't count.
  const eventFor = (href) =>
    /^https:\/\/wa\.me\//.test(href) ? 'whatsapp'
      : href.startsWith('mailto:') ? 'email'
      : href.startsWith('tel:') ? 'call'
      : /resume\.pdf$/i.test(href) ? 'resume-download'
      : null;

  // Under Node (tests/analytics.test.js) there is no page.
  if (typeof document === 'undefined') { module.exports = eventFor; return; }
  if (!/(^|\.)manishagrawal\.com\.np$/.test(location.hostname)) return;

  const sc = document.createElement('script');
  // Script comes through our own domain (vercel.json rewrite); events go straight to Umami so the country is right.
  window.umamiConfig = { websiteId: UMAMI_ID, hostUrl: 'https://gateway.umami.is', excludeHash: true };
  sc.src = '/stats/script.js';
  document.head.appendChild(sc);

  document.addEventListener('click', (e) => {
    if (!window.umami) return;
    const el = e.target.closest('a[href], .ai-fab, [data-copy]');
    if (!el) return;
    const name = el.matches('.ai-fab') ? 'chat-open' : el.matches('[data-copy]') ? 'email-copy' : eventFor(el.href);
    if (name) window.umami.track(name, { place: el.closest('[id]')?.id || 'page' });
  }, true);
})();
