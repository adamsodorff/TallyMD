/**
 * Unified custom-event tracker.
 *
 * Every call fires to BOTH:
 *   - Vercel Analytics  (`track(name, props)`)
 *   - Meta Pixel        (`fbq('trackCustom', name, props)`)
 *
 * Properties must be primitive (string/number/boolean) — Vercel rejects
 * nested objects. Nulls and undefineds are stripped.
 *
 * Production-hardening spec PHASE 11 defines the canonical event list.
 * See /docs/analytics-events.md for the full catalog. Add new events to
 * the doc when you add them here.
 */
import { track as vercelTrack } from '@vercel/analytics';

function sanitize(props) {
  if (!props || typeof props !== 'object') return undefined;
  const out = {};
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null) continue;
    // Vercel only accepts string | number | boolean. Coerce objects to JSON.
    if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
      out[k] = v;
    } else {
      try { out[k] = String(v); } catch {}
    }
  }
  return Object.keys(out).length ? out : undefined;
}

export function trackEvent(name, props) {
  if (typeof window === 'undefined') return;
  if (!name || typeof name !== 'string') return;
  const cleaned = sanitize(props);

  try {
    vercelTrack(name, cleaned);
  } catch (err) {
    if (typeof console !== 'undefined') {
      console.warn('[track] vercel track failed:', err && err.message);
    }
  }

  try {
    if (typeof window.fbq === 'function') {
      cleaned ? window.fbq('trackCustom', name, cleaned) : window.fbq('trackCustom', name);
    }
  } catch (err) {
    if (typeof console !== 'undefined') {
      console.warn('[track] fbq trackCustom failed:', err && err.message);
    }
  }
}
