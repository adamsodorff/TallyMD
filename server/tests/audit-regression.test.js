/**
 * Regression tests for the post-LLM Section 3A validator.
 * Run via `npm test` (which calls `node --test server/tests/`).
 *
 * Each test simulates an LLM response and verifies the validator
 * either keeps a real finding or drops a hallucinated one.
 *
 * Required passing cases (per the production-hardening spec):
 *   1. Clean bill → 0 findings, $0 disputable
 *   2. Real duplicate → kept, correct dollar
 *   3. Real math error → kept
 *   4. Phantom math error (numbers actually reconcile) → dropped
 *   5. Hallucinated CPT (not on bill) → dropped
 *   6. Insurance adjustment present → never counted as savings
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateFindings,
  parseSection3AFindings,
} from '../lib/validateFindings.js';

const SEP = '\n---\n';

function bill(...sections) {
  return sections.join(SEP);
}

// Helper: minimal but realistic 5-step analysis scaffold
function makeAnalysis({ step2 = '', step3a = '', step4 = '' } = {}) {
  return [
    `# STEP 1 — BILL SUMMARY\n\nProvider: Test Hospital.`,
    `# STEP 2 — LINE ITEM ANALYSIS\n\n${step2}`,
    `# STEP 3 — FINDINGS\n\n## A. Billing errors to dispute\n\n${step3a}\n\n## B. High-markup charges to negotiate\n\nNone flagged.\n\n## C. Financial assistance opportunity\n\nApply for FAP.`,
    `# STEP 4 — TOTAL ESTIMATED RECOVERY\n\n${step4}`,
    `# STEP 5 — DISPUTE LETTERS\n\nLetter 1: ...\n\nLetter 2: ...`,
  ].join('\n\n');
}

// ───────────────────────────────────────────────────────────────────────
// Case 1: Clean bill (no errors)
// ───────────────────────────────────────────────────────────────────────
test('clean bill returns 0 findings, $0 disputable', () => {
  const analysisText = makeAnalysis({
    step2: 'CPT 99284 $500 — ✅ APPEARS FAIR',
    step3a: 'No billing errors identified on this bill.',
    step4: '- Original bill total: $500\n- Total disputable: $0\n- Total negotiable: $0',
  });

  const result = validateFindings({
    analysisText,
    billText: 'CPT 99284 ED visit $500',
  });

  assert.equal(result.keptCount, 0);
  assert.equal(result.droppedCount, 0);
  assert.equal(result.validatedTotalDisputable, 0);
});

// ───────────────────────────────────────────────────────────────────────
// Case 2: Real duplicate — same CPT twice in source → kept
// ───────────────────────────────────────────────────────────────────────
test('real duplicate (CPT appears 2x in bill) is kept', () => {
  const billText = bill(
    'Line 3: CPT 80053 Comprehensive Metabolic Panel $385.00',
    'Line 4: CPT 80053 Comprehensive Metabolic Panel $385.00',
  );

  const analysisText = makeAnalysis({
    step2:
      'Line 3: CPT 80053 — $385. ✅ APPEARS FAIR.\nLine 4: CPT 80053 — $385. 🚨 BILLING ERROR DUPLICATE LINE ITEM.',
    step3a:
      '**1. Duplicate Comprehensive Metabolic Panel (CPT 80053)**\n\n**What:** Lines 3 and 4 both charge CPT 80053 at $385 each on the same DOS.\n\n**Estimated overcharge amount:** $385.00\n\n**Recommended action:** Request removal.',
    step4: '- Original bill total: $770\n- Total disputable: $385',
  });

  const result = validateFindings({ analysisText, billText });

  assert.equal(result.rawFindingCount, 1);
  assert.equal(result.keptCount, 1);
  assert.equal(result.droppedCount, 0);
  assert.equal(result.validatedTotalDisputable, 385);
  assert.equal(result.findings[0].type, 'duplicate_line_items');
});

// ───────────────────────────────────────────────────────────────────────
// Case 3: Real math error — sum doesn't match stated subtotal → kept
// ───────────────────────────────────────────────────────────────────────
test('real math error (sum != stated subtotal) is kept', () => {
  const analysisText = makeAnalysis({
    step2:
      'Line item sum check: $100.00 + $200.00 + $300.00 = $600.00. Stated subtotal: $700.00. Match? no.',
    step3a:
      '**1. Math Discrepancy**\n\n**What:** Line item sum check: $100.00 + $200.00 + $300.00 = $600.00. Stated subtotal: $700.00. Match? no. The discrepancy is $100.00 in the hospital\'s favor.\n\n**Estimated overcharge amount:** $100.00\n\n**Recommended action:** Request reconciled statement.',
    step4: '- Original bill total: $700\n- Total disputable: $100',
  });

  const result = validateFindings({
    analysisText,
    billText: 'irrelevant for math check',
  });

  assert.equal(result.keptCount, 1);
  assert.equal(result.droppedCount, 0);
  assert.equal(result.validatedTotalDisputable, 100);
  assert.equal(result.findings[0].type, 'math_discrepancy');
});

// ───────────────────────────────────────────────────────────────────────
// Case 4: Phantom math error — numbers actually reconcile → dropped
// ───────────────────────────────────────────────────────────────────────
test('phantom math error (sum DOES match stated) is dropped', () => {
  // The LLM claims a discrepancy that doesn't exist — sum equals stated.
  const analysisText = makeAnalysis({
    step2:
      'Line item sum check: $100.00 + $200.00 + $300.00 = $600.00. Stated subtotal: $600.00. Match? no (LLM hallucinated).',
    step3a:
      '**1. Math Discrepancy**\n\n**What:** Line item sum check: $100.00 + $200.00 + $300.00 = $600.00. Stated subtotal: $600.00. The discrepancy is $50.\n\n**Estimated overcharge amount:** $50.00\n\n**Recommended action:** Request corrected statement.',
    step4: '- Original bill total: $600\n- Total disputable: $50',
  });

  const result = validateFindings({
    analysisText,
    billText: 'irrelevant',
  });

  assert.equal(result.keptCount, 0);
  assert.equal(result.droppedCount, 1);
  assert.equal(result.validatedTotalDisputable, 0);
  assert.match(result.drops[0].validationReason, /no real math error|matches stated/i);
});

// ───────────────────────────────────────────────────────────────────────
// Case 5: Hallucinated CPT not on bill → dropped
// ───────────────────────────────────────────────────────────────────────
test('hallucinated duplicate (CPT only 1x in bill) is dropped', () => {
  const billText = 'Line 3: CPT 80053 $385.00 (only appears once)';

  const analysisText = makeAnalysis({
    step2: 'Line 3: CPT 80053 — $385. ✅ APPEARS FAIR.',
    step3a:
      '**1. Duplicate Comprehensive Metabolic Panel (CPT 80053)**\n\n**What:** CPT 80053 appears to be billed twice (LLM hallucination).\n\n**Estimated overcharge amount:** $385.00\n\n**Recommended action:** Request removal.',
    step4: '- Original bill total: $385\n- Total disputable: $385',
  });

  const result = validateFindings({ analysisText, billText });

  assert.equal(result.keptCount, 0);
  assert.equal(result.droppedCount, 1);
  assert.equal(result.validatedTotalDisputable, 0);
  assert.match(result.drops[0].validationReason, /do not appear ≥2x|do not appear/i);
});

// ───────────────────────────────────────────────────────────────────────
// Case 6: Insurance adjustment is structurally NEVER counted as savings
// ───────────────────────────────────────────────────────────────────────
test('insurance adjustment is never counted as savings', () => {
  // The bill has a large insurance contractual adjustment.
  // The LLM correctly classifies it as ✅ APPEARS FAIR and emits no
  // 🚨 BILLING ERROR. The validator should return $0 — adjustments
  // are NOT savings.
  const billText = bill(
    'Subtotal: $7,960.00',
    'Insurance contractual adjustment: -$4,210.00',
    'Patient responsibility: $3,750.00',
  );

  const analysisText = makeAnalysis({
    step2: 'Insurance adjustment of $4,210 is a contractual write-off, not a billing error. ✅ APPEARS FAIR.',
    step3a: 'No billing errors identified on this bill.',
    step4: '- Original bill total: $7,960\n- Total disputable: $0',
  });

  const result = validateFindings({ analysisText, billText });

  assert.equal(result.keptCount, 0);
  assert.equal(result.validatedTotalDisputable, 0);
});

// ───────────────────────────────────────────────────────────────────────
// Case 7: Real unbundling — both codes on bill → kept
// ───────────────────────────────────────────────────────────────────────
test('real unbundling (cited CPT in bill) is kept', () => {
  const billText = bill(
    'CPT 80053 Comprehensive Metabolic Panel $385',
    'CPT 36415 Venipuncture (blood draw) $45',
  );

  const analysisText = makeAnalysis({
    step2: 'CPT 80053 and CPT 36415 both billed.',
    step3a:
      '**1. NCCI Unbundling (CPT 36415 into 80053)**\n\n**What:** NCCI bundles CPT 36415 (Column 2, venipuncture) into CPT 80053 (Column 1, comprehensive metabolic panel) when both billed in the same encounter.\n\n**Estimated overcharge amount:** $45.00\n\n**Recommended action:** Request removal.',
    step4: '- Total disputable: $45',
  });

  const result = validateFindings({ analysisText, billText });

  assert.equal(result.keptCount, 1);
  assert.equal(result.validatedTotalDisputable, 45);
  assert.equal(result.findings[0].type, 'suspected_unbundling');
});

// ───────────────────────────────────────────────────────────────────────
// Case 8: Multi-finding mix — one real, one phantom → 1 kept, 1 dropped
// ───────────────────────────────────────────────────────────────────────
test('mixed findings: real kept + phantom dropped', () => {
  const billText = bill(
    'Line 3: CPT 80053 $385',
    'Line 4: CPT 80053 $385',
    'Line 5: CPT 71046 $485',
  );

  const analysisText = makeAnalysis({
    step2: 'CPT 80053 appears 2x. CPT 71046 appears 1x. CPT 99999 not present (hallucinated).',
    step3a:
      '**1. Duplicate CPT 80053**\n\n**Estimated overcharge amount:** $385.00\n\n---\n\n**2. Duplicate CPT 99999**\n\n**Estimated overcharge amount:** $485.00',
    step4: '- Total disputable: $870',
  });

  const result = validateFindings({ analysisText, billText });

  assert.equal(result.rawFindingCount, 2);
  assert.equal(result.keptCount, 1);
  assert.equal(result.droppedCount, 1);
  assert.equal(result.validatedTotalDisputable, 385);
});

// ───────────────────────────────────────────────────────────────────────
// Case 9: parseSection3AFindings unit test — extracts correctly
// ───────────────────────────────────────────────────────────────────────
test('parseSection3AFindings extracts amount + CPTs correctly', () => {
  const analysis = makeAnalysis({
    step3a:
      '**1. Duplicate CPT 80053**\n\n**What:** $385.00 charged twice.\n\n**Estimated overcharge amount:** $385.00\n\n---\n\n**2. NCCI Unbundling — J3490 into 99284**\n\n**Estimated overcharge amount:** $120.50',
  });
  const findings = parseSection3AFindings(analysis);
  assert.equal(findings.length, 2);
  assert.equal(findings[0].amount, 385);
  assert.deepEqual(findings[0].cpts, ['80053']);
  assert.equal(findings[1].amount, 120.5);
  // J3490 is hcpcs, 99284 is cpt
  assert.ok(findings[1].cpts.includes('99284'));
  assert.ok(findings[1].hcpcs.includes('J3490'));
});

// ───────────────────────────────────────────────────────────────────────
// Case 10: Image-input fallback — uses STEP 2 as source
// ───────────────────────────────────────────────────────────────────────
test('image-input bill (empty billText) falls back to STEP 2', () => {
  const analysisText = makeAnalysis({
    step2:
      'Line 3: CPT 80053 $385\nLine 4: CPT 80053 $385',
    step3a:
      '**1. Duplicate CPT 80053**\n\n**Estimated overcharge amount:** $385.00',
    step4: '- Total disputable: $385',
  });

  const result = validateFindings({ analysisText, billText: '' });

  assert.equal(result.sourceMode, 'step2_fallback');
  assert.equal(result.keptCount, 1);
});
