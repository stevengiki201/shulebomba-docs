import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const SITE_URL = 'https://stevengiki201.github.io/shulebomba-docs';
const ASSET_BASE = '/shulebomba-docs';
const DEFAULT_IMAGE = `${SITE_URL}/screenshots/04-home-classes.webp`;
const MARKER_START = '<!-- shulebomba-meta -->';
const MARKER_END = '<!-- /shulebomba-meta -->';

if (!fs.existsSync(dist)) {
  console.error('dist/ does not exist. Run `npm run export:web` first.');
  process.exit(1);
}

const ROUTES = [
  {
    file: 'index.html',
    path: '/',
    title: 'ShuleBomba — Offline-first class management for teachers',
    description:
      'ShuleBomba helps teachers manage classes, students, attendance, tests and academic reports without an internet connection.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'ShuleBomba',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Android',
      softwareVersion: '1.0.3',
      description:
        'ShuleBomba is an offline-first class management app for teachers. One teacher profile can manage multiple classes, student lists, rollcall, test scores and printable academic records — all stored locally on the device.',
      downloadUrl: 'https://play.google.com/store/apps/details?id=app.ShuleBomba.com',
      author: {
        '@type': 'Person',
        name: 'Steven Fabian Giki',
        url: 'https://github.com/stevengiki201',
      },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'TZS' },
    },
  },
  {
    file: 'about.html',
    path: '/about',
    title: 'About · ShuleBomba',
    description:
      'About ShuleBomba: an offline-first class management app for teachers, built by Steven Fabian Giki.',
  },
  {
    file: 'features.html',
    path: '/features',
    title: 'Features · ShuleBomba',
    description:
      'Explore ShuleBomba features: multiple classes, student lists, offline attendance, tests, academic records and PDF, Excel and Word exports.',
  },
  {
    file: 'how-it-works.html',
    path: '/how-it-works',
    title: 'How It Works · ShuleBomba',
    description:
      'See how ShuleBomba takes a teacher from a new class to saved attendance and academic reports in eight clear steps.',
  },
  {
    file: 'user-guide.html',
    path: '/user-guide',
    title: 'User Guide · ShuleBomba',
    description:
      'A complete ShuleBomba user guide: set up your profile, add classes and students, take attendance, record tests, build academic records and export reports.',
  },
  {
    file: 'attendance.html',
    path: '/attendance',
    title: 'Attendance · ShuleBomba',
    description:
      'Take offline attendance in ShuleBomba: choose a date, mark present, absent or sick, save and lock the rollcall, then export PDF, Excel or Word.',
  },
  {
    file: 'student-management.html',
    path: '/student-management',
    title: 'Student Management · ShuleBomba',
    description:
      'Manage ShuleBomba class lists: add students manually, import a class from Excel, keep registration numbers unique and organise O-Level or A-Level classes.',
  },
  {
    file: 'academic-records.html',
    path: '/academic-records',
    title: 'Academic Records · ShuleBomba',
    description:
      'Build ShuleBomba academic records from test scores: totals, averages, positions and grade bands for O-Level and A-Level classes.',
  },
  {
    file: 'downloads.html',
    path: '/downloads',
    title: 'Downloads · ShuleBomba',
    description:
      'Download ShuleBomba for Android from Google Play. Version 1.0.3, free to use, works offline after installation.',
  },
  {
    file: 'privacy.html',
    path: '/privacy',
    title: 'Privacy · ShuleBomba',
    description:
      'How ShuleBomba handles data: local-first storage, no cloud account, student data responsibility, exports, retention and deletion.',
  },
  {
    file: 'faq.html',
    path: '/faq',
    title: 'FAQ · ShuleBomba',
    description:
      'Frequently asked questions about ShuleBomba: offline use, privacy, classes, student import, attendance locking, grades, exports and support.',
  },
  {
    file: 'contact.html',
    path: '/contact',
    title: 'Contact · ShuleBomba',
    description:
      'Contact the ShuleBomba developer on GitHub, report a documentation issue or get the app support contact from the Google Play listing.',
  },
];

const SITEMAP_OPTIONS = {
  '/': { changefreq: 'monthly', priority: '1.0' },
  '/about': { changefreq: 'monthly', priority: '0.7' },
  '/features': { changefreq: 'monthly', priority: '0.8' },
  '/how-it-works': { changefreq: 'monthly', priority: '0.8' },
  '/user-guide': { changefreq: 'monthly', priority: '0.9' },
  '/attendance': { changefreq: 'monthly', priority: '0.8' },
  '/student-management': { changefreq: 'monthly', priority: '0.8' },
  '/academic-records': { changefreq: 'monthly', priority: '0.8' },
  '/downloads': { changefreq: 'monthly', priority: '0.8' },
  '/privacy': { changefreq: 'yearly', priority: '0.5' },
  '/faq': { changefreq: 'monthly', priority: '0.7' },
  '/contact': { changefreq: 'yearly', priority: '0.6' },
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function metaTags(route, overrides = {}) {
  const title = overrides.title ?? route.title;
  const description = overrides.description ?? route.description;
  const canonical = `${SITE_URL}${route.path === '/' ? '' : route.path}`;
  const image = overrides.image ?? DEFAULT_IMAGE;
  const robots = overrides.noIndex ? 'noindex,nofollow' : 'index,follow';
  const jsonLd = overrides.jsonLd ?? route.jsonLd;

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}"/>`,
    `<meta name="robots" content="${robots}"/>`,
    `<meta name="theme-color" content="#FFFFFF"/>`,
    `<link rel="icon" href="${ASSET_BASE}/favicon.ico" sizes="any"/>`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${ASSET_BASE}/favicon-32x32.png"/>`,
    `<link rel="apple-touch-icon" href="${ASSET_BASE}/apple-touch-icon.png"/>`,
    `<link rel="canonical" href="${escapeHtml(overrides.canonical ?? canonical)}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="ShuleBomba"/>`,
    `<meta property="og:title" content="${escapeHtml(title)}"/>`,
    `<meta property="og:description" content="${escapeHtml(description)}"/>`,
    `<meta property="og:url" content="${escapeHtml(overrides.canonical ?? canonical)}"/>`,
    `<meta property="og:image" content="${escapeHtml(image)}"/>`,
    `<meta property="og:image:alt" content="ShuleBomba app screenshot"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${escapeHtml(title)}"/>`,
    `<meta name="twitter:description" content="${escapeHtml(description)}"/>`,
    `<meta name="twitter:image" content="${escapeHtml(image)}"/>`,
  ];

  if (jsonLd) {
    tags.push(`<script type="application/ld+json" id="shulebomba-jsonld">${JSON.stringify(jsonLd)}</script>`);
  }

  return `${MARKER_START}${tags.join('')}${MARKER_END}`;
}

function injectMeta(html, block) {
  let next = html.replace(/<title>[\s\S]*?<\/title>/, '');
  const markerPattern = new RegExp(`${MARKER_START}[\\s\\S]*?${MARKER_END}`, 'g');
  next = next.replace(markerPattern, '');
  return next.replace('</head>', `${block}</head>`);
}

for (const route of ROUTES) {
  const filePath = path.join(dist, route.file);
  if (!fs.existsSync(filePath)) {
    console.warn(`missing route file: ${route.file}`);
    continue;
  }
  const html = fs.readFileSync(filePath, 'utf8');
  fs.writeFileSync(filePath, injectMeta(html, metaTags(route)));
  console.log(`injected metadata: ${route.path}`);
}

const notFoundSource = path.join(dist, '+not-found.html');
const notFoundPath = path.join(dist, '404.html');
const fallbackSource = fs.existsSync(notFoundSource) ? notFoundSource : path.join(dist, 'index.html');
if (fs.existsSync(fallbackSource)) {
  const html = fs.readFileSync(fallbackSource, 'utf8');
  const block = metaTags(
    { file: '404.html', path: '/404', title: 'Page not found · ShuleBomba', description: 'The page you requested was not found.' },
    { noIndex: true, canonical: `${SITE_URL}/404`, image: DEFAULT_IMAGE },
  );
  fs.writeFileSync(notFoundPath, injectMeta(html, block));
  console.log('created 404.html');
}

const htmlFiles = fs
  .readdirSync(dist)
  .filter((file) => file.endsWith('.html') && file !== 'index.html' && file !== '404.html' && !file.startsWith('google') && !file.startsWith('BingSiteAuth'));

for (const file of htmlFiles) {
  const base = file.replace(/\.html$/, '');
  const routeDir = path.join(dist, base);
  const routeIndex = path.join(routeDir, 'index.html');
  if (!fs.existsSync(routeDir)) fs.mkdirSync(routeDir, { recursive: true });
  if (!fs.existsSync(routeIndex)) {
    fs.copyFileSync(path.join(dist, file), routeIndex);
    console.log(`created ${base}/index.html`);
  }
}

const sitemapLastmod = new Date().toISOString().slice(0, 10);
const sitemapUrls = ROUTES.map((route) => {
  const options = SITEMAP_OPTIONS[route.path] ?? { changefreq: 'monthly', priority: '0.5' };
  const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${sitemapLastmod}</lastmod>`,
    `    <changefreq>${options.changefreq}</changefreq>`,
    `    <priority>${options.priority}</priority>`,
    '  </url>',
  ].join('\n');
}).join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap.xml</loc>
    <lastmod>${sitemapLastmod}</lastmod>
  </sitemap>
</sitemapindex>
`;
fs.writeFileSync(path.join(dist, 'sitemap-index.xml'), sitemapIndex);
console.log('wrote sitemap.xml and sitemap-index.xml');

fs.writeFileSync(path.join(dist, '.nojekyll'), '');
console.log('finalized dist for GitHub Pages');
