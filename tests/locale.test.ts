import { describe, it, expect } from 'vitest';
import { enContent, esContent, locales } from '../src/content';

describe('Client Locale Content', () => {
  it('exposes exactly the two in-page locales', () => {
    expect(Object.keys(locales).sort()).toEqual(['en', 'es']);
    expect(locales.es).toBe(esContent);
    expect(locales.en).toBe(enContent);
  });

  it('keeps locale-specific technical labels available for dynamic bindings', () => {
    expect(esContent.projects.mobileControls.projectLabel).toContain('{number}');
    expect(enContent.projects.mobileControls.projectLabel).toContain('{title}');
    expect(esContent.hero.techMarquee.credentialTitle).toBe('Ver credencial pública de Oracle');
    expect(enContent.hero.techMarquee.credentialTitle).toBe('View public Oracle credential');
  });
});
