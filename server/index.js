import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import extractRouter from './routes/extract.js';
import analyzeRouter from './routes/analyze.js';
import checkoutRouter, { webhookHandler } from './routes/checkout.js';
import statsRouter from './routes/stats.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Load .env file if it exists locally; on Railway, env vars come from the platform directly
import fs from 'node:fs';
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
}
console.log('[debug] env check —',
  'ANTHROPIC:', !!process.env.ANTHROPIC_API_KEY,
  'STRIPE:', !!process.env.STRIPE_SECRET_KEY,
  'SUPABASE_URL:', !!process.env.SUPABASE_URL,
  'SUPABASE_SERVICE_KEY:', !!process.env.SUPABASE_SERVICE_KEY,
);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.APP_URL || 'http://localhost:5173' }));

// CRITICAL: Stripe webhook must use raw body parsing for signature verification.
// This MUST be mounted BEFORE express.json().
app.post('/api/webhook/stripe', express.raw({ type: 'application/json' }), webhookHandler);

// Now the global JSON parser for everything else
app.use(express.json());

// Health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'TallyMD API is running',
    hasApiKey: Boolean(process.env.ANTHROPIC_API_KEY),
    hasStripe: Boolean(process.env.STRIPE_SECRET_KEY),
    hasSupabase: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY),
  });
});

app.use('/api', extractRouter);
app.use('/api', analyzeRouter);
app.use('/api', checkoutRouter);
app.use('/api', statsRouter);

// Multer error guard
app.use((err, req, res, next) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File too large. Max 10 MB.' });
  }
  next(err);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  ANTHROPIC_API_KEY not set — /api/analyze runs in DEMO mode.');
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('⚠️  STRIPE_SECRET_KEY not set — /api/checkout returns 503; unlock falls back to instant unlock.');
  } else if (!process.env.STRIPE_WEBHOOK_SECRET) {
    console.warn('⚠️  STRIPE_WEBHOOK_SECRET not set — using verify-on-redirect only (works fine for testing).');
  }
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
    console.warn('⚠️  SUPABASE_URL / SUPABASE_SERVICE_KEY not set — paid state and savings counter will not persist.');
  }
});
