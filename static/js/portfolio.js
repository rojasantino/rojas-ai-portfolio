// Vanilla port of the Figma Make App.tsx: hash routing for project briefs, scroll-driven
// doors + lock, scroll meter, cursor ring, portrait parallax, and the 3D project deck.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------------- Routing (#/projects/<slug>) ---------------- */
  const home = $('#home');
  const routeView = $('#route-view');
  const briefs = $$('.brief', routeView);
  const readRoute = () => (location.hash.startsWith('#/') ? location.hash.replace(/\/+$/, '') || '#/' : '');
  let currentRoute = null;

  const showRoute = () => {
    const route = readRoute();
    if (route === '#/projects') { location.replace('#work'); return; }
    const changed = route !== currentRoute;
    currentRoute = route;

    if (!route) {
      home.hidden = false;
      routeView.hidden = true;
      document.title = 'Rojas A | AI Engineer';
      if (changed) {
        const id = location.hash.slice(1);
        const anchor = ['work', 'about', 'contact'].includes(id) ? document.getElementById(id) : null;
        if (anchor) { anchor.scrollIntoView({ behavior: 'instant' }); anchor.focus({ preventScroll: true }); }
      }
      paintScroll();
      return;
    }

    const match = briefs.find((b) => b.dataset.route === route) || briefs.find((b) => b.dataset.route === '404');
    briefs.forEach((b) => { b.hidden = b !== match; });
    home.hidden = true;
    routeView.hidden = false;
    document.title = `${match.dataset.title || 'Page not found'} | Rojas A`;
    // Restart the signal packet on the brief header.
    const packet = $('.signal-packet', match);
    if (packet) restartPacket(packet);
    if (changed) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      const heading = $('[data-route-title]', match);
      if (heading) heading.focus({ preventScroll: true });
    }
  };
  window.addEventListener('hashchange', showRoute);

  /* ---------------- Cursor, parallax, scroll ---------------- */
  const cursor = $('#cursor');
  const heroScroll = $('#hero-scroll');
  const hero = $('#top');
  const meter = $('#scroll-meter');
  let scrollFrame = 0;
  let pointerFrame = 0;
  let point = null;

  const paintPointer = () => {
    pointerFrame = 0;
    if (cursor) {
      cursor.style.opacity = point ? '1' : '0';
      if (point) cursor.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
    }
    if (!hero) return;
    const b = hero.getBoundingClientRect();
    const inBanner = point && point.y >= b.top && point.y <= b.bottom && window.scrollY < heroScroll.offsetHeight;
    hero.style.setProperty('--portrait-x', inBanner ? `${(point.x / innerWidth - 0.5) * 26}px` : '0px');
    hero.style.setProperty('--portrait-y', inBanner ? `${(point.y / innerHeight - 0.5) * 18}px` : '0px');
  };
  const move = (e) => {
    if (!motion.matches || !finePointer.matches || e.pointerType === 'touch') return;
    point = { x: e.clientX, y: e.clientY };
    if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
  };
  const clearPointer = () => {
    point = null;
    if (!pointerFrame) pointerFrame = requestAnimationFrame(paintPointer);
  };

  function paintScroll() {
    scrollFrame = 0;
    if (home.hidden || !hero) return;
    const travel = Math.max(1, heroScroll.offsetHeight - hero.offsetHeight);
    const progress = motion.matches ? Math.min(Math.max(window.scrollY / travel, 0), 1) : 0;
    const lock = Math.max(0, (progress - 0.72) / 0.28);
    hero.style.setProperty('--open', `${1 - progress}`);
    hero.style.setProperty('--lock', `${lock}`);
    const range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (meter) meter.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / range))})`;
  }
  const scroll = () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(paintScroll); };
  const updateMotion = () => { clearPointer(); scroll(); };

  window.addEventListener('pointermove', move, { passive: true });
  document.documentElement.addEventListener('pointerleave', clearPointer);
  window.addEventListener('scroll', scroll, { passive: true });
  window.addEventListener('resize', scroll);
  motion.addEventListener('change', updateMotion);
  finePointer.addEventListener('change', updateMotion);

  /* ---------------- Portrait fallback ---------------- */
  const portrait = $('#portrait');
  if (portrait) {
    const fail = () => { portrait.remove(); $('.portrait-fallback').hidden = false; };
    if (portrait.complete && portrait.naturalWidth === 0) fail();
    else portrait.addEventListener('error', fail);
  }

  /* ---------------- Project deck ---------------- */
  const cards = $$('#project-deck .project-card');
  const pager = $$('.deck-pager button');
  const count = $('#project-count');
  const total = cards.length;
  const pad = (n) => String(n).padStart(2, '0');
  let active = 0;

  function restartPacket(packet) {
    packet.classList.remove('run');
    void packet.getBoundingClientRect(); // reflow so the animation starts again
    packet.classList.add('run');
  }

  const render = () => {
    cards.forEach((card, index) => {
      const offset = (index - active + total) % total;
      // Original CSS slots: 0 active, 1 next, 4 previous, 2 hidden. Fit any deck size onto them.
      const slot = offset === 0 ? 0 : offset === 1 ? 1 : offset === total - 1 ? 4 : 2;
      card.className = `project-card offset-${slot}`;
      card.inert = index !== active;
      if (index !== active) resetCard(card);
      const packet = $('.signal-packet', card);
      if (packet) { if (index === active) restartPacket(packet); else packet.classList.remove('run'); }
    });
    pager.forEach((b, i) => (i === active ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
    if (count) count.innerHTML = `${pad(active + 1)} / ${pad(total)}<span class="sr-only"> — ${cards[active].dataset.title}</span>`;
  };
  const changeProject = (dir) => { active = (active + dir + total) % total; render(); };

  $$('.project-controls button').forEach((b) => b.addEventListener('click', () => changeProject(Number(b.dataset.dir))));
  pager.forEach((b) => b.addEventListener('click', () => { active = Number(b.dataset.index); render(); }));

  // Light sheen + tilt that follow the pointer on the active card.
  const lightCard = (e) => {
    if (e.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const card = e.currentTarget;
    if (!card.classList.contains('offset-0')) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty('--card-x', `${x * 100}%`);
    card.style.setProperty('--card-y', `${y * 100}%`);
    card.style.setProperty('--card-pitch', `${(0.5 - y) * 5}deg`);
    card.style.setProperty('--card-yaw', `${(x - 0.5) * 7}deg`);
  };
  function resetCard(card) { ['--card-x', '--card-y', '--card-pitch', '--card-yaw'].forEach((v) => card.style.removeProperty(v)); }
  cards.forEach((card) => {
    card.addEventListener('pointermove', lightCard);
    card.addEventListener('pointerleave', () => resetCard(card));
  });

  // Swipe on touch screens.
  const deck = $('#project-deck');
  let swipeStart = null;
  deck.addEventListener('pointerdown', (e) => {
    swipeStart = e.pointerType === 'touch' && e.isPrimary && !e.target.closest('a') ? { x: e.clientX, y: e.clientY } : null;
  });
  deck.addEventListener('pointercancel', () => { swipeStart = null; });
  deck.addEventListener('pointerup', (e) => {
    const start = swipeStart; swipeStart = null;
    if (!start || e.pointerType !== 'touch' || !e.isPrimary) return;
    const x = e.clientX - start.x, y = e.clientY - start.y;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) changeProject(x < 0 ? 1 : -1);
  });

  // Arrow keys while focus is inside the deck, its controls or the pager.
  const work = $('#work');
  work.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!(e.target instanceof Element && e.target.closest('.project-deck, .project-controls, .deck-pager'))) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      changeProject(e.key === 'ArrowLeft' ? -1 : 1);
      if (e.target instanceof HTMLAnchorElement) { const b = $('.project-controls button', work); if (b) b.focus(); }
    }
  });

  render();
  showRoute();
  paintScroll();
})();
