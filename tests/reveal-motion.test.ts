import { beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { initReveal } from '../src/scripts/reveal';

const root = process.cwd();
const readSource = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

const heroSource = readSource('src/components/Hero.astro');
const projectsSource = readSource('src/components/Projects.astro');
const aboutSource = readSource('src/components/About.astro');
const contactSource = readSource('src/components/ContactForm.astro');
const layoutSource = readSource('src/layouts/LandingLayout.astro');
const globalStyles = readSource('src/styles/global.css');
const responsiveStyles = readSource('src/styles/responsive.css');
const componentStyles = readSource('src/styles/components.css');

describe('Hybrid scroll motion system', () => {
  describe('motion choreography contracts', () => {
    it('stages the hero with varied rise and scale reveals', () => {
      expect(heroSource).toMatch(/class="hero-intro"[^>]*data-reveal="rise-sm"[^>]*data-reveal-delay="100"/);
      expect(heroSource).toMatch(/class="hero-role"[^>]*data-reveal="rise-md"[^>]*data-reveal-delay="300"/);
      expect(heroSource).toMatch(/class="hero-value"[^>]*data-reveal="rise-sm"[^>]*data-reveal-delay="500"/);
      expect(heroSource).toMatch(/class="hero-actions"[^>]*data-reveal="rise-sm"[^>]*data-reveal-delay="700"/);
      expect(heroSource).toMatch(/class="hero-visual"[^>]*data-reveal="scale-soft"[^>]*data-reveal-delay="500"/);
    });

    it('gives project cards a larger rise and restrained stagger', () => {
      expect(projectsSource).toMatch(/class="section-headline"[^>]*data-reveal="rise-sm"/);
      expect(projectsSource).toMatch(/project-card[^`]*`[^>]*data-reveal="rise-lg"/);
      expect(projectsSource).toContain('String(60 + idx * 200)');
    });

    it('combines section rises with controlled process icon pops', () => {
      expect(aboutSource).toMatch(/class="about-intro"[^>]*data-reveal="rise-md"/);
      expect(aboutSource).toMatch(/class="about-process-header"[^>]*data-reveal="rise-sm"/);
      expect(aboutSource).toMatch(/class="process-card"[^>]*data-reveal="rise-md"/);
      expect(aboutSource).toContain('String(idx * 200)');
      expect(componentStyles).toContain('.process-card[data-reveal-state="hidden"] .process-badge');
    });

    it('uses opposing contact entrances on desktop', () => {
      expect(contactSource).toMatch(/contact-intro"[^>]*data-reveal="from-left"/);
      expect(contactSource).toMatch(/class="contact-form-panel"[^>]*data-reveal="from-right"[^>]*data-reveal-delay="200"/);
    });

    it('initializes the reveal system from the landing layout', () => {
      expect(layoutSource).toContain("import { initReveal } from '../scripts/reveal'");
      expect(layoutSource).toContain('initReveal()');
    });
  });

  describe('motion styling contracts', () => {
    const css = `${componentStyles}\n${responsiveStyles}\n${globalStyles}`;

    it('defines distinct reveal distances and the reference easing', () => {
      expect(css).toContain('translateY(10px)');
      expect(css).toContain('translateY(32px)');
      expect(css).toContain('translateY(48px)');
      expect(css).toContain('cubic-bezier(0.16, 1, 0.3, 1)');
    });

    it('defines controlled scale and directional variants', () => {
      expect(css).toContain('scale(0.92)');
      expect(css).toContain('translateX(-28px)');
      expect(css).toContain('translateX(28px)');
      expect(css).toContain('cubic-bezier(0.34, 1.56, 0.64, 1)');
    });

    it('converts directional motion to a vertical 20px rise on small screens', () => {
      expect(responsiveStyles).toMatch(/data-reveal="from-left"[\s\S]*data-reveal="from-right"[\s\S]*translateY\(20px\)/);
    });

    it('keeps reduced-motion content fully visible and still', () => {
      expect(globalStyles).toMatch(/prefers-reduced-motion:[\s\S]*data-reveal-state="hidden"[\s\S]*opacity:\s*1\s*!important/);
      expect(globalStyles).toMatch(/prefers-reduced-motion:[\s\S]*transition:\s*none\s*!important/);
    });

    it('restores uniform card hover timing after staggered reveals finish', () => {
      expect(componentStyles).toMatch(/\.project-card\[data-reveal-state="revealed"\]\[data-reveal-complete\]\s*\{[\s\S]*transition:\s*transform var\(--transition-normal\), box-shadow var\(--transition-normal\);[\s\S]*transition-delay:\s*0ms;/);
      expect(componentStyles).toMatch(/\.process-card\[data-reveal-state="revealed"\]\[data-reveal-complete\]\s*\{[\s\S]*transition:\s*transform var\(--transition-normal\), box-shadow var\(--transition-normal\), border-color var\(--transition-normal\);[\s\S]*transition-delay:\s*0ms;/);
    });
  });

  describe('observer behavior and progressive enhancement', () => {
    function createMockElement(id: string, attrs: Record<string, string> = {}) {
      const store = { ...attrs };
      const cssVars: Record<string, string> = {};
      const listeners: Record<string, (event: TransitionEvent) => void> = {};
      const element = {
        id,
        getAttribute: (name: string) => store[name] ?? null,
        setAttribute: (name: string, value: string) => {
          store[name] = value;
        },
        style: {
          setProperty: (name: string, value: string) => {
            cssVars[name] = value;
          },
          getPropertyValue: (name: string) => cssVars[name] ?? '',
        },
        addEventListener: (type: string, listener: (event: TransitionEvent) => void) => {
          listeners[type] = listener;
        },
        removeEventListener: (type: string) => {
          delete listeners[type];
        },
        dispatchTransitionEnd: (propertyName: string) => {
          listeners.transitionend?.({ target: element, propertyName } as unknown as TransitionEvent);
        },
      };
      return element;
    }

    let elements: ReturnType<typeof createMockElement>[];
    let observer: {
      observe: ReturnType<typeof vi.fn>;
      unobserve: ReturnType<typeof vi.fn>;
      disconnect: ReturnType<typeof vi.fn>;
      callback: (entries: Partial<IntersectionObserverEntry>[]) => void;
    };

    beforeEach(() => {
      vi.restoreAllMocks();
      elements = [
        createMockElement('first', { 'data-reveal': 'rise-sm' }),
        createMockElement('second', { 'data-reveal': 'rise-lg', 'data-reveal-delay': '120' }),
        createMockElement('third', { 'data-reveal': 'scale-soft' }),
      ];

      vi.stubGlobal('document', {
        querySelectorAll: vi.fn().mockReturnValue(elements),
      });

      observer = {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
        callback: () => {},
      };

      const IntersectionObserverMock = vi.fn(function (
        callback: (entries: Partial<IntersectionObserverEntry>[]) => void
      ) {
        observer.callback = callback;
        return observer as unknown as IntersectionObserver;
      });

      vi.stubGlobal('IntersectionObserver', IntersectionObserverMock);
      vi.stubGlobal('window', {
        matchMedia: vi.fn().mockReturnValue({ matches: false }),
        IntersectionObserver: IntersectionObserverMock,
      });
    });

    it('uses one observer with a bottom viewport margin and one-shot reveals', () => {
      initReveal();

      expect(IntersectionObserver).toHaveBeenCalledTimes(1);
      const [, options] = (IntersectionObserver as unknown as ReturnType<typeof vi.fn>).mock.calls[0];
      expect(options.threshold).toBeCloseTo(0.3, 2);
      expect(options.rootMargin).toBe('0px 0px -72px 0px');
      expect(observer.observe).toHaveBeenCalledTimes(3);
      expect(elements[1].style.getPropertyValue('--reveal-delay')).toBe('120ms');

      observer.callback([{ target: elements[0] as unknown as HTMLElement, isIntersecting: true }]);

      expect(elements[0].getAttribute('data-reveal-state')).toBe('revealed');
      expect(observer.unobserve).toHaveBeenCalledWith(elements[0]);
    });

    it('marks a reveal complete only after its entry transition finishes', () => {
      initReveal();
      observer.callback([{ target: elements[1] as unknown as HTMLElement, isIntersecting: true }]);

      elements[1].dispatchTransitionEnd('transform');
      expect(elements[1].getAttribute('data-reveal-complete')).toBeNull();

      elements[1].dispatchTransitionEnd('opacity');
      expect(elements[1].getAttribute('data-reveal-complete')).toBe('');
    });

    it('reveals immediately for reduced motion or unsupported observers', () => {
      vi.stubGlobal('window', {
        matchMedia: vi.fn().mockReturnValue({ matches: true }),
        IntersectionObserver,
      });
      initReveal();
      expect(elements.every((element) => element.getAttribute('data-reveal-state') === 'revealed')).toBe(true);
      expect(elements.every((element) => element.getAttribute('data-reveal-complete') === '')).toBe(true);
      expect(observer.observe).not.toHaveBeenCalled();

      vi.stubGlobal('window', { matchMedia: vi.fn().mockReturnValue({ matches: false }) });
      initReveal();
      expect(elements.every((element) => element.getAttribute('data-reveal-state') === 'revealed')).toBe(true);
      expect(elements.every((element) => element.getAttribute('data-reveal-complete') === '')).toBe(true);
    });

    it('rolls every element back to visible if observer setup fails after hiding begins', () => {
      observer.observe.mockImplementationOnce(() => undefined).mockImplementationOnce(() => {
        throw new Error('observe failed');
      });

      initReveal();

      expect(observer.disconnect).toHaveBeenCalledTimes(1);
      expect(elements.every((element) => element.getAttribute('data-reveal-state') === 'revealed')).toBe(true);
    });
  });
});
