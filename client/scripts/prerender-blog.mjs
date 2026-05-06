/**
 * Pre-render every blog post to a static HTML file with proper SEO
 * meta tags + Article JSON-LD baked into <head>. Also writes a
 * sitemap.xml.
 *
 * Runs as the LAST step of the build, after:
 *   1. node scripts/build-blog-index.mjs   ← reads .md, writes JSON
 *   2. vite build                          ← bundles client + JSON
 * THIS script reads the generated JSON manifest (not the .md files
 * directly) so post metadata is parsed exactly once per build.
 *
 * Output:
 *   dist/blog/index.html              ← blog index
 *   dist/blog/{slug}/index.html       ← per-post page
 *   dist/sitemap.xml
 *
 * Vercel serves the static files directly. Static files are matched
 * BEFORE rewrites in Vercel's request pipeline, so the catchall
 * /(.*) → /index.html rewrite in vercel.json never fires for /blog
 * or /blog/{slug} as long as dist/blog/index.html and
 * dist/blog/{slug}/index.html exist on disk after the build.
 *
 * The body of each output HTML still bootstraps the React SPA (the
 * <script type="module"> tag from the dist/index.html shell is left in
 * place), so once JS loads, App.jsx routes to the same Blog/BlogPost
 * component. Crawlers and link-preview bots see the head tags; users
 * see the React page.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const POSTS_JSON = path.join(ROOT, 'src', 'generated', 'blog-posts.json');
const DIST = path.join(ROOT, 'dist');
const INDEX_SHELL = path.join(DIST, 'index.html');

const SITE_URL = 'https://tallymd.com';
const SITE_NAME = 'TallyMD';
const FALLBACK_OG_IMAGE = `${SITE_URL}/favicon.svg`;

// ---------------- helpers ----------------

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------- read posts from generated manifest ----------------

if (!fs.existsSync(INDEX_SHELL)) {
  console.error(
    `[prerender-blog] ${INDEX_SHELL} not found. Did vite build run first?`
  );
  process.exit(1);
}

if (!fs.existsSync(POSTS_JSON)) {
  console.error(
    `[prerender-blog] ${POSTS_JSON} not found. Did build-blog-index.mjs run first?`
  );
  process.exit(1);
}

const shell = fs.readFileSync(INDEX_SHELL, 'utf-8');

const manifest = JSON.parse(fs.readFileSync(POSTS_JSON, 'utf-8'));

// build-blog-index.mjs already sorts by date desc, but re-sorting here
// keeps this script self-consistent if someone hand-edits the JSON.
const posts = manifest
  .map((p) => {
    const datePublished = p.date || null;
    const dateModified = datePublished;
    const ogImageRaw = p.ogImage || FALLBACK_OG_IMAGE;
    return {
      slug: p.slug,
      title: p.title,
      description: p.description,
      datePublished,
      dateModified,
      readTime: p.readTime || '',
      author: p.author,
      ogImage: ogImageRaw.startsWith('http') ? ogImageRaw : `${SITE_URL}${ogImageRaw}`,
      canonical: p.canonical,
    };
  })
  .sort((a, b) => {
    if (!a.datePublished) return 1;
    if (!b.datePublished) return -1;
    return new Date(b.datePublished) - new Date(a.datePublished);
  });

// ---------------- HTML transform ----------------

/**
 * Patch the <head> of the dist/index.html shell with page-specific tags.
 * Replaces the homepage's hardcoded title/description/og/twitter/canonical
 * tags, then injects JSON-LD before </head>. The body (with the React
 * bootstrap <script>) is left untouched.
 */
function patchHead(html, opts) {
  const {
    title,
    description,
    canonical,
    ogTitle = title,
    ogDescription = description,
    ogType = 'website',
    ogImage,
    twitterTitle = title,
    twitterDescription = description,
    twitterCard = 'summary',
    jsonLd = null,
  } = opts;

  let out = html;

  // Title
  out = out.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`
  );

  // Description
  out = out.replace(
    /<meta\s+name="description"[^>]*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );

  // Canonical
  out = out.replace(
    /<link\s+rel="canonical"[^>]*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );

  // OG tags
  out = out.replace(
    /<meta\s+property="og:type"[^>]*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[^>]*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[^>]*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(ogTitle)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[^>]*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(ogDescription)}" />`
  );

  // og:image — homepage shell doesn't have one, so insert if missing
  if (ogImage) {
    if (/<meta\s+property="og:image"/i.test(out)) {
      out = out.replace(
        /<meta\s+property="og:image"[^>]*\/?>/i,
        `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
      );
    } else {
      out = out.replace(
        /(<meta\s+property="og:type"[^>]*\/?>)/i,
        `<meta property="og:image" content="${escapeHtml(ogImage)}" />\n    $1`
      );
    }
  }

  // Twitter
  out = out.replace(
    /<meta\s+name="twitter:card"[^>]*\/?>/i,
    `<meta name="twitter:card" content="${escapeHtml(twitterCard)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[^>]*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(twitterTitle)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[^>]*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(twitterDescription)}" />`
  );

  // JSON-LD before </head>
  if (jsonLd) {
    const ld = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
    out = out.replace('</head>', `    ${ld}\n  </head>`);
  }

  return out;
}

// ---------------- write per-post pages ----------------

let written = 0;
for (const post of posts) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: { '@id': post.canonical },
    image: post.ogImage,
  };

  const html = patchHead(shell, {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    canonical: post.canonical,
    ogTitle: post.title,
    ogDescription: post.description,
    ogType: 'article',
    ogImage: post.ogImage,
    twitterTitle: post.title,
    twitterDescription: post.description,
    twitterCard: 'summary_large_image',
    jsonLd,
  });

  const slugDir = path.join(DIST, 'blog', post.slug);
  fs.mkdirSync(slugDir, { recursive: true });
  fs.writeFileSync(path.join(slugDir, 'index.html'), html);
  written++;
}

// ---------------- write blog index page ----------------

const indexHtml = patchHead(shell, {
  title: `Blog | ${SITE_NAME}`,
  description:
    'Articles from TallyMD on understanding hospital bills, dispute strategies, and patient advocacy.',
  canonical: `${SITE_URL}/blog`,
  ogTitle: `Blog | ${SITE_NAME}`,
  ogDescription:
    'Articles from TallyMD on understanding hospital bills, dispute strategies, and patient advocacy.',
  ogType: 'website',
  ogImage: FALLBACK_OG_IMAGE,
  twitterCard: 'summary',
});

fs.mkdirSync(path.join(DIST, 'blog'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'blog', 'index.html'), indexHtml);

// ---------------- sitemap.xml ----------------

function lastmodFromIso(iso) {
  if (!iso) return new Date().toISOString().slice(0, 10);
  return iso.slice(0, 10);
}

const sitemapEntries = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <priority>1.0</priority>\n  </url>`,
  `  <url>\n    <loc>${SITE_URL}/blog</loc>\n    <priority>0.8</priority>\n  </url>`,
  ...posts.map(
    (p) =>
      `  <url>\n    <loc>${escapeHtml(p.canonical)}</loc>\n    <lastmod>${lastmodFromIso(p.datePublished)}</lastmod>\n    <priority>0.6</priority>\n  </url>`
  ),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

// ---------------- summary ----------------

console.log(
  `[prerender-blog] wrote ${written} post page(s) + blog index + sitemap.xml ` +
    `(${posts.length} entries in sitemap)`
);
