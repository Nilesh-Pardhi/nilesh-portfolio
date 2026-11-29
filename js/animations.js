/* ==============================================================================
   NILESH PARDHI PORTFOLIO — Premium Animation Engine
   Scroll-triggered reveals, counters, tilt, cursor trail, skill bars
   ============================================================================== */

/* ---- 1. SCROLL REVEAL (IntersectionObserver) ---- */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Don't unobserve — keep visible
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(
    '.reveal-fade-up, .reveal-fade-left, .reveal-fade-right, .reveal-scale, .stagger-child'
  ).forEach(el => observer.observe(el));
})();

/* ---- 2. NAVBAR SCROLL SHADOW ---- */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const handler = () => {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handler, { passive: true });
  handler();
})();

/* ---- 3. ACTIVE NAV LINK (Scroll Spy) ---- */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  if (!sections.length || !links.length) return;

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => spy.observe(s));
})();

/* ---- 4. ANIMATED NUMBER COUNTERS ---- */
(function initCounters() {
  const counters = document.querySelectorAll('.about-stat-num');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.target || el.textContent.replace(/\D/g, ''), 10);
    const suffix = el.dataset.suffix || (el.textContent.includes('+') ? '+' : '');
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => {
    const val = parseInt(el.textContent.replace(/\D/g, ''), 10);
    el.dataset.target = val;
    el.textContent = '0';
    obs.observe(el);
  });
})();

/* ---- 5. SMOOTH TYPING CYCLE (hero) ---- */
(function initTypingCycle() {
  const el = document.getElementById('cycling-text-element');
  if (!el) return;

  const phrases = [
    'Python & Pandas',
    'SQL Queries',
    'Power BI Dashboards',
    'Data Cleaning & EDA',
    'Business Insights',
    'Excel & Analytics',
  ];

  let idx = 0, charIdx = 0, deleting = false;

  const type = () => {
    const current = phrases[idx];
    if (!deleting) {
      charIdx++;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 68);
    } else {
      charIdx--;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        idx = (idx + 1) % phrases.length;
        setTimeout(type, 300);
        return;
      }
      setTimeout(type, 38);
    }
  };
  setTimeout(type, 1200);
})();

/* ---- 6. CARD TILT on mouse move ---- */
(function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('.pcard, .skill-category-card, .info-card, .about-edu-mini-card, .cert-card, .achievement-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ---- 7. BEAUTIFUL CUSTOM MOUSE CURSOR + AMBIENT GLOW ---- */
(function initCustomCursor() {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  document.body.classList.add('has-custom-cursor');

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';

  document.body.append(glow, ring, dot);

  let mx = -300, my = -300;
  let rx = -300, ry = -300;
  let gx = -300, gy = -300;
  let visible = false;

  const interactiveSelector = 'a, button, input, textarea, select, [role="button"], .pcard, .cert-card, .skill-chip, .achievement-card';

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx; ry = my;
      gx = mx; gy = my;
      glow.classList.add('is-active');
      ring.classList.add('is-active');
      dot.classList.add('is-active');
    }
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
  }, { passive: true });

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.add('is-hover');
      dot.classList.add('is-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      ring.classList.remove('is-hover');
      dot.classList.remove('is-hover');
    }
  });

  document.addEventListener('mousedown', () => {
    ring.classList.add('is-pressed');
    dot.classList.add('is-pressed');
  });

  document.addEventListener('mouseup', () => {
    ring.classList.remove('is-pressed');
    dot.classList.remove('is-pressed');
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    glow.classList.remove('is-active');
    ring.classList.remove('is-active');
    dot.classList.remove('is-active');
  });

  (function animateCursor() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    gx += (mx - gx) * 0.08;
    gy += (my - gy) * 0.08;

    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  })();
})();

/* ---- 8. SKILL CHIP STAGGER ON ENTER ---- */
(function initSkillChipStagger() {
  document.querySelectorAll('.skills-chips-wrapper').forEach(wrapper => {
    const chips = wrapper.querySelectorAll('.skill-chip');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          chips.forEach((chip, i) => {
            chip.style.transitionDelay = `${i * 55}ms`;
            chip.classList.add('chip-visible');
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    obs.observe(wrapper);
  });
})();

/* ---- 9. SECTION HEADER LINE DRAW ---- */
(function initSectionHeaderAnim() {
  document.querySelectorAll('.section-header').forEach(header => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('header-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    obs.observe(header);
  });
})();

/* ---- 10. MOBILE NAV TOGGLE ---- */
(function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const drawer = document.getElementById('mobile-menu-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    drawer.classList.toggle('open', !open);
    document.body.classList.toggle('nav-open', !open);
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      drawer.classList.remove('open');
      document.body.classList.remove('nav-open');
    });
  });
})();

/* ---- 11. BACK TO TOP BUTTON ---- */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ---- 12. SECTION PROGRESS BAR ---- */
(function initProgressBar() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / docH * 100) + '%';
  }, { passive: true });
})();

