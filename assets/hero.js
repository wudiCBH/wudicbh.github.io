// Run before the first paint so the entrance never flashes its final layout.
(() => {
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || window.location.hash) return;

  let finished = false;
  let timer;
  const finish = () => {
    finished = true;
    window.clearTimeout(timer);
    root.classList.remove('hero-loading', 'hero-intro');
  };

  root.classList.add('hero-loading');
  // Always reveal the content if the image is slow or cannot be decoded.
  timer = window.setTimeout(finish, 4000);
  motion.addEventListener('change', finish, { once: true });
  window.addEventListener('pagehide', finish, { once: true });
  window.addEventListener('hashchange', finish, { once: true });

  document.addEventListener('DOMContentLoaded', async () => {
    const hero = document.querySelector('.hero');
    const photo = hero?.querySelector('.hero-photo');
    if (!photo) return finish();

    // Keyboard navigation can reveal everything immediately.
    hero.addEventListener('focusin', finish, { once: true });
    try {
      await photo.decode();
    } catch {
      return finish();
    }
    if (finished || motion.matches) return finish();

    window.clearTimeout(timer);
    root.classList.replace('hero-loading', 'hero-intro');
    timer = window.setTimeout(finish, 2500);
  }, { once: true });
})();
