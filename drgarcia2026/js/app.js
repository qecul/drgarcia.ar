/**
 * Dr. Garcia Galvan - App JS 2026
 * Funcionalidad general del sitio
 */

'use strict';

document.addEventListener('DOMContentLoaded', function() {

  // --- Navbar scroll effect ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function() {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // --- Bootstrap Tooltips ---
  const tooltipTriggers = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggers.forEach(function(el) {
    new bootstrap.Tooltip(el);
  });

  // --- Copy CBU to clipboard (modern API) ---
  const copyButtons = document.querySelectorAll('[data-copy-target]');
  copyButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.value || targetEl.textContent;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(function() {
          showCopyFeedback(btn);
        }).catch(function() {
          fallbackCopy(targetEl);
          showCopyFeedback(btn);
        });
      } else {
        fallbackCopy(targetEl);
        showCopyFeedback(btn);
      }
    });
  });

  function fallbackCopy(el) {
    if (el.select) {
      el.select();
      el.setSelectionRange(0, 99999);
    }
    try {
      document.execCommand('copy');
    } catch (err) {
      // silently fail
    }
  }

  function showCopyFeedback(btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = 'CBU Copiado';
    btn.classList.add('btn-success');
    btn.classList.remove('btn-warning');

    const feedback = btn.closest('.cbu-container')?.querySelector('.copy-feedback');
    if (feedback) {
      feedback.classList.add('show');
    }

    setTimeout(function() {
      btn.innerHTML = originalText;
      btn.classList.remove('btn-success');
      btn.classList.add('btn-warning');
      if (feedback) feedback.classList.remove('show');
    }, 2500);
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Close mobile navbar on link click ---
  const navbarCollapse = document.querySelector('.navbar-collapse');
  if (navbarCollapse) {
    navbarCollapse.querySelectorAll('.nav-link, .dropdown-item').forEach(function(link) {
      link.addEventListener('click', function() {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }

});
