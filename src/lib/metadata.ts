import type { LandingContent } from '../content/schema';

export interface MetadataOptions {
  siteUrl: string;
  content: LandingContent;
  pathname: string;
  noindex?: boolean;
}

export interface HrefLangLink {
  rel: 'alternate';
  hreflang: 'x-default';
  href: string;
}

export interface MetadataResult {
  lang: string;
  title: string;
  description: string;
  canonicalUrl: string;
  hrefLangs: HrefLangLink[];
  noindex: boolean;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogLocale: string;
}

export function buildMetadata({
  siteUrl,
  content,
  pathname,
  noindex = false,
}: MetadataOptions): MetadataResult {
  const normalizedSiteUrl = siteUrl.replace(/\/+$/, '');
  const locale = content.locale;
  
  // Canonical URL construction
  let canonicalPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (canonicalPath === '//') canonicalPath = '/';
  const canonicalUrl = `${normalizedSiteUrl}${canonicalPath}`;

  const hrefLangs: HrefLangLink[] = [
    { rel: 'alternate', hreflang: 'x-default', href: `${normalizedSiteUrl}/` },
  ];

  return {
    lang: content.langTag,
    title: content.metaTitle,
    description: content.metaDescription,
    canonicalUrl,
    hrefLangs,
    noindex,
    ogTitle: content.metaTitle,
    ogDescription: content.metaDescription,
    ogUrl: canonicalUrl,
    ogLocale: locale === 'es' ? 'es_AR' : 'en_US',
  };
}
