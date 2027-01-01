(() => {
  'use strict';

  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  // Signal to CSS that GSAP owns reveal/modal animations
  document.documentElement.classList.add('gsap-ready');

  const mm = gsap.matchMedia();

  // Animate hero counters subtly (works cleanly with "500+" and integers)
  function animateCounters() {
    document.querySelectorAll('.metric-value').forEach((el) => {
      const raw = (el.textContent || '').trim();
      const match = raw.match(/^(\d+)(\+?)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      const counter = { val: 0 };

      gsap.to(counter, {
        val: target,
        duration: 1.05,
        delay: 0.35,
        ease: 'power2.out',
        snap: { val: 1 },
        onUpdate() {
          el.textContent = `${Math.round(counter.val)}${suffix}`;
        },
        onComplete() {
          el.textContent = raw;
        },
      });
    });
  }

  // Subtle magnetic pull on desktop primary CTAs
  function initMagneticButtons() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.btn-primary').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.32, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.32, ease: 'power3.out' });

      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        xTo(dx);
        yTo(dy);
      });

      btn.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // Only run animations when user does NOT request reduced motion
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Hairline reading progress bar
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });
    }

    // 2. Crisp Editorial Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .from('.site-header', {
        y: -14,
        opacity: 0,
        duration: 0.55,
        clearProps: 'transform,opacity',
      })
      .from(
        '.hero .eyebrow, .hero-title, .hero-subtitle',
        {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        '-=0.3'
      )
      .from(
        '.hero-actions .btn',
        {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      )
      .from(
        '.portrait-ring',
        {
          scale: 0.93,
          opacity: 0,
          duration: 0.78,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        0.18
      )
      .from(
        '.portrait-caption',
        {
          y: 12,
          opacity: 0,
          duration: 0.5,
          clearProps: 'transform,opacity',
        },
        '-=0.38'
      )
      .from(
        '.hero-metrics .metric-item',
        {
          y: 14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        },
        0.35
      );

    animateCounters();

    // Gentle scroll parallax on hero portrait
    const portraitStage = document.querySelector('.portrait-stage');
    if (portraitStage) {
      gsap.to(portraitStage, {
        y: 34,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }

    // 3. Section Headers staggered rise
    gsap.utils.toArray('.section-header').forEach((header) => {
      const children = header.querySelectorAll('.section-index, .section-title, .section-lead');
      if (!children.length) return;
      gsap.from(children, {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: header,
          start: 'top 86%',
          once: true,
        },
      });
    });

    // 4. Spotlight Flagship Cards + Subtle Image Parallax
    const spotlightCards = gsap.utils.toArray('.spotlight-card');
    if (spotlightCards.length) {
      gsap.from(spotlightCards, {
        y: 28,
        opacity: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#spotlight-grid',
          start: 'top 84%',
          once: true,
        },
      });

      spotlightCards.forEach((card) => {
        const img = card.querySelector('.spotlight-media img');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });
    }

    // 5. Archive Filter Bar Entrance
    const archiveHeader = document.querySelector('.archive-header');
    if (archiveHeader) {
      gsap.from(archiveHeader.children, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: archiveHeader,
          start: 'top 88%',
          once: true,
        },
      });
    }

    // 6. Archive Project Cards initial staggered batch reveal
    const initialCards = gsap.utils.toArray('#projects-grid .project-card');
    if (initialCards.length) {
      gsap.set(initialCards, { opacity: 0, y: 20 });
      ScrollTrigger.batch(initialCards, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        },
      });
    }

    // Re-animate archive cards smoothly whenever category filter or search changes
    document.addEventListener('bk:projectsRendered', (e) => {
      if (e.detail && e.detail.initial) return;
      const cards = gsap.utils.toArray('#projects-grid .project-card');
      if (!cards.length) return;
      gsap.killTweensOf(cards);
      gsap.fromTo(
        cards,
        { opacity: 0, y: 14, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          stagger: { each: 0.025, from: 'start' },
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
      ScrollTrigger.refresh();
    });

    // 7. Experience & Education Timeline Choreography
    gsap.utils.toArray('.journey-column').forEach((col) => {
      const items = col.querySelectorAll('.timeline-item, .cert-card');
      if (!items.length) return;
      gsap.from(items, {
        x: -14,
        y: 12,
        opacity: 0,
        duration: 0.58,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: col,
          start: 'top 84%',
          once: true,
        },
      });
    });

    // 8. Capabilities Pillar Rules & Skill Chips Cascade
    gsap.utils.toArray('.capability-column').forEach((col) => {
      col.style.setProperty('--line-scale', '0');
      gsap.to(col, {
        '--line-scale': 1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: col,
          start: 'top 86%',
          once: true,
        },
      });

      const chips = col.querySelectorAll('.chip, .ops-list li');
      if (chips.length) {
        gsap.from(chips, {
          y: 12,
          opacity: 0,
          duration: 0.42,
          stagger: 0.03,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: col,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    // 9. About Pull-Quote & Fact Rows
    const aboutQuote = document.querySelector('.about-quote blockquote');
    if (aboutQuote) {
      gsap.from(aboutQuote, {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 82%',
          once: true,
        },
      });
    }

    const aboutFacts = gsap.utils.toArray('.about-details p, .about-facts > div');
    if (aboutFacts.length) {
      gsap.from(aboutFacts, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-details',
          start: 'top 84%',
          once: true,
        },
      });
    }

    // 10. Contact Link Rows & Form Card
    const contactRows = gsap.utils.toArray('.contact-link-row');
    if (contactRows.length) {
      gsap.from(contactRows, {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.contact-links',
          start: 'top 86%',
          once: true,
        },
      });
    }

    const contactFormEl = document.getElementById('contact-form');
    if (contactFormEl) {
      gsap.from(contactFormEl, {
        y: 24,
        opacity: 0,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: contactFormEl,
          start: 'top 86%',
          once: true,
        },
      });
    }

    // 11. Project Detail Modal silky open choreography
    document.addEventListener('bk:modalOpen', () => {
      const backdrop = document.getElementById('project-modal');
      const panel = backdrop ? backdrop.querySelector('.modal-panel') : null;
      if (!backdrop || !panel) return;

      gsap.killTweensOf([backdrop, panel]);
      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' }
      );
      gsap.fromTo(
        panel,
        { opacity: 0, y: 20, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.34,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      const modalItems = panel.querySelectorAll('.modal-title, .modal-description, .modal-highlights li, .modal-stack-wrap .chip');
      if (modalItems.length) {
        gsap.fromTo(
          modalItems,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.28,
            delay: 0.08,
            stagger: 0.025,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    });

    // 12. Mobile Drawer link stagger
    document.addEventListener('bk:drawerToggle', (e) => {
      if (!e.detail || !e.detail.open) return;
      const items = gsap.utils.toArray('.mobile-nav-link, .mobile-drawer-cta');
      gsap.fromTo(
        items,
        { x: -16, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.34,
          stagger: 0.05,
          delay: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    });

    // 13. Subtle Magnetic Hover on Desktop Primary Buttons
    initMagneticButtons();

    // Refresh ScrollTrigger once all fonts/images settle
    window.addEventListener('load', () => ScrollTrigger.refresh());
  });
})();
