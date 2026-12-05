document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-show-before]').forEach(function (notice) {
    var cutoff = Date.parse(notice.getAttribute('data-show-before'));
    if (Number.isFinite(cutoff) && Date.now() >= cutoff) notice.hidden = true;
  });

  /* ---- Mobile navigation toggle ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Wrap tables so they scroll horizontally on mobile ---- */
  document.querySelectorAll('.post-content table').forEach(function (table) {
    var wrapper = document.createElement('div');
    wrapper.className = 'table-scroll';
    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);
  });

  /* ---- Auto-generated table of contents for long articles ---- */
  var content = document.querySelector('.post-content');
  if (content) {
    var headings = content.querySelectorAll('h2');
    if (headings.length >= 2) {
      var tocList = document.createElement('ol');
      tocList.className = 'toc-list';
      headings.forEach(function (h, i) {
        var id = h.id || 'section-' + (i + 1);
        h.id = id;
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + id;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
      });
      var toc = document.createElement('nav');
      toc.className = 'toc';
      toc.setAttribute('aria-label', '目次');
      var tocTitle = document.createElement('p');
      tocTitle.className = 'toc-title';
      tocTitle.textContent = '目次';
      toc.appendChild(tocTitle);
      toc.appendChild(tocList);
      content.parentNode.insertBefore(toc, content);
    }
  }

  /* ---- Back-to-top button ---- */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('is-visible');
      } else {
        backToTop.classList.remove('is-visible');
      }
    }, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Floating shindan CTA (appears after scrolling, dismissible) ---- */
  var floating = document.getElementById('floating-shindan');
  var cameFromQuiz = new URLSearchParams(window.location.search).get('entry') === 'quiz';
  if (floating && !cameFromQuiz) {
    var dismissed = false;
    try { dismissed = sessionStorage.getItem('shindanCtaClosed') === '1'; } catch (e) {}
    if (!dismissed) {
      floating.hidden = false;
      var updateFloating = function () {
        var show = window.scrollY > 600;
        floating.classList.toggle('is-visible', show);
        document.body.classList.toggle('has-floating-shindan', show);
      };
      window.addEventListener('scroll', updateFloating, { passive: true });
      updateFloating();
      var closeBtn = floating.querySelector('.floating-shindan-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          floating.classList.remove('is-visible');
          document.body.classList.remove('has-floating-shindan');
          floating.hidden = true;
          try { sessionStorage.setItem('shindanCtaClosed', '1'); } catch (e) {}
        });
      }
    }
  }

  /* Keep keyboard focus clear of the fixed controls at the bottom. */
  var bottomControls = [floating, backToTop].filter(Boolean);
  document.addEventListener('focusin', function (event) {
    var target = event.target;
    if (!target.matches('main :focus-visible, .site-footer :focus-visible')) return;

    function keepFocusVisible() {
      if (document.activeElement !== target) return;
      var bounds = target.getBoundingClientRect();
      var clearBottom = window.innerHeight;
      bottomControls.forEach(function (control) {
        if (!control.classList.contains('is-visible')) return;
        var rect = control.getBoundingClientRect();
        // Use the final position even while the control is sliding into view.
        if (bounds.right > rect.left && bounds.left < rect.right) {
          var top = window.innerHeight - parseFloat(window.getComputedStyle(control).bottom) - rect.height;
          clearBottom = Math.min(clearBottom, top - 8);
        }
      });
      if (clearBottom < window.innerHeight && bounds.bottom > clearBottom) {
        window.scrollBy({ top: bounds.bottom - clearBottom, behavior: 'instant' });
      }
    }

    window.requestAnimationFrame(function () {
      keepFocusVisible();
      // Scrolling may bring the diagnosis banner into view on the next frame.
      window.requestAnimationFrame(keepFocusVisible);
    });
  });

  /* ---- Header shadow on scroll ---- */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Reveal-on-scroll for cards and sections ---- */
  var revealTargets = document.querySelectorAll(
    '.post-list li, .quick-nav-card, .lifestyle-grid > *, .closing-cta .wrap > *, .hero-badge'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          setTimeout(function () { el.classList.add('is-visible'); }, (i % 6) * 60);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  }

  /* ---- Subtle hero parallax (background drifts slower than scroll) ---- */
  if (!reduceMotion) {
    var parallaxLayers = document.querySelectorAll('.hero-bg');
    if (parallaxLayers.length) {
      var ticking = false;
      var applyParallax = function () {
        parallaxLayers.forEach(function (layer) {
          var rect = layer.parentElement.getBoundingClientRect();
          var offset = rect.top * 0.12;
          layer.style.transform = 'translateY(' + offset + 'px)';
        });
        ticking = false;
      };
      window.addEventListener('scroll', function () {
        if (!ticking) {
          window.requestAnimationFrame(applyParallax);
          ticking = true;
        }
      }, { passive: true });
      applyParallax();
    }
  }
});
