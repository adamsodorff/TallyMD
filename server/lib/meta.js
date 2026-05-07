/**
 * Meta Conversions API (CAPI) — server-side event sender.
 *
 * Pairs with the browser pixel in client/src/lib/fbq.js. Both fire
 * independent events with the same deterministic event_id; Meta
 * dedupes them into a single conversion. Server CAPI is what keeps
 * attribution working when the browser pixel is blocked by an ad
 * blocker, iOS privacy features, or browsing in private mode.
 *
 * Privacy commitment (matches client/src/pages/Privacy.jsx §7): we
 * do NOT send customer email or any bill content to Meta. Server
 * events include only:
 *   - client IP (from X-Forwarded-For or socket.remoteAddress)
 *   - user-agent header
 *   - _fbp and _fbc cookies (if present, set by the Pixel itself)
 *
 * No-op gracefully if FB_PIXEL_ID and FB_CAPI_ACCESS_TOKEN are not
 * configured — same pattern as the Anthropic client. This lets dev
 * environments run without Meta credentials.
 *
 * eventID scheme — kept in sync with client/src/lib/fbq.js:
 *   Lead              → `lead-${analysisId}`
 *   InitiateCheckout  → `ic-${analysisId}`
 *   Purchase          → `purchase-${analysisId}`
 */

const PIXEL_ID = process.env.FB_PIXEL_ID;
const ACCESS_TOKEN = process.env.FB_CAPI_ACCESS_TOKEN;
const TEST_EVENT_CODE = process.env.FB_TEST_EVENT_CODE; // optional
const API_VERSION = 'v18.0';

export function isConfigured() {
  return Boolean(PIXEL_ID && ACCESS_TOKEN);
}

export function eventID(type, analysisId) {
  return `${type}-${analysisId}`;
}

function pickIp(req) {
  const xff = req?.headers?.['x-forwarded-for'];
  if (xff) return String(xff).split(',')[0].trim();
  return req?.socket?.remoteAddress || null;
}

function pickUa(req) {
  return req?.headers?.['user-agent'] || null;
}

function pickFbCookies(req) {
  const cookieHeader = req?.headers?.cookie || '';
  const out = { fbp: null, fbc: null };
  for (const part of cookieHeader.split(';')) {
    const [rawKey, ...rest] = part.trim().split('=');
    if (rawKey === '_fbp') out.fbp = rest.join('=');
    else if (rawKey === '_fbc') out.fbc = rest.join('=');
  }
  return out;
}

/**
 * Extract the user signals we want to forward to Meta from an
 * incoming request. Used by the live-request paths
 * (/api/analyze, /api/checkout). The webhook path doesn't have the
 * user's request, so it relies on signals stashed in Stripe metadata
 * at checkout time — see captureSignals/replaySignals below.
 */
export function signalsFromReq(req) {
  return {
    client_ip_address: pickIp(req) || undefined,
    client_user_agent: pickUa(req) || undefined,
    ...pickFbCookies(req),
  };
}

/**
 * Snapshot the user signals as a Stripe-metadata-friendly string map.
 * Stripe metadata caps each value at 500 chars and total at 50 keys —
 * UA strings are typically 150-300 chars, well within budget.
 */
export function captureSignals(req) {
  const sig = signalsFromReq(req);
  const out = {};
  if (sig.client_ip_address) out.fb_ip = sig.client_ip_address.slice(0, 64);
  if (sig.client_user_agent) out.fb_ua = sig.client_user_agent.slice(0, 500);
  if (sig.fbp) out.fb_fbp = sig.fbp.slice(0, 200);
  if (sig.fbc) out.fb_fbc = sig.fbc.slice(0, 500);
  return out;
}

/** Inverse of captureSignals — read snapshot back from Stripe metadata. */
export function replaySignals(metadata) {
  const m = metadata || {};
  const out = {};
  if (m.fb_ip) out.client_ip_address = m.fb_ip;
  if (m.fb_ua) out.client_user_agent = m.fb_ua;
  if (m.fb_fbp) out.fbp = m.fb_fbp;
  if (m.fb_fbc) out.fbc = m.fb_fbc;
  return out;
}

/**
 * Send a single CAPI event. Returns { sent: bool, ... } — never throws.
 *
 * @param {object} opts
 * @param {string} opts.name              Event name (e.g. 'Lead', 'Purchase')
 * @param {string} opts.eventID           Must match the browser's eventID for dedup
 * @param {string} [opts.eventSourceUrl]  URL where the user took the action
 * @param {object} [opts.userData]        Already-extracted signals (overrides req extraction)
 * @param {object} [opts.req]             Express req — used to extract signals if userData not given
 * @param {object} [opts.customData]      Standard pixel custom_data (value, currency, ...)
 */
export async function sendEvent({
  name,
  eventID: id,
  eventSourceUrl,
  userData,
  req,
  customData = {},
}) {
  if (!isConfigured()) return { sent: false, reason: 'not_configured' };
  if (!name || !id) return { sent: false, reason: 'missing_name_or_event_id' };

  const data = userData || (req ? signalsFromReq(req) : {});
  // Strip any null/undefined entries so we don't ship empty fields.
  Object.keys(data).forEach((k) => {
    if (data[k] === null || data[k] === undefined || data[k] === '') delete data[k];
  });

  const body = {
    data: [
      {
        event_name: name,
        event_time: Math.floor(Date.now() / 1000),
        action_source: 'website',
        event_source_url: eventSourceUrl || 'https://tallymd.com/',
        event_id: id,
        user_data: data,
        custom_data: customData,
      },
    ],
    ...(TEST_EVENT_CODE ? { test_event_code: TEST_EVENT_CODE } : {}),
  };

  const url = `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(
    ACCESS_TOKEN
  )}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      console.warn(`[meta-capi] ${name} ${res.status}: ${txt.slice(0, 240)}`);
      return { sent: false, status: res.status };
    }
    return { sent: true };
  } catch (err) {
    // Never let a CAPI failure break the user flow.
    console.warn(`[meta-capi] ${name} failed: ${err?.message || err}`);
    return { sent: false, error: err?.message || String(err) };
  }
}
