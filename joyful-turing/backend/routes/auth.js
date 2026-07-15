const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../db/init');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'mathhub_secret_2025';

// Validate password: exactly 8 chars, all lowercase, at least one digit or special char
function validatePassword(password) {
  if (password.length !== 8) return 'Mật khẩu phải đúng 8 ký tự.';
  if (/[A-Z]/.test(password)) return 'Mật khẩu không được chứa chữ hoa.';
  if (!/[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password))
    return 'Mật khẩu phải có ít nhất 1 chữ số hoặc 1 ký tự đặc biệt.';
  return null;
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { full_name, year_of_birth, username, password } = req.body;
  if (!full_name || !year_of_birth || !username || !password)
    return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin.' });

  const pwError = validatePassword(password);
  if (pwError) return res.status(400).json({ error: pwError });

  const db = getDb();
  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existing) return res.status(409).json({ error: 'Tên đăng nhập đã tồn tại.' });

  const hash = await bcrypt.hash(password, 10);
  const colors = ['#A8D8C0', '#F2C4A0', '#C4B5E8', '#A0C8E8'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  const result = db.prepare(
    'INSERT INTO users (full_name, year_of_birth, username, password_hash, avatar_color) VALUES (?, ?, ?, ?, ?)'
  ).run(full_name, year_of_birth, username, hash, color);

  const token = jwt.sign({ id: result.lastInsertRowid, username }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, user: { id: result.lastInsertRowid, full_name, username, grade: 6 } });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: 'Vui lòng nhập tên đăng nhập và mật khẩu.' });

  const db = getDb();
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) return res.status(401).json({ error: 'Tài khoản không tồn tại.' });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.status(401).json({ error: 'Mật khẩu không đúng.' });

  db.prepare('UPDATE users SET last_login = datetime("now") WHERE id = ?').run(user.id);

  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '30d' });
  res.json({
    token,
    user: {
      id: user.id,
      full_name: user.full_name,
      username: user.username,
      grade: user.grade,
      points: user.points,
      streak: user.streak,
      avatar_color: user.avatar_color,
      year_of_birth: user.year_of_birth
    }
  });
});

module.exports = router;
