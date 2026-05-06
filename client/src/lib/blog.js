/**
 * Loads all blog posts at build time via Vite's import.meta.glob.
 *
 * Markdown files live in client/blog/*.md. Each must include a YAML
 * frontmatter block with at minimum: title, description, slug, date.
 * Optional: readTime, author, ogImage, canonical.
 *
 * The Node-side prerender script (client/scripts/prerender-blog.mjs)
 * reads the same files but uses gray-matter directly. This module is
 * the runtime/browser path; the SEO/<head> path is handled by the
 * prerender output.
 */
import matter from 'gray-matter';

const SITE_URL = 'https://tallymd.com';
const DEFAULT_AUTHOR = 'Adam Sodorff';

// Vite glob: pull every .md in client/blog as raw text at build time.
// `?raw` tells Vite to give us the unprocessed file contents.
// `eager: true` means all files are bundled — fine for a small blog.
const modules = import.meta.glob('/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parseOne(filepath, raw) {
  const filename = filepath.split('/').pop();
  const fallbackSlug = filename.replace(/\.md$/, '');
  const { data, content } = matter(raw);

  const slug = data.slug || fallbackSlug;
  const canonical = data.canonical || `${SITE_URL}/blog/${slug}`;

  return {
    slug,
    title: data.title || '(untitled)',
    description: data.description || '',
    date: data.date ? new Date(data.date).toISOString() : null,
    readTime: data.readTime || '',
    author: data.author || DEFAULT_AUTHOR,
    ogImage: data.ogImage || null,
    canonical,
    body: content,
  };
}

const posts = Object.entries(modules)
  .map(([filepath, raw]) => parseOne(filepath, raw))
  .sort((a, b) => {
    if (!a.date) return 1;
    if (!b.date) return -1;
    return new Date(b.date) - new Date(a.date);
  });

export const allPosts = posts;

export function getPost(slug) {
  return posts.find((p) => p.slug === slug) || null;
}

/** Returns "May 6, 2026" from an ISO date string. */
export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
