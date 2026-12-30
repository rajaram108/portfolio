/* ==========================================================================
   NOVA — SCI-FI HOLOGRAPHIC EFFECTS (Strictly Isolated to data-style="scifi")
   - Subtle layered cosmic starfield & occasional shooting stars
   - Auto-pauses when offscreen, tab hidden, or another theme is selected
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const htmlEl = document.documentElement;
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection || prefersReducedMotion) return;

  const isSciFi = () =>
    htmlEl.getAttribute('data-style') === 'scifi' &&
    htmlEl.getAttribute('data-theme') === 'dark';

  const canvas = document.createElement('canvas');
  canvas.className = 'sf-stars-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  heroSection.insertBefore(canvas, heroSection.firstChild);

  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, rafId = null, inView = true, tabActive = true;
  let stars = [];
  let shooters = [];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth;
    h = canvas.offsetHeight;
    if (!w || !h) return;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = isTouch ? 36 : 78;
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.85,
      r: Math.random() * 1.4 + 0.4,
      a: Math.random() * 0.65 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.008,
      tint: Math.random() > 0.7 ? '#A5F3FC' : (Math.random() > 0.5 ? '#C4B5FD' : '#F5F7FF')
    }));
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const spawnShooter = () => {
    if (shooters.length >= 2) return;
    shooters.push({
      x: Math.random() * w * 0.65,
      y: Math.random() * h * 0.35,
      len: Math.random() * 80 + 55,
      vx: Math.random() * 6 + 7,
      vy: Math.random() * 2.5 + 2.2,
      life: 1
    });
  };

  const render = () => {
    if (!isSciFi() || !inView || !tabActive) { rafId = null; return; }
    ctx.clearRect(0, 0, w, h);

    // Subtle twinkling stars
    stars.forEach(s => {
      s.phase += s.speed;
      ctx.globalAlpha = s.a * (0.6 + 0.4 * Math.sin(s.phase));
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Occasional sleek shooting stars
    if (Math.random() < 0.0045) spawnShooter();
    shooters = shooters.filter(sh => {
      sh.x += sh.vx;
      sh.y += sh.vy;
      sh.life -= 0.022;
      if (sh.life <= 0) return false;
      const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.len, sh.y - sh.len * 0.35);
      grad.addColorStop(0, `rgba(103, 245, 255, ${sh.life})`);
      grad.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.35);
      ctx.stroke();
      return true;
    });

    rafId = requestAnimationFrame(render);
  };

  const sync = () => {
    if (isSciFi() && inView && tabActive) {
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
