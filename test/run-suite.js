import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import path from 'path';

const SYSTEM_PROMPT = fs.readFileSync('test/audit-prompt.txt', 'utf-8');
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Each test specifies what counts as a passing audit.
// expectedTypes lists types that MUST appear; forbiddenTypes lists types that MUST NOT appear.
// totalRange is [min, max] inclusive for total_estimated_dispute_value.
// allowOptionalFinding lets a finding be present OR absent (used for unbundling case).
const tests = [
  { file: '01_clean_office.txt',          name: 'clean office visit',
    expect: { count: 0, totalRange: [0, 0] } },
  { file: '02_clean_lab_panel.txt',       name: 'clean outpatient labs',
    expect: { count: 0, totalRange: [0, 0] } },
  { file: '03_duplicate_xray.txt',        name: 'duplicate x-ray',
    expect: { count: 1, expectedTypes: ['DUPLICATE_LINE_ITEM'], totalRange: [148, 148] } },
  { file: '04_serial_troponins_trap.txt', name: 'serial troponins (trap)',
    expect: { count: 0, totalRange: [0, 0],
              forbiddenTypes: ['DUPLICATE_LINE_ITEM'] } },
  { file: '05_bid_meds_trap.txt',         name: 'BID inpatient meds (trap)',
    expect: { count: 0, totalRange: [0, 0],
              forbiddenTypes: ['DUPLICATE_LINE_ITEM'] } },
  { file: '06_pro_tech_split_trap.txt',   name: 'pro/tech split (trap)',
    expect: { count: 0, totalRange: [0, 0],
              forbiddenTypes: ['DUPLICATE_LINE_ITEM'] } },
  { file: '07_math_error_only.txt',       name: 'math error only',
    expect: { count: 1, expectedTypes: ['MATH_DISCREPANCY'], totalRange: [18, 18] } },
  { file: '08_unbundling_36415.txt',      name: 'NCCI 36415 unbundling',
    expect: { allowedCounts: [0, 1], allowedTypes: ['SUSPECTED_UNBUNDLING'], totalRange: [0, 18] } },
  { file: '09_balance_billing.txt',       name: 'balance billing',
    expect: { count: 1, expectedTypes: ['POSSIBLE_BALANCE_BILLING'], totalRange: [200, 240] } },
  { file: '10_complex_clean.txt',         name: 'complex clean (no findings)',
    expect: { count: 0, totalRange: [0, 0] } },
];

async function runOne(test) {
  const billText = fs.readFileSync(path.join('test/bills', test.file), 'utf-8');
  const response = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 4000,
    temperature: 0,
    system: SYSTEM_PROMPT,
    messages: [
      { role: 'user', content: billText },
      { role: 'assistant', content: '{' },
    ],
  });
  const raw = '{' + response.content[0].text;
  let parsed = null, parseError = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    // Defensive: if the model leaked prose before the JSON, find the start of
    // the actual JSON object (`{"` or `{\n  "`) and try parsing from there.
    const m = raw.match(/\{\s*"summary"/);
    if (m) {
      try { parsed = JSON.parse(raw.slice(m.index)); } catch (e2) { parseError = e2.message; }
    } else {
      parseError = e.message;
    }
  }
  return { test, parsed, parseError, raw };
}

function grade({ test, parsed, parseError }) {
  const failures = [];
  if (parseError) return { pass: false, failures: ['JSON parse: ' + parseError] };
  if (!parsed.findings || !Array.isArray(parsed.findings)) {
    return { pass: false, failures: ['findings missing or not array'] };
  }
  const e = test.expect;
  const count = parsed.findings.length;
  const total = parsed.total_estimated_dispute_value;
  const types = parsed.findings.map(f => f.type);

  if (e.count !== undefined && count !== e.count) {
    failures.push(`expected ${e.count} findings, got ${count}`);
  }
  if (e.allowedCounts && !e.allowedCounts.includes(count)) {
    failures.push(`expected count in [${e.allowedCounts.join(',')}], got ${count}`);
  }
  if (e.totalRange) {
    const [min, max] = e.totalRange;
    if (typeof total !== 'number' || total < min || total > max) {
      failures.push(`expected total $${min}-$${max}, got $${total}`);
    }
  }
  if (e.expectedTypes) {
    for (const t of e.expectedTypes) {
      if (!types.includes(t)) failures.push(`missing required type ${t}`);
    }
  }
  if (e.forbiddenTypes) {
    for (const t of e.forbiddenTypes) {
      if (types.includes(t)) failures.push(`emitted forbidden type ${t}`);
    }
  }
  if (e.allowedTypes) {
    for (const t of types) {
      if (!e.allowedTypes.includes(t)) failures.push(`emitted non-allowed type ${t}`);
    }
  }
  // Check for any out-of-enum types (the four-category constraint)
  const validTypes = ['DUPLICATE_LINE_ITEM', 'MATH_DISCREPANCY', 'SUSPECTED_UNBUNDLING', 'POSSIBLE_BALANCE_BILLING'];
  for (const t of types) {
    if (!validTypes.includes(t)) failures.push(`emitted invalid type ${t}`);
  }
  return { pass: failures.length === 0, failures };
}

const results = await Promise.all(tests.map(runOne));

let passed = 0;
console.log('\n=== TallyMD prompt-v2 test suite ===\n');
for (const r of results) {
  const { pass, failures } = grade(r);
  const status = pass ? 'PASS' : 'FAIL';
  const count = r.parsed ? r.parsed.findings.length : '?';
  const total = r.parsed ? r.parsed.total_estimated_dispute_value : '?';
  console.log(`[${status}] ${r.test.file.padEnd(34)} findings=${count} total=$${total}  (${r.test.name})`);
  if (r.parsed && r.parsed.findings) {
    for (const f of r.parsed.findings) {
      console.log(`         · ${f.type} $${f.estimated_impact_usd} (${f.confidence})`);
    }
  }
  if (!pass) {
    for (const fail of failures) console.log(`         ! ${fail}`);
    if (r.parsed && r.parsed.findings) {
      for (const f of r.parsed.findings) {
        console.log(`         > description: ${f.description}`);
      }
    }
  }
  if (pass) passed++;
}
console.log(`\n${passed}/${results.length} passed.\n`);
