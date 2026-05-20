// Un Nuevo Amanecer — Navigation Script

document.addEventListener('DOMContentLoaded', () => {

  // ── Dropdown menus (click to open/close) ──────────────
  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(dd => {
    const toggle = dd.querySelector('.has-drop');
    if (!toggle) return;

    toggle.addEventListener('click', e => {
      e.preventDefault();
      const isOpen = dd.classList.contains('open');
      // close all
      dropdowns.forEach(d => d.classList.remove('open'));
      // re-open if it wasn't already
      if (!isOpen) dd.classList.add('open');
    });
  });

  // close when clicking outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.dropdown')) {
      dropdowns.forEach(d => d.classList.remove('open'));
    }
  });

  // ── Highlight active nav link ──────────────────────────
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.style.color = 'var(--teal)';
  });

  // ── Subtle header shadow on scroll ────────────────────
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 60
      ? '0 2px 30px rgba(0,0,0,.13)'
      : '0 2px 24px rgba(0,0,0,.08)';
  }, { passive: true });

  // ── Smooth scroll for anchor links ─────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  // ── Fade-in animation on scroll ────────────────────────
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity = '1';
        en.target.style.transform = 'translateY(0)';
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.photo-card, .involve-card, .split-img, .split-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    io.observe(el);
  });

});
