export function updateMenuToggleLabel(): void {
  const menuToggle = document.getElementById('menu-toggle');
  if (!menuToggle) return;
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  const label = menuToggle.getAttribute(isExpanded ? 'data-label-close' : 'data-label-open');
  if (label) {
    menuToggle.setAttribute('aria-label', label);
  }
}

export function initNav(): void {
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-navigation');
  const header = document.querySelector('.site-header');

  if (!menuToggle || !nav || !header) return;
  if (menuToggle.dataset.initialized === 'true') return;
  menuToggle.dataset.initialized = 'true';

  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    header.classList.remove('nav-open');
    document.body.classList.remove('nav-lock-scroll');
    updateMenuToggleLabel();
  };

  const openMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'true');
    header.classList.add('nav-open');
    updateMenuToggleLabel();
  };

  const menuBackdrop = document.getElementById('menu-backdrop');
  if (menuBackdrop) {
    menuBackdrop.addEventListener('click', () => {
      closeMenu();
    });
  }

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Smooth scroll for internal anchor links across the site
  const navLinks = nav.querySelectorAll<HTMLAnchorElement>('.nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href) return;

      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      const targetPath = href.substring(0, hashIndex);
      const targetHash = href.substring(hashIndex);

      const isCurrentPage =
        targetPath === '' ||
        targetPath === '/' ||
        targetPath === window.location.pathname;

      if (isCurrentPage && targetHash) {
        const targetElement = document.querySelector(targetHash);
        if (targetElement) {
          e.preventDefault();
          closeMenu();

          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          targetElement.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });

          if (history.pushState) {
            history.pushState(null, '', targetHash);
          }
        }
      } else {
        closeMenu();
      }
    });
  });

  // ScrollSpy: highlight active navbar link based on current visible section
  const sections = document.querySelectorAll<HTMLElement>('section[id]');
  if (sections.length && navLinks.length) {
    const setActiveLink = (activeId: string) => {
      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        const isMatch = href.endsWith(`#${activeId}`);
        if (isMatch) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    };

    if (typeof IntersectionObserver === 'function') {
      const observerOptions: IntersectionObserverInit = {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
              setActiveLink(id);
            }
          }
        });
      }, observerOptions);

      sections.forEach((section) => observer.observe(section));
    } else {
      // Fallback scroll listener
      const handleScroll = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 200;

        sections.forEach((section) => {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSectionId = section.getAttribute('id') || '';
          }
        });

        if (currentSectionId) {
          setActiveLink(currentSectionId);
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target as Node | null;
    if (
      menuToggle.getAttribute('aria-expanded') === 'true' &&
      target &&
      !header.contains(target)
    ) {
      closeMenu();
    }
  });

  header.classList.add('nav-enhanced');
}
