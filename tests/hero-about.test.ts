import { describe, expect, it } from 'vitest';
import { inflateSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { enContent, esContent } from '../src/content';

const root = process.cwd();
const heroSource = readFileSync(path.join(root, 'src/components/Hero.astro'), 'utf8');
const headerSource = readFileSync(path.join(root, 'src/components/Header.astro'), 'utf8');
const languageSource = readFileSync(path.join(root, 'src/components/LanguageSwitch.astro'), 'utf8');
const themeSource = readFileSync(path.join(root, 'src/components/ThemeToggle.astro'), 'utf8');
const aboutSource = readFileSync(path.join(root, 'src/components/About.astro'), 'utf8');
const componentStyles = readFileSync(path.join(root, 'src/styles/components.css'), 'utf8');
const responsiveStyles = readFileSync(path.join(root, 'src/styles/responsive.css'), 'utf8');
const globalStyles = readFileSync(path.join(root, 'src/styles/global.css'), 'utf8');

function pngChunks(buffer: Buffer) {
  const chunks: { type: string; data: Buffer }[] = [];
  let offset = 8;
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    chunks.push({
      type: buffer.toString('ascii', offset + 4, offset + 8),
      data: buffer.subarray(offset + 8, offset + 8 + length),
    });
    offset += length + 12;
  }
  return chunks;
}

function alphaCounts(buffer: Buffer) {
  const chunks = pngChunks(buffer);
  const header = chunks.find(({ type }) => type === 'IHDR')?.data;
  const compressed = Buffer.concat(chunks.filter(({ type }) => type === 'IDAT').map(({ data }) => data));
  if (!header || !compressed || header[8] !== 8 || header[9] !== 6) throw new Error('Expected 8-bit RGBA PNG');
  const width = header.readUInt32BE(0);
  const height = header.readUInt32BE(4);
  const stride = width * 4;
  const raw = inflateSync(compressed);
  const pixels = Buffer.alloc(height * stride);
  let sourceOffset = 0;
  for (let y = 0; y < height; y += 1) {
    const filter = raw[sourceOffset++];
    for (let x = 0; x < stride; x += 1) {
      const left = x >= 4 ? pixels[y * stride + x - 4] : 0;
      const above = y > 0 ? pixels[(y - 1) * stride + x] : 0;
      const upperLeft = y > 0 && x >= 4 ? pixels[(y - 1) * stride + x - 4] : 0;
      const value = raw[sourceOffset++];
      pixels[y * stride + x] = filter === 0 ? value
        : filter === 1 ? (value + left) & 255
          : filter === 2 ? (value + above) & 255
            : filter === 3 ? (value + Math.floor((left + above) / 2)) & 255
              : (value + paethPredictor(left, above, upperLeft)) & 255;
    }
  }
  let transparent = 0;
  let partial = 0;
  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] === 0) transparent += 1;
    else if (pixels[i] < 255) partial += 1;
  }
  return { width, height, transparent, partial };
}

function paethPredictor(left: number, above: number, upperLeft: number) {
  const estimate = left + above - upperLeft;
  const leftDistance = Math.abs(estimate - left);
  const aboveDistance = Math.abs(estimate - above);
  const upperLeftDistance = Math.abs(estimate - upperLeft);

  if (leftDistance <= aboveDistance && leftDistance <= upperLeftDistance) return left;
  if (aboveDistance <= upperLeftDistance) return above;
  return upperLeft;
}

describe('Hero/About visual contract', () => {
  it('keeps one bilingual identity with the approved native actions', () => {
    expect(esContent.hero.primaryCta).toBe('Ver proyectos');
    expect(esContent.hero.secondaryCta).toBe('Contactarme');
    expect(enContent.hero.primaryCta).toBe('View projects');
    expect(enContent.hero.secondaryCta).toBe('Contact me');
    expect(heroSource).toContain('href="/#projects"');
    expect(heroSource).toContain('href="/#contact"');
    expect(heroSource).not.toMatch(/companiesPath|clientsPath|path-card|path-badge|browser|terminal|editor|badge/i);
    expect(aboutSource).not.toMatch(/profile-picture|<img|<Image|portrait|illustration/i);
  });

  it('uses the approved localized alt text and Astro PNG image contract', () => {
    expect(esContent.hero.imageAlt).toBe('Ilustración pixel art de Nicolás Bon');
    expect(enContent.hero.imageAlt).toBe('Pixel-art illustration of Nicolás Bon');
    expect(heroSource).toContain("from 'astro:assets'");
    expect(heroSource).toContain("../assets/foto-perfil-pixelart.png");
    expect(heroSource).toMatch(/<Image[\s\S]*width=\{1024\}[\s\S]*height=\{1536\}/);
    expect(heroSource).toContain('format="png"');
    expect(heroSource).toContain('widths={[160, 176, 192, 208, 320, 400, 512, 768, 1024]}');
    expect(heroSource).toContain('sizes="(max-width: 400px) 52vw, (max-width: 767px) 208px, 400px"');
    expect(heroSource).toContain('priority');
    expect(componentStyles).toContain('object-fit: contain');
    expect(alphaCounts(readFileSync(path.join(root, 'src/assets/foto-perfil-pixelart.png')))).toEqual({
      width: 1024,
      height: 1536,
      transparent: 659914,
      partial: 912950,
    });
  });

  it('preserves semantic source order and approved desktop/mobile bounds', () => {
    const order = ['<h1', 'hero-role', 'hero-value', 'hero-actions', '<figure'];
    const positions = order.map((token) => heroSource.indexOf(token));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(heroSource.indexOf('<h1')).toBeLessThan(heroSource.indexOf('hero-role'));
    expect(heroSource.indexOf('hero-actions')).toBeLessThan(heroSource.indexOf('<figure'));
    expect(componentStyles).toContain('grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr)');
    expect(componentStyles).toContain('inline-size: min(100%, clamp(25rem, 30vw, 28rem))');
    expect(componentStyles).toContain('max-height: 672px');
    expect(responsiveStyles).toContain('inline-size: min(52vw, 208px)');
    expect(responsiveStyles).toContain('max-height: 312px');
    expect(responsiveStyles).toContain('order: 0');
  });

  it('keeps the compact Hero hierarchy and minimal localized Header contract', () => {
    for (const [content, locale, labels] of [
      [esContent, 'es', ['Inicio', 'Proyectos', 'Sobre mí', 'Contacto']],
      [enContent, 'en', ['Home', 'Projects', 'About', 'Contact']],
    ] as const) {
      expect(content.hero.intro).toBe(locale === 'es' ? 'Hola, soy Nicolás Bon.' : 'Hi, I’m Nicolás Bon.');
      expect(content.nav.home).toBe(labels[0]);
      expect([content.nav.home, content.nav.projects, content.nav.about, content.nav.contact]).toEqual(labels);
    }

    expect(heroSource).toMatch(/<h1 class="hero-intro"[^>]*>\{content\.hero\.intro\}<\/h1>/);
    expect(heroSource).not.toContain('<h1 class="hero-title">{content.siteName}</h1>');
    expect(heroSource.indexOf('hero-role')).toBeGreaterThan(heroSource.indexOf('<h1'));
    expect(headerSource).not.toContain('site-logo');
    expect(headerSource).not.toMatch(/content\.nav\.(services|process|capabilities|credentials)/);
    expect(headerSource).toContain('content.nav.mainNavigationLabel');
    const expectedHrefs = ['/#hero', '/#projects', '/#about', '/#contact'];
    for (const [index, label] of ['home', 'projects', 'about', 'contact'].entries()) {
      expect(headerSource).toContain(`content.nav.${label}`);
      expect(headerSource).toContain(`href="${expectedHrefs[index]}"`);
    }
    expect(languageSource).toContain('currentLocale');
    expect(languageSource).toContain('data-locale-option');
    expect(languageSource).toContain('aria-current');
    expect(themeSource).toContain('class="icon-btn"');
  });

  it('keeps transparent accessible utilities and mobile hamburger navigation menu', () => {
    expect(componentStyles).toContain('.menu-toggle');
    expect(componentStyles).toContain('.hamburger-icon');
    expect(componentStyles).toContain('.hero-visual::before');
    expect(componentStyles).toContain('border-radius: 50%');
    expect(componentStyles).toContain('z-index: 0');
    expect(componentStyles).toContain('object-fit: contain');
    expect(componentStyles).toContain('overflow: visible');
    expect(componentStyles).not.toContain('clip-path');
    expect(responsiveStyles).toContain('@media (max-width: 768px)');
    expect(responsiveStyles).toContain('.site-header.nav-open .site-nav');
    expect(responsiveStyles).not.toContain('overflow-x: auto');
    expect(componentStyles).toContain(':focus-visible');
    expect(globalStyles).toContain('prefers-reduced-motion');
  });
});
