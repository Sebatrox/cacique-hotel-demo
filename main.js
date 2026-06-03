(function () {
  'use strict';

  function safe(fn) {
    try { fn(); } catch (e) { console.warn('[cacique]', e.message); }
  }

  function initNav() {
    var nav    = document.getElementById('nav');
    var burger = document.getElementById('burger');
    var links  = document.getElementById('nav-links');
    if (!nav) return;

    window.addEventListener('scroll', function () {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    if (!burger || !links) return;

    burger.addEventListener('click', function () {
      var open = burger.classList.toggle('open');
      links.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        burger.classList.remove('open');
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initHero() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    requestAnimationFrame(function () {
      hero.classList.add('loaded');
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -32px 0px' });

    els.forEach(function (el) { observer.observe(el); });

    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('visible'); });
    }, 6000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    safe(initNav);
    safe(initHero);
    safe(initReveal);
  });

}());
