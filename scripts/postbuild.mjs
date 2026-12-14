import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found; skipping postbuild route generation.');
  process.exit(1);
}

function normalizeBasePath(raw) {
  let b = (raw || '/').trim();
  if (!b.startsWith('/')) b = `/${b}`;
  if (!b.endsWith('/')) b = `${b}/`;
  return b;
}

const basePath = normalizeBasePath(process.env.VITE_BASE_PATH);
const siteUrl = (process.env.VITE_SITE_URL || 'https://betaones.com').replace(
  /\/+$/,
  '',
);

let homeHtml = fs.readFileSync(indexHtmlPath, 'utf8');

if (siteUrl !== 'https://betaones.com') {
  homeHtml = homeHtml.replaceAll('https://betaones.com', siteUrl);
}

// Vite rewrites standard link/script hrefs under `base`, ensure manifest & favicon align too
if (basePath !== '/') {
  homeHtml = homeHtml
    .replace('href="/favicon.svg"', `href="${basePath}favicon.svg"`)
    .replace(
      'href="/images/apple-touch-icon.png"',
      `href="${basePath}images/apple-touch-icon.png"`,
    )
    .replace('href="/site.webmanifest"', `href="${basePath}site.webmanifest"`);
}

fs.writeFileSync(indexHtmlPath, homeHtml, 'utf8');

function replaceOrThrow(source, pattern, replacement, label) {
  if (!pattern.test(source)) {
    throw new Error(
      `postbuild.mjs: expected pattern for "${label}" was not found in dist/index.html`,
    );
  }
  return source.replace(pattern, replacement);
}

const contactTitle =
  'Contact Us | BetaOne Systems Limited — IT &amp; AI Consultation';
const contactDescription =
  'Contact BetaOne Systems Limited in Hong Kong for AI System Consulting, ISO/IEC 42001 Governance, Brand-Neutral Architecture, Data Engineering, and Enterprise IT Solutions.';
const contactUrl = `${siteUrl}/contactus`;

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
    '@id': `${siteUrl}/#website`,
  },
  about: {
    '@id': `${siteUrl}/#organization`,
  },
};

contactHtml = replaceOrThrow(
  contactHtml,
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
  `<script type="application/ld+json">${JSON.stringify(contactJsonLd)}</script>`,
  'JSON-LD script',
);

// Generate /contactus/index.html (+ capitalized variants on case-sensitive Linux hosts)
const contactDirs =
  process.platform === 'win32'
    ? ['contactus']
    : ['contactus', 'ContactUs', 'ContactUS', 'CONTACTUS'];

for (const dirName of contactDirs) {
  const dirPath = path.join(distDir, dirName);
  fs.mkdirSync(dirPath, { recursive: true });
  fs.writeFileSync(path.join(dirPath, 'index.html'), contactHtml, 'utf8');
}

// GitHub Pages SPA fallback + bypass Jekyll processing
fs.writeFileSync(path.join(distDir, '404.html'), homeHtml, 'utf8');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

// Update robots.txt, sitemap.xml, and site.webmanifest for the target siteUrl/basePath
const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs
    .readFileSync(robotsPath, 'utf8')
    .replaceAll('https://betaones.com', siteUrl);
  fs.writeFileSync(robotsPath, robots, 'utf8');
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs
    .readFileSync(sitemapPath, 'utf8')
    .replaceAll('https://betaones.com', siteUrl);
  fs.writeFileSync(sitemapPath, sitemap, 'utf8');
}

const manifestPath = path.join(distDir, 'site.webmanifest');
if (fs.existsSync(manifestPath) && basePath !== '/') {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  manifest.start_url = basePath;
  if (Array.isArray(manifest.icons)) {
    manifest.icons = manifest.icons.map((icon) => ({
      ...icon,
      src:
        typeof icon.src === 'string' && icon.src.startsWith('/')
          ? `${basePath}${icon.src.slice(1)}`
          : icon.src,
    }));
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
}

console.log(
  `Generated dist for siteUrl="${siteUrl}" basePath="${basePath}" (.nojekyll, 404.html, ${contactDirs.join('/')}).`,
);
