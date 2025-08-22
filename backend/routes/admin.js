const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth')(['admin']); 
const bcrypt = require('bcryptjs');


router.get('/stats', auth, async (req, res) => {
  try {
    const [[usersCount]] = await pool.query('SELECT COUNT(*) as count FROM users');
    const [[storesCount]] = await pool.query('SELECT COUNT(*) as count FROM stores');
    const [[ratingsCount]] = await pool.query('SELECT COUNT(*) as count FROM ratings');
    res.json({ users: usersCount.count, stores: storesCount.count, ratings: ratingsCount.count });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});


router.post('/users', auth, async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Missing' });
    const [exists] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (exists.length) return res.status(400).json({ message: 'Email exists' });
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query('INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)', [name,email,hashed,address || null, role || 'user']);
    res.json({ id: result.insertId, name, email, role: role || 'user' });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});


router.get('/users', auth, async (req, res) => {
  try {
    const { q, role, sortBy='name', dir='asc' } = req.query;
    let sql = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
    const params = [];
    if (q) { sql += ' AND (name LIKE ? OR email LIKE ? OR address LIKE ?)'; params.push('%'+q+'%','%'+q+'%','%'+q+'%'); }
    if (role) { sql += ' AND role = ?'; params.push(role); }
    const allowed = ['name','email','address','role']; if (!allowed.includes(sortBy)) sortBy='name';
    sql += ` ORDER BY ${sortBy} ${dir === 'desc' ? 'DESC' : 'ASC'}`;
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});


router.get('/stores', auth, async (req, res) => {
  try {
    const { q, sortBy='name', dir='asc' } = req.query;
    let sql = `SELECT s.id, s.name, s.email, s.address,
      (SELECT IFNULL(ROUND(AVG(rating),2),0) FROM ratings r WHERE r.store_id = s.id) as rating
      FROM stores s WHERE 1=1`;
    const params = [];
    if (q) { sql += ' AND (s.name LIKE ? OR s.email LIKE ? OR s.address LIKE ?)'; params.push('%'+q+'%','%'+q+'%','%'+q+'%'); }
    const allowed = ['name','email','address','rating']; if (!allowed.includes(sortBy)) sortBy='name';
    sql += ` ORDER BY ${sortBy} ${dir === 'desc' ? 'DESC' : 'ASC'}`;
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});


router.post('/stores', auth, async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;
    const [result] = await pool.query('INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)',[name,email,address,owner_id||null]);
    res.json({ id: result.insertId, name, email, address });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
});

module.exports = router;
