const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth')(); 

router.get('/', auth, async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT s.id, s.name, s.address, s.email,
      (SELECT IFNULL(ROUND(AVG(rating),2),0) FROM ratings r WHERE r.store_id = s.id) as overallRating,
      (SELECT rating FROM ratings rr WHERE rr.store_id = s.id AND rr.user_id = ?) as yourRating
      FROM stores s`, [req.user.id]);
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

router.post('/:id/rate', auth, async (req, res) => {
  try {
    const storeId = req.params.id;
    const userId = req.user.id;
    const { rating } = req.body;
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: 'Rating must be 1-5' });
    try {
      await pool.query('INSERT INTO ratings (user_id,store_id,rating) VALUES (?,?,?)', [userId, storeId, rating]);
    } catch (e) {
      await pool.query('UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?', [rating, userId, storeId]);
    }
    res.json({ message: 'Rating saved' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
