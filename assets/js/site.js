/* HatuaAI website — progressive enhancement only. The site works fully without this file. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  // Respect reduced-motion preferences (CSS handles most of it; this flag is for any future JS motion).
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function applyMotionPref() {
    if (motionQuery && motionQuery.matches) { root.classList.add('reduce-motion'); }
    else { root.classList.remove('reduce-motion'); }
  }
  applyMotionPref();
  if (motionQuery && motionQuery.addEventListener) { motionQuery.addEventListener('change', applyMotionPref); }

  // Mobile navigation toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) { return; }
  var label = toggle.querySelector('.nav-toggle-label');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
    if (label) { label.textContent = open ? 'Close' : 'Menu'; }
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close the menu when resizing to desktop layout
  var desktop = window.matchMedia ? window.matchMedia('(min-width: 1000px)') : null;
  if (desktop && desktop.addEventListener) {
    desktop.addEventListener('change', function (m) { if (m.matches) { setOpen(false); } });
  }
})();
