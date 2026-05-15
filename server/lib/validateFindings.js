/**
 * Deterministic post-LLM validator for Section 3A billing-error findings.
 *
 * The LLM (Claude Sonnet 4.5) returns Section 3A as 🚨 BILLING ERROR items
 * with cited codes and dollar amounts. This module re-checks each finding
 * against the source bill text (or, for image-input bills, against the LLM's
 * own STEP 2 line-item analysis) and drops anything that can't be confirmed.
 *
 * Canonical 4 finding types (matches server/lib/prompt.js exactly):
 *   1. duplicate_line_items     — same CPT, same modifier, same DOS
 *   2. math_discrepancy         — Step 2 math check produced "Match? no"
 *   3. suspected_unbundling     — NCCI Column 1 / Column 2 edit cited
 *   4. contradictory_evidence   — bill text contradicts a charge
 *
 * (nsa_violation is parsed if the LLM ever produces one, but the current
 * prompt does not surface NSA as a category — left in for future-proofing.)
 *
 * Bias: false negatives are FINE; false positives are EXISTENTIAL.
 * When in doubt, drop. A dispute letter that cites a phantom error destroys
 * trust faster than a dispute letter that misses a real one.
 */

const CPT_RE = /\b\d{5}\b/g;
const HCPCS_RE = /\b[A-Z]\d{4}\b/g;
const DOLLAR_RE = /\$\s*([\d,]+(?:\.\d{1,2})?)/g;

function normalize(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

function classifyFindingType(text) {
  const t = normalize(text);
  // Order matters: math + unbundling can contain "duplicate" in passing.
  if (/\bmath\s+discrepan|\bsum\s+check|\bmatch\?\s*no\b|\barithmetic\b/i.test(t)) {
    return 'math_discrepancy';
  }
  if (/\bunbundl|\bncci\b|\bcolumn\s*1|\bcolumn\s*2/i.test(t)) {
    return 'suspected_unbundling';
  }
  if (/no\s+surprises\s+act|\bnsa\b|out[- ]of[- ]network|\boon\b|balance\s*[- ]?bill/i.test(t)) {
    return 'nsa_violation';
  }
  if (/\bcontradict/i.test(t)) {
    return 'contradictory_evidence';
  }
  if (/\bduplicat/i.test(t)) {
    return 'duplicate_line_items';
  }
  return 'unknown';
}

/**
 * Pull discrete findings out of Section 3A of the streamed analysis.
 * Returns array of { id, type, amount, cpts, hcpcs, rawText }.
 */
export function parseSection3AFindings(analysisText) {
  if (!analysisText) return [];

  const step3Match = analysisText.match(/#\s*STEP\s*3[\s\S]*?(?=#\s*STEP\s*4|$)/i);
  if (!step3Match) return [];
  const step3 = step3Match[0];

  // Section 3A only (3B is HIGH MARKUP, 3C is financial assistance — neither
  // counts as disputable for the dispute letter).
  const sec3aMatch = step3.match(/##\s*A\.[\s\S]*?(?=##\s*B\.|##\s*C\.|$)/i);
  if (!sec3aMatch) return [];
  const sec3a = sec3aMatch[0];

  // Split on numbered finding markers: "**1.", "**2." etc.
  // The leading "**" comes from the markdown bold convention the prompt
  // instructs (DEMO_ANALYSIS demonstrates: **1. Duplicate Comprehensive ...**)
  const parts = sec3a.split(/(?=\*\*\d+\.\s)/);

  const findings = [];
  let idx = 0;
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (!/^\*\*\d+\.\s/.test(trimmed)) continue;

    idx += 1;

    // Amount: prefer "Estimated overcharge amount: $X" label, else fall back
    // to the largest $ in the finding (typically the overcharge total).
    let amount = null;
    const amountLabelRe =
      /(?:estimated\s+overcharge\s+amount|overcharge\s+amount|disputable\s+amount|estimated\s+amount|estimated\s+overcharge)[\s:*]*\$\s*([\d,]+(?:\.\d{1,2})?)/i;
    const am = trimmed.match(amountLabelRe);
    if (am) {
      amount = parseFloat(am[1].replace(/,/g, ''));
    } else {
      const dollars = [...trimmed.matchAll(DOLLAR_RE)].map((m) =>
        parseFloat(m[1].replace(/,/g, '')),
      );
      if (dollars.length) amount = Math.max(...dollars);
    }

    const cpts = [...new Set(trimmed.match(CPT_RE) || [])];
    const hcpcs = [...new Set(trimmed.match(HCPCS_RE) || [])];

    findings.push({
      id: `f${idx}`,
      type: classifyFindingType(trimmed),
      amount,
      cpts,
      hcpcs,
      rawText: trimmed,
    });
  }

  return findings;
}

function validateDuplicate(finding, source) {
  const src = normalize(source);
  const cited = [...finding.cpts, ...finding.hcpcs];
  if (cited.length === 0) {
    return { ok: false, reason: 'no CPT or HCPCS cited in duplicate finding' };
  }
  // At least one cited code must appear ≥ 2 times verbatim in source.
  for (const code of cited) {
    const re = new RegExp(`\\b${code}\\b`, 'gi');
    const occurrences = (src.match(re) || []).length;
    if (occurrences >= 2) return { ok: true };
  }
  return {
    ok: false,
    reason: `cited codes [${cited.join(',')}] do not appear ≥2x in source`,
  };
}

function validateMath(finding) {
  // Look for an explicit "sum = total" arithmetic statement we can re-check.
  // Pattern: "$A + $B + ... = $TOTAL" followed (loosely) by "stated subtotal: $X"
  // or similar comparison anchor.
  const text = finding.rawText;

  const sumLineRe =
    /((?:\$\s*[\d,]+(?:\.\d{1,2})?\s*[+]\s*){1,}\$\s*[\d,]+(?:\.\d{1,2})?)\s*=\s*\$\s*([\d,]+(?:\.\d{1,2})?)/i;
  const sumMatch = text.match(sumLineRe);

  if (!sumMatch) {
    return {
      ok: false,
      reason: 'could not parse arithmetic statement from math finding',
    };
  }

  const lineItemsStr = sumMatch[1];
  const lineItems = [...lineItemsStr.matchAll(/\$\s*([\d,]+(?:\.\d{1,2})?)/g)].map(
    (m) => parseFloat(m[1].replace(/,/g, '')),
  );
  const claimedSumTotal = parseFloat(sumMatch[2].replace(/,/g, ''));

  // Look for the stated subtotal/billed/responsibility figure being compared against.
  const statedRe =
    /\b(?:stated\s+subtotal|stated\s+patient\s+(?:share|total|responsibility)|stated\s+billed|stated\s+amount)[\s:*]*\$\s*([\d,]+(?:\.\d{1,2})?)/i;
  const sm = text.match(statedRe);
  const statedTotal = sm ? parseFloat(sm[1].replace(/,/g, '')) : null;

  if (statedTotal == null) {
    return {
      ok: false,
      reason: 'math finding missing "stated subtotal/total" anchor for comparison',
    };
  }

  const ourSum = lineItems.reduce((s, x) => s + x, 0);
  // Sanity-check that the LLM's claimed sum total matches our re-sum
  // (if it doesn't, the LLM did the addition wrong — that's a different bug;
  // drop the finding because we can't trust its numbers).
  if (Math.abs(ourSum - claimedSumTotal) > 0.5) {
    return {
      ok: false,
      reason: `LLM's stated sum ($${claimedSumTotal}) disagrees with re-computed ($${ourSum}) — internal inconsistency`,
    };
  }

  // Now check: is there a REAL discrepancy between line-items sum and stated total?
  const realDiff = Math.abs(ourSum - statedTotal);
  if (realDiff > 0.5) {
    return { ok: true };
  }

  return {
    ok: false,
    reason: `re-computed sum ($${ourSum}) matches stated total ($${statedTotal}) within $0.50 — no real math error`,
  };
}

function validateUnbundling(finding, source) {
  const src = normalize(source);
  // Acceptable evidence: at least one 5-digit CPT or J-code from the finding
  // appears in the source text.
  const candidates = [
    ...finding.cpts,
    ...finding.hcpcs.filter((c) => /^J\d{4}$/i.test(c)),
  ];
  if (candidates.length === 0) {
    return {
      ok: false,
      reason: 'no 5-digit CPT or J-code cited in unbundling finding',
    };
  }
  for (const code of candidates) {
    if (src.includes(code.toLowerCase())) return { ok: true };
  }
  return {
    ok: false,
    reason: `none of cited codes [${candidates.join(',')}] found in source text`,
  };
}

function validateNSA(finding, source) {
  const src = normalize(source);
  const keywords = [
    'out-of-network',
    'out of network',
    'oon',
    'balance bill',
    'balance billing',
    'emergency',
    'er ',
    'emergency department',
  ];
  for (const k of keywords) {
    if (src.includes(k)) return { ok: true };
  }
  return { ok: false, reason: 'no NSA-related keyword in source text' };
}

function validateContradictory(finding, source) {
  const src = normalize(source);
  const cited = [...finding.cpts, ...finding.hcpcs];
  if (cited.length === 0) {
    return {
      ok: false,
      reason: 'no code cited in contradictory-evidence finding',
    };
  }
  for (const code of cited) {
    if (src.includes(code.toLowerCase())) return { ok: true };
  }
  return {
    ok: false,
    reason: `none of cited codes [${cited.join(',')}] in source text`,
  };
}

function validateOne(finding, source) {
  switch (finding.type) {
    case 'duplicate_line_items':
      return validateDuplicate(finding, source);
    case 'math_discrepancy':
      return validateMath(finding);
    case 'suspected_unbundling':
      return validateUnbundling(finding, source);
    case 'nsa_violation':
      return validateNSA(finding, source);
    case 'contradictory_evidence':
      return validateContradictory(finding, source);
    default:
      return { ok: false, reason: `unknown finding type: ${finding.type}` };
  }
}

/**
 * Run all findings from Section 3A through their respective validators.
 *
 * @param {object}  opts
 * @param {string}  opts.analysisText  Complete LLM response (the 5-step markdown)
 * @param {string?} opts.billText      Extracted bill text (for text-input bills).
 *                                     Pass empty string / null for image-input
 *                                     bills — the function falls back to STEP 2.
 * @returns {{
 *   findings: Array,
 *   drops: Array,
 *   rawFindingCount: number,
 *   keptCount: number,
 *   droppedCount: number,
 *   validatedTotalDisputable: number,
 *   sourceMode: 'bill_text' | 'step2_fallback' | 'analysis_text_fallback',
 * }}
 */
export function validateFindings({ analysisText, billText } = {}) {
  const findings = parseSection3AFindings(analysisText || '');

  // Determine the source of truth for code/keyword lookups.
  // For image-input bills there's no extracted billText; the next-best
  // anchor is the LLM's own STEP 2 line-item analysis (which lists every
  // CPT it read from the image). Worst case: just use the full analysis
  // text so we at least catch findings that contradict their own STEP 2.
  let source = billText || '';
  let sourceMode = 'bill_text';
  if (!source) {
    const step2 = analysisText && analysisText.match(/#\s*STEP\s*2[\s\S]*?(?=#\s*STEP\s*3|$)/i);
    if (step2) {
      source = step2[0];
      sourceMode = 'step2_fallback';
    } else {
      source = analysisText || '';
      sourceMode = 'analysis_text_fallback';
    }
  }

  const kept = [];
  const drops = [];

  for (const f of findings) {
    const v = validateOne(f, source);
    if (v.ok) {
      kept.push(f);
    } else {
      const dropped = { ...f, validationReason: v.reason };
      drops.push(dropped);
      // Single-line log so it's grep-able in production
      console.log(
        `[VALIDATION DROP] type=${f.type} reason=${v.reason} finding_id=${f.id} amount=${f.amount ?? 'null'}`,
      );
    }
  }

  const validatedTotalDisputable = kept.reduce(
    (s, f) => s + (typeof f.amount === 'number' && !isNaN(f.amount) ? f.amount : 0),
    0,
  );

  return {
    findings: kept,
    drops,
    rawFindingCount: findings.length,
    keptCount: kept.length,
    droppedCount: drops.length,
    validatedTotalDisputable,
    sourceMode,
  };
}
