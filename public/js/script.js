/* ==========================================================================
   PORTFOLIO INTERACTIVITY
   Lenis · GSAP ScrollTrigger · Vanilla-Tilt · A4 Print · Gallery +N ·
   My Circle Card/List · Auto Read More · Live Firebase Sync & Null-Safety
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

  /* ------------------------------------------------------------------------
     0. Dark / Light Theme Toggle (Persisted in localStorage)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('portfolio_theme', next); } catch {}
  });

  /* ------------------------------------------------------------------------
     1. Lenis Smooth Inertia Scrolling
     ------------------------------------------------------------------------ */
  let lenis = null;
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.0,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(time => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -64 });
      else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     2. Sticky Header Active Link & Floating Back-to-Top Button
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const floatingTopBtn = document.getElementById('floatingTopBtn');
  const navLinksAll = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollTop > 16);
    if (floatingTopBtn) floatingTopBtn.classList.toggle('visible', scrollTop > 260);

    let current = '';
    sections.forEach(sec => {
      if (!sec.hidden && scrollTop >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinksAll.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  floatingTopBtn?.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. GSAP + ScrollTrigger Motion Choreography
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.gsap) {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    gsap.from('.hero-content > *', { y: 20, opacity: 0, duration: 0.68, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' });
    gsap.from('.hero-stage', { scale: 0.94, opacity: 0, duration: 0.82, ease: 'power3.out', clearProps: 'transform,opacity' });

    if (window.ScrollTrigger) {
      gsap.to('.stage-sphere', { y: -36, ease: 'none', scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      gsap.to('.stage-glass-card', { y: -48, ease: 'none', scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      gsap.to('.cube-wrapper', { y: -26, rotation: 24, ease: 'none', scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.6 } });

      ['.skills-grid .skill-card', '.social-grid .social-tile'].forEach(sel => {
        const els = document.querySelectorAll(sel);
        if (!els.length) return;
        gsap.from(els, {
          y: 18, opacity: 0, duration: 0.55, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: els[0].parentElement, start: 'top 88%', once: true }
        });
      });

      document.querySelectorAll('.biodata-card, .about-grid, .circle-surface, .contact-card-shell').forEach(block => {
        gsap.from(block, {
          y: 20, opacity: 0, duration: 0.6, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: block, start: 'top 90%', once: true }
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Hero 3D Interactive Pointer Parallax
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById('heroStage');
  const heroSection = document.querySelector('.hero-section');
  if (heroStage && heroSection && !prefersReducedMotion && !isTouchDevice) {
    let tx = 0, ty = 0, cx = 0, cy = 0, rafId = null;
    const step = () => {
      cx += (tx - cx) * 0.09;
      cy += (ty - cy) * 0.09;
      heroStage.style.transform = `rotateY(${cx.toFixed(2)}deg) rotateX(${cy.toFixed(2)}deg)`;
      if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) rafId = requestAnimationFrame(step);
      else rafId = null;
    };
    heroSection.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const r = heroSection.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 12;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 9;
      if (!rafId) rafId = requestAnimationFrame(step);
    });
    heroSection.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!rafId) rafId = requestAnimationFrame(step); });
  }

  /* ------------------------------------------------------------------------
     6. Ambient Random-Moving Particle Canvas in Hero (Theme-Aware Glow)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('heroParticles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const pts = [];
    const mouse = { x: -9999, y: -9999 };
    const count = isTouchDevice ? 18 : 42;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (heroSection && !isTouchDevice) {
      heroSection.addEventListener('pointermove', e => {
        const r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
      }, { passive: true });
      heroSection.addEventListener('pointerleave', () => { mouse.x = -9999; mouse.y = -9999; });
    }

    const darkPalette = [
      [39, 229, 235],   // neon cyan
      [103, 245, 248],  // bright cyan
      [56, 189, 248],   // electric blue
      [139, 92, 246]    // violet
    ];

    for (let i = 0; i < count; i++) {
      const speed = Math.random() * 0.65 + 0.2;
      const angle = Math.random() * Math.PI * 2;
      pts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.1 + 1.1,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        a: Math.random() * 0.45 + 0.25,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 0.025 + 0.01,
        color: darkPalette[i % darkPalette.length]
      });
    }

    const STYLE_PARTICLES = {
      classic: [[39, 229, 235], [103, 245, 248], [56, 189, 248], [139, 92, 246]],
      hacker: [[34, 255, 110], [91, 255, 146], [16, 185, 129], [34, 255, 110]],
      scifi: [[39, 229, 235], [112, 247, 252], [139, 92, 246], [56, 189, 248]],
      cyberpunk: [[255, 46, 151], [255, 230, 0], [255, 98, 178], [168, 85, 247]],
      luxury: [[212, 175, 97], [229, 200, 134], [184, 139, 51], [250, 245, 235]],
      aurora: [[45, 212, 191], [94, 234, 212], [99, 102, 241], [129, 140, 248]],
      brutalist: [[255, 91, 46], [255, 123, 84], [250, 246, 236], [29, 78, 216]]
    };

    const draw = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const activeStyle = document.documentElement.getAttribute('data-style') || 'classic';
      const activePalette = STYLE_PARTICLES[activeStyle] || STYLE_PARTICLES.classic;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        // Smooth organic random drift
        p.vx += (Math.random() - 0.5) * 0.035;
        p.vy += (Math.random() - 0.5) * 0.035;
        const mag = Math.hypot(p.vx, p.vy);
        if (mag > 0.95) { p.vx *= 0.95 / mag; p.vy *= 0.95 / mag; }

        // Subtle cursor drift interaction
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 110 && mdist > 0) {
          p.x += (mdx / mdist) * 0.85;
          p.y += (mdy / mdist) * 0.85;
        }

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;
        if (p.y < -12) p.y = h + 12;
        if (p.y > h + 12) p.y = -12;

        p.phase += p.twinkle;
        const alpha = p.a * (0.65 + 0.35 * Math.sin(p.phase));
        const rgb = isDark ? activePalette[i % activePalette.length] : [15, 110, 98];

        // Subtle constellation lines between nearby dots
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            const lineAlpha = (1 - dist / 115) * (isDark ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
        if (isDark) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0.7)`;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* ------------------------------------------------------------------------
     7. Vanilla-Tilt 3D Cards (Desktop)
     ------------------------------------------------------------------------ */
  const initTilt = () => {
    if (!prefersReducedMotion && !isTouchDevice && window.VanillaTilt) {
      window.VanillaTilt.init(document.querySelectorAll('.tilt-card'), {
        max: 6, speed: 400, glare: true, 'max-glare': 0.16, scale: 1.015, perspective: 950
      });
    }
  };
  initTilt();

  /* ------------------------------------------------------------------------
     8. Bio Data Tabs + 1-Page Official A4 Print
     ------------------------------------------------------------------------ */
  const bioTabs = document.querySelectorAll('.bio-tab');
  const bioPanels = document.querySelectorAll('.bio-panel');

  bioTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      bioTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      bioPanels.forEach(panel => {
        panel.hidden = panel.id !== `panel-${target}`;
        if (!panel.hidden) { panel.classList.remove('active'); void panel.offsetWidth; panel.classList.add('active'); }
      });
    });
  });

  document.getElementById('printBiodataBtn')?.addEventListener('click', () => {
    window.print();
  });

  /* ------------------------------------------------------------------------
     9. Gallery ("Life in pictures"): Show 3 Normal + 4th "+N" More Overlay
     ------------------------------------------------------------------------ */
  const DEFAULT_GALLERY_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%231e293b'/%3E%3Crect x='110' y='85' width='180' height='130' rx='14' fill='none' stroke='%2364748b' stroke-width='8'/%3E%3Ccircle cx='160' cy='130' r='16' fill='%2364748b'/%3E%3Cpath d='M122 200l48-48 36 32 32-28 40 44' fill='none' stroke='%2364748b' stroke-width='8' stroke-linejoin='round'/%3E%3C/svg%3E";
  const galleryPhotos = [
    { src: DEFAULT_GALLERY_SVG, tag: 'Moments', title: 'Festive Lights & Celebration' },
    { src: DEFAULT_GALLERY_SVG, tag: 'Nature', title: 'Golden Sunrise in the Hills' },
    { src: DEFAULT_GALLERY_SVG, tag: 'Heritage', title: 'Timeless Architecture' },
    { src: DEFAULT_GALLERY_SVG, tag: 'Workspace', title: 'Quiet Mornings & Code' }
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  const galleryModal = document.getElementById('galleryModal');
  const galleryModalGrid = document.getElementById('galleryModalGrid');
  const galleryModalCount = document.getElementById('galleryModalCount');

  const renderGalleryGrid = () => {
    if (!galleryGrid) return;
    const maxVisible = 4;
    const total = galleryPhotos.length;
    const remaining = total - (maxVisible - 1);

    galleryGrid.innerHTML = galleryPhotos.slice(0, maxVisible).map((photo, idx) => {
      const isLastMore = idx === maxVisible - 1 && total > maxVisible;
      return `
        <figure class="gallery-item tilt-card ${isLastMore ? 'is-more' : ''}" data-index="${idx}">
          <img src="${escH(photo.src)}" alt="${escH(photo.title)}" loading="lazy">
          ${isLastMore ? `
            <div class="gallery-more-overlay">
              <span class="gallery-more-count">+${remaining}</span>
              <span class="gallery-more-label">More photos</span>
            </div>
          ` : `
            <figcaption>
              <span class="gal-tag">${escH(photo.tag)}</span>
              <span class="gal-title">${escH(photo.title)}</span>
            </figcaption>
          `}
        </figure>
      `;
    }).join('');

    galleryGrid.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        if (item.classList.contains('is-more')) openGalleryModal();
        else showLightbox(Number(item.dataset.index));
      });
    });
  };

  const openGalleryModal = () => {
    if (!galleryModal || !galleryModalGrid) return;
    galleryModalCount.textContent = `${galleryPhotos.length} photos in collection — tap any photo to view full screen`;
    galleryModalGrid.innerHTML = galleryPhotos.map((p, i) => `
      <div class="gallery-modal-thumb" data-index="${i}">
        <img src="${escH(p.src)}" alt="${escH(p.title)}" loading="lazy">
        <span>${escH(p.title)}</span>
      </div>
    `).join('');
    galleryModalGrid.querySelectorAll('.gallery-modal-thumb').forEach(thumb => {
      thumb.addEventListener('click', () => {
        closeGalleryModal();
        showLightbox(Number(thumb.dataset.index));
      });
    });
    galleryModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  };

  const closeGalleryModal = () => {
    if (!galleryModal) return;
    galleryModal.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  };

  document.getElementById('galleryModalClose')?.addEventListener('click', closeGalleryModal);
  galleryModal?.addEventListener('click', e => { if (e.target === galleryModal) closeGalleryModal(); });

  /* ------------------------------------------------------------------------
     10. Full-Screen Lightbox Viewer
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxThumbs = document.getElementById('lightboxThumbs');
  let currentLightboxIdx = 0;

  const renderLightboxThumbs = () => {
    if (!lightboxThumbs) return;
    lightboxThumbs.innerHTML = galleryPhotos.map((p, i) => `
      <button type="button" class="lightbox-thumb ${i === currentLightboxIdx ? 'active' : ''}" data-idx="${i}" aria-label="View ${escH(p.title)}">
        <img src="${escH(p.src)}" alt="" loading="lazy">
      </button>
    `).join('');
    lightboxThumbs.querySelectorAll('.lightbox-thumb').forEach(btn => {
      btn.addEventListener('click', () => showLightbox(Number(btn.dataset.idx)));
    });
    lightboxThumbs.querySelector('.lightbox-thumb.active')?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  const showLightbox = (idx) => {
    if (!galleryPhotos.length) return;
    currentLightboxIdx = (idx + galleryPhotos.length) % galleryPhotos.length;
    const p = galleryPhotos[currentLightboxIdx];
    lightboxImg.src = p.src;
    lightboxImg.alt = p.title;
    lightboxTitle.textContent = p.title;
    lightboxCounter.textContent = `${currentLightboxIdx + 1} / ${galleryPhotos.length}`;
    renderLightboxThumbs();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  };

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => showLightbox(currentLightboxIdx - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => showLightbox(currentLightboxIdx + 1));
  lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  // My Circle Person Detail Popup Modal
  const circleGrid = document.getElementById('circleGrid');
  const circleModal = document.getElementById('circleModal');
  const openCircleModal = (card) => {
    if (!circleModal || !card) return;
    const imgEl = card.querySelector('.circle-media img');
    const name = card.querySelector('.circle-info h3')?.textContent?.trim() || 'Person';
    const relEl = card.querySelector('.relation-badge');
    const rel = relEl?.textContent?.trim() || '';
    const desc = card.querySelector('.circle-info p')?.textContent?.trim() || '';
    const group = card.dataset.group === 'friends' ? 'Friends' : 'Family';

    const mMedia = document.getElementById('circleModalMedia');
    const mImg = document.getElementById('circleModalImg');
    if (imgEl?.getAttribute('src')) {
      mImg.src = imgEl.src;
      mImg.alt = name;
      mMedia.hidden = false;
    } else {
      mMedia.hidden = true;
    }

    const mRel = document.getElementById('circleModalRelation');
    mRel.textContent = rel;
    mRel.hidden = !rel;
    mRel.className = `relation-badge ${card.dataset.group === 'friends' ? 'relation-friend' : 'relation-family'}`;

    document.getElementById('circleModalGroup').textContent = group;
    document.getElementById('circleModalName').textContent = name;
    const mDesc = document.getElementById('circleModalDesc');
    mDesc.textContent = desc;
    mDesc.hidden = !desc;

    circleModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  };

  const closeCircleModal = () => {
    if (!circleModal) return;
    circleModal.hidden = true;
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  };

  circleGrid?.addEventListener('click', e => {
    // Let "Read more" button toggle inline without opening popup
    if (e.target.closest('.read-more-btn')) return;
    const card = e.target.closest('.circle-card');
    if (card) openCircleModal(card);
  });

  document.getElementById('circleModalClose')?.addEventListener('click', closeCircleModal);
  circleModal?.addEventListener('click', e => { if (e.target === circleModal) closeCircleModal(); });

  document.addEventListener('keydown', e => {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightbox(currentLightboxIdx - 1);
      if (e.key === 'ArrowRight') showLightbox(currentLightboxIdx + 1);
    } else if (!circleModal?.hidden && e.key === 'Escape') {
      closeCircleModal();
    } else if (!galleryModal.hidden && e.key === 'Escape') {
      closeGalleryModal();
    }
  });

  /* ------------------------------------------------------------------------
     11. My Circle: Filter + Compact Card View / List View Toggle
     ------------------------------------------------------------------------ */
  const viewCardBtn = document.getElementById('viewCardBtn');
  const viewListBtn = document.getElementById('viewListBtn');
  const circleFilters = document.querySelectorAll('#circleFilters .filter-pill');

  const setCircleView = (mode) => {
    if (!circleGrid) return;
    const isList = mode === 'list';
    circleGrid.classList.toggle('is-list', isList);
    circleGrid.classList.toggle('is-cards', !isList);
    viewCardBtn?.classList.toggle('active', !isList);
    viewListBtn?.classList.toggle('active', isList);
    viewCardBtn?.setAttribute('aria-pressed', String(!isList));
    viewListBtn?.setAttribute('aria-pressed', String(isList));
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };

  viewCardBtn?.addEventListener('click', () => setCircleView('cards'));
  viewListBtn?.addEventListener('click', () => setCircleView('list'));

  circleFilters.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      circleFilters.forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('#circleGrid .circle-card').forEach(card => {
        card.classList.toggle('hidden-item', !(filter === 'all' || card.dataset.group === filter));
      });
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* ------------------------------------------------------------------------
     12. Auto "Read more / Read less" for Long Descriptions
     ------------------------------------------------------------------------ */
  const setupReadMore = () => {
    document.querySelectorAll('.circle-info p, .section-lead').forEach(p => {
      const existingBtn = p.nextElementSibling?.classList.contains('read-more-btn')
        ? p.nextElementSibling
        : null;

      const wasExpanded = p.dataset.expanded === 'true';
      p.classList.add('is-clamped');
      const overflows = p.scrollHeight > p.clientHeight + 2;

      if (!overflows) {
        p.classList.remove('is-clamped');
        delete p.dataset.expanded;
        if (existingBtn) existingBtn.remove();
        return;
      }

      if (wasExpanded) p.classList.remove('is-clamped');

      const btn = existingBtn || document.createElement('button');
      btn.type = 'button';
      btn.className = 'read-more-btn';
      btn.textContent = wasExpanded ? 'Read less' : 'Read more';
      btn.setAttribute('aria-expanded', String(wasExpanded));

      if (!existingBtn) {
        btn.addEventListener('click', () => {
          const expanded = p.dataset.expanded === 'true';
          p.dataset.expanded = String(!expanded);
          p.classList.toggle('is-clamped', expanded);
          btn.textContent = expanded ? 'Read more' : 'Read less';
          btn.setAttribute('aria-expanded', String(!expanded));
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        });
        p.insertAdjacentElement('afterend', btn);
      }
    });
  };

  /* ------------------------------------------------------------------------
     13. Null-Safety Helpers, Image Loading/Error Placeholder & Initial Render
     ------------------------------------------------------------------------ */
  const PLACEHOLDER_IMG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" fill="none">' +
    '<rect width="120" height="90" fill="#1e293b" fill-opacity="0.14"/>' +
    '<rect x="24" y="18" width="72" height="54" rx="6" stroke="#64748b" stroke-width="2.2" stroke-opacity="0.5"/>' +
    '<circle cx="44" cy="36" r="6" fill="#64748b" fill-opacity="0.45"/>' +
    '<path d="M30 66l20-18 14 12 14-11 12 17" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.5"/>' +
    '</svg>'
  );

  // Global safe image loading shimmer & error fallback (never falls back to default asset photos)
  const attachImgSafety = (root = document) => {
    root.querySelectorAll('img').forEach(img => {
      if (img.dataset.safeBound === '1') return;
      img.dataset.safeBound = '1';
      if (!img.complete) img.classList.add('img-loading');
      img.addEventListener('load', () => {
        img.classList.remove('img-loading');
      });
      img.addEventListener('error', () => {
        img.classList.remove('img-loading');
        if (img.dataset.fallbackApplied === '1') return;
        img.dataset.fallbackApplied = '1';
        img.classList.add('img-error');
        img.src = PLACEHOLDER_IMG;
      });
    });
  };

  const s = v => (v == null ? '' : String(v).trim());
  const escH = v => s(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const toggleEl = (el, show) => { if (el) el.hidden = !show; };
  const toggleNavLinks = (hash, show) => {
    document.querySelectorAll(`a[href="${hash}"]`).forEach(a => { a.hidden = !show; });
  };

  renderGalleryGrid();
  attachImgSafety(document);
  initTilt();
  setupReadMore();

  let rmTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(rmTimer);
    rmTimer = setTimeout(setupReadMore, 150);
  }, { passive: true });
  viewCardBtn?.addEventListener('click', () => setTimeout(setupReadMore, 40));
  viewListBtn?.addEventListener('click', () => setTimeout(setupReadMore, 40));

  /* ------------------------------------------------------------------------
     14. Contact Form — Saves Messages to Firebase Firestore (with fallback)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (submitBtn) submitBtn.disabled = true;
      formStatus.textContent = 'Sending your message...';

      try {
        if (typeof window.saveContactMessage === 'function') {
          await window.saveContactMessage({ name, email, message });
          formStatus.textContent = `Thanks${name ? `, ${name}` : ''}! Your message was saved successfully.`;
        } else {
          formStatus.textContent = `Thanks${name ? `, ${name}` : ''}! Message noted — you can also tap WhatsApp for an instant chat.`;
        }
        contactForm.reset();
      } catch (err) {
        console.warn('Database save failed:', err);
        formStatus.textContent = 'Could not save message yet (check Realtime Database rules in Firebase Console). You can also tap WhatsApp!';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     15. Live Firebase Sync + Strict Auto-Hide for Missing / Empty Widgets
     ------------------------------------------------------------------------ */
  const SOCIAL_SVGS = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2 22l5.12-1.52A9.9 9.9 0 1 0 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12a16.5 16.5 0 0 1-1.65-.61c-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.31-.29.48-.15.17-.3.38-.43.5-.14.15-.3.3-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.54 3.58 12 3.58 12 3.58s-7.54 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.86.5 9.4.5 9.4.5s7.54 0 9.4-.5a3 3 0 0 0 2.1-2.12A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.24 3.6L9.6 15.6z"/></svg>'
  };

  const SKILL_SVGS = {
    design: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    idea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z"/></svg>'
  };

  const applyPortfolioData = (data) => {
    if (!data || typeof data !== 'object') return;
    const p = data.profile || {};

    // Live Theme & Mode Configuration from Admin Panel
    if (data.themeConfig && typeof data.themeConfig === 'object') {
      const tc = data.themeConfig;
      const THEME_DEFAULT_MODES = {
        classic: 'dark',
        hacker: 'dark',
        scifi: 'dark',
        cyberpunk: 'dark',
        luxury: 'light',
        aurora: 'dark',
        brutalist: 'light'
      };
      const validStyles = Object.keys(THEME_DEFAULT_MODES);
      const prevStyle = document.documentElement.getAttribute('data-style') || 'classic';
      const nextStyle = (tc.style && validStyles.includes(tc.style)) ? tc.style : prevStyle;
      const styleChanged = nextStyle !== prevStyle;

      if (tc.style && validStyles.includes(tc.style)) {
        document.documentElement.setAttribute('data-style', nextStyle);
        try { localStorage.setItem('portfolio_style', nextStyle); } catch {}
      }
      const allowToggle = tc.allowToggle !== false;
      if (themeToggle) themeToggle.hidden = !allowToggle;

      // Auto-adjust Light/Dark mode when theme changes, toggle is disabled, or no saved preference exists
      const savedMode = (() => { try { return localStorage.getItem('portfolio_theme'); } catch { return null; } })();
      if (styleChanged || !allowToggle || !savedMode) {
        let mode = THEME_DEFAULT_MODES[nextStyle] || tc.defaultMode || 'dark';
        if (tc.defaultMode === 'system' && !THEME_DEFAULT_MODES[nextStyle]) {
          mode = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
        }
        const resolved = mode === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', resolved);
        if (styleChanged) {
          try { localStorage.setItem('portfolio_theme', resolved); } catch {}
        }
      }
    }

    if (s(p.brand)) document.querySelectorAll('.brand-logo span:first-child').forEach(el => { el.textContent = s(p.brand); });
    const heroNameSpan = document.querySelector('.hero-title .text-teal');
    if (heroNameSpan && s(p.name)) heroNameSpan.innerHTML = `${escH(p.name)}<span class="text-navy">.</span>`;
    if (s(p.name)) document.title = `${s(p.name)} — Personal Portfolio & Bio Data`;
    const heroSub = document.querySelector('.hero-subtitle');
    if (heroSub) { heroSub.textContent = s(p.subtitle); toggleEl(heroSub, !!s(p.subtitle)); }
    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) { heroDesc.textContent = s(p.heroDesc); toggleEl(heroDesc, !!s(p.heroDesc)); }
    const portrait = document.querySelector('.hero-portrait');
    const stageWrap = document.querySelector('.hero-stage-wrap');
    if (portrait && stageWrap) {
      if (s(p.portrait)) { portrait.src = s(p.portrait); toggleEl(stageWrap, true); }
      else toggleEl(stageWrap, false);
    }

    const statsWrap = document.querySelector('.hero-highlights');
    if (statsWrap) {
      const stats = [[p.stat1Val, p.stat1Lbl], [p.stat2Val, p.stat2Lbl], [p.stat3Val, p.stat3Lbl]].filter(([v, l]) => s(v) || s(l));
      statsWrap.innerHTML = stats.map(([v, l], idx) =>
        `${idx > 0 ? '<div class="hero-stat-sep" aria-hidden="true"></div>' : ''}<div class="hero-stat"><strong>${escH(v)}</strong><span>${escH(l)}</span></div>`
      ).join('');
      toggleEl(statsWrap, stats.length > 0);
    }

    const aboutLead = document.querySelector('#about .section-lead');
    if (aboutLead) { aboutLead.textContent = s(p.aboutLead); toggleEl(aboutLead, !!s(p.aboutLead)); }
    const factsGrid = document.querySelector('.about-facts-grid');
    const factEntries = [['NAME', p.name, false], ['PROFESSION', p.profession, false], ['LOCATION', p.location, false], ['EMAIL', p.email, true]].filter(([, val]) => !!s(val));
    if (factsGrid) {
      factsGrid.innerHTML = factEntries.map(([lbl, val, isMail]) =>
        `<div class="fact-item"><span class="fact-label">${lbl}</span>${isMail ? `<a href="mailto:${escH(val)}" class="fact-value fact-link">${escH(val)}</a>` : `<span class="fact-value">${escH(val)}</span>`}</div>`
      ).join('');
      toggleEl(factsGrid, factEntries.length > 0);
    }
    const showAbout = !!s(p.aboutLead) || factEntries.length > 0;
    toggleEl(document.getElementById('about'), showAbout);
    toggleNavLinks('#about', showAbout);

    const directRow = document.querySelector('.contact-direct-row');
    if (directRow) {
      const pills = [];
      if (s(p.email)) pills.push(`<a href="mailto:${escH(p.email)}" class="direct-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><span>${escH(p.email)}</span></a>`);
      if (s(p.phone)) pills.push(`<a href="tel:${escH(s(p.phone).replace(/\s+/g, ''))}" class="direct-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>${escH(p.phone).replace(/ /g, '&nbsp;')}</span></a>`);
      directRow.innerHTML = pills.join('');
      toggleEl(directRow, pills.length > 0);
    }
    const waBtn = document.querySelector('.btn-whatsapp');
    if (waBtn) {
      const waDigits = s(p.whatsapp).replace(/\D/g, '');
      toggleEl(waBtn, !!waDigits);
      if (waDigits) waBtn.href = `https://wa.me/${waDigits}?text=Hello%21%20I%20visited%20your%20portfolio%20website.`;
    }
    const mapCard = document.querySelector('.map-frame-card');
    if (mapCard) {
      const q = s(p.mapQuery);
      toggleEl(mapCard, !!q);
      if (q) {
        const iframe = mapCard.querySelector('iframe');
        if (iframe) iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=en&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        const locStrong = mapCard.querySelector('.map-info-text strong');
        const locSpan = mapCard.querySelector('.map-info-text span');
        const dirBtn = mapCard.querySelector('.map-info-bar a');
        if (locStrong) locStrong.textContent = s(p.location) || q;
        if (locSpan) { locSpan.textContent = s(p.address); toggleEl(locSpan, !!s(p.address)); }
        if (dirBtn) dirBtn.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
      }
    }

    const toArr = v => (Array.isArray(v) ? v.filter(Boolean) : (v && typeof v === 'object' ? Object.values(v).filter(Boolean) : []));
    const DEFAULT_USER_ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'%3E%3Crect width='240' height='240' fill='%231e293b'/%3E%3Ccircle cx='120' cy='90' r='40' fill='%2364748b'/%3E%3Cpath d='M50 205c0-39 31-70 70-70s70 31 70 70' fill='%2364748b'/%3E%3C/svg%3E";

    const validSocials = toArr(data.socials).filter(x => x && s(x.url) && s(x.platform));
    const heroSoc = document.querySelector('.hero-socials');
    if (heroSoc) {
      heroSoc.innerHTML = validSocials.map(x => {
        const brand = s(x.platform).toLowerCase();
        return `<a href="${escH(x.url)}" target="_blank" rel="noopener noreferrer" class="social-mini" data-brand="${escH(brand)}" aria-label="${escH(brand)}" title="${escH(brand)}">${SOCIAL_SVGS[brand] || ''}</a>`;
      }).join('');
      toggleEl(heroSoc, validSocials.length > 0);
    }
    const socialHub = document.querySelector('.social-hub');
    const socialGrid = document.querySelector('.social-grid');
    if (socialGrid && socialHub) {
      socialGrid.innerHTML = validSocials.map(x => {
        const brand = s(x.platform).toLowerCase();
        const label = brand[0].toUpperCase() + brand.slice(1);
        return `<a href="${escH(x.url)}" target="_blank" rel="noopener noreferrer" class="social-tile tilt-card" data-brand="${escH(brand)}">${SOCIAL_SVGS[brand] || ''}<div><strong>${escH(label)}</strong><span>${escH(x.handle || label)}</span></div></a>`;
      }).join('');
      toggleEl(socialHub, validSocials.length > 0);
    }

    const skillsArr = toArr(data.skills);
    if (true) {
      const cat = window.SkillsCatalog;
      const cfg = {
        layout: 'cards',
        colsDesktop: 6,
        colsTablet: 3,
        colsMobile: 2,
        showProficiency: false,
        showExperience: false,
        showFeatured: true,
        collapsibleCategories: false,
        ...(data.skillsConfig || {})
      };

      const validSkills = skillsArr
        .map((x, i) => (cat ? cat.normalizeSkill(x, i) : x))
        .filter(x => x && s(x.title) && x.visible !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

      const sGrid = document.querySelector('.skills-grid');
      if (sGrid) {
        sGrid.style.setProperty('--sk-cols-d', String(cfg.colsDesktop));
        sGrid.style.setProperty('--sk-cols-t', String(cfg.colsTablet));
        sGrid.style.setProperty('--sk-cols-m', String(cfg.colsMobile));
        sGrid.dataset.layout = cfg.layout;

        const renderSkIcon = x => {
          if (x.customIcon) {
            return x.customIcon.startsWith('<svg') ? x.customIcon : `<img src="${escH(x.customIcon)}" alt="">`;
          }
          if (cat && typeof cat.getLucideSvg === 'function') return cat.getLucideSvg(x.icon);
          return SKILL_SVGS[s(x.icon)] || SKILL_SVGS.design;
        };

        const renderCard = x => {
          const prof = cfg.showProficiency && x.proficiency !== '' && x.proficiency != null ? Number(x.proficiency) : null;
          const exp = cfg.showExperience && s(x.experience) ? s(x.experience) : '';
          const feat = cfg.showFeatured && x.featured;
          return `
            <article class="skill-card tilt-card ${feat ? 'is-featured' : ''}">
              ${feat ? '<span class="skill-feat-star" title="Featured skill">&#9733;</span>' : ''}
              <div class="skill-icon">${renderSkIcon(x)}</div>
              <div class="skill-copy">
                <h3>${escH(x.title)}</h3>
                ${s(x.desc) ? `<p>${escH(x.desc)}</p>` : ''}
                ${exp ? `<span class="skill-exp-pill">${escH(exp)}</span>` : ''}
                ${prof !== null ? `<div class="skill-prof" aria-label="Proficiency ${prof}%"><span style="width:${Math.max(0, Math.min(100, prof))}%"></span></div>` : ''}
              </div>
            </article>
          `;
        };

        if (cfg.layout === 'categories') {
          const groups = new Map();
          validSkills.forEach(sk => {
            const key = s(sk.category) || 'Other';
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(sk);
          });
          sGrid.innerHTML = Array.from(groups.entries()).map(([catName, items]) => {
            const inner = `<div class="skills-cat-cards">${items.map(renderCard).join('')}</div>`;
            if (cfg.collapsibleCategories) {
              return `<details class="skills-cat-group" open><summary>${escH(catName)} <span>${items.length}</span></summary>${inner}</details>`;
            }
            return `<div class="skills-cat-group"><h3 class="skills-cat-title">${escH(catName)}</h3>${inner}</div>`;
          }).join('');
        } else if (cfg.layout === 'chips') {
          sGrid.innerHTML = validSkills.map(x => `
            <span class="skill-chip ${cfg.showFeatured && x.featured ? 'is-featured' : ''}">
              <span class="skill-chip-ico">${renderSkIcon(x)}</span>
              <span>${escH(x.title)}</span>
              ${cfg.showExperience && s(x.experience) ? `<small>${escH(x.experience)}</small>` : ''}
            </span>
          `).join('');
        } else {
          sGrid.innerHTML = validSkills.map(renderCard).join('');
        }
      }
      toggleEl(document.getElementById('skills'), validSkills.length > 0);
      toggleNavLinks('#skills', validSkills.length > 0);
    }

    const validPhotos = toArr(data.gallery).filter(x => x && s(x.src));
    galleryPhotos.length = 0;
    validPhotos.forEach(x => galleryPhotos.push({ src: s(x.src), tag: s(x.tag) || 'Moments', title: s(x.title) || 'Photo' }));
    renderGalleryGrid();
    toggleEl(document.getElementById('gallery'), validPhotos.length > 0);
    toggleNavLinks('#gallery', validPhotos.length > 0);

    if (circleGrid) {
      const validPeople = toArr(data.circle).filter(x => x && s(x.name));
      circleGrid.innerHTML = validPeople.map(c => {
        const grp = c.group === 'friends' ? 'friends' : 'family';
        const badgeCls = grp === 'friends' ? 'relation-friend' : 'relation-family';
        const safeImg = s(c.img) || DEFAULT_USER_ICON;
        return `<article class="circle-card tilt-card" data-group="${grp}"><div class="circle-media"><img src="${escH(safeImg)}" alt="${escH(c.name)}" loading="lazy">${s(c.relation) ? `<span class="relation-badge ${badgeCls}">${escH(c.relation)}</span>` : ''}</div><div class="circle-info"><h3>${escH(c.name)}</h3>${s(c.desc) ? `<p>${escH(c.desc)}</p>` : ''}</div></article>`;
      }).join('');
      toggleEl(document.getElementById('circle'), validPeople.length > 0);
      toggleNavLinks('#circle', validPeople.length > 0);
    }

    const bd = (data.biodata && typeof data.biodata === 'object') ? data.biodata : {};
    if (true) {
      const personal = toArr(bd.personal).filter(r => r && (s(r.key) || s(r.val)));
      const family = toArr(bd.family).filter(r => r && (s(r.key) || s(r.val)));
      const education = toArr(bd.education).filter(r => r && (s(r.qual) || s(r.inst)));
      const career = toArr(bd.career).filter(r => r && (s(r.org) || s(r.role)));
      const contact = toArr(bd.contact).filter(r => r && (s(r.key) || s(r.val)));

      const renderBioGrid = (id, rows) => {
        const pEl = document.getElementById(id);
        if (!pEl) return;
        pEl.innerHTML = `<div class="bio-grid">${rows.map(r => `<div class="bio-row${r.full ? ' bio-row-full' : ''}"><span class="bio-key">${escH(r.key)}</span><span class="bio-val">${escH(r.val)}</span></div>`).join('')}</div>`;
      };
      renderBioGrid('panel-personal', personal);
      renderBioGrid('panel-family', family);
      renderBioGrid('panel-contact', contact);

      const eduPanel = document.getElementById('panel-education');
      if (eduPanel) {
        let html = '';
        if (education.length) {
          html += `<div class="table-wrap"><h3 class="table-heading">Educational Background</h3><table class="bio-table"><thead><tr><th>Qualification</th><th>Institution / University</th><th>Year</th><th>Score</th></tr></thead><tbody>${education.map(r => `<tr><td><strong>${escH(r.qual)}</strong></td><td>${escH(r.inst)}</td><td>${escH(r.year)}</td><td>${s(r.score) ? `<span class="score-pill">${escH(r.score)}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
        }
        if (career.length) {
          html += `<div class="table-wrap${education.length ? ' mt-lg' : ''}"><h3 class="table-heading">Work Experience</h3><table class="bio-table"><thead><tr><th>Organization</th><th>Designation</th><th>Period</th><th>Responsibilities</th></tr></thead><tbody>${career.map(r => `<tr><td><strong>${escH(r.org)}</strong></td><td>${escH(r.role)}</td><td>${escH(r.period)}</td><td>${escH(r.desc)}</td></tr>`).join('')}</tbody></table></div>`;
        }
        eduPanel.innerHTML = html;
      }

      const tabAvailability = {
        personal: personal.length > 0,
        family: family.length > 0,
        education: education.length > 0 || career.length > 0,
        contact: contact.length > 0
      };
      let firstVisible = null;
      document.querySelectorAll('.bio-tab').forEach(tab => {
        const show = !!tabAvailability[tab.dataset.tab];
        toggleEl(tab, show);
        if (show && !firstVisible) firstVisible = tab;
      });
      const anyBio = !!firstVisible;
      toggleEl(document.getElementById('biodata'), anyBio);
      toggleNavLinks('#biodata', anyBio);
      if (firstVisible) firstVisible.click();
    }

    attachImgSafety(document);
    initTilt();
    setupReadMore();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };

  // Start live Realtime Database sync once firebase-config.js finishes loading
  let lastPortfolioData = null;
  const startSync = (tries = 0) => {
    if (typeof window.listenPortfolioData === 'function') {
      window.listenPortfolioData(d => {
        lastPortfolioData = d;
        applyPortfolioData(d);
      });
    } else if (tries < 20) {
      setTimeout(() => startSync(tries + 1), 150);
    }
  };
  startSync();

  // Re-render Lucide icons once deferred UMD & catalog module are both ready
  let lucideTries = 0;
  const waitLucidePublic = () => {
    if (window.lucide?.icons && window.SkillsCatalog) {
      if (lastPortfolioData) applyPortfolioData(lastPortfolioData);
    } else if (lucideTries++ < 25) {
      setTimeout(waitLucidePublic, 120);
    }
  };
  setTimeout(waitLucidePublic, 100);
});
