import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('Single-page stabilization contracts', () => {
  it('validates the current public routes without retired locale output', () => {
    const validator = source('scripts/validate-public-output.mjs');

    for (const artifact of [
      'index.html',
      '404.html',
      'message-sent/index.html',
      'cv/nicolas-bon-cv-es.pdf',
      'cv/nicolas-bon-cv-en.pdf',
    ]) {
      expect(validator).toContain(`'${artifact}'`);
    }
    expect(validator).not.toMatch(/(?:es|en)\/(?:index|message-sent|mensaje-enviado)/);
  });

  it('composes the root page from the approved single-page sections only', () => {
    const index = source('src/pages/index.astro');

    for (const component of ['Header', 'Hero', 'Projects', 'About', 'ContactForm', 'Footer']) {
      expect(index).toContain(component);
    }
    expect(index).not.toMatch(/Services|Capabilities|Credentials|PrivacyNotice|Process/);
    expect(existsSync(path.join(root, 'src/components/Process.astro'))).toBe(false);
    expect(existsSync(path.join(root, 'src/lib/locale.ts'))).toBe(false);
  });

  it('binds project actions, carousel labels, and marquee text to locale content', () => {
    const projects = source('src/components/Projects.astro');
    const projectScript = source('src/scripts/projects.ts');
    const i18n = source('src/scripts/i18n.ts');
    const marquee = source('src/components/TechMarquee.astro');

    expect(projects).toContain('aria-label:projects.items.${idx}.codeLabel;title:projects.items.${idx}.codeLabel');
    expect(projects).toContain('aria-label:projects.items.${idx}.demoLabel;title:projects.items.${idx}.demoLabel');
    expect(projects).toContain('data-label-format:projects.mobileControls.projectLabel');
    expect(projectScript).toContain("dot.toggleAttribute('aria-current', isCurrent)");
    expect(i18n).toContain("'#project-dots .dot'");
    expect(i18n).toContain("'data-label-format'");
    expect(marquee).toContain('hero.techMarquee.technologiesLabel');
    expect(marquee).toContain('hero.techMarquee.credentialLabel');
    expect(marquee).toContain('title:hero.techMarquee.credentialTitle');
  });

  it('preserves visual dots while providing an accessible target and motion fallback', () => {
    const responsive = source('src/styles/responsive.css');
    const global = source('src/styles/global.css');
    const nav = source('src/scripts/nav.ts');

    const dotRule = responsive.match(/\.dot\s*\{([\s\S]*?)\n  \}/)?.[1];
    expect(dotRule).toBeDefined();
    expect(dotRule).toMatch(/width:\s*24px;/);
    expect(dotRule).toMatch(/height:\s*24px;/);
    expect(dotRule).not.toMatch(/margin-inline:\s*-/);
    expect(responsive).toMatch(/\.dot::after\s*\{[\s\S]*width: 8px;[\s\S]*height: 8px;/);
    expect(responsive).toContain('.dot:focus-visible');
    expect(global).toContain('@keyframes fadeIn');
    expect(global).toContain('prefers-reduced-motion: reduce');
    expect(nav).toContain("window.matchMedia('(prefers-reduced-motion: reduce)').matches");
    expect(nav).toContain("behavior: reduceMotion ? 'auto' : 'smooth'");
  });

  it('removes inactive external head resources and resolves stylesheet aliases', () => {
    const head = source('src/components/BaseHead.astro');
    const tokens = source('src/styles/tokens.css');

    expect(head).not.toContain('devicon.min.css');
    expect(head).toContain('type="image/svg+xml" href="/favicon.svg"');
    expect(head).toContain('type="image/png" sizes="32x32" href="/favicon.png"');
    expect(head).not.toContain('href="/new-favicon.png"');
    expect(tokens).toContain('--shadow-modal: var(--shadow-card)');
    expect(tokens).toContain('--color-action-subtle: var(--color-action-hover)');
  });
});
