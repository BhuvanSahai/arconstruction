import { PROJECTS, PROJECT_CATEGORIES } from '../data/siteData.js';

/**
 * Projects gallery rendering, category filtering, and accessible detail modal.
 */

function createProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';
  article.dataset.category = project.category;

  article.innerHTML = `
    <div class="project-card__media">
      <img
        class="project-card__img"
        src="${project.image}"
        alt="${project.alt}"
        loading="lazy"
      />
      <span class="project-card__badge">${project.category}</span>
    </div>
    <div class="project-card__body">
      <p class="project-card__meta">${project.location} &bull; ${project.area}</p>
      <h2 class="card-title project-card__title">${project.title}</h2>
      <p class="project-card__desc">${project.summary}</p>
      <div class="project-card__footer">
        <button
          type="button"
          class="btn btn--outline-dark btn--sm"
          data-open-project="${project.id}"
        >
          View Specifications
        </button>
        <a
          class="text-link"
          href="/contact?service=${encodeURIComponent(project.category)}"
        >
          Inquire
        </a>
      </div>
    </div>
  `;

  return article;
}

function initProjectsPage() {
  const gallery = document.querySelector('#projects-gallery');
  const filterContainer = document.querySelector('#project-filters');
  const countEl = document.querySelector('#project-count');
  const modal = document.querySelector('#project-modal');
  if (!gallery || !filterContainer) return;

  // Render filter buttons
  filterContainer.innerHTML = '';
  PROJECT_CATEGORIES.forEach((category) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.dataset.filter = category;
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = category;
    filterContainer.appendChild(btn);
  });

  // Render cards
  gallery.innerHTML = '';
  PROJECTS.forEach((project) => {
    gallery.appendChild(createProjectCard(project));
  });

  let activeCategory = 'All';
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get('category');
  if (initialCategory && PROJECT_CATEGORIES.includes(initialCategory)) {
    activeCategory = initialCategory;
  }

  const applyFilter = (category) => {
    activeCategory = category;
    const buttons = filterContainer.querySelectorAll('.filter-btn');
    buttons.forEach((btn) => {
      const isSelected = btn.dataset.filter === category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    const cards = gallery.querySelectorAll('.project-card');
    let visibleCount = 0;
    cards.forEach((card) => {
      const matches = category === 'All' || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${PROJECTS.length} ${
        visibleCount === 1 ? 'project' : 'projects'
      }`;
    }
  };

  filterContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    applyFilter(btn.dataset.filter || 'All');
  });

  applyFilter(activeCategory);

  // Project Detail Modal
  if (!modal) return;
  const closeBtn = modal.querySelector('#modal-close-btn');
  const modalImg = modal.querySelector('#modal-img');
  const modalBadge = modal.querySelector('#modal-badge');
  const modalTitle = modal.querySelector('#modal-title');
  const modalSummary = modal.querySelector('#modal-summary');
  const modalLocation = modal.querySelector('#modal-location');
  const modalArea = modal.querySelector('#modal-area');
  const modalScope = modal.querySelector('#modal-scope');
  const modalHighlights = modal.querySelector('#modal-highlights');
  const modalInquire = modal.querySelector('#modal-inquire-link');

  let lastTrigger = null;

  const openModal = (projectId, triggerEl) => {
    const project = PROJECTS.find((item) => item.id === projectId);
    if (!project) return;

    lastTrigger = triggerEl || null;
    modalImg.src = project.image;
    modalImg.alt = project.alt;
    modalBadge.textContent = `${project.category} • ${project.year}`;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalLocation.textContent = project.location;
    modalArea.textContent = project.area;
    modalScope.textContent = project.scope;

    modalHighlights.innerHTML = '';
    project.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalInquire.href = `/contact?service=${encodeURIComponent(project.category)}&project=${encodeURIComponent(
      project.title
    )}`;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  };

  gallery.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-project]');
    if (!trigger) return;
    openModal(trigger.dataset.openProject, trigger);
  });

  closeBtn?.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', initProjectsPage);
