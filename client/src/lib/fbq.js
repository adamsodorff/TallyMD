/**
 * Browser-side Meta Pixel helpers.
 *
 * Each event uses a deterministic eventID derived from analysisId so
 * that the matching server-side Conversions API event from
 * server/lib/meta.js is deduped by Meta. Browser + server fire
 * independent events; Meta sees them as one.
 *
 * eventID scheme — kept in sync with server/lib/meta.js#eventID():
 *   Lead              → `lead-${analysisId}`
 *   InitiateCheckout  → `ic-${analysisId}`
 *   Purchase          → `purchase-${analysisId}`
 *
 * Lead and Purchase are deduped client-side via sessionStorage so a
 * page refresh after returning from Stripe doesn't double-count.
 * InitiateCheckout fires every checkout attempt (intentional — each
 * is a distinct buying intent signal).
 */

const PURCHASE_VALUE_USD = 39;

function fbqSafe(...args) {
  if (typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;
  try {
    window.fbq(...args);
  } catch (err) {
    // If the pixel script is blocked by an ad blocker, fbq exists as a
    // queue stub but throws on track. Swallow — the server CAPI event
    // will still fire and Meta will still get the conversion.
    if (typeof console !== 'undefined') {
      console.warn('[fbq] track failed:', err && err.message);
    }
  }
}

function fireOnce(key, fn) {
  try {
    if (sessionStorage.getItem(key)) return;
    fn();
    sessionStorage.setItem(key, '1');
  } catch {
    // sessionStorage unavailable (private mode, etc) — fire and accept
    // possibility of a duplicate within the same session.
    fn();
  }
}

const eventId = (type, analysisId) => `${type}-${analysisId}`;

export function trackLead(analysisId) {
  if (!analysisId) return;
  fireOnce(`fbq:lead:${analysisId}`, () =>
    fbqSafe('track', 'Lead', {}, { eventID: eventId('lead', analysisId) })
  );
}

export function trackInitiateCheckout(analysisId) {
  if (!analysisId) return;
  fbqSafe(
    'track',
    'InitiateCheckout',
    { value: PURCHASE_VALUE_USD, currency: 'USD' },
    { eventID: eventId('ic', analysisId) }
  );
}

export function trackPurchase(analysisId) {
  if (!analysisId) return;
  fireOnce(`fbq:purchase:${analysisId}`, () =>
    fbqSafe(
      'track',
      'Purchase',
      { value: PURCHASE_VALUE_USD, currency: 'USD' },
      { eventID: eventId('purchase', analysisId) }
    )
  );
}

/**
 * ViewContent — top-of-funnel signal for content engagement.
 * Fired once per page load on blog posts, the blog index, and SEO
 * landing pages. NOT deduped (each fresh page view is a real
 * engagement signal Meta wants to see). NOT mirrored to server CAPI
 * — ViewContent is non-conversion and the browser pixel is enough.
 *
 * Used by Meta to build retargeting audiences and to optimize ads
 * for users likely to engage with this content.
 *
 * @param {object} opts
 * @param {string} opts.name      Human-readable title (e.g. post title)
 * @param {string} opts.category  Bucket: 'blog' | 'blog-index' | 'seo-landing'
 * @param {string} [opts.id]      Slug — passed as content_ids array
 * @param {string} [opts.type]    e.g. 'article' for blog posts
 */
export function trackViewContent({ name, category, id, type }) {
  if (!name && !id) return;
  const data = { content_category: category };
  if (name) data.content_name = name;
  if (id) data.content_ids = [id];
  if (type) data.content_type = type;
  fbqSafe('track', 'ViewContent', data);
}
