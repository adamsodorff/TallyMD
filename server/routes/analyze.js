import express from 'express';
import { SYSTEM_PROMPT, buildUserMessage, buildUserMessageForImage } from '../lib/prompt.js';
import { getClient } from '../lib/claude.js';
import { DEMO_ANALYSIS } from '../lib/demoFixture.js';
import * as store from '../lib/store.js';
import { parseStats } from '../lib/parseStats.js';
import { validateFindings } from '../lib/validateFindings.js';
import * as meta from '../lib/meta.js';

const router = express.Router();

// LOCKED — do not change without versioning the prompt + regenerating
// regression fixtures. Sonnet 4.5 at temp 0 is the calibrated production
// pair; temperature 0 (not 0.3) is intentional so two audits of the same
// bill produce the same findings.
const MODEL = 'claude-sonnet-4-5';
// Output budget: the v3 system prompt is ~5K tokens; a long itemized hospital
// bill needs Step 2 line-by-line analysis + Section 3A/3B/3C + Step 4 +
// Letter 1 + Letter 2 + footer. 8192 truncated Letter 2 on long bills.
// 16384 leaves comfortable headroom; Anthropic only bills for tokens
// actually generated, so a higher cap costs nothing on short bills.
const MAX_TOKENS = 16384;
const MAX_BILL_CHARS = 60_000; // hard cap on input so a malicious upload can't cost us $$$

// Demo-mode tuning: chunk the canned response so it streams realistically
const DEMO_CHUNK_SIZE = 14;       // chars per chunk
const DEMO_CHUNK_DELAY_MS = 18;   // ms between chunks (~50 chars/sec, feels alive)

function sse(res, event, data) {
  res.write(`event: ${event}\n`);
  res.write(`data: ${JSON.stringify(data)}\n\n`);
}

/**
 * Stream the canned demo analysis with realistic chunking.
 */
async function streamDemo(res, abortedRef) {
  const text = DEMO_ANALYSIS;
  for (let i = 0; i < text.length && !abortedRef.aborted; i += DEMO_CHUNK_SIZE) {
    const chunk = text.slice(i, i + DEMO_CHUNK_SIZE);
    sse(res, 'delta', { text: chunk });
    await new Promise(r => setTimeout(r, DEMO_CHUNK_DELAY_MS));
  }
  if (!abortedRef.aborted) {
    sse(res, 'done', {
      stopReason: 'end_turn',
      usage: { input_tokens: 0, output_tokens: 0 },
      demo: true,
    });
  }
}

router.post('/analyze', express.json({ limit: '25mb' }), async (req, res) => {
  const billText = (req.body?.text || '').trim();
  const billImage = req.body?.image; // { mediaType, dataB64 } or undefined

  // Validate input — must have either text OR an image, not both, not neither.
  const hasText = billText.length > 0;
  const hasImage = billImage && billImage.mediaType && billImage.dataB64;

  if (!hasText && !hasImage) {
    return res.status(400).json({
      error: 'Missing bill data. Send either { text } or { image: { mediaType, dataB64 } }.',
    });
  }

  if (hasText && billText.length < 20 && !hasImage) {
    return res.status(400).json({
      error: 'Bill text too short. Send the extracted text in the "text" field.',
    });
  }

  if (hasText && billText.length > MAX_BILL_CHARS) {
    return res.status(413).json({
      error: `Bill text too long (${billText.length} chars). Max ${MAX_BILL_CHARS}.`,
    });
  }

  // ---- SSE setup ----
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  // Issue an analysis ID for this request. The frontend uses this to track
  // payment state through the Stripe redirect cycle.
  const analysisId = store.newId();
  await store.create(analysisId);
  sse(res, 'analysis_id', { analysisId });

  const abortedRef = { aborted: false };
  res.on('close', () => {
    if (!res.writableEnded) abortedRef.aborted = true;
  });

  const client = getClient();

  // Server-side Meta CAPI Lead — fired once on a successful analysis
  // completion. Browser fires its own `Lead` with the same eventID
  // (lead-${analysisId}); Meta dedupes the pair. Fire-and-forget.
  const fireCapiLead = () => {
    meta.sendEvent({
      name: 'Lead',
      eventID: meta.eventID('lead', analysisId),
      eventSourceUrl: (req.headers.origin || '') + '/',
      req,
    }).catch((err) =>
      console.warn('[analyze] CAPI Lead failed:', err?.message || err)
    );
  };

  // ---- Demo mode (no key configured) ----
  if (!client) {
    sse(res, 'mode', { demo: true });
    try {
      await streamDemo(res, abortedRef);
      // Save demo stats so the counter populates during testing
      try {
        const stats = parseStats(DEMO_ANALYSIS);
        await store.setSavings(analysisId, stats);
      } catch (e) {
        console.error('[analyze:demo] setSavings failed:', e.message);
      }
      if (!abortedRef.aborted) fireCapiLead();
    } catch (err) {
      // Log only message + status — the full error object can echo back the
      // request body, which includes bill text. We promise in store.js that
      // we don't store bill content; logs need to honor that too.
      console.error('[analyze:demo] error:', err?.message || err);
      if (!res.writableEnded) sse(res, 'error', { error: err.message });
    } finally {
      if (!res.writableEnded) res.end();
    }
    return;
  }

  // ---- Live mode (real Claude call) ----
  sse(res, 'mode', { demo: false });

  let accumulated = '';
  try {
    const stream = await client.messages.stream({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      temperature: 0,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: hasImage
          ? buildUserMessageForImage(billImage)
          : buildUserMessage(billText),
      }],
    });

    for await (const event of stream) {
      if (abortedRef.aborted) break;
      if (
        event.type === 'content_block_delta' &&
        event.delta?.type === 'text_delta'
      ) {
        const chunk = event.delta.text;
        accumulated += chunk;
        sse(res, 'delta', { text: chunk });
      }
    }

    if (!abortedRef.aborted) {
      const final = await stream.finalMessage();

      // D1=A — explicit "validating" handshake before validateFindings runs.
      // The customer sees the audit findings stream in live; before we emit
      // `done` and allow the dispute letter to unlock, we run deterministic
      // validation. This event tells the client to show a brief loading
      // state and to KEEP the unlock button gated until `done` arrives.
      // Without it, the gap between last-delta and `done` looks like a
      // pause; with it, the user knows we're finishing a final check.
      sse(res, 'validating', {});

      // Persist savings stats so the eventual paid-row update has them.
      // Errors here are non-fatal — the stream succeeds either way.
      //
      // validateFindings is authoritative for the dollar total. It re-runs
      // each Section 3A finding through deterministic checks against the
      // source bill text (for text-input bills) or the LLM's own STEP 2
      // (for image-input bills) and drops anything that can't be confirmed.
      // parseStats remains as a redundant flag-count counter for the badge.
      try {
        const validation = validateFindings({
          analysisText: accumulated,
          billText: hasText ? billText : '',
        });
        const rawEmoji = parseStats(accumulated);

        const stats = {
          savings_min: validation.validatedTotalDisputable,
          savings_max: validation.validatedTotalDisputable,
          flag_count: Math.max(
            0,
            (rawEmoji.flag_count || 0) - validation.droppedCount,
          ),
        };
        await store.setSavings(analysisId, stats);

        // Notify the client of any dropped findings so the UI can render
        // a validation banner above the streamed analysis.
        if (validation.droppedCount > 0) {
          sse(res, 'validation', {
            droppedCount: validation.droppedCount,
            keptCount: validation.keptCount,
            validatedTotalDisputable: validation.validatedTotalDisputable,
            sourceMode: validation.sourceMode,
            drops: validation.drops.map((d) => ({
              type: d.type,
              reason: d.validationReason,
              amount: d.amount,
            })),
          });
        }
      } catch (e) {
        console.error('[analyze] validation/setSavings failed:', e.message);
      }

      sse(res, 'done', {
        stopReason: final.stop_reason,
        usage: final.usage,
      });

      fireCapiLead();
    }
  } catch (err) {
    // Log only message + status — the full Anthropic SDK error object can
    // echo back the request body, which includes bill text. We promise in
    // store.js that we don't store bill content; logs need to honor that too.
    console.error('[analyze] error:', err?.status || '', err?.message || err);
    if (!res.writableEnded) {
      sse(res, 'error', { error: err?.message || 'Analysis failed. Please try again.' });
    }
  } finally {
    if (!res.writableEnded) res.end();
  }
});

export default router;
