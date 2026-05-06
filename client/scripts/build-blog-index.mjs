/**
 * Build-time blog manifest generator.
 *
 * THIS RUNS IN NODE ONLY. It must never be imported into the client
 * bundle. (gray-matter pulls in js-yaml, which references Node's
 * Buffer global; bundling either into the browser is what broke
 * production in commit bb82b39.)
 *
 * Inputs:
 *   client/blog/*.md  — markdown files with YAML frontmatter
 *
 * Output:
 *   client/src/generated/blog-posts.json
 *     [{ slug, title, description, date (ISO), readTime, author,
 *        ogImage, canonical, raw_markdown, html }, ...]
 *
 * The client (Blog.jsx, BlogPost.jsx, lib/blog.js) imports this JSON
 * directly. No gray-matter, no Vite glob, no markdown parsing in the
 * browser.
 *
 * Build sequence is wired up in package.json:
 *   1. node scripts/build-blog-index.mjs       ← this script
 *   2. vite build                              ← bundles client + JSON
 *   3. node scripts/prerender-blog.mjs         ← writes static HTML
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import matter from 'gray-matter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BLOG_DIR = path.join(ROOT, 'blog');
const OUT_DIR = path.join(ROOT, 'src', 'generated');
const OUT_FILE = path.join(OUT_DIR, 'blog-posts.json');

const SITE_URL = 'https://tallymd.com';
const DEFAULT_AUTHOR = 'Adam Sodorff';

function isoDate(input) {
  if (!input) return null;
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

function renderMarkdownToHtml(md) {
  // react-markdown renders to a React tree; renderToStaticMarkup
  // converts the tree to a plain HTML string. Same component used at
  // runtime client-side, so the rendered output matches between
  // pre-render and SPA paths.
  return renderToStaticMarkup(createElement(ReactMarkdown, null, md));
}

if (!fs.existsSync(BLOG_DIR)) {
  console.warn(`[build-blog-index] ${BLOG_DIR} does not exist — writing empty manifest.`);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, '[]\n');
  process.exit(0);
}

const files = fs
  .readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith('.md'));

const posts = files
  .map((filename) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), 'utf-8');
    const { data, content } = matter(raw);
    const fallbackSlug = filename.replace(/\.md$/, '');
    const slug = data.slug || fallbackSlug;

    if (!data.title) console.warn(`[build-blog-index] ${filename}: missing title`);
    if (!data.description) console.warn(`[build-blog-index] ${filename}: missing description`);
    if (!data.date) console.warn(`[build-blog-index] ${filename}: missing date`);

    let html;
    try {
      html = renderMarkdownToHtml(content);
    } catch (err) {
      console.error(`[build-blog-index] failed to render ${filename}: ${err.message}`);
      throw err;
    }

    return {
      slug,
      title: data.title || '(untitled)',
      description: data.description || '',
      date: isoDate(data.date),
      readTime: data.readTime || '',
      author: data.author || DEFAULT_AUTHOR,
      ogImage: data.ogImage || null,
      canonical: data.canonical || `${SITE_URL}/blog/${slug}`,
      raw_markdown: content,
      html,
    };
  })
  .sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date) - new Date(a.date);
  });

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(posts, null, 2) + '\n');

console.log(
  `[build-blog-index] wrote ${posts.length} post(s) → ${path.relative(process.cwd(), OUT_FILE)}`
);
