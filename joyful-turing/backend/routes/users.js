const express = require('express');
const { getDb } = require('../db/init');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// GET /api/users/me
router.get('/me', authMiddleware, (req, res) => {
  const db = getDb();
  const user = db.prepare(
    'SELECT id, full_name, username, grade, points, streak, avatar_color, year_of_birth, june_promoted, created_at FROM users WHERE id = ?'
  ).get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// POST /api/users/set-grade — onboarding grade selection
router.post('/set-grade', authMiddleware, (req, res) => {
  const { grade } = req.body;
  if (![6, 7, 8, 9].includes(Number(grade)))
    return res.status(400).json({ error: 'Lớp không hợp lệ (6-9).' });
  const db = getDb();
  db.prepare('UPDATE users SET grade = ? WHERE id = ?').run(Number(grade), req.user.id);
  res.json({ success: true, grade: Number(grade) });
});

// POST /api/users/promote — June grade promotion
router.post('/promote', authMiddleware, (req, res) => {
  const db = getDb();
  const user = db.prepare('SELECT grade, full_name FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });

  if (user.grade >= 9) {
    // Graduation — Grade 9 special message
    return res.json({
      promoted: false,
      graduated: true,
      message: `${user.full_name} chúc bạn đạt được NV1 trường cấp 3! 🎉`
    });
  }

  const newGrade = user.grade + 1;
  db.prepare('UPDATE users SET grade = ?, june_promoted = 1 WHERE id = ?').run(newGrade, req.user.id);

  // Add notification
  db.prepare(
    'INSERT INTO notifications (user_id, type, title, message) VALUES (?, ?, ?, ?)'
  ).run(req.user.id, 'promotion', '🎊 Thăng cấp lớp!', `Chúc mừng! Bạn đã lên Lớp ${newGrade}.`);

  res.json({ promoted: true, new_grade: newGrade });
});

// GET /api/users/search?q=name
router.get('/search', authMiddleware, (req, res) => {
  const q = `%${req.query.q || ''}%`;
  const db = getDb();
  const users = db.prepare(
    'SELECT id, full_name, username, grade, avatar_color FROM users WHERE (full_name LIKE ? OR username LIKE ?) AND id != ? LIMIT 20'
  ).all(q, q, req.user.id);
  res.json(users);
});

// POST /api/users/friend-request
router.post('/friend-request', authMiddleware, (req, res) => {
  const { addressee_id } = req.body;
  const db = getDb();
  try {
    db.prepare(
      'INSERT INTO friendships (requester_id, addressee_id) VALUES (?, ?)'
    ).run(req.user.id, addressee_id);

    db.prepare(
      'INSERT INTO notifications (user_id, type, title, message) VALUES (?, ?, ?, ?)'
    ).run(addressee_id, 'friend_request', '👋 Lời mời kết bạn', 'Bạn có một lời mời kết bạn mới!');

    res.json({ success: true });
  } catch (e) {
    res.status(409).json({ error: 'Đã gửi lời mời trước đó.' });
  }
});

// POST /api/users/accept-friend
router.post('/accept-friend', authMiddleware, (req, res) => {
  const { requester_id } = req.body;
  const db = getDb();
  db.prepare(
    'UPDATE friendships SET status = "accepted" WHERE requester_id = ? AND addressee_id = ?'
  ).run(requester_id, req.user.id);
  res.json({ success: true });
});

// GET /api/users/friends
router.get('/friends', authMiddleware, (req, res) => {
  const db = getDb();
  const friends = db.prepare(`
    SELECT u.id, u.full_name, u.username, u.grade, u.avatar_color
    FROM friendships f
    JOIN users u ON (f.requester_id = u.id OR f.addressee_id = u.id)
    WHERE f.status = 'accepted'
      AND (f.requester_id = ? OR f.addressee_id = ?)
      AND u.id != ?
  `).all(req.user.id, req.user.id, req.user.id);
  res.json(friends);
});

// GET /api/users/friend-requests
router.get('/friend-requests', authMiddleware, (req, res) => {
  const db = getDb();
  const requests = db.prepare(`
    SELECT u.id, u.full_name, u.username, u.avatar_color
    FROM friendships f
    JOIN users u ON f.requester_id = u.id
    WHERE f.addressee_id = ? AND f.status = 'pending'
  `).all(req.user.id);
  res.json(requests);
});

// GET /api/users/notifications
router.get('/notifications', authMiddleware, (req, res) => {
  const db = getDb();
  const notifs = db.prepare(
    'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50'
  ).all(req.user.id);
  res.json(notifs);
});

// POST /api/users/notifications/read
router.post('/notifications/read', authMiddleware, (req, res) => {
  const db = getDb();
  db.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').run(req.user.id);
  res.json({ success: true });
});

// GET /api/users/stats
router.get('/stats', authMiddleware, (req, res) => {
  const db = getDb();
  const totalAttempts = db.prepare(
    'SELECT COUNT(*) as c FROM quiz_attempts WHERE user_id = ?'
  ).get(req.user.id);
  const correct = db.prepare(
    'SELECT COUNT(*) as c FROM quiz_attempts WHERE user_id = ? AND is_correct = 1'
  ).get(req.user.id);
  const byGrade = db.prepare(
    'SELECT grade, COUNT(*) as total, SUM(is_correct) as correct FROM quiz_attempts WHERE user_id = ? GROUP BY grade'
  ).all(req.user.id);
  res.json({ totalAttempts: totalAttempts.c, correct: correct.c, byGrade });
});

module.exports = router;
