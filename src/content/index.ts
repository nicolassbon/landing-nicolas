import { esContent } from './es';
import { enContent } from './en';
import type { LandingContent, SupportedLocale } from './schema';
import { validateLocales } from './validate';

export const locales: Record<SupportedLocale, LandingContent> = {
  es: esContent,
  en: enContent,
};

export { esContent, enContent };

// Run parity and invariant validation at module import time
validateLocales(locales);

export * from './schema';
export { validateLocales };
