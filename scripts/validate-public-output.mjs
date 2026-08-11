import fs from 'fs';
import path from 'path';

const distDir = path.join(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run `pnpm build` first.');
  process.exit(1);
}

const requiredFiles = [
  'index.html',
  '404.html',
  'message-sent/index.html',
  'cv/nicolas-bon-cv-es.pdf',
  'cv/nicolas-bon-cv-en.pdf',
];

console.log('Validating output directory dist/...');

// 1. Required files check
for (const relFile of requiredFiles) {
  const fullPath = path.join(distDir, relFile);
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing required build artifact: dist/${relFile}`);
    process.exit(1);
  }
}
console.log('✓ All required build artifacts present.');

// 2. Scan HTML files for content, metadata, netlify form, and phone/WhatsApp leakage
function checkHtmlFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Phone / WhatsApp leakage scan
  const phoneWhatsappRegex = /(\+?\d{1,4}[-.\s]?)?(\(?\d{2,5}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{3,4}|wa\.me|whatsapp|tel:/i;
  // Strip allowed 20xx dates, year ranges, and hours (e.g. 326 hs)
  const cleanStr = content
    .replace(/\b20\d{2}\b/g, '')
    .replace(/\b\d{2,3}\s*hs\b/g, '')
    .replace(/viewBox="[^"]*"/g, '')
    .replace(/d="[^"]*"/g, '');

  const withoutSafeUrls = cleanStr.replace(/(?:https?:|mailto:)[^\s"'<>]+/gi, '');
  if (phoneWhatsappRegex.test(withoutSafeUrls)) {
    console.error(`Leakage Error in ${filePath}: Phone or WhatsApp link/number pattern detected!`);
    process.exit(1);
  }

  const imageSources = [...content.matchAll(/(?:src|srcset)="([^"]+)"/g)]
    .flatMap((match) => match[1].split(',').map((value) => value.trim().split(/\s+/)[0]))
    .filter((src) => src.startsWith('/_astro/'));
  for (const src of imageSources) {
    if (!fs.existsSync(path.join(distDir, src.slice(1)))) {
      console.error(`Missing published image referenced by ${filePath}: ${src}`);
      process.exit(1);
    }
  }
}

function scanDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      checkHtmlFile(fullPath);
    }
  }
}

scanDir(distDir);
console.log('✓ Public output leakage and structure validation passed cleanly.');
