// Expand news photos and older updates; keep all content readable without JavaScript.
(() => {
  const list = document.getElementById('news-list');
  const toggle = document.getElementById('news-toggle');
  if (!list || !toggle) return;

  list.querySelectorAll('.news-details-toggle').forEach((button) => {
    const gallery = document.getElementById(button.getAttribute('aria-controls'));
    if (!gallery) return;

    gallery.hidden = true;
    button.hidden = false;
    button.addEventListener('click', () => {
      gallery.hidden = !gallery.hidden;
      button.setAttribute('aria-expanded', String(!gallery.hidden));
      button.textContent = gallery.hidden ? '[show details]' : '[hide details]';
    });
  });

  const olderItems = Array.from(list.children).slice(4);
  if (!olderItems.length) return;

  let expanded = false;
  const render = () => {
    olderItems.forEach((item) => { item.hidden = !expanded; });
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show less' : 'Show more';
  };

  toggle.addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded) toggle.scrollIntoView({ block: 'nearest' });
  });
  render();
  toggle.hidden = false;
})();
