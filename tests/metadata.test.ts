import { describe, it, expect } from 'vitest';
import { buildMetadata } from '../src/lib/metadata';
import { esContent, enContent } from '../src/content';

describe('Metadata Builder', () => {
  const siteUrl = 'https://nicolasbon.dev';

  it('builds Spanish metadata with canonical URL and x-default hreflang', () => {
    const meta = buildMetadata({
      siteUrl,
      content: esContent,
      pathname: '/',
    });

    expect(meta.lang).toBe('es-AR');
    expect(meta.title).toBe(esContent.metaTitle);
    expect(meta.description).toBe(esContent.metaDescription);
    expect(meta.canonicalUrl).toBe('https://nicolasbon.dev/');
    expect(meta.noindex).toBe(false);

    expect(meta.hrefLangs).toEqual([
      { rel: 'alternate', hreflang: 'x-default', href: 'https://nicolasbon.dev/' },
    ]);
  });

  it('builds English metadata correctly', () => {
    const meta = buildMetadata({
      siteUrl,
      content: enContent,
      pathname: '/',
    });

    expect(meta.lang).toBe('en');
    expect(meta.title).toBe(enContent.metaTitle);
    expect(meta.canonicalUrl).toBe('https://nicolasbon.dev/');
    expect(meta.ogLocale).toBe('en_US');
  });

  it('supports noindex flag for 404 or success pages', () => {
    const meta = buildMetadata({
      siteUrl,
      content: esContent,
      pathname: '/message-sent/',
      noindex: true,
    });

    expect(meta.noindex).toBe(true);
  });

  it('ensures no phone or WhatsApp strings leak in generated metadata', () => {
    const meta = buildMetadata({
      siteUrl,
      content: esContent,
      pathname: '/',
    });
    const dump = JSON.stringify(meta);
    expect(dump).not.toMatch(/wa\.me/i);
    expect(dump).not.toMatch(/whatsapp/i);
    expect(dump).not.toMatch(/tel:/i);
  });
});
