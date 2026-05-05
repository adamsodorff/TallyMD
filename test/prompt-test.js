import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';

const SYSTEM_PROMPT = fs.readFileSync('test/audit-prompt.txt', 'utf-8');
const billText = fs.readFileSync(process.argv[2], 'utf-8');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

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

const text = '{' + response.content[0].text;
console.log('--- RAW RESPONSE ---');
console.log(text);
console.log('');
console.log('--- PARSED ---');
try {
  const parsed = JSON.parse(text);
  console.log('Findings:', parsed.findings.length);
  console.log('Total: $' + parsed.total_estimated_dispute_value);
  parsed.findings.forEach(function(f, i) {
    console.log('  [' + (i+1) + '] ' + f.type + ' - $' + f.estimated_impact_usd + ' (' + f.confidence + ')');
    console.log('      ' + f.description);
  });
} catch (e) {
  console.log('JSON PARSE FAILED:', e.message);
}
