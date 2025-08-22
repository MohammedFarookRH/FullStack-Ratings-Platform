const bcrypt = require('bcryptjs');
const pool = require('./db');

async function create(){
  const name = 'Super Administrator Account 0001';
  const email = 'admin@example.com';
  const password = 'User@1234';
  const address = 'HQ';
  const role = 'admin';

  const hashed = await bcrypt.hash(password, 10);
  const [r] = await pool.query(
    'INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)',
    [name,email,hashed,address,role]
  );
  console.log('Admin created with id', r.insertId);
  process.exit();
}

create().catch(e=>{ console.error(e); process.exit(1); });
