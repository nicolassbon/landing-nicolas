import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { handlePointerLinkClick, shouldBlurLink, initPointerLinkBlur } from '../src/scripts/link-blur';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('Pointer Link Blur Handler', () => {
  describe('shouldBlurLink predicate', () => {
    it('returns target anchor when event detail > 0 (pointer click) on a[href]', () => {
      const mockAnchor = { matches: (s: string) => s === 'a[href]', closest: () => null } as unknown as Element;
      const mockElement = {
        closest: (selector: string) => (selector === 'a[href]' ? mockAnchor : null),
      };

      const result = shouldBlurLink({ detail: 1 }, mockElement);
      expect(result).toBe(mockAnchor);
    });

    it('returns null when event detail === 0 (keyboard activation)', () => {
      const mockAnchor = { matches: (s: string) => s === 'a[href]', closest: () => null } as unknown as Element;
      const mockElement = {
        closest: (selector: string) => (selector === 'a[href]' ? mockAnchor : null),
      };

      const result = shouldBlurLink({ detail: 0 }, mockElement);
      expect(result).toBeNull();
    });

    it('returns null when target is a form input or button not inside a[href]', () => {
      const mockButton = {
        closest: (selector: string) => null,
      };

      const result = shouldBlurLink({ detail: 1 }, mockButton);
      expect(result).toBeNull();
    });

    it('returns target anchor when click target is nested inside a[href] (e.g. svg/span)', () => {
      const mockAnchor = { id: 'overlay-btn' } as unknown as Element;
      const mockIconSpan = {
        closest: (selector: string) => (selector === 'a[href]' ? mockAnchor : null),
      };

      const result = shouldBlurLink({ detail: 1 }, mockIconSpan);
      expect(result).toBe(mockAnchor);
    });
  });

  describe('handlePointerLinkClick behavior', () => {
    it('blurs anchor on pointer-originated click without preventing default navigation', () => {
      const blurFn = vi.fn();
      const mockAnchor = { blur: blurFn };
      const preventDefaultFn = vi.fn();
      const stopPropagationFn = vi.fn();

      const event = {
        detail: 1,
        target: {
          closest: (selector: string) => (selector === 'a[href]' ? mockAnchor : null),
        },
        preventDefault: preventDefaultFn,
        stopPropagation: stopPropagationFn,
      } as unknown as MouseEvent;

      handlePointerLinkClick(event);

      expect(blurFn).toHaveBeenCalledTimes(1);
      expect(preventDefaultFn).not.toHaveBeenCalled();
      expect(stopPropagationFn).not.toHaveBeenCalled();
    });

    it('retains focus on keyboard activation (detail === 0)', () => {
      const blurFn = vi.fn();
      const mockAnchor = { blur: blurFn };

      const event = {
        detail: 0,
        target: {
          closest: (selector: string) => (selector === 'a[href]' ? mockAnchor : null),
        },
      } as unknown as MouseEvent;

      handlePointerLinkClick(event);

      expect(blurFn).not.toHaveBeenCalled();
    });
  });

  describe('Initialization contracts', () => {
    it('LandingLayout.astro imports and initializes initPointerLinkBlur', () => {
      const layout = source('src/layouts/LandingLayout.astro');
      expect(layout).toContain("import { initPointerLinkBlur } from '../scripts/link-blur'");
      expect(layout).toContain('initPointerLinkBlur()');
    });

    it('projects.ts no longer contains local overlay-icon-btn click blur listener', () => {
      const projectScript = source('src/scripts/projects.ts');
      expect(projectScript).not.toContain('.overlay-icon-btn');
      expect(projectScript).not.toContain('btn.blur()');
    });

    it('responsive.css changes mobile nav focus styling to :focus-visible', () => {
      const responsive = source('src/styles/responsive.css');
      expect(responsive).toMatch(/\.site-header\.nav-open\s+\.nav-link:focus-visible/);
      expect(responsive).not.toMatch(/\.site-header\.nav-open\s+\.nav-link:focus(?!\S)/);
    });

    it('preserves plain :focus on skip-link and form inputs', () => {
      const globalCss = source('src/styles/global.css');
      const componentsCss = source('src/styles/components.css');

      expect(globalCss).toContain('.skip-link:focus');
      expect(componentsCss).toContain('.form-input:focus');
      expect(componentsCss).toContain('.form-textarea:focus');
    });
  });
});
