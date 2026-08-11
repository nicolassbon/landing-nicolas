import { describe, it, expect } from 'vitest';
import { locales, esContent, enContent } from '../src/content';
import { validateLocales } from '../src/content/validate';
import * as nodeFs from 'fs';
import path from 'path';

describe('Content Contracts & Evidence Parity', () => {
  it('passes strict parity and invariant validation', () => {
    expect(() => validateLocales(locales)).not.toThrow();
  });

  it('contains complete es and en locale implementations', () => {
    expect(esContent.locale).toBe('es');
    expect(enContent.locale).toBe('en');
    expect(esContent.hero.intro).toBe('Hola, soy Nicolás Bon.');
    expect(enContent.hero.intro).toBe('Hi, I’m Nicolás Bon.');
  });

  it('preserves Nido project evidence invariants', () => {
    const esNido = esContent.projects.items.find(p => p.id === 'nido');
    const enNido = enContent.projects.items.find(p => p.id === 'nido');

    expect(esNido).toBeDefined();
    expect(enNido).toBeDefined();
    expect(esNido?.context).toContain('8 personas');
    expect(enNido?.context).toContain('8-person team');
    expect(esNido?.projectType).toContain('universitario');
    expect(enNido?.projectType).toContain('University');
  });

  it('verifies stable public CV URLs matching the active locale', () => {
    expect(esContent.about.cv.downloadUrl).toBe('/cv/nicolas-bon-cv-es.pdf');
    expect(enContent.about.cv.downloadUrl).toBe('/cv/nicolas-bon-cv-en.pdf');
  });

  it('verifies physical CV files exist in public/cv/', () => {
    const esCvPath = path.join(process.cwd(), 'public/cv/nicolas-bon-cv-es.pdf');
    const enCvPath = path.join(process.cwd(), 'public/cv/nicolas-bon-cv-en.pdf');

    expect(nodeFs.existsSync(esCvPath)).toBe(true);
    expect(nodeFs.existsSync(enCvPath)).toBe(true);
  });

  it('contains no phone numbers or WhatsApp links in public content strings', () => {
    const textDump = JSON.stringify(locales);
    expect(textDump).not.toMatch(/wa\.me/i);
    expect(textDump).not.toMatch(/whatsapp/i);
    expect(textDump).not.toMatch(/tel:/i);
  });

  it('rejects phone patterns even when the content also contains an HTTPS URL', () => {
    const unsafe = structuredClone(esContent);
    unsafe.contact.directChannels.email = 'Call +54 11 1234 5678 https://example.com';

    expect(() => validateLocales({ ...locales, es: unsafe })).toThrow(/Phone or WhatsApp/);
  });

  it('provides subject labels in both locales', () => {
    expect(esContent.contact.form.subjectLabel).toBe('Asunto');
    expect(enContent.contact.form.subjectLabel).toBe('Subject');
  });
});
