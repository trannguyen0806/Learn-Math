const express = require('express');
const { getDb } = require('../db/init');
const authMiddleware = require('../middleware/auth');
const questions = require('../data/questions');

const router = express.Router();

// GET /api/quiz/:grade/mcq?page=1&limit=10
router.get('/:grade/mcq', authMiddleware, (req, res) => {
  const grade = parseInt(req.params.grade);
  if (![6, 7, 8, 9].includes(grade))
    return res.status(400).json({ error: 'Invalid grade' });

  const pool = questions[grade] || [];
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  const slice = pool.slice(start, start + limit);

  // Strip answers before sending to client
  const safe = slice.map(({ id, topic, question, options }) => ({ id, topic, question, options }));
  res.json({ questions: safe, total: pool.length, page, limit });
});

// POST /api/quiz/submit — submit MCQ answer
router.post('/submit', authMiddleware, (req, res) => {
  const { question_id, grade, selected_answer } = req.body;
  const pool = questions[grade] || [];
  const q = pool.find(x => x.id === question_id);
  if (!q) return res.status(404).json({ error: 'Question not found' });

  const isCorrect = selected_answer === q.answer;
  const db = getDb();

  db.prepare(
    'INSERT INTO quiz_attempts (user_id, grade, question_id, question_type, selected_answer, is_correct, score) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(req.user.id, grade, question_id, 'mcq', selected_answer, isCorrect ? 1 : 0, isCorrect ? 1 : 0);

  // Update user points
  if (isCorrect) {
    db.prepare('UPDATE users SET points = points + 10 WHERE id = ?').run(req.user.id);
  }

  let feedback;
  if (isCorrect) {
    const positives = ['Bạn làm tốt lắm! 🌟', 'Xuất sắc! Bạn thật thông minh! 🎉', 'Chính xác hoàn toàn! 🏆', 'Tuyệt vời! Tiếp tục phát huy nhé! ✨'];
    feedback = positives[Math.floor(Math.random() * positives.length)];
  } else {
    feedback = `Chưa đúng rồi! Đáp án đúng là **${q.answer}**. ${q.rationale}`;
  }

  res.json({
    correct: isCorrect,
    correct_answer: q.answer,
    rationale: q.rationale,
    feedback,
    points_earned: isCorrect ? 10 : 0
  });
});

// GET /api/quiz/:grade/progress
router.get('/:grade/progress', authMiddleware, (req, res) => {
  const grade = parseInt(req.params.grade);
  const db = getDb();
  const total = db.prepare(
    'SELECT COUNT(*) as c FROM quiz_attempts WHERE user_id = ? AND grade = ? AND question_type = "mcq"'
  ).get(req.user.id, grade);
  const correct = db.prepare(
    'SELECT COUNT(*) as c FROM quiz_attempts WHERE user_id = ? AND grade = ? AND question_type = "mcq" AND is_correct = 1'
  ).get(req.user.id, grade);

  res.json({
    total_attempted: total.c,
    correct: correct.c,
    accuracy: total.c > 0 ? Math.round((correct.c / total.c) * 100) : 0
  });
});

// POST /api/quiz/essay/submit — essay question submission (mock AI grading)
router.post('/essay/submit', authMiddleware, (req, res) => {
  const { grade, problem, student_answer } = req.body;
  const db = getDb();

  // Mock AI feedback — in production, call Gemini Vision API
  const isCorrect = student_answer && student_answer.trim().length > 20;
  const feedback = isCorrect
    ? 'Bạn làm tốt lắm! 🎉 Lời giải của bạn đầy đủ và rõ ràng. Hãy kiểm tra lại từng bước để đảm bảo không sót trường hợp nào nhé!'
    : 'Chưa đúng rồi! 💪 Hãy xem lại lý thuyết và giải chi tiết từng bước. Bắt đầu bằng cách phân tích đề bài, sau đó áp dụng công thức phù hợp.';

  db.prepare(
    'INSERT INTO quiz_attempts (user_id, grade, question_id, question_type, selected_answer, is_correct, score, ai_feedback) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).run(req.user.id, grade, `essay_${Date.now()}`, 'essay', student_answer, isCorrect ? 1 : 0, isCorrect ? 1 : 0, feedback);

  res.json({ feedback, score: isCorrect ? 10 : 0, correct: isCorrect });
});

module.exports = router;
