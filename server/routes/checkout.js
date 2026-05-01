import express from 'express';
import Stripe from 'stripe';
import * as store from '../lib/store.js';

const router = express.Router();

const PRICE_USD_CENTS = 3900;
const PRODUCT_NAME = 'TallyMD — Hospital Bill Audit';
const PRODUCT_DESC = 'Full dispute letter + line-item breakdown. 14-day refund window, no questions asked.';

let _stripe = null;
function getStripe() {
  if (_stripe) return _stripe;
  if (!process.env.STRIPE_SECRET_KEY) return null;
  _stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
  return _stripe;
}

const APP_URL = process.env.APP_URL || 'http://localhost:5173';

/**
 * POST /api/checkout
 * Body: { analysisId: string }   — must be an ID we issued via /api/analyze
 * Returns: { url: string }       — Stripe Checkout redirect URL
 *
 * If Stripe isn't configured, returns 503 with a helpful message.
 * The frontend already handles the unlock click locally as a fallback,
 * so dev/demo flow keeps working without Stripe configured.
 */
router.post('/checkout', express.json(), async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(503).json({
      error: 'Stripe not configured',
      message: 'Add STRIPE_SECRET_KEY to server/.env to enable real checkout.',
      configured: false,
    });
  }

  const analysisId = (req.body?.analysisId || '').trim();
  if (!analysisId || analysisId.length > 64) {
    return res.status(400).json({ error: 'Missing or invalid analysisId.' });
  }

  // Make sure the record exists. If the client lost track or refreshed,
  // we'll lazily create one — the webhook will still mark it paid.
  const existing = await store.get(analysisId);
  if (!existing) await store.create(analysisId);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: PRODUCT_NAME, description: PRODUCT_DESC },
          unit_amount: PRICE_USD_CENTS,
        },
        quantity: 1,
      }],
      // Carry the analysis ID through Stripe so the webhook can map back.
      client_reference_id: analysisId,
      metadata: { analysisId },
      success_url: `${APP_URL}/?paid=1&analysis_id=${encodeURIComponent(analysisId)}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${APP_URL}/?canceled=1&analysis_id=${encodeURIComponent(analysisId)}`,
      // Optional: collect email so we can send the receipt + dispute letter later
      customer_creation: 'if_required',
    });

    res.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    console.error('[checkout] error:', err.message);
    res.status(500).json({ error: 'Could not create checkout session.' });
  }
});

/**
 * GET /api/paid-status?id=...
 * Returns { paid: true|false }
 * Used by the frontend after the redirect to confirm payment.
 */
router.get('/paid-status', async (req, res) => {
  const id = (req.query.id || '').toString().trim();
  if (!id) return res.status(400).json({ error: 'Missing id.' });
  const rec = await store.get(id);
  res.json({ paid: Boolean(rec?.paid) });
});

/**
 * POST /api/checkout/verify
 * Body: { analysisId, sessionId }
 *
 * Belt-and-suspenders: after Stripe redirects back with success, the frontend
 * calls this to verify with Stripe directly that the session actually paid.
 * The webhook is the source of truth, but webhooks can be slow on the first
 * request — verify ensures the unlock works immediately even before webhook fires.
 */
router.post('/checkout/verify', express.json(), async (req, res) => {
  const stripe = getStripe();
  if (!stripe) return res.status(503).json({ error: 'Stripe not configured' });

  const { analysisId, sessionId } = req.body || {};
  if (!analysisId || !sessionId) {
    return res.status(400).json({ error: 'Missing analysisId or sessionId.' });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status === 'paid' &&
        (session.client_reference_id === analysisId ||
         session.metadata?.analysisId === analysisId)) {
      await store.markPaid(analysisId, sessionId);
      return res.json({ paid: true });
    }
    res.json({ paid: false, paymentStatus: session.payment_status });
  } catch (err) {
    console.error('[verify] error:', err.message);
    res.status(500).json({ error: 'Could not verify session.' });
  }
});

export default router;

/**
 * Stripe webhook handler — exported separately because it needs a
 * raw body parser (Stripe signs the raw bytes), which has to be
 * mounted before the global JSON parser.
 */
export function webhookHandler(req, res) {
  const stripe = getStripe();
  if (!stripe) return res.status(503).end();

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    console.warn('[webhook] STRIPE_WEBHOOK_SECRET not set; ignoring event.');
    return res.status(503).end();
  }

  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, secret);
  } catch (err) {
    console.error('[webhook] signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const analysisId = session.client_reference_id || session.metadata?.analysisId;
    if (analysisId && session.payment_status === 'paid') {
      store.markPaid(analysisId, session.id).catch(err =>
        console.error('[webhook] markPaid failed:', err)
      );
      console.log(`[webhook] ✅ analysis ${analysisId} marked paid`);
    }
  }

  res.json({ received: true });
}
