// Keep the background readable without JavaScript; enhance it as a disclosure.
(() => {
  const toggle = document.getElementById('about-toggle');
  const panel = document.getElementById('background');
  const close = document.getElementById('about-close');
  if (!toggle || !panel || !close) return;

  const label = toggle.querySelector('.profile-toggle-label');
  const icon = toggle.querySelector('.profile-toggle-icon');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const setExpanded = (expanded) => {
    panel.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    label.textContent = expanded ? 'Less about me' : 'More about me';
    icon.textContent = expanded ? '−' : '+';
  };
  const revealLinkedBackground = () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && panel.contains(target)) {
      setExpanded(true);
      target.scrollIntoView({ block: 'start' });
    }
  };

  toggle.addEventListener('click', () => {
    const expanded = panel.hidden;
    setExpanded(expanded);
    if (expanded) {
      panel.scrollIntoView({ behavior: motion.matches ? 'auto' : 'smooth', block: 'start' });
    }
  });
  close.addEventListener('click', () => {
    setExpanded(false);
    toggle.focus({ preventScroll: true });
    toggle.scrollIntoView({ block: 'center' });
  });
  window.addEventListener('hashchange', revealLinkedBackground);

  setExpanded(false);
  toggle.hidden = false;
  close.hidden = false;
  revealLinkedBackground();
})();
