// Start muted previews only when they are visible; native controls always work.
(() => {
  const videos = document.querySelectorAll('.paper-media video');
  if (!videos.length || !('IntersectionObserver' in window)) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Set();
  const update = () => {
    const autoplay = !motion.matches && !navigator.connection?.saveData && !document.hidden;
    videos.forEach(video => {
      if (autoplay && visible.has(video)) {
        video.play().catch(() => {}); // Manual playback remains available if autoplay is blocked.
      } else {
        video.pause();
      }
    });
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
      if (isIntersecting && intersectionRatio >= .25) visible.add(target);
      else visible.delete(target);
    });
    update();
  }, { threshold: .25 });

  videos.forEach(video => observer.observe(video));
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
})();
