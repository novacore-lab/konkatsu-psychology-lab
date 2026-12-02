/* No SDK or network request is created here. GA4 must be configured separately. */
(function () {
  'use strict';
  // Use only published internal paths when labeling A8 results.
  function readInternalEntry() {
    if (!document.referrer) return 'article';
    var referrer;
    var path;
    try {
      referrer = new URL(document.referrer);
      path = decodeURI(referrer.pathname);
    } catch (e) { return 'article'; }
    if (referrer.origin !== window.location.origin) return 'article';
    var paths = {
      '/konkatsu-psychology-lab/': 'home',
      '/konkatsu-psychology-lab/index.html': 'home',
      '/konkatsu-psychology-lab/shindan/': 'quiz',
      '/konkatsu-psychology-lab/shindan/index.html': 'quiz',
      '/konkatsu-psychology-lab/結婚相談所/kekkonsodanjo-shiryoseikyu-hikaku/': 'compare',
      '/konkatsu-psychology-lab/結婚相談所/kekkonsodanjo-shiryoseikyu-hikaku/index.html': 'compare',
      '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/': 'forties',
      '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/index.html': 'forties'
    };
    return paths[path] || 'article';
  }

  function labelFioreEntry(entry) {
    if (entry === 'article' || entry === 'compare') return;
    document.querySelectorAll('a[href*="&id3=marriagecompare&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!original.startsWith('https://px.a8.net/svt/ejp?')) return;
      link.setAttribute('href', original.replace('&id2=article&', '&id2=' + entry + '&'));
    });
  }

  function labelAkanekaiEntry(entry) {
    var trackingMaterial = {
      'https://px.a8.net/svt/ejp?a8mat=4BA7XB+6QX082+3GU6+5YJRM': 'akanekaitext',
      'https://px.a8.net/svt/ejp?a8mat=4BA7XB+6QX082+3GU6+61Z81': 'akanekaibanner'
    };
    if (entry === 'forties') entry = 'article';
    document.querySelectorAll('[data-affiliate-service="akanekai"][data-affiliate-placement="40plus-area"] a[href]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!Object.prototype.hasOwnProperty.call(trackingMaterial, original)) return;
      link.setAttribute('href', original + '&id1=web&id2=' + entry + '&id3=akanekai40plus&id4=' + trackingMaterial[original]);
    });
  }

  var entry = readInternalEntry();
  labelFioreEntry(entry);
  labelAkanekaiEntry(entry);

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
