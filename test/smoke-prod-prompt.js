// Smoke test for the production prompt (server/lib/prompt.js) against
// the original bill6.txt failure case. Verifies:
//   1. server/lib/prompt.js still parses (the template literal is valid)
//   2. The prompt produces the 5-step markdown format the parsers expect
//   3. server/lib/parseStats.js can extract savings from the output
//   4. The original false positive (contrast/IV admin flagged as a billing
//      error) does NOT appear in Section 3A
//   5. The real findings (duplicate CPT 76700-26, $48 math discrepancy) DO
//      appear

import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import { SYSTEM_PROMPT, buildUserMessage } from '../server/lib/prompt.js';
import { parseStats } from '../server/lib/parseStats.js';

const billPath = process.argv[2] || 'test/bill6.txt';
const billText = fs.readFileSync(billPath, 'utf-8');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const response = await client.messages.create({
  model: 'claude-sonnet-4-5',
  max_tokens: 8000,
  temperature: 0,
  system: SYSTEM_PROMPT,
  messages: [{ role: 'user', content: buildUserMessage(billText) }],
});

const text = response.content[0].text;

console.log('--- RAW MODEL OUTPUT ---\n');
console.log(text);
console.log('\n--- PARSE STATS ---');
const stats = parseStats(text);
console.log(JSON.stringify(stats, null, 2));

console.log('\n--- STRUCTURE CHECKS ---');
const checks = [
  ['contains # STEP 1 header',         text.includes('# STEP 1')],
  ['contains # STEP 2 header',         text.includes('# STEP 2')],
  ['contains # STEP 3 header',         text.includes('# STEP 3')],
  ['contains # STEP 4 header',         text.includes('# STEP 4')],
  ['contains # STEP 5 header',         text.includes('# STEP 5')],
  ['contains "Total disputable: $"',   text.includes('Total disputable: $')],
  ['contains Letter 1 label',          /letter\s*1/i.test(text)],
  ['contains Letter 2 label',          /letter\s*2/i.test(text)],
  ['parseStats extracted savings',     stats.savings_min !== null],
  ['parseStats extracted flag count',  stats.flag_count !== null],
];
for (const [label, pass] of checks) {
  console.log(`  [${pass ? 'OK' : 'FAIL'}] ${label}`);
}

// Bill6-specific behavior checks
if (billPath.endsWith('bill6.txt')) {
  console.log('\n--- BILL6 BEHAVIOR CHECKS ---');
  // Section 3A is the disputable-errors section
  const step3Match = text.match(/#\s*STEP\s*3[\s\S]*?(?=#\s*STEP\s*4|$)/i);
  const step3 = step3Match ? step3Match[0] : '';
  const sec3aMatch = step3.match(/##\s*A\.[\s\S]*?(?=##\s*B\.|##\s*C\.|$)/i);
  const sec3a = sec3aMatch ? sec3aMatch[0] : '';

  const behaviorChecks = [
    ['Section 3A mentions duplicate CPT 76700',
        /76700/.test(sec3a) && /duplicat/i.test(sec3a)],
    ['Section 3A mentions $48 math discrepancy',
        /\$48|48\.00/.test(sec3a) && /(math|subtotal|discrepan|sum)/i.test(sec3a)],
    ['Section 3A does NOT flag contrast (Q9967)',
        !/Q9967/i.test(sec3a)],
    ['Section 3A does NOT flag IV push (96374) as a billing error',
        !/96374/.test(sec3a)],
    ['Total disputable is in expected range ($150-$300)', (() => {
      if (stats.savings_min === null) return false;
      return stats.savings_min >= 150 && stats.savings_min <= 300;
    })()],
  ];
  for (const [label, pass] of behaviorChecks) {
    console.log(`  [${pass ? 'OK' : 'FAIL'}] ${label}`);
  }
}
