/**
 * Server-side mirror of client/src/lib/parseAnalysis.js — extracts savings range
 * and flag count from a completed analysis. Used to seed Supabase rows.
 *
 * NOTE (production hardening): the live /api/analyze path uses
 * server/lib/validateFindings.js as the authoritative source for the
 * disputable dollar total. parseStats is retained for the demo path and
 * for emoji-based flag counting. The dangerous "2nd dollar amount in
 * STEP 4" fallback was removed — it could pick up an arbitrary figure
 * (bill total, line item, even an insurance adjustment) and store it as
 * savings.
 */

export function parseStats(text) {
  if (!text) return { savings_min: null, savings_max: null, flag_count: null };

  const errorCount = (text.match(/🚨/g) || []).length;
  const warningCount = (text.match(/⚠️/g) || []).length;

  // Find STEP 4 section, then extract savings via labeled phrase or explicit range only.
  const step4Match = text.match(/#\s*STEP\s*4[\s\S]*?(?=#\s*STEP\s*5|$)/i);
  let savings_min = null, savings_max = null;
  if (step4Match) {
    const step4 = step4Match[0];
    // Try 1 (HIGHEST PRIORITY): labeled "Total disputable: $X" or similar.
    // Must come BEFORE range-matching because the model may show its work
    // with arithmetic like "$2,632 − $1,200" that would falsely match a range.
    const labelRe = /(?:maximum\s+disputable|total\s+disputable|disputable\s+amount|disputable|recoverable)[\s:*]*\$\s*([\d,]+(?:\.\d+)?)/i;
    const lm = step4.match(labelRe);
    if (lm) {
      const val = parseFloat(lm[1].replace(/,/g, ''));
      savings_min = val;
      savings_max = val;
    } else {
      // Try 2: explicit range like "$1,200 - $5,700"
      const rangeRe = /\$\s*([\d,]+(?:\.\d+)?)\s*[–—\-]\s*\$\s*([\d,]+(?:\.\d+)?)/;
      const m = step4.match(rangeRe);
      if (m) {
        savings_min = parseFloat(m[1].replace(/,/g, ''));
        savings_max = parseFloat(m[2].replace(/,/g, ''));
      }
      // Intentionally NO Try 3 fallback. If the prompt drifts and stops
      // emitting the label or a range, savings stay null and the homepage
      // counter does not increment — that's the safe failure mode.
    }
  }

  // Safety gate: if Section 3A contains zero 🚨 flags, savings must be 0.
  // Catches the case where the LLM emits "Total disputable: $X" with X > 0
  // even though no actual error was flagged (rare hallucination mode).
  const step3aMatch = text.match(/##\s*A\.[\s\S]*?(?=##\s*B\.|##\s*C\.|#\s*STEP\s*4|$)/i);
  if (step3aMatch && !step3aMatch[0].includes('🚨')) {
    savings_min = 0;
    savings_max = 0;
  }

  return {
    savings_min,
    savings_max,
    flag_count: errorCount + warningCount,
  };
}
