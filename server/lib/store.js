/**
 * Supabase-backed data layer for TallyMD.
 *
 * Two responsibilities:
 *  1. Track per-analysis paid state (replaces the file-backed store)
 *  2. Maintain global stats counters (powers the public savings counter)
 *
 * Privacy note: We do NOT store bill text, extracted PDF content, or any PII here.
 * Only an analysis ID, payment status, and aggregated savings numbers.
 */

import { createClient } from '@supabase/supabase-js';

let _supabase = null;
function getClient() {
  if (_supabase) return _supabase;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY;
  if (!url || !key) return null;
  _supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return _supabase;
}

export function isConfigured() {
  return Boolean(getClient());
}

export function newId() {
  return [...crypto.getRandomValues(new Uint8Array(9))]
    .map(b => b.toString(36).padStart(2, '0'))
    .join('')
    .slice(0, 12);
}

export async function get(id) {
  const sb = getClient();
  if (!sb) return null;
  const { data, error } = await sb
    .from('analyses')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) {
    console.error('[store.get]', error.message);
    return null;
  }
  return data;
}

export async function create(id, savings = {}) {
  const sb = getClient();
  if (!sb) return null;
  const row = {
    id,
    paid: false,
    savings_min: savings.savings_min ?? null,
    savings_max: savings.savings_max ?? null,
    flag_count: savings.flag_count ?? null,
  };
  const { error } = await sb
    .from('analyses')
    .upsert(row, { onConflict: 'id' });
  if (error) console.error('[store.create]', error.message);
  await incrementStats({ bills_delta: 1 });
  return row;
}

export async function markPaid(id, sessionId) {
  const sb = getClient();
  if (!sb) return null;

  const existing = await get(id);
  if (!existing) {
    await sb.from('analyses').upsert({ id, paid: false }, { onConflict: 'id' });
  }
  const wasAlreadyPaid = existing?.paid === true;

  const { data, error } = await sb
    .from('analyses')
    .update({
      paid: true,
      paid_at: new Date().toISOString(),
      stripe_session: sessionId,
    })
    .eq('id', id)
    .select()
    .maybeSingle();

  if (error) {
    console.error('[store.markPaid]', error.message);
    return null;
  }

  if (!wasAlreadyPaid && data) {
    const min = Number(data.savings_min) || 0;
    const max = Number(data.savings_max) || 0;
    const savings = (min + max) / 2;
    await incrementStats({ paid_delta: 1, savings_delta: savings });
  }

  return data;
}

export async function setSavings(id, { savings_min, savings_max, flag_count }) {
  const sb = getClient();
  if (!sb) return;
  await sb
    .from('analyses')
    .update({
      savings_min: savings_min ?? null,
      savings_max: savings_max ?? null,
      flag_count: flag_count ?? null,
    })
    .eq('id', id);
}

export async function incrementStats({ bills_delta = 0, paid_delta = 0, savings_delta = 0 } = {}) {
  const sb = getClient();
  if (!sb) return;
  const { error } = await sb.rpc('increment_stats', {
    p_bills_delta: bills_delta,
    p_paid_delta: paid_delta,
    p_savings_delta: savings_delta,
  });
  if (error) console.error('[store.incrementStats]', error.message);
}

export async function getStats() {
  const sb = getClient();
  if (!sb) {
    return { bills_analyzed: 0, bills_paid: 0, total_savings_dollars: 0 };
  }
  const { data, error } = await sb
    .from('stats')
    .select('bills_analyzed, bills_paid, total_savings_dollars, updated_at')
    .eq('id', 1)
    .maybeSingle();
  if (error || !data) {
    console.error('[store.getStats]', error?.message);
    return { bills_analyzed: 0, bills_paid: 0, total_savings_dollars: 0 };
  }
  return data;
}
