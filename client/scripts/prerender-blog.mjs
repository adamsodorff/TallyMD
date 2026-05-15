/**
 * Pre-render every static route to its own HTML file with proper SEO
 * meta tags + JSON-LD baked into <head>. Also writes a sitemap.xml
 * and a 404.html shell that Vercel can serve with HTTP 404.
 *
 * Runs as the LAST step of the build, after:
 *   1. node scripts/build-blog-index.mjs   ← reads .md, writes JSON
 *   2. vite build                          ← bundles client + JSON
 *   3. THIS script                         ← per-route static HTML
 *
 * Output:
 *   dist/index.html                          ← homepage (patched in place)
 *   dist/404.html                            ← 404 shell
 *   dist/blog/index.html                     ← blog index
 *   dist/blog/{slug}/index.html              ← per-post page
 *   dist/privacy/index.html                  ← privacy policy
 *   dist/terms/index.html                    ← terms of service
 *   dist/{seo-slug}/index.html               ← high-intent SEO pages
 *   dist/sitemap.xml
 *   dist/robots.txt is copied from public/ by Vite directly.
 *
 * Vercel matches static files BEFORE rewrites, so the SPA fallback in
 * vercel.json (now removed) doesn't intercept these. With no catch-all
 * rewrite, unknown URLs naturally fall through to dist/404.html with
 * HTTP 404 — which is what we want for SEO.
 *
 * The body of each output HTML still bootstraps the React SPA (the
 * <script type="module"> tag from the dist/index.html shell is left in
 * place), so once JS loads, App.jsx routes to the matching component.
 * Crawlers and link-preview bots see the head tags; users see the
 * React page.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEO_PAGES_LIST } from '../src/lib/seoPages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const POSTS_JSON = path.join(ROOT, 'src', 'generated', 'blog-posts.json');
const DIST = path.join(ROOT, 'dist');
const INDEX_SHELL = path.join(DIST, 'index.html');

const SITE_URL = 'https://tallymd.com';
const SITE_NAME = 'TallyMD';
const FALLBACK_OG_IMAGE = `${SITE_URL}/og-image.png`;
const PUBLISHER_LOGO = `${SITE_URL}/favicon.svg`;
const TODAY_ISO = new Date().toISOString().slice(0, 10);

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
    jsonLd = null, // can be a single object OR an array of objects
    robots = null,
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

  // Optional robots meta (for /404 we want noindex)
  if (robots) {
    if (/<meta\s+name="robots"[^>]*\/?>/i.test(out)) {
      out = out.replace(
        /<meta\s+name="robots"[^>]*\/?>/i,
        `<meta name="robots" content="${escapeHtml(robots)}" />`
      );
    } else {
      out = out.replace(
        '</head>',
        `    <meta name="robots" content="${escapeHtml(robots)}" />\n  </head>`
      );
    }
  }

  // JSON-LD before </head>
  if (jsonLd) {
    const blocks = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
      .map(
        (obj) =>
          `<script type="application/ld+json">${JSON.stringify(obj)}</script>`
      )
      .join('\n    ');
    out = out.replace('</head>', `    ${blocks}\n  </head>`);
  }

  return out;
}

// ---------------- homepage structured data ----------------

const homepageFaq = [
  {
    q: 'What kinds of bills work best for the TallyMD audit?',
    a: 'Itemized hospital, ER, surgical center, imaging, and lab bills. The audit needs every line item with its CPT or HCPCS code, units, and individual charge — that is where billing errors hide. Summary statements without line-item detail cannot be audited.',
  },
  {
    q: "What if TallyMD doesn't find anything worth disputing?",
    a: 'Full refund within 14 days — including if we find nothing worth disputing. Email hello@tallymd.com with your order number and the refund is processed the same day. We do not count insurance contractual adjustments as savings the way some competitors do.',
  },
  {
    q: 'How is TallyMD different from medical bill negotiation services?',
    a: 'Negotiation services like Resolve typically charge 30–50% of any savings, often with a $2,500 minimum, and take weeks to months. TallyMD charges $39 flat, audits the bill in about 60 seconds, and hands you the dispute letter so you keep 100% of any recovered amount.',
  },
  {
    q: 'I already paid the hospital bill. Can I still dispute?',
    a: 'Yes. If documented errors are confirmed, hospitals routinely refund overcharges on already-paid bills. The dispute letter just asks for a refund instead of a corrected balance. Statutes of limitations vary by state but are typically 1–3 years.',
  },
  {
    q: 'Is my hospital bill private when I upload it?',
    a: 'Files are processed in memory and deleted as soon as the audit completes. No archive, no backup, no training data. The audit findings (the structured report, not your bill) are kept long enough to support the 14-day refund window then deleted. We do not sell data to brokers, insurers, or advertisers.',
  },
  {
    q: 'Can TallyMD guarantee I will save money?',
    a: 'No. TallyMD guarantees a real audit against four engine-detected categories (duplicate line items, math discrepancies, suspected unbundling, contradictory evidence on the bill) and a 14-day refund window. The hospital still has to accept the dispute on the merits.',
  },
  {
    q: 'Is TallyMD affiliated with my hospital or insurance?',
    a: 'No. TallyMD is independent. Not partnered with any hospital, insurance carrier, employer benefits program, or law firm. No referral kickbacks. The $39 audit fee is the entire business model.',
  },
];

const homepageJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'TallyMD',
    url: SITE_URL,
    logo: PUBLISHER_LOGO,
    sameAs: [],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'hello@tallymd.com',
        availableLanguage: ['English'],
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TallyMD',
    url: SITE_URL,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'TallyMD Hospital Bill Audit',
    serviceType: 'Hospital bill audit',
    provider: {
      '@type': 'Organization',
      name: 'TallyMD',
      url: SITE_URL,
    },
    areaServed: { '@type': 'Country', name: 'United States' },
    description:
      'AI-powered audit of an itemized hospital bill against four engine-detected categories: duplicate line items, math discrepancies, suspected unbundling, and contradictory evidence on the bill. Includes a pre-drafted dispute letter.',
    offers: {
      '@type': 'Offer',
      price: '39.00',
      priceCurrency: 'USD',
      url: `${SITE_URL}/hospital-bill-audit`,
      availability: 'https://schema.org/InStock',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homepageFaq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
];

// ---------------- patch homepage in place ----------------

const homepageHtml = patchHead(shell, {
  title: 'TallyMD — Find hospital bill errors before you pay. $39 audit.',
  description:
    'Find hospital bill errors before you pay. TallyMD audits your itemized hospital bill in 60 seconds and drafts your dispute letter for $39, with a 14-day refund window.',
  canonical: `${SITE_URL}/`,
  ogTitle: 'TallyMD — Find hospital bill errors before you pay.',
  ogDescription:
    'AI audits your itemized hospital bill in 60 seconds. $39 flat. Includes a ready-to-send dispute letter and a 14-day refund window.',
  ogType: 'website',
  ogImage: FALLBACK_OG_IMAGE,
  twitterTitle: 'TallyMD — Find hospital bill errors before you pay.',
  twitterDescription:
    '$39 audit. AI finds errors on your hospital bill, drafts your dispute letter, 14-day refund window.',
  twitterCard: 'summary_large_image',
  jsonLd: homepageJsonLd,
});
fs.writeFileSync(INDEX_SHELL, homepageHtml);

// ---------------- write per-post pages ----------------

let postWritten = 0;
for (const post of posts) {
  const articleLd = {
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
      logo: {
        '@type': 'ImageObject',
        url: PUBLISHER_LOGO,
      },
    },
    mainEntityOfPage: { '@id': post.canonical },
    image: post.ogImage,
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: post.canonical },
    ],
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
    jsonLd: [articleLd, breadcrumbLd],
  });

  const slugDir = path.join(DIST, 'blog', post.slug);
  fs.mkdirSync(slugDir, { recursive: true });
  fs.writeFileSync(path.join(slugDir, 'index.html'), html);
  postWritten++;
}

// ---------------- write blog index page ----------------

const blogIndexLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'TallyMD Blog',
  url: `${SITE_URL}/blog`,
  description:
    'Plain-language guides on auditing your hospital bill, spotting real billing errors, and writing dispute letters that hospitals actually take seriously.',
  isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
};

const blogIndexHtml = patchHead(shell, {
  title: `Hospital bill dispute guides | ${SITE_NAME}`,
  description:
    'Plain-language guides on auditing your hospital bill, spotting real billing errors, and writing dispute letters that hospitals actually take seriously.',
  canonical: `${SITE_URL}/blog`,
  ogTitle: `Hospital bill dispute guides | ${SITE_NAME}`,
  ogDescription:
    'Plain-language guides on auditing your hospital bill, spotting real billing errors, and writing dispute letters that hospitals actually take seriously.',
  ogType: 'website',
  ogImage: FALLBACK_OG_IMAGE,
  twitterCard: 'summary_large_image',
  jsonLd: blogIndexLd,
});

fs.mkdirSync(path.join(DIST, 'blog'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'blog', 'index.html'), blogIndexHtml);

// ---------------- write privacy and terms pages ----------------

const legalPages = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    description:
      'TallyMD privacy policy. We process your medical bill in memory to generate the audit, then delete it. We do not store, share, sell, or train on your bill.',
  },
  {
    slug: 'terms',
    title: 'Terms of Service',
    description:
      'TallyMD terms of service governing access to and use of the TallyMD hospital bill audit and dispute letter generator.',
  },
];

for (const page of legalPages) {
  const canonical = `${SITE_URL}/${page.slug}`;
  const html = patchHead(shell, {
    title: `${page.title} | ${SITE_NAME}`,
    description: page.description,
    canonical,
    ogTitle: `${page.title} | ${SITE_NAME}`,
    ogDescription: page.description,
    ogType: 'website',
    ogImage: FALLBACK_OG_IMAGE,
    twitterCard: 'summary_large_image',
  });
  const dir = path.join(DIST, page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// ---------------- write SEO landing pages ----------------

let seoWritten = 0;
for (const seo of SEO_PAGES_LIST) {
  const canonical = `${SITE_URL}/${seo.slug}`;
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: seo.title, item: canonical },
    ],
  };

  const faqLd = seo.faq && seo.faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: seo.faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      }
    : null;

  const jsonLd = [breadcrumbLd];
  if (faqLd) jsonLd.push(faqLd);

  // Money page — additionally emit Service schema with the $39 offer.
  if (seo.slug === 'hospital-bill-audit') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'TallyMD Hospital Bill Audit',
      serviceType: 'Hospital bill audit',
      provider: { '@type': 'Organization', name: 'TallyMD', url: SITE_URL },
      areaServed: { '@type': 'Country', name: 'United States' },
      description:
        'AI-powered audit of an itemized hospital bill against four engine-detected categories: duplicate line items, math discrepancies, suspected unbundling, and contradictory evidence on the bill. Includes a pre-drafted dispute letter.',
      offers: {
        '@type': 'Offer',
        price: '39.00',
        priceCurrency: 'USD',
        url: canonical,
        availability: 'https://schema.org/InStock',
      },
    });
  }

  const html = patchHead(shell, {
    title: `${seo.h1} | ${SITE_NAME}`,
    description: seo.metaDescription || seo.description,
    canonical,
    ogTitle: seo.h1,
    ogDescription: seo.metaDescription || seo.description,
    ogType: 'article',
    ogImage: FALLBACK_OG_IMAGE,
    twitterTitle: seo.h1,
    twitterDescription: seo.metaDescription || seo.description,
    twitterCard: 'summary_large_image',
    jsonLd,
  });

  const dir = path.join(DIST, seo.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  seoWritten++;
}

// ---------------- write 404 page ----------------

const notFoundHtml = patchHead(shell, {
  title: `Page not found | ${SITE_NAME}`,
  description: 'The page you were looking for could not be found on TallyMD.',
  canonical: `${SITE_URL}/`, // self-canonical to home is fine for a 404 shell
  ogTitle: `Page not found | ${SITE_NAME}`,
  ogDescription: 'The page you were looking for could not be found on TallyMD.',
  ogType: 'website',
  ogImage: FALLBACK_OG_IMAGE,
  twitterCard: 'summary_large_image',
  robots: 'noindex, nofollow',
});
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml);

// ---------------- sitemap.xml ----------------

function lastmodFromIso(iso) {
  if (!iso) return TODAY_ISO;
  return iso.slice(0, 10);
}

const sitemapUrls = [
  { loc: `${SITE_URL}/`, lastmod: TODAY_ISO, priority: '1.0', changefreq: 'weekly' },
  { loc: `${SITE_URL}/blog`, lastmod: TODAY_ISO, priority: '0.7', changefreq: 'weekly' },
  ...SEO_PAGES_LIST.map((p) => ({
    loc: `${SITE_URL}/${p.slug}`,
    lastmod: p.lastmod || TODAY_ISO,
    // /hospital-bill-audit is the money page; other SEO landings 0.8
    priority: p.slug === 'hospital-bill-audit' ? '0.9' : '0.8',
    changefreq: 'monthly',
  })),
  ...posts.map((p) => ({
    loc: p.canonical,
    lastmod: lastmodFromIso(p.datePublished),
    priority: '0.7',
    changefreq: 'monthly',
  })),
  { loc: `${SITE_URL}/privacy`, lastmod: TODAY_ISO, priority: '0.3', changefreq: 'yearly' },
  { loc: `${SITE_URL}/terms`, lastmod: TODAY_ISO, priority: '0.3', changefreq: 'yearly' },
];

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapUrls
    .map(
      (u) =>
        `  <url>\n` +
        `    <loc>${escapeHtml(u.loc)}</loc>\n` +
        `    <lastmod>${u.lastmod}</lastmod>\n` +
        `    <changefreq>${u.changefreq}</changefreq>\n` +
        `    <priority>${u.priority}</priority>\n` +
        `  </url>`
    )
    .join('\n') +
  `\n</urlset>\n`;

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

// ---------------- summary ----------------

console.log(
  `[prerender-blog] homepage patched · ${postWritten} blog post(s) · ` +
    `blog index · ${legalPages.length} legal page(s) · ` +
    `${seoWritten} SEO page(s) · 404.html · ` +
    `sitemap.xml (${sitemapUrls.length} URLs)`
);
