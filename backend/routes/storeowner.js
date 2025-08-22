const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth')(['store_owner']);


router.get('/ratings', auth, async (req, res) => {
  try {
    const ownerId = req.user.id;
    const [stores] = await pool.query('SELECT id,name FROM stores WHERE owner_id = ?', [ownerId]);
    if (!stores.length) return res.json({ stores: [], average: 0 });
    const storeIds = stores.map(s=>s.id);
    const [rows] = await pool.query(`SELECT r.id, r.rating, r.created_at, u.id as user_id, u.name as user_name, r.store_id
      FROM ratings r JOIN users u ON u.id = r.user_id WHERE r.store_id IN (${storeIds.map(()=>'?').join(',')}) ORDER BY r.created_at DESC`, storeIds);
    const [avgRows] = await pool.query(`SELECT store_id, AVG(rating) as avgRating FROM ratings WHERE store_id IN (${storeIds.map(()=>'?').join(',')}) GROUP BY store_id`, storeIds);
    const avgMap = {}; avgRows.forEach(a=>{ avgMap[a.store_id] = Number(a.avgRating.toFixed(2)); });
    res.json({ stores, ratings: rows, averages: avgMap });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
