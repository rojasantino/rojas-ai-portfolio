// Vanilla port of the Figma Make App.tsx behaviour: cursor ring, scroll-driven doors,
// and the 3D project deck.
(function () {
  const root = document.documentElement;
  const cursor = document.getElementById('cursor');

  window.addEventListener('mousemove', (event) => {
    if (cursor) cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    root.style.setProperty('--mx', `${event.clientX}px`);
    root.style.setProperty('--my', `${event.clientY}px`);
  });

  const scroll = () => {
    const progress = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
    root.style.setProperty('--open', `${1 - progress}`);
    root.style.setProperty('--scroll', `${window.scrollY}`);
  };
  window.addEventListener('scroll', scroll, { passive: true });
  scroll();

  // Project deck. The original CSS has slots for: active (offset-0), next (offset-1),
  // previous (offset-4) and hidden (offset-2). Map any deck size onto those slots.
  const cards = Array.from(document.querySelectorAll('#project-deck .project-card'));
  const count = document.getElementById('project-count');
  const total = cards.length;
  const pad = (n) => String(n).padStart(2, '0');
  let active = 0;

  const render = () => {
    cards.forEach((card, index) => {
      const offset = (index - active + total) % total;
      const slot = offset === 0 ? 0 : offset === 1 ? 1 : offset === total - 1 ? 4 : 2;
      card.className = `project-card offset-${slot}`;
      card.setAttribute('aria-hidden', String(index !== active));
      const link = card.querySelector('.card-bottom a');
      if (link) link.tabIndex = index === active ? 0 : -1;
    });
    if (count) count.textContent = `${pad(active + 1)} / ${pad(total)}`;
  };

  document.querySelectorAll('.project-controls button').forEach((button) => {
    button.addEventListener('click', () => {
      const direction = Number(button.dataset.dir);
      active = (active + direction + total) % total;
      render();
    });
  });

  render();
})();
