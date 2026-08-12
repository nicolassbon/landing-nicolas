const revealAll = (elements: NodeListOf<HTMLElement> | HTMLElement[]): void => {
  elements.forEach((element) => {
    element.setAttribute('data-reveal-state', 'revealed');
    element.setAttribute('data-reveal-complete', '');
  });
};

const markRevealComplete = (element: HTMLElement): void => {
  const complete = (event: TransitionEvent) => {
    if (event.target !== element || event.propertyName !== 'opacity') return;

    element.setAttribute('data-reveal-complete', '');
    element.removeEventListener('transitionend', complete);
  };

  element.addEventListener('transitionend', complete);
};

export function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!elements.length) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hasIntersectionObserver =
    typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

  if (prefersReducedMotion || !hasIntersectionObserver) {
    revealAll(elements);
    return;
  }

  let observer: IntersectionObserver;

  try {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const element = entry.target as HTMLElement;
          element.setAttribute('data-reveal-state', 'revealed');
          markRevealComplete(element);
          observer.unobserve(element);
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -72px 0px',
      }
    );
  } catch {
    revealAll(elements);
    return;
  }

  try {
    elements.forEach((element) => {
      const delay = element.getAttribute('data-reveal-delay');
      if (delay) {
        element.style.setProperty('--reveal-delay', delay.endsWith('ms') ? delay : `${delay}ms`);
      }

      element.setAttribute('data-reveal-state', 'hidden');
      observer.observe(element);
    });
  } catch {
    observer.disconnect();
    revealAll(elements);
  }
}
