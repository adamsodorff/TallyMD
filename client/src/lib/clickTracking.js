/**
 * Global click-delegation tracker.
 *
 * Listens at document level for anchor clicks and emits:
 *   - blog_inline_cta_click  — body link to /hospital-bill-audit
 *     inside a /blog/* or /<seo-slug> post
 *   - bom_link_click         — link to /blog/bill-of-the-month-*
 *   - refund_link_clicked    — mailto:hello@tallymd.com
 *   - outbound_click         — external link (different host)
 *
 * Wired once from App.jsx via a useEffect so blog markdown anchors
 * (which are static HTML, not React onClick'able) still report events.
 */
import { useEffect } from 'react';
import { trackEvent } from './track.js';

const AUDIT_PATH_RE = /^\/hospital-bill-audit(\/.*)?$/;
const BOM_PATH_RE = /^\/blog\/bill-of-the-month-/;
const BLOG_PATH_RE = /^\/blog\//;
const SEO_PATH_RE = /^\/(hospital-bill-audit|dispute-hospital-bill|itemized-hospital-bill|medical-bill-dispute-letter-template)/;

function pagePath() {
  return typeof window !== 'undefined' ? window.location.pathname : '';
}

function ctaPosition(anchor) {
  // Approximate position: top / inline / bottom based on document position.
  if (typeof window === 'undefined') return 'inline';
  const rect = anchor.getBoundingClientRect();
  const absY = rect.top + window.scrollY;
  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight,
  );
  const pct = docHeight > 0 ? absY / docHeight : 0.5;
  if (pct < 0.2) return 'top';
  if (pct > 0.8) return 'bottom';
  return 'inline';
}

export function useGlobalClickTracking() {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const handler = (e) => {
      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      // mailto:hello@tallymd.com  → refund_link_clicked
      if (rawHref.startsWith('mailto:hello@tallymd.com')) {
        trackEvent('refund_link_clicked', { path: pagePath() });
        return;
      }

      // Skip other mailto, tel, javascript:
      if (rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') ||
          rawHref.startsWith('javascript:')) {
        return;
      }

      // Resolve to URL with current origin so relative paths work
      let url;
      try {
        url = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }

      // Outbound (different host)?
      if (url.host && url.host !== window.location.host) {
        trackEvent('outbound_click', {
          url: url.href,
          host: url.host,
          path: pagePath(),
        });
        return;
      }

      // Internal — check for the high-value patterns
      const p = url.pathname;
      const fromPath = pagePath();

      // Bill of the Month link from anywhere
      if (BOM_PATH_RE.test(p)) {
        trackEvent('bom_link_click', { from_path: fromPath });
      }

      // /hospital-bill-audit click inside a /blog/* or SEO landing
      if (AUDIT_PATH_RE.test(p) && (BLOG_PATH_RE.test(fromPath) || SEO_PATH_RE.test(fromPath))) {
        // Identify the post slug
        const slug =
          fromPath.replace(/^\/blog\//, '').replace(/^\//, '').replace(/\/$/, '') ||
          'home';
        trackEvent('blog_inline_cta_click', {
          post_slug: slug,
          position: ctaPosition(anchor),
        });
      }
    };

    document.addEventListener('click', handler, { capture: true });
    return () => document.removeEventListener('click', handler, { capture: true });
  }, []);
}
