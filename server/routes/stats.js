import express from 'express';
import * as store from '../lib/store.js';

const router = express.Router();

/**
 * GET /api/stats
 * Returns public savings counter data for landing page display.
 */
router.get('/stats', async (req, res) => {
  const stats = await store.getStats();
  res.json({
    billsAnalyzed: stats.bills_analyzed || 0,
    billsPaid: stats.bills_paid || 0,
    totalSavings: Number(stats.total_savings_dollars) || 0,
  });
});

export default router;
