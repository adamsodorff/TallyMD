/**
 * Scroll-depth milestone tracker for the home + blog routes.
 *
 * Fires `scroll_depth` once per page load at 25%, 50%, 75%, 100% of
 * the document height. Each milestone passes the page path and the
 * depth percentage.
 *
 * Throttled via requestAnimationFrame so it does not regress scroll
 * performance even on long blog pages.
 */
import { useEffect } from 'react';
import { trackEvent } from './track.js';

const MILESTONES = [25, 50, 75, 100];

export function useScrollDepth(path) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reached = new Set();
    let rafScheduled = false;

    const compute = () => {
      rafScheduled = false;
      const docHeight =
        Math.max(
          document.documentElement.scrollHeight,
          document.body.scrollHeight,
        ) - window.innerHeight;
      if (docHeight <= 0) return;
      const scrolled = window.scrollY;
      const pct = Math.min(100, Math.round((scrolled / docHeight) * 100));
      for (const m of MILESTONES) {
        if (pct >= m && !reached.has(m)) {
          reached.add(m);
          trackEvent('scroll_depth', { depth: m, path });
        }
      }
    };

    const onScroll = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(compute);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Fire once on mount in case the user landed mid-page (hash anchor)
    compute();

    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);
}
