import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found; skipping postbuild route generation.');
  process.exit(1);
}

const homeHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function replaceOrThrow(source, pattern, replacement, label) {
  if (!pattern.test(source)) {
    throw new Error(`postbuild.mjs: expected pattern for "${label}" was not found in dist/index.html`);
  }
  return source.replace(pattern, replacement);
}

const contactTitle =
  'Contact Us | BetaOne Systems Limited — IT &amp; AI Consultation';
const contactDescription =
  'Contact BetaOne Systems Limited in Hong Kong for AI System Consulting, ISO/IEC 42001 Governance, Brand-Neutral Architecture, Data Engineering, and Enterprise IT Solutions.';
const contactUrl = 'https://betaones.com/contactus';

let contactHtml = homeHtml;
contactHtml = replaceOrThrow(
  contactHtml,
  /<title>[\s\S]*?<\/title>/,
  `<title>${contactTitle}</title>`,
  'title',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
  `<meta name="description" content="${contactDescription}" />`,
  'meta description',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
  `<link rel="canonical" href="${contactUrl}" />`,
  'canonical link',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
  `<meta property="og:url" content="${contactUrl}" />`,
  'og:url',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
  `<meta property="og:title" content="${contactTitle}" />`,
  'og:title',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
  `<meta property="og:description" content="${contactDescription}" />`,
  'og:description',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
  `<meta name="twitter:title" content="${contactTitle}" />`,
  'twitter:title',
);
contactHtml = replaceOrThrow(
  contactHtml,
  /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
  `<meta name="twitter:description" content="${contactDescription}" />`,
  'twitter:description',
);

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${contactUrl}#contactpage`,
  url: contactUrl,
  name: 'Contact Us | BetaOne Systems Limited',
  description:
    'Contact BetaOne Systems Limited in Hong Kong for AI System Consulting, ISO/IEC 42001 Governance, Brand-Neutral Architecture, Data Engineering, and Enterprise IT Solutions.',
  isPartOf: {
    '@id': 'https://betaones.com/#website',
  },
  about: {
    '@id': 'https://betaones.com/#organization',
  },
};

contactHtml = replaceOrThrow(
  contactHtml,
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  `<script type="application/ld+json">${JSON.stringify(contactJsonLd)}</script>`,
  'JSON-LD script',
);

const contactusDir = path.join(distDir, 'contactus');
fs.mkdirSync(contactusDir, { recursive: true });
fs.writeFileSync(path.join(contactusDir, 'index.html'), contactHtml, 'utf8');
fs.writeFileSync(path.join(distDir, '404.html'), homeHtml, 'utf8');

console.log(
  'Generated dist/contactus/index.html (with Contact-specific SEO/OG tags) and dist/404.html.',
);
