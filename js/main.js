/* ============================================================
   AVIOIVA — main.js
   Bilingual toggle (EN / বাংলা), mobile nav, scroll reveal
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'avioiva-lang';
  var lang = 'en';
  try {
    lang = localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en';
  } catch (e) { /* storage unavailable (e.g. some file:// contexts) */ }

  /* Decode stray HTML entities in data attributes (e.g. "&amp;" -> "&") */
  function dec(s) {
    if (!s || s.indexOf('&') === -1) return s;
    var t = document.createElement('textarea');
    t.innerHTML = s;
    return t.value;
  }

  function apply(l) {
    document.documentElement.setAttribute('lang', l);
    var useEn = l !== 'bn';

    /* Plain text swaps */
    var nodes = document.querySelectorAll('[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var v = el.getAttribute(useEn ? 'data-en' : 'data-bn');
      if (v !== null) el.textContent = dec(v);
    }

    /* HTML swaps (optional) */
    var htmlNodes = document.querySelectorAll('[data-en-html]');
    for (var j = 0; j < htmlNodes.length; j++) {
      var hel = htmlNodes[j];
      var hv = hel.getAttribute(useEn ? 'data-en-html' : 'data-bn-html');
      if (hv !== null) hel.innerHTML = hv;
    }

    /* Per-page <title> */
    var body = document.body;
    if (body) {
      var t = body.getAttribute('data-title-' + l);
      if (t) document.title = dec(t);
    }

    /* Meta description (uses data-desc-en / data-desc-bn) */
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var d = meta.getAttribute(useEn ? 'data-desc-en' : 'data-desc-bn');
      if (d) meta.setAttribute('content', dec(d));
    }

    /* Persist + button state */
    try { localStorage.setItem(KEY, l); } catch (e) {}
    var btns = document.querySelectorAll('.lang-btn');
    for (var k = 0; k < btns.length; k++) {
      var btn = btns[k];
      var on = btn.getAttribute('data-lang') === l;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  window.setLang = function (l) {
    lang = l === 'bn' ? 'bn' : 'en';
    apply(lang);
  };

  /* Init (script is loaded at end of body) */
  apply(lang);

  /* Language buttons */
  var langBtns = document.querySelectorAll('.lang-btn');
  for (var b = 0; b < langBtns.length; b++) {
    langBtns[b].addEventListener('click', function () {
      setLang(this.getAttribute('data-lang'));
    });
  }

  /* Mobile navigation */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var links = nav.querySelectorAll('a');
    for (var x = 0; x < links.length; x++) {
      links[x].addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    }
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Scroll reveal */
  var revealEls = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }
})();
