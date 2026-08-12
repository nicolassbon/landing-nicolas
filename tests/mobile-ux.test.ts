import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { enContent, esContent } from '../src/content';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('Mobile UX contracts', () => {
  describe('Requirement 1: Mobile menu toggle', () => {
    it('defines localized open and close labels in Spanish and English content', () => {
      expect(esContent.nav.menuToggleLabel).toBe('Abrir menú de navegación');
      expect(esContent.nav.menuToggleCloseLabel).toBe('Cerrar menú de navegación');

      expect(enContent.nav.menuToggleLabel).toBe('Open navigation menu');
      expect(enContent.nav.menuToggleCloseLabel).toBe('Close navigation menu');
    });

    it('configures Header.astro with data attributes for open and close labels', () => {
      const header = source('src/components/Header.astro');
      expect(header).toContain('data-label-open={content.nav.menuToggleLabel}');
      expect(header).toContain('data-label-close={content.nav.menuToggleCloseLabel}');
      expect(header).toContain('data-i18n-attr=');
      expect(header).toMatch(/data-label-open:nav\.menuToggleLabel/);
      expect(header).toMatch(/data-label-close:nav\.menuToggleCloseLabel/);
    });

    it('nav.ts handles aria-expanded and aria-label updates on toggle', () => {
      const navScript = source('src/scripts/nav.ts');
      expect(navScript).toContain("menuToggle.setAttribute('aria-expanded', 'true')");
      expect(navScript).toContain("menuToggle.setAttribute('aria-expanded', 'false')");
      expect(navScript).toContain('updateMenuToggleLabel');
    });

    it('i18n.ts updates menu toggle label during locale changes respecting expanded state', () => {
      const i18nScript = source('src/scripts/i18n.ts');
      expect(i18nScript).toContain('updateMenuToggleLabel');
    });

    it('keeps navigation visible until its enhancement initializes', () => {
      const navScript = source('src/scripts/nav.ts');
      const responsive = source('src/styles/responsive.css');

      expect(navScript).toContain("header.classList.add('nav-enhanced')");
      expect(responsive).toMatch(/\.site-header\.nav-enhanced\s+\.site-nav\s*\{[\s\S]*display:\s*none;/);
      const hiddenNavSelectors = Array.from(
        responsive.matchAll(/^  ([^{\n]*\.site-nav)\s*\{\n([\s\S]*?)^  \}/gm),
      )
        .filter(([, , declarations]) => declarations.includes('display: none;'))
        .map(([, selector]) => selector.trim());
      expect(hiddenNavSelectors).toEqual(['.site-header.nav-enhanced .site-nav']);
    });
  });

  describe('Requirement 2: Carousel hit areas', () => {
    it('defines distinct 24x24 minimum hit areas for carousel arrows and pagination dots', () => {
      const responsive = source('src/styles/responsive.css');

      // Carousel side arrows hit area
      expect(responsive).toMatch(/\.carousel-side-arrow\s*\{[\s\S]*width:\s*44px;[\s\S]*height:\s*44px;/);

      // Pagination dots retain compact visuals while each interactive target stays distinct.
      const dotRule = responsive.match(/\.dot\s*\{([\s\S]*?)\n  \}/)?.[1];
      expect(dotRule).toBeDefined();
      expect(dotRule).toMatch(/width:\s*24px;/);
      expect(dotRule).toMatch(/height:\s*24px;/);
      expect(dotRule).not.toMatch(/margin-inline:\s*-/);

      const dotsRule = responsive.match(/\.carousel-dots\s*\{([\s\S]*?)\n  \}/)?.[1];
      expect(dotsRule).toBeDefined();
      expect(dotsRule).toMatch(/gap:\s*0;/);

      // Compact visual geometry preserved in ::after
      expect(responsive).toMatch(/\.dot::after\s*\{[\s\S]*width:\s*8px;[\s\S]*height:\s*8px;/);
    });

    it('keeps desktop carousel controls hidden', () => {
      const components = source('src/styles/components.css');
      expect(components).toMatch(/\.carousel-side-arrow\s*\{\s*display:\s*none;\s*\}/);
      expect(components).toMatch(/\.carousel-dots-wrapper\s*\{\s*display:\s*none;\s*\}/);
    });

    it('keeps every project card visible until the carousel initializes', () => {
      const projectsScript = source('src/scripts/projects.ts');
      const responsive = source('src/styles/responsive.css');

      expect(projectsScript).toContain("projectsSection?.classList.add('projects-enhanced')");
      expect(responsive).toMatch(/\.projects-enhanced\s+\.project-card:not\(\.active\)\s*\{\s*display:\s*none;/);
      const hiddenCardSelectors = Array.from(
        responsive.matchAll(/^  ([^{\n]*\.project-card:not\(\.active\))\s*\{\n([\s\S]*?)^  \}/gm),
      )
        .filter(([, , declarations]) => declarations.includes('display: none;'))
        .map(([, selector]) => selector.trim());
      expect(hiddenCardSelectors).toEqual(['.projects-enhanced .project-card:not(.active)']);
    });
  });

  describe('Requirement 3: Carousel announcements', () => {
    it('defines localized status format in mobileControls schema and content', () => {
      expect(esContent.projects.mobileControls.statusFormat).toContain('{title}');
      expect(esContent.projects.mobileControls.statusFormat).toContain('{current}');
      expect(esContent.projects.mobileControls.statusFormat).toContain('{total}');

      expect(enContent.projects.mobileControls.statusFormat).toContain('{title}');
      expect(enContent.projects.mobileControls.statusFormat).toContain('{current}');
      expect(enContent.projects.mobileControls.statusFormat).toContain('{total}');
    });

    it('adds aria-live polite status element in Projects.astro', () => {
      const projects = source('src/components/Projects.astro');
      expect(projects).toContain('id="project-carousel-status"');
      expect(projects).toContain('aria-live="polite"');
      expect(projects).toContain('aria-atomic="true"');
      expect(projects).toMatch(/class="[^"]*(?:sr-only|visually-hidden)/);
      expect(projects).toContain('data-format:projects.mobileControls.statusFormat');
    });

    it('projects.ts updates status element on user action without initial/resize announcement', () => {
      const projectScript = source('src/scripts/projects.ts');
      expect(projectScript).toContain('project-carousel-status');
      expect(projectScript).toContain('announceProject');

      // Verify that updateCards function definition itself does not trigger announceProject
      const updateCardsDef = projectScript.match(/function updateCards\(\): void \{[\s\S]*?\n  \}/)?.[0];
      expect(updateCardsDef).toBeDefined();
      expect(updateCardsDef).not.toContain('announceProject');
    });
  });
});
