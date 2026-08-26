/**
 * SKYTOP TRAVEL & TOURS - ABOUT PAGE JAVASCRIPT
 * Handles Dynamic Header/Footer Inclusion, Navigation, Mobile Drawer, Link Highlighting, and Page Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Dynamic HTML Inclusion function for Header & Footer
  async function loadIncludes() {
    const includes = document.querySelectorAll('[data-include]');
    for (const el of includes) {
      const file = el.getAttribute('data-include');
      if (file) {
        try {
          const resp = await fetch(file);
          if (resp.ok) {
            el.innerHTML = await resp.text();
          }
        } catch (e) {
          console.warn('Could not load include file:', file, e);
        }
      }
    }
    initNavigation();
  }

  // 2. Navigation & Mobile Drawer Interaction
  function initNavigation() {
    // Robust Event Delegation for Navigation Drawer (Click handling for toggle, close & backdrop)
    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('#mobileMenuToggle');
      const closeBtn = e.target.closest('#drawerClose');
      const backdrop = e.target.closest('#backdropOverlay');

      const drawer = document.getElementById('mobileNavDrawer');
      const backdropOverlay = document.getElementById('backdropOverlay');

      if (toggleBtn) {
        e.preventDefault();
        if (drawer) drawer.classList.add('open');
        if (backdropOverlay) backdropOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else if (closeBtn || backdrop) {
        e.preventDefault();
        if (drawer) drawer.classList.remove('open');
        if (backdropOverlay) backdropOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });

    // Active Navigation Link Highlighting for About Page
    const currentPath = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll('.nav-menu .nav-link, .mobile-nav-links a');
    navLinks.forEach(link => {
      const href = link.getAttribute('href')?.toLowerCase() || '';
      if ((currentPath.includes('about.html') && href.includes('about.html')) ||
          (currentPath.includes('destinations.html') && href.includes('destinations.html')) ||
          (currentPath.includes('book.html') && href.includes('book.html')) ||
          ((currentPath.endsWith('/') || currentPath.includes('index.html')) && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // 3. Smooth Scroll for Internal Anchors (e.g. #our-team)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // 4. Newsletter Form Submission Handler
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput && emailInput.value) {
        alert(`Thank you for subscribing to Skytop Newsletter with ${emailInput.value}!`);
        emailInput.value = '';
      }
    });
  }

  // 5. Team Card & Guide Active Toggle Support
  const teamCards = document.querySelectorAll('.team-card, .guide-card-box');
  teamCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.social-dot')) return;
      const inner = card.querySelector('.guide-info-inner');
      if (!inner) return;
      const wasActive = inner.classList.contains('active-guide');
      document.querySelectorAll('.guide-info-inner').forEach(el => el.classList.remove('active-guide'));
      if (!wasActive) {
        inner.classList.add('active-guide');
      }
    });
  });

  // Execute Dynamic HTML Inclusion
  loadIncludes();

});
