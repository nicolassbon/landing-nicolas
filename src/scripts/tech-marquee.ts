const STORAGE_KEY = 'techMarqueeOciSeen';

export function initTechMarqueeEasterEgg(): void {
  const container = document.querySelector<HTMLElement>('.tech-marquee');
  if (!container || container.dataset.initialized === 'true') return;
  container.dataset.initialized = 'true';

  const links = container.querySelectorAll<HTMLAnchorElement>('.tech-marquee-item--link');
  if (!links.length) return;

  const markAsSeen = () => {
    links.forEach((link) => link.classList.add('is-seen'));
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Storage access can be unavailable in restricted browser contexts.
    }
  };

  let alreadySeen = false;
  try {
    alreadySeen = localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    alreadySeen = false;
  }

  if (alreadySeen) {
    markAsSeen();
    return;
  }

  links.forEach((link) => {
    link.addEventListener('click', markAsSeen, { once: true });
  });
}
