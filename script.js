/* =============================================
   LOS ANGELES FAMILY MEDICAL CLINIC
   script.js — Interactions & Animations
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ===== DYNAMIC YEAR IN FOOTER ===== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===== ANIMATED BACKGROUND PARTICLES ===== */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const PARTICLE_COUNT = 24;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${40 + Math.random() * 55}%;
        --dur: ${6 + Math.random() * 10}s;
        --delay: ${-Math.random() * 12}s;
        opacity: 0;
        width: ${2 + Math.random() * 4}px;
        height: ${2 + Math.random() * 4}px;
      `;
      particlesContainer.appendChild(p);
    }
  }

  /* ===== STICKY HEADER ===== */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once

  /* ===== ACTIVE NAV LINK ON SCROLL ===== */
  const sections = document.querySelectorAll('main [id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* ===== MOBILE HAMBURGER MENU ===== */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  hamburger?.addEventListener('click', () => {
    const isOpen = navLinksEl.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on nav link click
  navLinksEl?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navLinksEl?.classList.contains('open') &&
        !navLinksEl.contains(e.target) &&
        !hamburger?.contains(e.target)) {
      navLinksEl.classList.remove('open');
      hamburger?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ===== SCROLL REVEAL ANIMATIONS ===== */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ===== BACK TO TOP BUTTON ===== */
  const backToTopBtn = document.getElementById('backToTop');

  const toggleBackToTop = () => {
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', window.scrollY > 400);
    }
  };

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== SMOOTH ANCHOR SCROLLING ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement)
          .getPropertyValue('--nav-height')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===== CONTACT FORM ===== */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const setError = (input, hasError) => {
    input.classList.toggle('error', hasError);
  };

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const firstNameEl = form.querySelector('#firstName');
    const lastNameEl = form.querySelector('#lastName');
    const emailEl = form.querySelector('#email');

    let valid = true;

    if (!firstNameEl.value.trim()) { setError(firstNameEl, true); valid = false; }
    else setError(firstNameEl, false);

    if (!lastNameEl.value.trim()) { setError(lastNameEl, true); valid = false; }
    else setError(lastNameEl, false);

    if (!validateEmail(emailEl.value)) { setError(emailEl, true); valid = false; }
    else setError(emailEl, false);

    if (!valid) return;

    // Simulate form submission
    const btnText = form.querySelector('.btn-text');
    const btnLoader = form.querySelector('.btn-loader');
    const submitBtn = form.querySelector('button[type="submit"]');

    submitBtn.disabled = true;
    if (btnText) btnText.hidden = true;
    if (btnLoader) btnLoader.hidden = false;

    await new Promise(resolve => setTimeout(resolve, 1400));

    submitBtn.disabled = false;
    if (btnText) btnText.hidden = false;
    if (btnLoader) btnLoader.hidden = true;

    if (formSuccess) {
      formSuccess.hidden = false;
      form.reset();
      setTimeout(() => { formSuccess.hidden = true; }, 6000);
    }
  });

  // Clear error on input
  form?.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => setError(el, false));
  });

  /* ===== PHONE NUMBER FORMATTER ===== */
  const phoneInput = document.getElementById('phone');
  phoneInput?.addEventListener('input', (e) => {
    const raw = e.target.value.replace(/\D/g, '').substring(0, 10);
    if (raw.length === 0) { e.target.value = ''; return; }
    if (raw.length <= 3) { e.target.value = `(${raw}`; return; }
    if (raw.length <= 6) { e.target.value = `(${raw.slice(0,3)}) ${raw.slice(3)}`; return; }
    e.target.value = `(${raw.slice(0,3)}) ${raw.slice(3,6)}-${raw.slice(6)}`;
  });

  /* ===== SERVICE CARD TILT EFFECT ===== */
  const cards = document.querySelectorAll('.service-card, .review-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ===== ANIMATED COUNTER for STATS ===== */
  const statNums = document.querySelectorAll('.stat-num');

  const animateCounter = (el, target, suffix = '', duration = 1500) => {
    const start = performance.now();
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(ease * target);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(update);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent;
      if (text.includes('4.2')) {
        let v = 0;
        const start = performance.now();
        const animate = (now) => {
          const p = Math.min((now - start) / 1200, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          v = (ease * 4.2).toFixed(1);
          el.textContent = v + '★';
          if (p < 1) requestAnimationFrame(animate);
          else el.textContent = '4.2★';
        };
        requestAnimationFrame(animate);
      } else if (text.includes('10+')) {
        animateCounter(el, 10, '+');
      }
      statsObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => statsObserver.observe(el));

  /* ===== TYPING CURSOR FOR HERO TITLE ===== */
  // Subtle breathing animation already handled via CSS

  console.log('LA Family Medical Clinic — website loaded ✓');
});
