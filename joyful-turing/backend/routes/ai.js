const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { getDb } = require('../db/init');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// Keywords that indicate non-algebra content
const NON_ALGEBRA_KEYWORDS = [
  'circle', 'triangle', 'rectangle', 'geometry', 'angle', 'perimeter', 'area', 'volume',
  'hình tròn', 'tam giác', 'hình chữ nhật', 'hình học', 'góc', 'chu vi', 'diện tích', 'thể tích',
  'chemistry', 'physics', 'biology', 'hóa học', 'vật lý', 'sinh học',
  'history', 'lịch sử', 'địa lý', 'geography'
];

function isAlgebraPrompt(text) {
  if (!text) return true; // image uploads are assumed algebraic until proved otherwise
  const lower = text.toLowerCase();
  return !NON_ALGEBRA_KEYWORDS.some(kw => lower.includes(kw));
}

// Generate mock step-by-step solution
function generateMockSolution(prompt) {
  return `## 📐 Phân Tích Bài Toán

**Đề bài:** ${prompt || 'Bài toán từ hình ảnh'}

---

## 🔍 Bước 1: Đọc và Hiểu Đề Bài
Xác định dạng toán và các dữ kiện đã cho.

## 📝 Bước 2: Chọn Phương Pháp Giải
Áp dụng công thức/lý thuyết phù hợp với dạng toán.

## 🧮 Bước 3: Thực Hiện Tính Toán
Biến đổi từng bước theo quy tắc đại số.

## ✅ Bước 4: Kiểm Tra Kết Quả
Thử lại nghiệm vào phương trình gốc để xác nhận.

---

> 💡 **Lưu ý:** Đây là hướng dẫn tổng quát. Để nhận lời giải chi tiết cho bài toán cụ thể của bạn, vui lòng đảm bảo hình ảnh rõ nét và bài toán thuần túy là đại số!

🌟 **Bạn đang học rất chăm chỉ! Tiếp tục phát huy nhé!**`;
}

// POST /api/ai/solve — solve algebra from text or image
router.post('/solve', authMiddleware, upload.single('image'), async (req, res) => {
  const { prompt } = req.body;
  const db = getDb();

  // Check if non-algebra
  if (!isAlgebraPrompt(prompt)) {
    db.prepare(
      'INSERT INTO ai_sessions (user_id, prompt_type, response, is_algebra) VALUES (?, ?, ?, 0)'
    ).run(req.user.id, 'text', 'Blocked: non-algebra');

    return res.json({
      is_algebra: false,
      message: `🚫 **Ngoài phạm vi hỗ trợ!**

Xin chào! Mình là trợ lý Đại Số của **MathHub Junior** 📚

Mình chỉ có thể hỗ trợ các bài toán **Đại Số** (phương trình, bất phương trình, lũy thừa, căn thức, hàm số, v.v.)

Bài bạn hỏi có vẻ thuộc lĩnh vực **Hình Học** hoặc môn học khác. Hãy thử hỏi các thầy cô hoặc tài liệu chuyên biệt cho phần đó nhé! 😊

💡 **Gợi ý:** Hãy chụp ảnh một bài toán đại số và mình sẽ giải chi tiết cho bạn!`
    });
  }

  // Mock AI solution (replace with real Gemini API call in production)
  const solution = generateMockSolution(prompt);

  db.prepare(
    'INSERT INTO ai_sessions (user_id, prompt_type, image_path, response, is_algebra) VALUES (?, ?, ?, ?, 1)'
  ).run(req.user.id, req.file ? 'image' : 'text', req.file ? req.file.path : null, solution);

  res.json({ is_algebra: true, solution });
});

module.exports = router;
