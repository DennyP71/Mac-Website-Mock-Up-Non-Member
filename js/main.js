/* ============================================
   Multnomah Athletic Club — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const sidePanel = document.getElementById('side-panel');
  const overlay = document.getElementById('panel-overlay');
  const closeBtn = document.getElementById('close-panel');
  const header = document.getElementById('header');

  // --- Side Panel Toggle ---
  function openPanel() {
    sidePanel.classList.add('open');
    overlay.classList.add('visible');
    hamburger.classList.add('hamburger-active');
    document.body.style.overflow = 'hidden';
  }

  function closePanel() {
    sidePanel.classList.remove('open');
    overlay.classList.remove('visible');
    hamburger.classList.remove('hamburger-active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (sidePanel.classList.contains('open')) {
      closePanel();
    } else {
      openPanel();
    }
  });

  overlay.addEventListener('click', closePanel);
  closeBtn.addEventListener('click', closePanel);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidePanel.classList.contains('open')) {
      closePanel();
    }
  });

  // --- Header Scroll Effect & Logo Fade ---
  const headerLogo = document.getElementById('header-logo');
  let lastScroll = 0;

  function handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }

    // Fade logo out as user scrolls
    if (headerLogo) {
      const heroVideo = document.getElementById('hero-video');
      const heroSection = document.querySelector('section');
      const heroHeight = heroVideo ? window.innerHeight : (heroSection ? heroSection.offsetHeight : 300);
      const fadeStart = heroHeight * 0.3;
      const fadeEnd = heroHeight * 0.75;

      let logoOpacity;
      if (scrollY <= fadeStart) {
        logoOpacity = 1;
      } else if (scrollY >= fadeEnd) {
        logoOpacity = 0;
      } else {
        logoOpacity = 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
      }

      // Override both the CSS animation and inline style
      headerLogo.style.setProperty('opacity', String(logoOpacity), 'important');
      headerLogo.style.pointerEvents = logoOpacity === 0 ? 'none' : '';
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- Scroll Reveal (Footer & Sections) ---
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  // --- Video Fallback ---
  const heroVideo = document.getElementById('hero-video');

  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      // If video fails to load, the poster/gradient fallback handles it
      heroVideo.style.display = 'none';
    });

    // Ensure video plays on interaction (mobile autoplay policy)
    document.addEventListener('touchstart', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      }
    }, { once: true });
  }
});
