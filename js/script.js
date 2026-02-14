(function () {
  'use strict';

  // ----- Particles -----
  const particlesEl = document.getElementById('particles');
  const particleCount = 40;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 15 + 's';
    p.style.animationDuration = 12 + Math.random() * 8 + 's';
    particlesEl.appendChild(p);
  }

  // ----- Mobile nav -----
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // ----- Smooth scroll for anchor links -----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ----- Animated skill bars on scroll -----
  const skillBars = document.querySelectorAll('.skill-fill');
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.3 };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const level = fill.getAttribute('data-level') || 0;
        fill.style.width = level + '%';
        observer.unobserve(fill);
      }
    });
  }, observerOptions);

  skillBars.forEach(function (bar) {
    observer.observe(bar);
  });

  // ----- Section reveal on scroll -----
  const sections = document.querySelectorAll('.section');
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    },
    { rootMargin: '-80px 0px -50px 0px', threshold: 0 }
  );
  sections.forEach(function (s) {
    sectionObserver.observe(s);
  });

  // ----- Header scroll effect -----
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const scroll = window.scrollY;
    if (scroll > 80) {
      header.style.background = 'rgba(22, 22, 31, 0.95)';
    } else {
      header.style.background = 'rgba(22, 22, 31, 0.85)';
    }
    lastScroll = scroll;
  });

  // ----- Contact form -----
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      // Simulate send – replace with real endpoint later
      setTimeout(function () {
        btn.textContent = 'Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        form.reset();
        setTimeout(function () {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 2500);
      }, 800);
    });
  }
})();
