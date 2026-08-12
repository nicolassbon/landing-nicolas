import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = (relativePath: string) => readFileSync(path.join(root, relativePath), 'utf8');

describe('Tech marquee accessibility contracts', () => {
  it('keeps one accessible Oracle credential link and an inert decorative duplicate', () => {
    const marquee = source('src/components/TechMarquee.astro');
    const styles = source('src/styles/components.css');

    expect(marquee).toContain('isDecorative: index >= technologies.length || !tech.href');
    expect(marquee).toContain('<p class="sr-only">');
    expect(marquee).toContain('technologies.filter((tech) => !tech.href)');
    expect(marquee).toContain("{ label: 'Cloud (OCI)', techIconName: 'Cloud OCI', href: ORACLE_CREDENTIAL_URL }");
    expect(marquee).toContain('href={tech.href}');
    expect(marquee).toContain('target="_blank"');
    expect(marquee).toContain('rel="noopener noreferrer"');
    expect(marquee).toContain('aria-label={content.hero.techMarquee.credentialLabel}');
    expect(marquee).toContain('data-i18n-attr="aria-label:hero.techMarquee.credentialLabel;title:hero.techMarquee.credentialTitle"');
    expect(marquee).toContain('<span aria-hidden={isDecorative ? \'true\' : undefined}>');
    expect(marquee).toContain('tech.href && !isDecorative ? (');
    expect((marquee.match(/<a\b/g) ?? []).length).toBe(1);
    expect(marquee).not.toContain('tabindex="-1"');
    expect(styles).toContain('.tech-marquee-item--credential {');
    expect(styles).toContain('animation: tech-marquee-breathe 2.8s ease-in-out infinite;');
    expect(styles).toContain('.tech-marquee-item--link:hover .tech-marquee-click-hint');
    expect(styles).toContain('.tech-marquee-item--link:focus-visible .tech-marquee-click-hint');
  });
});
