// Slide-up on scroll. Elements with .reveal rise into place as they enter the
// viewport; the ones that arrive together are staggered. Uses the Web Animations
// API so it never fights an element's own CSS transitions (hover lifts, tilts).
(() => {
  // the hero animates with CSS (see styles.css) so it shows from the very first paint
  const els = [...document.querySelectorAll('.reveal')].filter((el) => !el.closest('.hero, .page-hero'));
  const show = (el) => el.classList.add('in');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach(show);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries
      .filter((e) => e.isIntersecting)
      .map((e) => e.target)
      .sort((a, b) => els.indexOf(a) - els.indexOf(b))
      .forEach((el, i) => {
        io.unobserve(el);
        show(el);
        el.animate(
          [{ opacity: 0, translate: '0 64px' }, { opacity: 1, translate: '0 0' }],
          { duration: 1000, delay: Math.min(i, 6) * 110, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'backwards' }
        );
      });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  els.forEach((el) => io.observe(el));
})();
