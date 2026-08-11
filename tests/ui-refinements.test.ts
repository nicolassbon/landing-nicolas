import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { enContent, esContent } from '../src/content';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('UI Refinement Set Contracts & Behavior', () => {
  describe('A. Bright project thumbnail overlay (reversible)', () => {
    it('defines brightThumbnail semantic data property only on notificationHub', () => {
      const notifEs = esContent.projects.items.find((item) => item.id === 'notificationHub');
      const nidoEs = esContent.projects.items.find((item) => item.id === 'nido');
      const budgetingEs = esContent.projects.items.find((item) => item.id === 'budgeting');

      expect(notifEs).toHaveProperty('brightThumbnail', true);
      expect(nidoEs?.brightThumbnail).not.toBe(true);
      expect(budgetingEs?.brightThumbnail).not.toBe(true);

      const notifEn = enContent.projects.items.find((item) => item.id === 'notificationHub');
      const nidoEn = enContent.projects.items.find((item) => item.id === 'nido');
      const budgetingEn = enContent.projects.items.find((item) => item.id === 'budgeting');

      expect(notifEn).toHaveProperty('brightThumbnail', true);
      expect(nidoEn?.brightThumbnail).not.toBe(true);
      expect(budgetingEn?.brightThumbnail).not.toBe(true);
    });

    it('renders semantic modifier class bright-thumbnail-overlay conditionally in Projects.astro', () => {
      const projects = source('src/components/Projects.astro');
      expect(projects).toContain("project.brightThumbnail ? 'bright-thumbnail-overlay' : ''");
    });

    it('applies dark mode overlay in components.css scoped to dark mode and bright thumbnail modifier without affecting light mode', () => {
      const css = source('src/styles/components.css');
      expect(css).toMatch(/html\[data-theme=['"]dark['"]\]\s*\.project-image-wrapper\.bright-thumbnail-overlay::after/);
      expect(css).toMatch(/:root:not\(\[data-theme=['"]light['"]\]\)\s*\.project-image-wrapper\.bright-thumbnail-overlay::after/);
      expect(css).toMatch(/background:\s*rgba\(17,\s*24,\s*39,\s*0\.35\);/);
      expect(css).not.toMatch(/html\[data-theme=['"]light['"]\]\s*\.project-image-wrapper\.bright-thumbnail-overlay::after/);
    });
  });

  describe('B. Mobile menu overlay', () => {
    it('includes backdrop element in Header.astro with aria-hidden', () => {
      const header = source('src/components/Header.astro');
      expect(header).toContain('<div id="menu-backdrop" class="menu-backdrop" aria-hidden="true"></div>');
    });

    it('configures site-nav on mobile as absolute overlay below sticky header in responsive.css without layout-expansion', () => {
      const responsive = source('src/styles/responsive.css');
      expect(responsive).toMatch(/\.site-nav\s*\{[\s\S]*position:\s*absolute;/);
      expect(responsive).toMatch(/\.site-nav\s*\{[\s\S]*top:\s*100%;/);
      expect(responsive).toMatch(/\.site-header\.nav-open\s+\.site-nav\s*\{[\s\S]*position:\s*absolute;/);
    });

    it('uses translucent surface opacity (~92-96%) and restrained backdrop blur on nav overlay', () => {
      const responsive = source('src/styles/responsive.css');
      expect(responsive).toMatch(/background-color:\s*color-mix\(in srgb,\s*var\(--color-surface\)\s*94%,\s*transparent\);/);
      expect(responsive).toMatch(/backdrop-filter:\s*blur\(10px\);/);
    });

    it('nav.ts handles backdrop click close path, escape key, nav link click, and aria-expanded updates', () => {
      const navScript = source('src/scripts/nav.ts');
      expect(navScript).toContain("const menuBackdrop = document.getElementById('menu-backdrop');");
      expect(navScript).toContain("menuBackdrop.addEventListener('click'");
      expect(navScript).toContain('closeMenu()');
      expect(navScript).toContain("e.key === 'Escape'");
      expect(navScript).toContain("menuToggle.setAttribute('aria-expanded', 'true')");
      expect(navScript).toContain("menuToggle.setAttribute('aria-expanded', 'false')");
    });
  });

  describe('C. Button semantic categories', () => {
    it('defines .btn-tertiary and .btn-tertiary-wide semantic class in global.css', () => {
      const globalCss = source('src/styles/global.css');
      expect(globalCss).toMatch(/\.btn-tertiary,\s*\.btn-tertiary-wide/);
      expect(globalCss).toMatch(/width:\s*100%;/);
      expect(globalCss).toMatch(/border-radius:\s*var\(--radius-full\);/);
    });

    it('uses .btn-tertiary semantic button category in Projects.astro for "Más proyectos" CTA', () => {
      const projects = source('src/components/Projects.astro');
      expect(projects).toContain('class="btn btn-tertiary more-projects-btn"');
    });

    it('maintains primary, secondary, and tertiary semantic button distinctions', () => {
      const globalCss = source('src/styles/global.css');
      // Primary: lavender fill
      expect(globalCss).toMatch(/\.btn-primary\s*\{[\s\S]*background-color:\s*var\(--color-cta-lavender\);/);
      // Secondary: transparent fill with border
      expect(globalCss).toMatch(/\.btn-secondary\s*\{[\s\S]*background-color:\s*transparent;/);
      // Tertiary: transparent fill, 100% width, full pill radius
      expect(globalCss).toMatch(/\.btn-tertiary[\s\S]*border-radius:\s*var\(--radius-full\);/);
    });
  });
});
