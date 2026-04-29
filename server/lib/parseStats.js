/**
 * Server-side mirror of client/src/lib/parseAnalysis.js — extracts savings range
 * and flag count from a completed analysis. Used to seed Supabase rows.
 */

export function parseStats(text) {
  if (!text) return { savings_min: null, savings_max: null, flag_count: null };

  const errorCount = (text.match(/🚨/g) || []).length;
  const warningCount = (text.match(/⚠️/g) || []).length;

  // Find STEP 4 section, then extract savings (range OR single number)
  const step4Match = text.match(/#\s*STEP\s*4[\s\S]*?(?=#\s*STEP\s*5|$)/i);
  let savings_min = null, savings_max = null;
  if (step4Match) {
    const step4 = step4Match[0];
    // Try 1 (HIGHEST PRIORITY): labeled "Maximum disputable: $X" or similar
    // This must come BEFORE range-matching because the model may show its work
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
      } else {
        // Try 3: 2nd dollar amount in STEP 4 (first is usually bill total)
        const allDollars = [...step4.matchAll(/\$\s*([\d,]+(?:\.\d+)?)/g)];
        if (allDollars.length >= 2) {
          const val = parseFloat(allDollars[1][1].replace(/,/g, ''));
          savings_min = val;
          savings_max = val;
        }
      }
    }
  }

  return {
    savings_min,
    savings_max,
    flag_count: errorCount + warningCount,
  };
}
