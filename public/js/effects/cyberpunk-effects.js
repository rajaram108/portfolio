/* ==========================================================================
   NEON DISTRICT — CYBERPUNK RAIN EFFECT (Strictly Isolated)
   - Lightweight diagonal falling neon rain behind hero content
   - Auto-pauses when offscreen, tab hidden, or another theme is active
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const htmlEl = document.documentElement;
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection || prefersReducedMotion) return;

  const isCyberpunk = () =>
    htmlEl.getAttribute('data-style') === 'cyberpunk' &&
    htmlEl.getAttribute('data-theme') === 'dark';

  const canvas = document.createElement('canvas');
  canvas.className = 'cp-rain-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  heroSection.insertBefore(canvas, heroSection.firstChild);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, rafId = null, inView = true, tabActive = true;
  let drops = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    if (!w || !h) return;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = isTouch ? 24 : 52;
    drops = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: Math.random() * 18 + 10,
      speed: Math.random() * 4.5 + 4.5,
      color: Math.random() > 0.8 ? 'rgba(255, 230, 0, 0.35)' : 'rgba(255, 56, 199, 0.38)'
    }));
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const render = () => {
    if (!isCyberpunk() || !inView || !tabActive) { rafId = null; return; }
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1.1;

    drops.forEach(d => {
      d.x -= d.speed * 0.25;
      d.y += d.speed;
      if (d.y > h + 20 || d.x < -20) {
        d.x = Math.random() * (w + 120);
        d.y = -20;
      }
      ctx.strokeStyle = d.color;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.len * 0.25, d.y - d.len);
      ctx.stroke();
    });

    rafId = requestAnimationFrame(render);
  };

  const sync = () => {
    if (isCyberpunk() && inView && tabActive) {
      if (!rafId) { resize(); rafId = requestAnimationFrame(render); }
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
      ctx.clearRect(0, 0, w, h);
    }
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? true;
      sync();
    }, { threshold: 0.05 }).observe(heroSection);
  }
  document.addEventListener('visibilitychange', () => {
    tabActive = !document.hidden;
    sync();
  });
  new MutationObserver(sync).observe(htmlEl, { attributes: true, attributeFilter: ['data-style', 'data-theme'] });
  sync();
});
