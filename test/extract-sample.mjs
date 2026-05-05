import { extractPdfText } from '../server/lib/extract.js';
import fs from 'fs';
const buf = fs.readFileSync('samples/sample-bill.pdf');
const result = await extractPdfText(buf);
console.log(result.text);
