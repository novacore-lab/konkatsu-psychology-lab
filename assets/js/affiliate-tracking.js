/* No SDK or network request is created here. GA4 must be configured separately. */
(function () {
  'use strict';
  // Attribute only known site entries, keeping the issued material and its beacons intact.
  function labelFioreEntry() {
    if (!document.referrer) return;
    var referrer;
    var path;
    try {
      referrer = new URL(document.referrer);
      path = decodeURI(referrer.pathname);
    } catch (e) { return; }
    if (referrer.origin !== window.location.origin) return;
    var paths = {
      '/konkatsu-psychology-lab/': 'home',
      '/konkatsu-psychology-lab/index.html': 'home',
      '/konkatsu-psychology-lab/shindan/': 'quiz',
      '/konkatsu-psychology-lab/shindan/index.html': 'quiz',
      '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/': 'forties',
      '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/index.html': 'forties'
    };
    var entry = paths[path];
    if (!entry) return;
    document.querySelectorAll('a[href*="&id3=marriagecompare&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!original.startsWith('https://px.a8.net/svt/ejp?')) return;
      link.setAttribute('href', original.replace('&id2=article&', '&id2=' + entry + '&'));
    });
  }
  labelFioreEntry();

  function record(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    var providers = { 'px.a8.net': 'a8', 'www.rentracks.jp': 'rentracks', 'track.affiliate-b.com': 'afb', 't.afi-b.com': 'afb' };
    var provider = providers[url.hostname];
    if (!provider) return;
    var box = link.closest('[data-affiliate-service], .aff-cta, .aff-cta-mini');
    var name = box && box.querySelector('.aff-cta-name, .aff-cta-mini-name');
    var payload = {
      affiliate_network: provider,
      affiliate_service: box && box.getAttribute('data-affiliate-service') || (name ? name.textContent.trim().slice(0,80) : 'other'),
      affiliate_program: box && box.getAttribute('data-affiliate-program') || '',
      cta_placement: box && box.getAttribute('data-affiliate-placement') || (link.querySelector('img') ? 'banner' : 'text'),
      article_path: window.location.pathname,
      transport_type: 'beacon'
    };
    // URL queries, form inputs and diagnostic answers are deliberately excluded.
    if (typeof window.gtag === 'function') window.gtag('event', 'affiliate_click', payload);
  }
  document.addEventListener('click', record);
  document.addEventListener('auxclick', record);
})();
