document.documentElement.classList.add('js-ready');

// Home cards on touch screens: the row under a "reading line" opens its details.
// The line moves from the upper to the lower part of the screen as the page scrolls,
// so the first and the last card get their turn too.
(() => {
  const doors = [...document.querySelectorAll('.door')];
  const touch = matchMedia('(hover: none)');
  if (!doors.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (!touch.matches) { doors.forEach(door => door.classList.remove('is-open')); return; }
    const max = document.documentElement.scrollHeight - innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    const line = innerHeight * (0.62 - 0.12 * progress);
    const boxes = doors.map(door => door.getBoundingClientRect());
    const distance = box => Math.abs((box.top + box.bottom) / 2 - line);
    const nearest = Math.min(...boxes.map(distance));
    doors.forEach((door, i) => door.classList.toggle('is-open', distance(boxes[i]) - nearest < 4));
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  touch.addEventListener('change', request);
  update();
})();
