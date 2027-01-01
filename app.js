(() => {
  'use strict';

  const CATEGORIES = [
    'All',
    'Data & Analytics',
    'Institutional & Ops',
    'Full-Stack & Civic',
    'AI & Python',
    'Web & Creative',
  ];

  const state = {
    category: 'All',
    query: '',
  };

  // DOM References
  const html = document.documentElement;
  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const spotlightGrid = document.getElementById('spotlight-grid');
  const filterTabs = document.getElementById('filter-tabs');
  const projectsGrid = document.getElementById('projects-grid');
  const archiveCount = document.getElementById('archive-count');
  const searchInput = document.getElementById('project-search');
  const emptyState = document.getElementById('empty-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const metricRepos = document.getElementById('metric-repos');
  const metricLive = document.getElementById('metric-live');
  const backToTop = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  // Modal Elements
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCoverWrap = document.getElementById('modal-cover-wrap');
  const modalCoverImg = document.getElementById('modal-cover-img');
  const modalCategory = document.getElementById('modal-category');
  const modalYear = document.getElementById('modal-year');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');
  const modalActions = document.getElementById('modal-actions');

  let lastFocusedEl = null;

  // Update exact dynamic counts
  if (metricRepos) metricRepos.textContent = String(PROJECTS.length);
  if (metricLive) {
    metricLive.textContent = String(PROJECTS.filter((p) => Boolean(p.live)).length);
  }

  // --------------------------------------------------------------------------
  // Theme Persistence
  // --------------------------------------------------------------------------
  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#11110f' : '#faf8f5');
    }
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem('bk-theme');
    } catch {
      return null;
    }
  })();

  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('bk-theme', next);
      } catch {
        // Ignore storage restrictions
      }
    });
  }

  // --------------------------------------------------------------------------
  // Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  function setDrawerOpen(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    document.dispatchEvent(new CustomEvent('bk:drawerToggle', { detail: { open } }));
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // --------------------------------------------------------------------------
  // Header Scroll Elevation & Active Section Highlighting
  // --------------------------------------------------------------------------
  function onScroll() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  // --------------------------------------------------------------------------
  // Reveal Animations
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // --------------------------------------------------------------------------
  // Rendering Helpers
  // --------------------------------------------------------------------------
  const arrowSvg = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  `;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSpotlight() {
    if (!spotlightGrid) return;
    const featured = PROJECTS.filter((p) => p.featured);
    spotlightGrid.innerHTML = featured
      .map(
        (p) => `
        <button
          type="button"
          class="spotlight-card reveal is-visible"
          data-project-id="${escapeHtml(p.id)}"
          id="spotlight-${escapeHtml(p.id)}"
          aria-label="Inspect details for ${escapeHtml(p.title)}"
        >
          <div class="spotlight-media">
            <img src="${escapeHtml(p.cover)}" alt="${escapeHtml(p.title)} visual preview" loading="lazy" />
          </div>
          <div class="spotlight-content">
            <div class="card-meta-row">
              <span class="card-category">${escapeHtml(p.category)}</span>
              <span class="card-year">${escapeHtml(p.year)}</span>
            </div>
            <h3 class="spotlight-title">${escapeHtml(p.title)}</h3>
            <p class="spotlight-desc">${escapeHtml(p.summary)}</p>
            <div class="card-footer-row">
              <span class="tech-summary">${escapeHtml(p.stack.slice(0, 3).join(' · '))}</span>
              <span class="card-action-hint">View case ${arrowSvg}</span>
            </div>
          </div>
        </button>
      `
      )
      .join('');
  }

  function renderFilterTabs() {
    if (!filterTabs) return;
    filterTabs.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
      const active = state.category === cat ? 'active' : '';
      const tabId = `filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      return `
        <button
          type="button"
          class="filter-tab ${active}"
          id="${tabId}"
          data-category="${escapeHtml(cat)}"
          aria-pressed="${state.category === cat}"
        >
          <span>${escapeHtml(cat)}</span>
          <span class="tab-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function getFilteredProjects() {
    const q = state.query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCat = state.category === 'All' || p.category === state.category;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.summary} ${p.description} ${p.category} ${p.language} ${p.stack.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered = getFilteredProjects();
    if (archiveCount) {
      archiveCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'}`;
    }

    if (!filtered.length) {
      projectsGrid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
        <button
          type="button"
          class="project-card"
          data-project-id="${escapeHtml(p.id)}"
          id="project-card-${escapeHtml(p.id)}"
          aria-label="Open details for ${escapeHtml(p.title)}"
        >
          <div class="card-meta-row">
            <span class="card-category">${escapeHtml(p.category)}</span>
            ${
              p.live
                ? '<span class="live-dot">Live</span>'
                : `<span class="card-year">${escapeHtml(p.language)}</span>`
            }
          </div>
          <h4 class="project-card-title">${escapeHtml(p.title)}</h4>
          <p class="project-card-desc">${escapeHtml(p.summary)}</p>
          <div class="card-footer-row">
            <span class="tech-summary">${escapeHtml(p.stack.slice(0, 3).join(' · '))}</span>
            <span class="card-action-hint">Details ${arrowSvg}</span>
          </div>
        </button>
      `
      )
      .join('');

    document.dispatchEvent(
      new CustomEvent('bk:projectsRendered', { detail: { initial: isInitialRender } })
    );
  }

  let isInitialRender = true;

  // Event delegation for filter tabs
  if (filterTabs) {
    filterTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-tab');
      if (!btn) return;
      state.category = btn.getAttribute('data-category') || 'All';
      isInitialRender = false;
      renderFilterTabs();
      renderProjects();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      isInitialRender = false;
      renderProjects();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.category = 'All';
      state.query = '';
      if (searchInput) searchInput.value = '';
      isInitialRender = false;
      renderFilterTabs();
      renderProjects();
    });
  }

  // --------------------------------------------------------------------------
  // Project Detail Modal
  // --------------------------------------------------------------------------
  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modal) return;

    lastFocusedEl = document.activeElement;

    if (project.cover && modalCoverWrap && modalCoverImg) {
      modalCoverImg.src = project.cover;
      modalCoverImg.alt = `${project.title} preview`;
      modalCoverWrap.hidden = false;
    } else if (modalCoverWrap) {
      modalCoverWrap.hidden = true;
    }

    modalCategory.textContent = project.category;
    modalYear.textContent = `${project.year} · ${project.language}`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('');
    modalStack.innerHTML = project.stack.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join('');

    const actions = [];
    if (project.live) {
      actions.push(
        `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Live Demo ${arrowSvg}</a>`
      );
    }
    actions.push(
      `<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">GitHub Repository ${arrowSvg}</a>`
    );
    modalActions.innerHTML = actions.join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.dispatchEvent(new CustomEvent('bk:modalOpen', { detail: { projectId } }));
    modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-project-id]');
    if (card) {
      openModal(card.getAttribute('data-project-id'));
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawerOpen(false);
    }
  });

  // --------------------------------------------------------------------------
  // Contact Form (Client-side note builder with one-click copy)
  // --------------------------------------------------------------------------
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const email = contactForm.elements.email.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please complete your name, email address, and message before continuing.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.hidden = false;
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const formatted = `Hi Bhumika,\n\n${message}\n\nBest regards,\n${name} (${email})`;
      const mailtoHref = `mailto:bhumikakadam309@gmail.com?subject=${subject}&body=${encodeURIComponent(formatted)}`;

      formFeedback.hidden = false;
      formFeedback.className = 'form-feedback';
      formFeedback.innerHTML = `
        <strong>Message ready for ${escapeHtml(name)}.</strong>
        <p style="margin:0.35rem 0 0;">Open your email app to send directly to <strong>bhumikakadam309@gmail.com</strong>, or copy the message below.</p>
        <div class="feedback-actions">
          <a href="${mailtoHref}" class="copy-note-btn primary-action" id="open-mailto-btn">Open Email App</a>
          <button type="button" class="copy-note-btn" id="copy-note-btn">Copy message</button>
        </div>
      `;

      const copyBtn = document.getElementById('copy-note-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(formatted);
            copyBtn.textContent = 'Copied to clipboard';
          } catch {
            copyBtn.textContent = 'Unable to copy automatically';
          }
        });
      }
    });
  }

  // Back to Top
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Initial render
  renderSpotlight();
  renderFilterTabs();
  renderProjects();
})();
