/* RefriLAT · Refrigeración y mantenimiento
   JS mínimo: menú móvil, eventos de analítica. */
(function () {
  'use strict';

  // ---------- Menú móvil ----------
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principal');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.visually-hidden').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // ---------- Año del footer ----------
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // ---------- Analítica (funciona si se agrega GA4 / Plausible) ----------
  function track(name) {
    if (typeof window.gtag === 'function') window.gtag('event', 'contacto', { metodo: name });
    if (typeof window.plausible === 'function') window.plausible('Contacto', { props: { metodo: name } });
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) track(el.getAttribute('data-track'));
  });

})();
