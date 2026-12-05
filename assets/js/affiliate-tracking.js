/* No SDK or network request is created here. GA4 must be configured separately. */
(function () {
  'use strict';
  var pages = {
    '/konkatsu-psychology-lab/': 'home',
    '/konkatsu-psychology-lab/index.html': 'home',
    '/konkatsu-psychology-lab/shindan/': 'quiz',
    '/konkatsu-psychology-lab/shindan/index.html': 'quiz',
    '/konkatsu-psychology-lab/結婚相談所/マッチングアプリ/matching-app-vs-kekkonsodanjo/': 'appcompare',
    '/konkatsu-psychology-lab/結婚相談所/マッチングアプリ/matching-app-vs-kekkonsodanjo/index.html': 'appcompare',
    '/konkatsu-psychology-lab/属性特化型婚活/35sai-ijou-konkatsu/': '35plus',
    '/konkatsu-psychology-lab/属性特化型婚活/35sai-ijou-konkatsu/index.html': '35plus',
    '/konkatsu-psychology-lab/属性特化型婚活/otona-no-konkatsu-party-kuchikomi/': 'partyguide',
    '/konkatsu-psychology-lab/属性特化型婚活/otona-no-konkatsu-party-kuchikomi/index.html': 'partyguide',
    '/konkatsu-psychology-lab/bridalnet-plan-guide/': 'bridalnetplan',
    '/konkatsu-psychology-lab/bridalnet-plan-guide/index.html': 'bridalnetplan',
    '/konkatsu-psychology-lab/結婚相談所/kekkonsodanjo-shiryoseikyu-hikaku/': 'compare',
    '/konkatsu-psychology-lab/結婚相談所/kekkonsodanjo-shiryoseikyu-hikaku/index.html': 'compare',
    '/konkatsu-psychology-lab/結婚相談所/partner-agent-kuchikomi-hyouban/': 'partnerguide',
    '/konkatsu-psychology-lab/結婚相談所/partner-agent-kuchikomi-hyouban/index.html': 'partnerguide',
    '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/': 'forties',
    '/konkatsu-psychology-lab/結婚相談所/40dai-konkatsu-kekkonsodanjo/index.html': 'forties'
  };

  function pageName(url) {
    var path;
    try {
      var parsed = new URL(url, window.location.href);
      if (parsed.origin !== window.location.origin) return 'article';
      path = decodeURI(parsed.pathname);
    } catch (e) { return 'article'; }
    return pages[path] || 'article';
  }

  function isGuide(page) {
    return page === 'compare' || page === 'forties';
  }

  function isStartingPage(page) {
    return page === 'home' || page === 'quiz' || page === 'appcompare';
  }

  function isAkanekaiComparisonLink(target) {
    if (document.referrer || pageName(target.href) !== 'forties' || target.hash !== '#akanekai-request-flow') return false;
    var entries = target.searchParams.getAll('entry');
    return entries.length === 1 && entries[0] === 'compare';
  }

  function startingPage(previous) {
    if (isStartingPage(previous)) return previous;
    var target = new URL(window.location.href);
    var current = pageName(target.href);
    // Fixed labels on internal guide links survive when the browser omits its referrer.
    if (!document.referrer && (isGuide(current) || current === 'appcompare' || current === 'partnerguide')) {
      var entries = target.searchParams.getAll('entry');
      if (entries.length === 1 && entries[0] === 'quiz') return 'quiz';
      if (current === 'partnerguide' && entries.length === 1 && entries[0] === 'home') return 'home';
      if (current === 'compare' && target.hash === '#consultation-options' && entries.length === 1 &&
          (entries[0] === 'home' || entries[0] === 'appcompare')) return entries[0];
    }
    if (!isGuide(previous) && !isAkanekaiComparisonLink(target)) return '';
    var routes = target.searchParams.getAll('via');
    return routes.length === 1 && isStartingPage(routes[0]) ? routes[0] : '';
  }

  // Keep the starting page when readers go from one comparison guide to the other.
  // Only the fixed page labels are carried. Diagnostic answers are never used here.
  function carryStartingPage(start) {
    var current = pageName(window.location.href);
    if (!start || !isGuide(current)) return;
    document.querySelectorAll('a[href]').forEach(function (link) {
      var target;
      try { target = new URL(link.getAttribute('href'), window.location.href); } catch (e) { return; }
      var next = pageName(target.href);
      if (!isGuide(next) || next === current) return;
      target.searchParams.set('via', start);
      link.setAttribute('href', target.pathname + target.search + target.hash);
    });
  }

  function labelFioreEntry(entry, start) {
    var current = new URL(window.location.href);
    var entries = current.searchParams.getAll('entry');
    if (!document.referrer && (start === 'home' || start === 'appcompare')) entry = start;
    if (!document.referrer && start === 'quiz' && pageName(current.href) === 'compare' &&
        ['#fiore-consultation', '#fiore-materials', '#fiore-twenties'].indexOf(current.hash) !== -1) {
      entry = 'quiz';
    }
    if (!document.referrer && pageName(current.href) === 'compare' &&
        (current.hash === '#fiore-materials' || current.hash === '#fiore-consultation') &&
        entries.length === 1 && entries[0] === '35plus') {
      entry = '35plus';
    }
    if ((!document.referrer || entry === 'forties') && pageName(current.href) === 'compare' &&
        current.hash === '#fiore-consultation' && entries.length === 1 &&
        (entries[0] === 'forties' || entries[0] === 'fortieswest')) {
      entry = entries[0];
    }
    if (!start && (entry === 'article' || entry === 'compare')) return;
    var routes = current.searchParams.getAll('route');
    if (start === 'quiz' && pageName(current.href) === 'compare' &&
        current.hash === '#fiore-consultation' && routes.length === 1 && routes[0] === 'zoom') {
      entry = 'quizzoom';
    }
    document.querySelectorAll('a[href*="&id3=marriagecompare&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!original.startsWith('https://px.a8.net/svt/ejp?')) return;
      var tagged = entry === 'compare' ? original : original.replace('&id2=article&', '&id2=' + entry + '&');
      link.setAttribute('href', tagged + (start ? '&id5=' + start : ''));
    });
  }

  function labelAkanekaiEntry(entry, start) {
    var trackingMaterial = {
      'https://px.a8.net/svt/ejp?a8mat=4BA7XB+6QX082+3GU6+5YJRM': 'akanekaitext',
      'https://px.a8.net/svt/ejp?a8mat=4BA7XB+6QX082+3GU6+61Z81': 'akanekaibanner'
    };
    if (entry === 'forties') entry = 'article';
    var current = new URL(window.location.href);
    if (isAkanekaiComparisonLink(current)) {
      entry = 'compare';
    } else if (start === 'quiz' && (entry === 'quiz' || !document.referrer) &&
        pageName(current.href) === 'forties' && current.hash === '#akanekai-request-flow') {
      entry = 'quizdocs';
    }
    document.querySelectorAll('[data-affiliate-service="akanekai"][data-affiliate-placement="40plus-area"] a[href]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!Object.prototype.hasOwnProperty.call(trackingMaterial, original)) return;
      link.setAttribute('href', original + '&id1=web&id2=' + entry + '&id3=akanekai40plus&id4=' + trackingMaterial[original] + (start ? '&id5=' + start : ''));
    });
  }

  function labelRitomariEntry(entry) {
    if (entry !== 'quiz' || pageName(window.location.href) !== 'appcompare') return;
    document.querySelectorAll('a[href*="&id1=appcompare&id2=ritomari&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!/^https:\/\/t\.afi-b\.com\/visit\.php\?a=[\w-]+&p=[\w-]+&id1=appcompare&id2=ritomari&id3=(text|banner)$/.test(original)) return;
      link.setAttribute('href', original + '&id4=quiz');
    });
  }

  function labelPartnerEqEntry(start) {
    if ((start !== 'quiz' && start !== 'home') || pageName(window.location.href) !== 'partnerguide') return;
    document.querySelectorAll('a[href*="&id1=partnerguide&id2=partnereq&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      var material = /^https:\/\/t\.afi-b\.com\/visit\.php\?a=(u3989s-r82993g|u3989s-v829908)&p=i990685A&id1=partnerguide&id2=partnereq&id3=(text|banner)$/.exec(original);
      if (!material || (material[1] === 'u3989s-r82993g' ? 'text' : 'banner') !== material[2]) return;
      link.setAttribute('href', original + '&id4=' + start);
    });
  }

  function labelBridalnetEntry(previous) {
    if (pageName(window.location.href) !== 'bridalnetplan') return;
    var entry = previous;
    if (!document.referrer) {
      var current = new URL(window.location.href);
      var entries = current.searchParams.getAll('entry');
      if (entries.length === 1 && (entries[0] !== 'quiz' || current.hash === '#bridalnet-registration')) entry = entries[0];
    }
    if (entry !== 'appcompare' && entry !== '35plus' && entry !== 'quiz') return;
    document.querySelectorAll('[data-affiliate-service="bridalnet"][data-affiliate-placement="plan-guide"] a[href]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!/^https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=4BA7XB\+6P4PEQ\+FOG\+(?:62MDE&id1=web&id2=article&id3=bridalnetplan&id4=text|6PJZL&id1=web&id2=article&id3=bridalnetplan&id4=banner)$/.test(original)) return;
      link.setAttribute('href', original.replace('&id2=article&', '&id2=' + entry + '&'));
    });
  }

  function arrivedFromX() {
    var referrer;
    try { referrer = new URL(document.referrer); } catch (e) { /* The referrer can be unavailable. */ }
    var xOrigins = ['https://t.co', 'https://x.com', 'https://www.x.com', 'https://twitter.com', 'https://www.twitter.com', 'https://mobile.twitter.com'];
    var current = new URL(window.location.href);
    var shareTags = { utm_source: 'x', utm_medium: 'social', utm_campaign: 'shindan_share' };
    var fromQuizShare = !document.referrer && pageName(current.href) === 'quiz' && Object.keys(shareTags).every(function (key) {
      var values = current.searchParams.getAll(key);
      return values.length === 1 && values[0] === shareTags[key];
    });
    var fromX = fromQuizShare || Boolean(referrer && xOrigins.indexOf(referrer.origin) !== -1);
    var internal = referrer && referrer.origin === window.location.origin && referrer.pathname.startsWith('/konkatsu-psychology-lab/');
    var key = 'konkatsu-x-arrival-expires';
    var now = Date.now();
    try {
      var storage = window.sessionStorage;
      if (fromX) storage.setItem(key, String(now + 30 * 60 * 1000));
      else if (internal && Number(storage.getItem(key)) > now) return true;
      else storage.removeItem(key);
    } catch (e) { /* A visible X referrer is sufficient for the current page. */ }
    return fromX;
  }

  function labelPartyEntry(entry) {
    if (pageName(window.location.href) !== 'partyguide') return;
    if (!document.referrer) {
      var target = new URL(window.location.href);
      var entries = target.searchParams.getAll('entry');
      if (target.hash === '#party-booking' && entries.length === 1) entry = entries[0];
    }
    if (entry !== 'quiz' && entry !== '35plus') return;
    document.querySelectorAll('a[href*="&id3=partyguide&"]').forEach(function (link) {
      var original = link.getAttribute('href');
      if (!/^https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=4BA7XB\+6M5JDU\+FOG\+(?:3H5J2Q&id1=web&id2=article&id3=partyguide&id4=text|3HB3OX&id1=web&id2=article&id3=partyguide&id4=banner)$/.test(original)) return;
      link.setAttribute('href', original.replace('&id2=article&', '&id2=' + entry + '&'));
    });
  }

  var fromX = arrivedFromX();
  function labelA8XSource() {
    if (!fromX) return;
    document.querySelectorAll('a[href*="&id1=web&"][href*="&id3="]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!/^https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=[a-z0-9+]+&id1=web&id2=[a-z0-9]+&id3=(?:marriagecompare|akanekai40plus|bridalnetplan|partyguide|fiorequiz)(?:&|$)/i.test(href)) return;
      link.setAttribute('href', href.replace('&id1=web&', '&id1=x&'));
    });
  }

  var entry = document.referrer ? pageName(document.referrer) : 'article';
  var start = startingPage(entry);
  labelFioreEntry(entry, start);
  labelAkanekaiEntry(entry, start);
  labelRitomariEntry(!document.referrer && start === 'quiz' ? start : entry);
  labelPartnerEqEntry(start);
  labelBridalnetEntry(entry);
  labelPartyEntry(entry);
  labelA8XSource();
  document.addEventListener('shindan_result_ready', labelA8XSource);
  carryStartingPage(start);

  var officialConsultationUrls = {
    fiore: 'https://ssl.total-marriage.com/reservation/',
    cnet: 'https://1122.yokohama/contact-form/',
    akanekai: 'https://www.akanekai.co.jp/reserve/'
  };

  function record(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (typeof window.gtag !== 'function') return;
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    var url;
    try { url = new URL(link.href, window.location.href); } catch (e) { return; }
    var officialService = link.getAttribute('data-official-consultation');
    if (officialService && url.href === officialConsultationUrls[officialService]) {
      window.gtag('event', 'official_consultation_open', {
        consultation_service: officialService,
        article_path: window.location.pathname,
        transport_type: 'beacon'
      });
      return;
    }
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
    window.gtag('event', 'affiliate_click', payload);
  }
  document.addEventListener('click', record);
  document.addEventListener('auxclick', record);
})();
