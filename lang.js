// Un Nuevo Amanecer — Language Toggle Engine
// Works across all pages automatically

(function () {
  'use strict';

  // ── Current language ────────────────────────────────
  let currentLang = localStorage.getItem('una_lang') || 'en';

  // ── Apply translations to every [data-i18n] element ──
  function applyLang(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const entry = TRANSLATIONS[key];
      if (!entry) return;

      const text = entry[lang];
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = text;
      } else {
        el.innerHTML = text;
      }
    });

    // Update <html lang=""> attribute
    document.documentElement.lang = lang;

    // Update toggle button appearance
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.innerHTML = lang === 'en'
        ? '<span class="lang-flag">🇵🇷</span> Español'
        : '<span class="lang-flag">🇺🇸</span> English';
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
    }

    // Save preference
    currentLang = lang;
    localStorage.setItem('una_lang', lang);
  }

  // ── Toggle handler ───────────────────────────────────
  function toggleLang() {
    applyLang(currentLang === 'en' ? 'es' : 'en');
  }

  // ── Inject toggle button into nav ────────────────────
  function injectToggleButton() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;

    const btn = document.createElement('button');
    btn.id = 'lang-toggle';
    btn.className = 'lang-toggle-btn';
    btn.innerHTML = currentLang === 'en'
      ? '<span class="lang-flag">🇵🇷</span> Español'
      : '<span class="lang-flag">🇺🇸</span> English';
    btn.setAttribute('aria-label', currentLang === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
    btn.addEventListener('click', toggleLang);

    nav.appendChild(btn);
  }

  // ── Boot ─────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    injectToggleButton();
    applyLang(currentLang);

    // Also hook up dropdown close logic (consolidated here)
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dd => {
      const toggle = dd.querySelector('.has-drop');
      if (!toggle) return;
      toggle.addEventListener('click', e => {
        e.preventDefault();
        const isOpen = dd.classList.contains('open');
        dropdowns.forEach(d => d.classList.remove('open'));
        if (!isOpen) dd.classList.add('open');
      });
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.dropdown')) {
        dropdowns.forEach(d => d.classList.remove('open'));
      }
    });

    // Highlight active page link
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a => {
      if (a.getAttribute('href') === page) a.style.color = 'var(--teal)';
    });

    // Header shadow on scroll
    const header = document.querySelector('.site-header');
    if (header) {
      window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 60
          ? '0 2px 30px rgba(0,0,0,.13)'
          : '0 2px 24px rgba(0,0,0,.08)';
      }, { passive: true });
    }

    // Fade-in on scroll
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

})();
