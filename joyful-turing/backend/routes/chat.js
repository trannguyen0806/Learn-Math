const express = require('express');
const { getDb } = require('../db/init');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// POST /api/chat/dm — get or create DM room
router.post('/dm', authMiddleware, (req, res) => {
  const { friend_id } = req.body;
  const db = getDb();

  // Check if DM room already exists between these two users
  const existing = db.prepare(`
    SELECT cm1.room_id FROM chat_members cm1
    JOIN chat_members cm2 ON cm1.room_id = cm2.room_id
    JOIN chat_rooms cr ON cr.id = cm1.room_id
    WHERE cm1.user_id = ? AND cm2.user_id = ? AND cr.type = 'dm'
  `).get(req.user.id, friend_id);

  if (existing) return res.json({ room_id: existing.room_id });

  const room = db.prepare("INSERT INTO chat_rooms (type, created_by) VALUES ('dm', ?)").run(req.user.id);
  db.prepare('INSERT INTO chat_members (room_id, user_id) VALUES (?, ?)').run(room.lastInsertRowid, req.user.id);
  db.prepare('INSERT INTO chat_members (room_id, user_id) VALUES (?, ?)').run(room.lastInsertRowid, friend_id);

  res.json({ room_id: room.lastInsertRowid });
});

// POST /api/chat/group — create group room
router.post('/group', authMiddleware, (req, res) => {
  const { name, member_ids } = req.body;
  if (!name || !member_ids || !Array.isArray(member_ids))
    return res.status(400).json({ error: 'Tên nhóm và danh sách thành viên là bắt buộc.' });

  const db = getDb();
  const room = db.prepare("INSERT INTO chat_rooms (name, type, created_by) VALUES (?, 'group', ?)").run(name, req.user.id);
  const rid = room.lastInsertRowid;

  db.prepare('INSERT INTO chat_members (room_id, user_id) VALUES (?, ?)').run(rid, req.user.id);
  for (const mid of member_ids) {
    db.prepare('INSERT OR IGNORE INTO chat_members (room_id, user_id) VALUES (?, ?)').run(rid, mid);
  }

  res.json({ room_id: rid, name });
});

// GET /api/chat/rooms — all rooms for current user
router.get('/rooms', authMiddleware, (req, res) => {
  const db = getDb();
  const rooms = db.prepare(`
    SELECT cr.id, cr.name, cr.type, cr.created_at,
      (SELECT content FROM messages WHERE room_id = cr.id ORDER BY created_at DESC LIMIT 1) as last_message,
      (SELECT created_at FROM messages WHERE room_id = cr.id ORDER BY created_at DESC LIMIT 1) as last_message_at
    FROM chat_rooms cr
    JOIN chat_members cm ON cm.room_id = cr.id
    WHERE cm.user_id = ?
    ORDER BY last_message_at DESC
  `).all(req.user.id);

  // For DM rooms, get the other user's name
  const enriched = rooms.map(room => {
    if (room.type === 'dm') {
      const other = db.prepare(`
        SELECT u.full_name, u.username, u.avatar_color FROM chat_members cm
        JOIN users u ON u.id = cm.user_id
        WHERE cm.room_id = ? AND cm.user_id != ?
      `).get(room.id, req.user.id);
      return { ...room, name: other ? other.full_name : 'Người dùng', avatar_color: other?.avatar_color };
    }
    return room;
  });

  res.json(enriched);
});

// GET /api/chat/rooms/:roomId/messages
router.get('/rooms/:roomId/messages', authMiddleware, (req, res) => {
  const db = getDb();
  const isMember = db.prepare(
    'SELECT 1 FROM chat_members WHERE room_id = ? AND user_id = ?'
  ).get(req.params.roomId, req.user.id);
  if (!isMember) return res.status(403).json({ error: 'Bạn không phải thành viên phòng này.' });

  const messages = db.prepare(`
    SELECT m.id, m.content, m.created_at, u.full_name, u.username, u.avatar_color, m.sender_id
    FROM messages m
    JOIN users u ON u.id = m.sender_id
    WHERE m.room_id = ?
    ORDER BY m.created_at ASC
    LIMIT 100
  `).all(req.params.roomId);

  res.json(messages);
});

// POST /api/chat/rooms/:roomId/messages — send message (REST fallback)
router.post('/rooms/:roomId/messages', authMiddleware, (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) return res.status(400).json({ error: 'Tin nhắn không được trống.' });
  const db = getDb();

  const isMember = db.prepare(
    'SELECT 1 FROM chat_members WHERE room_id = ? AND user_id = ?'
  ).get(req.params.roomId, req.user.id);
  if (!isMember) return res.status(403).json({ error: 'Forbidden' });

  const msg = db.prepare(
    'INSERT INTO messages (room_id, sender_id, content) VALUES (?, ?, ?)'
  ).run(req.params.roomId, req.user.id, content.trim());

  res.json({ id: msg.lastInsertRowid, content: content.trim(), created_at: new Date().toISOString() });
});

module.exports = router;
