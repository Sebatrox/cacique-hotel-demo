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
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        burger.classList.remove('open');
        links.classList.remove('open');
        document.body.classList.remove('menu-open');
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

  function initPrivacy() {
    var modal   = document.getElementById('privacy-modal');
    var btn     = document.getElementById('privacy-btn');
    var close   = document.getElementById('privacy-close');
    var overlay = document.getElementById('privacy-overlay');
    if (!modal || !btn) return;
    btn.addEventListener('click', function () { modal.hidden = false; document.body.style.overflow = 'hidden'; });
    function cerrar() { modal.hidden = true; document.body.style.overflow = ''; }
    if (close)   close.addEventListener('click', cerrar);
    if (overlay) overlay.addEventListener('click', cerrar);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) cerrar(); });
  }

  function initReclamaciones() {
    var modal      = document.getElementById('reclamaciones-modal');
    var btnFab     = document.getElementById('reclamaciones-btn');
    var btnFooter  = document.getElementById('reclamaciones-btn-footer');
    var btnClose   = document.getElementById('reclam-close');
    var overlay    = document.getElementById('reclam-overlay');
    var form       = document.getElementById('reclam-form');
    var success    = document.getElementById('reclam-success');
    var fechaInput = document.getElementById('reclam-fecha');
    if (!modal) return;

    function generarCodigo() {
      var ahora = new Date();
      var año   = ahora.getFullYear();
      var mes   = String(ahora.getMonth() + 1).padStart(2, '0');
      var dia   = String(ahora.getDate()).padStart(2, '0');
      var rand  = Math.floor(Math.random() * 90000) + 10000;
      return 'REC-' + año + mes + dia + '-' + rand;
    }

    function openModal() {
      var ahora = new Date();
      if (fechaInput) fechaInput.value = ahora.toLocaleDateString('es-PE', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' });
      var codigo = generarCodigo();
      var codigoInput = document.getElementById('reclam-codigo');
      if (codigoInput) codigoInput.value = codigo;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    if (btnFab)    btnFab.addEventListener('click', openModal);
    if (btnFooter) btnFooter.addEventListener('click', openModal);
    if (btnClose)  btnClose.addEventListener('click', closeModal);
    if (overlay)   overlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput   = document.getElementById('reclam-email');
        var replyto      = document.getElementById('reclam-replyto');
        var subjectInput = document.getElementById('reclam-subject');
        var codigoInput  = document.getElementById('reclam-codigo');
        var codigo       = codigoInput ? codigoInput.value : '';
        if (replyto && emailInput)   replyto.value = emailInput.value;
        if (subjectInput && codigo)  subjectInput.value = 'Libro de Reclamaciones Cacique Hotel — ' + codigo;
        var data = new FormData(form);
        fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
          .then(function (res) {
            if (res.ok) {
              var codigoDisplay = document.getElementById('reclam-codigo-display');
              if (codigoDisplay && codigo) codigoDisplay.textContent = 'Código de seguimiento: ' + codigo;
              form.hidden = true;
              if (success) success.hidden = false;
            } else {
              alert('Hubo un error al enviar. Por favor intenta nuevamente.');
            }
          })
          .catch(function () {
            alert('Sin conexión. Por favor verifica tu internet e intenta nuevamente.');
          });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    safe(initNav);
    safe(initHero);
    safe(initReveal);
    safe(initPrivacy);
    safe(initReclamaciones);
  });

}());
