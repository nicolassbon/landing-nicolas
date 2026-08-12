import { enContent, esContent } from '../content';
import type { LandingContent, SupportedLocale } from '../content/schema';
import { updateMenuToggleLabel } from './nav';

const contentByLocale: Record<SupportedLocale, LandingContent> = {
  es: esContent,
  en: enContent,
};

const ALLOWED_ATTRIBUTES = new Set([
  'action',
  'alt',
  'aria-label',
  'content',
  'data-format',
  'data-label-format',
  'data-label-dark',
  'data-label-light',
  'data-label-open',
  'data-label-close',
  'data-locale',
  'href',
  'title',
]);

let initialized = false;

function isLocale(value: string | null | undefined): value is SupportedLocale {
  return value === 'es' || value === 'en';
}

function resolveText(content: LandingContent, path: string): string | undefined {
  if (!/^[a-zA-Z][\w]*(?:\.(?:[a-zA-Z][\w]*|\d+))*$/.test(path)) return undefined;

  let value: unknown = content;
  for (const segment of path.split('.')) {
    if (Array.isArray(value)) {
      if (!/^\d+$/.test(segment)) return undefined;
      value = value[Number(segment)];
      continue;
    }

    if (typeof value !== 'object' || value === null || !Object.hasOwn(value, segment)) {
      return undefined;
    }
    value = (value as Record<string, unknown>)[segment];
  }

  return typeof value === 'string' ? value : undefined;
}

function updateBindings(content: LandingContent): void {
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((element) => {
    const value = resolveText(content, element.dataset.i18n || '');
    if (value !== undefined) element.textContent = value;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((element) => {
    const bindings = element.dataset.i18nAttr?.split(';') ?? [];
    for (const binding of bindings) {
      const [attribute, path] = binding.split(':', 2);
      if (!attribute || !path || !ALLOWED_ATTRIBUTES.has(attribute)) continue;

      const value = resolveText(content, path);
      if (value !== undefined) element.setAttribute(attribute, value);
    }
  });
}

function updateLanguageControls(locale: SupportedLocale): void {
  document.querySelectorAll<HTMLElement>('[data-locale-option]').forEach((option) => {
    const isCurrent = option.dataset.localeOption === locale;
    option.classList.toggle('lang-current', isCurrent);
    option.classList.toggle('lang-switch', !isCurrent);
    if (isCurrent) {
      option.setAttribute('aria-current', 'page');
    } else {
      option.removeAttribute('aria-current');
    }
  });
}

function updateThemeToggleLabel(): void {
  const toggle = document.getElementById('theme-toggle-btn');
  if (!toggle) return;

  const isDark = document.documentElement.dataset.theme !== 'light';
  const label = toggle.getAttribute(isDark ? 'data-label-light' : 'data-label-dark');
  if (!label) return;
  toggle.setAttribute('aria-label', label);
  toggle.setAttribute('title', label);
}

function updateProjectPosition(): void {
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const activeIndex = cards.findIndex((card) => card.classList.contains('active'));
  const indicator = document.getElementById('project-position-indicator');
  const format = indicator?.getAttribute('data-format');
  if (indicator && format) {
    const current = Math.max(0, activeIndex) + 1;
    indicator.textContent = format.replace('{current}', String(current)).replace('{total}', String(cards.length));
  }

  document.querySelectorAll<HTMLButtonElement>('#project-dots .dot').forEach((dot, index) => {
    const title = cards[index]?.querySelector('.project-title')?.textContent?.trim() || '';
    const labelFormat = dot.dataset.labelFormat;
    if (!labelFormat) return;
    dot.setAttribute('aria-label', labelFormat.replace('{number}', String(index + 1)).replace('{title}', title));
    dot.toggleAttribute('aria-current', activeIndex === -1 ? index === 0 : index === activeIndex);
  });
}

function getStoredLocale(): SupportedLocale | undefined {
  try {
    const stored = localStorage.getItem('locale');
    return isLocale(stored) ? stored : undefined;
  } catch {
    return undefined;
  }
}

function persistLocale(locale: SupportedLocale): void {
  try {
    localStorage.setItem('locale', locale);
  } catch {
    // Storage access can be unavailable in restricted browser contexts.
  }
}

export function setLocale(locale: SupportedLocale, persist = true): void {
  const content = contentByLocale[locale];
  const root = document.documentElement;

  updateBindings(content);
  root.lang = content.langTag;
  root.dataset.locale = locale;
  updateLanguageControls(locale);
  updateThemeToggleLabel();
  updateMenuToggleLabel();
  updateProjectPosition();

  const submitButton = document.querySelector<HTMLButtonElement>('#contact-form button[type="submit"]');
  if (submitButton?.getAttribute('aria-busy') === 'true') {
    submitButton.textContent = content.contact.form.submittingButton;
  }

  if (persist) persistLocale(locale);
}

export function initI18n(): void {
  if (initialized) return;
  initialized = true;

  const renderedLocale = isLocale(document.documentElement.dataset.locale)
    ? document.documentElement.dataset.locale
    : 'es';
  setLocale(getStoredLocale() ?? renderedLocale, false);

  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return;

    const option = (event.target as Element | null)?.closest<HTMLElement>('[data-locale-option]');
    const locale = option?.dataset.localeOption;
    if (!isLocale(locale)) return;

    event.preventDefault();
    setLocale(locale);
  });
}
