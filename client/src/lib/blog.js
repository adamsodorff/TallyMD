/**
 * Browser-side blog module — reads the build-time-generated manifest.
 *
 * This module does NOT import gray-matter, fs, Buffer, or any other
 * Node-only API. The manifest is produced by
 * client/scripts/build-blog-index.mjs (Node, runs before vite build)
 * and lives at client/src/generated/blog-posts.json.
 *
 * Production incident note (commit bb82b39): the previous version of
 * this module imported gray-matter directly. gray-matter pulls in
 * js-yaml, which references Node's Buffer global. Vite externalized
 * "buffer" but still bundled the reference, throwing
 * "ReferenceError: Buffer is not defined" on module load and
 * blanking the entire site. Fixed in commit blog-buffer-fix.
 */
import posts from '../generated/blog-posts.json';

export const allPosts = posts;

export function getPost(slug) {
  return posts.find((p) => p.slug === slug) || null;
}

/** Returns "May 4, 2026" from an ISO date string. */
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
