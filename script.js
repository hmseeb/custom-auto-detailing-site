/* ============================================================
   Custom Auto Detailing — Main Script
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Navbar scroll behavior ---------- */
  const navbar  = document.getElementById('navbar');

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ---------- Mobile menu toggle ---------- */
  const toggleBtn  = document.querySelector('.navbar__toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open');
      toggleBtn.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.setAttribute('aria-hidden', String(isOpen));
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        toggleBtn.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---------- Back to top button ---------- */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    function toggleBackToTop() {
      if (window.scrollY > 400) {
        backToTop.hidden = false;
      } else {
        backToTop.hidden = true;
      }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealTargets = [
    '.service-card',
    '.why-feature',
    '.gallery__item',
    '.testimonial-card',
    '.contact__item',
    '.section-header',
    '.contact__form',
    '.contact__info',
    '.why-us__media',
    '.why-us__content',
  ];

  function addRevealClass() {
    revealTargets.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (el, i) {
        el.classList.add('reveal');
        // Stagger sibling cards
        el.style.transitionDelay = (i % 6) * 80 + 'ms';
      });
    });
  }

  function createObserver() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  addRevealClass();
  createObserver();

  /* ---------- Contact form ---------- */
  const form        = document.getElementById('quote-form');
  const formSuccess = document.getElementById('form-success');

  if (form && formSuccess) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic client-side validation
      const name  = form.querySelector('#name');
      const phone = form.querySelector('#phone');

      if (!name.value.trim()) {
        name.focus();
        shakeField(name);
        return;
      }

      if (!phone.value.trim()) {
        phone.focus();
        shakeField(phone);
        return;
      }

      // Simulate form submission (no backend needed per constraints)
      const submitBtn = form.querySelector('[type="submit"]');
      submitBtn.disabled   = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(function () {
        formSuccess.hidden = false;
      }, 800);
    });
  }

  function shakeField(input) {
    input.style.borderColor = '#E8272A';
    input.style.animation   = 'none';
    requestAnimationFrame(function () {
      input.style.animation = 'shake 0.35s ease';
    });
    setTimeout(function () {
      input.style.borderColor = '';
    }, 2000);
  }

  /* ---------- Dynamic footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- CSS keyframe for shake (injected) ---------- */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-6px); }
      40%       { transform: translateX(6px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(style);

})();
