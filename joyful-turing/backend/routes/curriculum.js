const express = require('express');
const { getDb } = require('../db/init');
const authMiddleware = require('../middleware/auth');
const curriculum = require('../data/curriculum');

const router = express.Router();

// GET /api/curriculum/:grade
router.get('/:grade', authMiddleware, (req, res) => {
  const grade = parseInt(req.params.grade);
  if (![6, 7, 8, 9].includes(grade))
    return res.status(400).json({ error: 'Lớp không hợp lệ (6-9).' });
  const data = curriculum[grade];
  if (!data) return res.status(404).json({ error: 'Nội dung không tồn tại.' });
  res.json(data);
});

// GET /api/curriculum/:grade/topics — list of topic IDs + titles
router.get('/:grade/topics', authMiddleware, (req, res) => {
  const grade = parseInt(req.params.grade);
  const data = curriculum[grade];
  if (!data) return res.status(404).json({ error: 'Not found' });
  res.json(data.topics.map(t => ({ id: t.id, title: t.title, icon: t.icon })));
});

// GET /api/curriculum/:grade/topic/:topicId
router.get('/:grade/topic/:topicId', authMiddleware, (req, res) => {
  const grade = parseInt(req.params.grade);
  const data = curriculum[grade];
  if (!data) return res.status(404).json({ error: 'Not found' });
  const topic = data.topics.find(t => t.id === req.params.topicId);
  if (!topic) return res.status(404).json({ error: 'Topic not found' });
  res.json(topic);
});

module.exports = router;
