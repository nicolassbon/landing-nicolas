export function initMobileProjects(): void {
  const slider = document.getElementById('projects-slider');
  const cards = document.querySelectorAll<HTMLElement>('.project-card');
  const prevBtn = document.getElementById('project-prev-btn');
  const nextBtn = document.getElementById('project-next-btn');
  const indicator = document.getElementById('project-position-indicator');
  const dotsContainer = document.getElementById('project-dots');

  const projectsSection = slider?.closest<HTMLElement>('#projects');

  if (!slider || !cards.length || !prevBtn || !nextBtn) return;
  if (prevBtn.dataset.initialized === 'true') return;
  prevBtn.dataset.initialized = 'true';

  let currentIndex = 0;
  const total = cards.length;

  const statusEl = document.getElementById('project-carousel-status');

  function announceProject(): void {
    if (!statusEl) return;
    const activeCard = cards[currentIndex];
    if (!activeCard) return;
    const titleEl = activeCard.querySelector('.project-title');
    const title = titleEl?.textContent?.trim() || '';
    const formatPattern = statusEl.getAttribute('data-format') || '{title}, {current} de {total}';

    statusEl.textContent = formatPattern
      .replace('{title}', title)
      .replace('{current}', (currentIndex + 1).toString())
      .replace('{total}', total.toString());
  }

  function isMobile(): boolean {
    return window.innerWidth <= 900;
  }

  function updateCards(): void {
    if (!isMobile()) {
      // Desktop: show all cards in grid, reset hidden and order
      cards.forEach((card) => {
        card.classList.remove('active');
        card.removeAttribute('hidden');
        card.style.order = '';
      });
      return;
    }

    // Mobile: 1 card active at a time
    cards.forEach((card, idx) => {
      if (idx === currentIndex) {
        card.classList.add('active');
        card.removeAttribute('hidden');
        card.style.order = '1';
      } else {
        card.classList.remove('active');
        card.setAttribute('hidden', 'true');
        card.style.order = '';
      }
    });

    if (indicator) {
      const formatPattern = indicator.getAttribute('data-format');
      if (formatPattern) {
        indicator.textContent = formatPattern
          .replace('{current}', (currentIndex + 1).toString())
          .replace('{total}', total.toString());
      }
    }

    if (dotsContainer) {
      const dots = dotsContainer.querySelectorAll<HTMLButtonElement>('.dot');
      dots.forEach((dot, idx) => {
        const isCurrent = idx === currentIndex;
        dot.classList.toggle('active', isCurrent);
        dot.toggleAttribute('aria-current', isCurrent);
      });
    }

    (prevBtn as HTMLButtonElement).disabled = false;
    (nextBtn as HTMLButtonElement).disabled = false;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + total) % total;
    updateCards();
    announceProject();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % total;
    updateCards();
    announceProject();
  });

  if (dotsContainer) {
    dotsContainer.querySelectorAll('.dot').forEach((dot) => {
      dot.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        const index = Number(target.dataset.dotIndex);
        if (!isNaN(index) && index >= 0 && index < total) {
          currentIndex = index;
          updateCards();
          announceProject();
        }
      });
    });
  }

  if (slider) {
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener('touchend', (e) => {
      if (!isMobile()) return;
      touchEndX = e.changedTouches[0].screenX;
      const swipeDistance = touchStartX - touchEndX;
      const threshold = 40;

      if (swipeDistance > threshold) {
        currentIndex = (currentIndex + 1) % total;
        updateCards();
        announceProject();
      } else if (swipeDistance < -threshold) {
        currentIndex = (currentIndex - 1 + total) % total;
        updateCards();
        announceProject();
      }
    }, { passive: true });
  }

  window.addEventListener('resize', () => {
    updateCards();
  });

  projectsSection?.classList.add('projects-enhanced');
  updateCards();
}
