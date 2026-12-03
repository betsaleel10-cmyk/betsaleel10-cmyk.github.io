/* Portfolio Boris LATH — comportements (menu, filtres, copie, apparitions).
   Le site reste entièrement lisible sans JavaScript. */
(function () {
  'use strict';

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav-principale');
  if (toggle && nav) {
    var label = toggle.querySelector('.visually-hidden');
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (label) label.textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Filtres par outil ---------- */
  var filterButtons = document.querySelectorAll('.filter');
  var cards = document.querySelectorAll('.card[data-tools]');
  var status = document.querySelector('.filter-status');
  var empty = document.querySelector('.filter-empty');
  // Outils présentés dans les projets phares (pas dans les cartes)
  var featuredFor = {
    powerbi: { name: 'Banque Awalé CI', href: '#projet-banque-awale', tool: 'Power BI' },
    excel: { name: 'TelcoCI', href: '#projet-telcoci', tool: 'Excel' }
  };

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      var shown = 0;
      cards.forEach(function (card) {
        var tools = card.getAttribute('data-tools').split(' ');
        var match = filter === 'all' || tools.indexOf(filter) !== -1;
        card.hidden = !match;
        if (match) {
          shown += 1;
          card.classList.add('is-visible');
        }
      });

      if (empty) {
        var featured = featuredFor[filter];
        if (shown === 0 && featured) {
          empty.innerHTML = 'Le projet ' + featured.tool + ' est présenté en grand format plus haut : <a href="' +
            featured.href + '">voir ' + featured.name + '</a>.';
          empty.hidden = false;
        } else {
          empty.hidden = true;
          empty.textContent = '';
        }
      }
      if (status) {
        status.textContent = shown + (shown > 1 ? ' projets affichés' : ' projet affiché');
      }
    });
  });

  /* ---------- Copier téléphone / e-mail ---------- */
  var copyStatus = document.querySelector('.copy-status');

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function selectValue(btn) {
    var value = btn.closest('.contact-card').querySelector('.contact-value');
    if (!value || !window.getSelection) return;
    var range = document.createRange();
    range.selectNodeContents(value);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function showResult(btn, ok) {
    var labelEl = btn.querySelector('.copy-label');
    var useEl = btn.querySelector('use');
    var original = 'Copier';
    if (ok) {
      labelEl.textContent = 'Copié';
      if (useEl) useEl.setAttribute('href', '#i-check');
      btn.classList.add('is-copied');
      if (copyStatus) copyStatus.textContent = 'Copié dans le presse-papiers : ' + btn.getAttribute('data-copy');
    } else {
      selectValue(btn);
      labelEl.textContent = 'Sélectionné : faites Ctrl+C';
      if (copyStatus) copyStatus.textContent = 'Copie automatique impossible. Le texte est sélectionné, copiez-le avec Ctrl+C ou Cmd+C.';
    }
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      labelEl.textContent = original;
      if (useEl) useEl.setAttribute('href', '#i-copy');
      btn.classList.remove('is-copied');
    }, 2500);
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { showResult(btn, true); },
          function () { showResult(btn, fallbackCopy(text)); }
        );
      } else {
        showResult(btn, fallbackCopy(text));
      }
    });
  });

  /* ---------- Apparition douce au défilement ---------- */
  var reveals = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- En-tête : bord visible seulement quand le contenu passe dessous ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 4); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    /* ---------- Navigation : indiquer la section en cours ---------- */
    var navLinks = document.querySelectorAll('.site-nav ul a[href^="#"]');
    var sectionsFor = {
      projets: 'projets', 'autres-projets': 'projets', methode: 'projets',
      competences: 'competences', 'a-propos': 'a-propos', contact: 'contact'
    };
    var setCurrent = function (id) {
      navLinks.forEach(function (a) {
        if (id && a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(sectionsFor[entry.target.id]);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(sectionsFor).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
    var hero = document.querySelector('.hero');
    if (hero) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) setCurrent(null);
      }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
    }

    /* ---------- Illustration du hero : en pause quand elle n'est plus à l'écran ---------- */
    var viz = document.querySelector('.hero-viz');
    if (viz) {
      new IntersectionObserver(function (entries) {
        viz.classList.toggle('is-paused', !entries[0].isIntersecting);
      }).observe(viz);
    }

    /* ---------- Barre mobile : seulement quand les boutons du haut ne sont plus visibles ---------- */
    var bar = document.querySelector('.mobile-bar');
    var heroActions = document.querySelector('.hero .hero-actions');
    if (bar && heroActions) {
      bar.classList.add('is-hidden');
      new IntersectionObserver(function (entries) {
        var visible = entries[0].isIntersecting;
        bar.classList.toggle('is-hidden', visible);
        bar.setAttribute('aria-hidden', String(visible));
        bar.querySelectorAll('a').forEach(function (a) {
          if (visible) a.setAttribute('tabindex', '-1'); else a.removeAttribute('tabindex');
        });
      }).observe(heroActions);
    }
  }

  /* ---------- Année du pied de page ---------- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
