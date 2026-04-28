/**
 * Server-side mirror of client/src/lib/parseAnalysis.js — extracts savings range
 * and flag count from a completed analysis. Used to seed Supabase rows.
 */

export function parseStats(text) {
  if (!text) return { savings_min: null, savings_max: null, flag_count: null };

  const errorCount = (text.match(/🚨/g) || []).length;
  const warningCount = (text.match(/⚠️/g) || []).length;

  // Find STEP 4 section, then extract first dollar range
  const step4Match = text.match(/#\s*STEP\s*4[\s\S]*?(?=#\s*STEP\s*5|$)/i);
  let savings_min = null, savings_max = null;
  if (step4Match) {
    const rangeRe = /\$\s*([\d,]+(?:\.\d+)?)\s*[–—-]\s*\$\s*([\d,]+(?:\.\d+)?)/;
    const m = step4Match[0].match(rangeRe);
    if (m) {
      savings_min = parseFloat(m[1].replace(/,/g, ''));
      savings_max = parseFloat(m[2].replace(/,/g, ''));
    }
  }

  return {
    savings_min,
    savings_max,
    flag_count: errorCount + warningCount,
  };
}
