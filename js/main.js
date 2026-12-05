document.documentElement.classList.add('js-ready');

// Keep internal links pleasant on GitHub Pages and make keyboard focus visible.
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.setAttribute('tabindex', '-1');
  });
});

// Touch screens tap rather than click; hide the hint when motion is reduced (no pulse runs).
(() => {
  const hint = document.querySelector('[data-hint]');
  if (!hint) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { hint.hidden = true; return; }
  if (window.matchMedia('(hover: none)').matches) hint.textContent = 'Tap a circuit path in the background.';
})();
