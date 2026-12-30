/* ==========================================================================
   HACKER TERMINAL EFFECTS (Strictly Isolated to data-style="hacker")
   - Low-opacity Matrix binary rain canvas (pauses offscreen)
   - Cursor-following ambient neon green glow (desktop only)
   - Standalone floating 3D cyber chip & network sphere injection
   - Portrait HUD ONLINE status badge
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const htmlEl = document.documentElement;

  const isHacker = () => htmlEl.getAttribute('data-style') === 'hacker';

  // 1. Mount isolated Matrix rain canvas only (clean, uncluttered HUD)
  const heroSection = document.querySelector('.hero-section');

  let matrixCanvas = null;
  if (heroSection) {
    matrixCanvas = document.createElement('canvas');
    matrixCanvas.className = 'hk-matrix-canvas';
    matrixCanvas.setAttribute('aria-hidden', 'true');
    heroSection.insertBefore(matrixCanvas, heroSection.firstChild);
  }

  // 2. Subtle Desktop Cursor-Following Ambient Glow
  let glow = null;
  if (!isTouch && !prefersReducedMotion) {
    glow = document.createElement('div');
    glow.className = 'hk-cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);

    let gx = -500, gy = -500, cx = -500, cy = -500, rafGlow = null;
    const stepGlow = () => {
      cx += (gx - cx) * 0.14;
      cy += (gy - cy) * 0.14;
      glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(gx - cx) > 0.5 || Math.abs(gy - cy) > 0.5) rafGlow = requestAnimationFrame(stepGlow);
      else rafGlow = null;
    };
    window.addEventListener('pointermove', e => {
      if (!isHacker() || e.pointerType === 'touch') return;
      gx = e.clientX;
      gy = e.clientY;
      if (!rafGlow) rafGlow = requestAnimationFrame(stepGlow);
    }, { passive: true });
  }

  // 3. Lightweight Matrix Binary Rain (pauses when offscreen or non-hacker)
  if (!matrixCanvas || prefersReducedMotion) return;
  const ctx = matrixCanvas.getContext('2d');
  const fontSize = isTouch ? 15 : 14;
  let drops = [];
  let cols = 0;
  let width = 0;
  let height = 0;
  let inView = true;
  let timer = null;

  const resize = () => {
    width = matrixCanvas.offsetWidth;
    height = matrixCanvas.offsetHeight;
    if (!width || !height) return;
    matrixCanvas.width = width;
    matrixCanvas.height = height;
    cols = Math.max(1, Math.floor(width / (fontSize * 1.4)));
    drops = Array.from({ length: cols }, () => Math.random() * -30);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const drawRain = () => {
    if (!isHacker() || !inView) return;
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? 'rgba(3, 8, 6, 0.09)' : 'rgba(240, 250, 244, 0.18)';
    ctx.fillRect(0, 0, width, height);

    ctx.font = `500 ${fontSize}px "Fira Code", monospace`;
    for (let i = 0; i < cols; i++) {
      // Sparse density so center text stays super readable
      if (i % 2 === 1 && !isTouch) continue;
      const char = Math.random() > 0.5 ? '1' : '0';
      const x = i * fontSize * 1.4;
      const y = drops[i] * fontSize;
      ctx.fillStyle = Math.random() > 0.92
        ? (isDark ? '#64FFBA' : '#008A4B')
        : (isDark ? '#00FF88' : '#058C3B');
      ctx.fillText(char, x, y);

      if (y > height && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.55;
    }
  };

  const syncLoop = () => {
    if (isHacker() && inView) {
      if (!timer) {
        resize();
        timer = setInterval(drawRain, isTouch ? 110 : 75);
      }
    } else if (timer) {
      clearInterval(timer);
      timer = null;
      ctx.clearRect(0, 0, width, height);
    }
  };

  if ('IntersectionObserver' in window && heroSection) {
    new IntersectionObserver(entries => {
      inView = entries[0]?.isIntersecting ?? true;
      syncLoop();
    }, { threshold: 0.05 }).observe(heroSection);
  }

  // React immediately when user switches theme in Admin or live sync
  new MutationObserver(syncLoop).observe(htmlEl, { attributes: true, attributeFilter: ['data-style', 'data-theme'] });
  syncLoop();
});
