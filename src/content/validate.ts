import type { LandingContent, SupportedLocale } from './schema';

const PHONE_WHATSAPP_REGEX = /(\+?\d{1,4}[-.\s]?)?(\(?\d{2,5}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}|wa\.me|whatsapp|tel:/i;

function checkNoPhoneOrWhatsApp(obj: unknown, path: string): void {
  if (typeof obj === 'string') {
    // Exclude valid years or dates like "2023 - 2026", "2025 - 2026", "326 hs", etc.
    const cleanStr = obj.replace(/\b20\d{2}\b/g, '').replace(/\b\d{2,3}\s*hs\b/g, '');
    const withoutSafeUrls = cleanStr.replace(/(?:https?:|mailto:)[^\s"'<>]+/gi, '');
    if (PHONE_WHATSAPP_REGEX.test(withoutSafeUrls)) {
      throw new Error(`Phone or WhatsApp pattern detected at ${path}: "${obj}"`);
    }
  } else if (typeof obj === 'object' && obj !== null) {
    for (const [key, value] of Object.entries(obj)) {
      checkNoPhoneOrWhatsApp(value, `${path}.${key}`);
    }
  }
}

function checkStructureParity(esObj: unknown, enObj: unknown, path: string): void {
  if (typeof esObj !== typeof enObj) {
    throw new Error(`Type mismatch at ${path}: ES is ${typeof esObj}, EN is ${typeof enObj}`);
  }

  if (typeof esObj === 'string') {
    if ((esObj as string).trim() === '' || (enObj as string).trim() === '') {
      throw new Error(`Empty required content key at ${path}`);
    }
    return;
  }

  if (Array.isArray(esObj)) {
    if (!Array.isArray(enObj)) {
      throw new Error(`Array mismatch at ${path}`);
    }
    if (esObj.length !== enObj.length) {
      throw new Error(`Array length mismatch at ${path}: ES has ${esObj.length}, EN has ${enObj.length}`);
    }
    esObj.forEach((item, idx) => {
      checkStructureParity(item, enObj[idx], `${path}[${idx}]`);
    });
    return;
  }

  if (typeof esObj === 'object' && esObj !== null && enObj !== null) {
    const esKeys = Object.keys(esObj).sort();
    const enKeys = Object.keys(enObj as object).sort();

    if (JSON.stringify(esKeys) !== JSON.stringify(enKeys)) {
      throw new Error(`Key mismatch at ${path}: ES has [${esKeys.join(', ')}], EN has [${enKeys.join(', ')}]`);
    }

    for (const key of esKeys) {
      checkStructureParity(
        (esObj as Record<string, unknown>)[key],
        (enObj as Record<string, unknown>)[key],
        `${path}.${key}`
      );
    }
  }
}

export function validateLocales(locales: Record<SupportedLocale, LandingContent>): void {
  const { es, en } = locales;

  if (!es || !en) {
    throw new Error('Both es and en content must be provided');
  }

  // 1. Structure Parity
  checkStructureParity(es, en, 'content');

  // Indexed DOM bindings rely on this order remaining identical between locales.
  for (const key of ['projects'] as const) {
    const esItems = es[key].items;
    const enItems = en[key].items;
    esItems.forEach((item, index) => {
      if (item.id !== enItems[index]?.id) {
        throw new Error(`Locale item identity mismatch at ${key}.items[${index}]`);
      }
    });
  }

  // 2. Leakage check
  checkNoPhoneOrWhatsApp(es, 'es');
  checkNoPhoneOrWhatsApp(en, 'en');

  // 3. Evidence Invariants check
  // Nido 8-person team context in both locales
  if (!es.projects.items.some(p => p.id === 'nido' && p.context.includes('8 personas'))) {
    throw new Error('ES Nido project must preserve 8-person team context invariant');
  }
  if (!en.projects.items.some(p => p.id === 'nido' && p.context.includes('8-person team'))) {
    throw new Error('EN Nido project must preserve 8-person team context invariant');
  }

  // CV URL invariants (each locale must link to its own PDF)
  if (es.about.cv.downloadUrl !== '/cv/nicolas-bon-cv-es.pdf') {
    throw new Error('ES CV URL invariant failed');
  }
  if (en.about.cv.downloadUrl !== '/cv/nicolas-bon-cv-en.pdf') {
    throw new Error('EN CV URL invariant failed');
  }

}
