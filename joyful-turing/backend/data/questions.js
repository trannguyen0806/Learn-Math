// MathHub Junior — Sample MCQ Question Bank (40 questions × 4 grades = 160 representative)
// Full production: 400 × 4 = 1600 questions
// Each question: id, grade, topic, question (LaTeX), options [A,B,C,D], answer, rationale

const questions = {
  6: [
    { id: 'q6_001', topic: 'Lũy thừa', question: '2^3 \\cdot 2^4 = ?', options: ['2^7', '2^{12}', '4^7', '2^1'], answer: 'A', rationale: 'Theo quy tắc nhân lũy thừa cùng cơ số: $2^3 \\cdot 2^4 = 2^{3+4} = 2^7 = 128$.' },
    { id: 'q6_002', topic: 'Lũy thừa', question: '5^6 \\div 5^2 = ?', options: ['5^4', '5^3', '5^8', '1^4'], answer: 'A', rationale: 'Chia lũy thừa cùng cơ số: $5^6 \\div 5^2 = 5^{6-2} = 5^4 = 625$.' },
    { id: 'q6_003', topic: 'Lũy thừa', question: '(2^3)^2 = ?', options: ['2^6', '2^5', '4^6', '2^9'], answer: 'A', rationale: 'Lũy thừa của lũy thừa: $(2^3)^2 = 2^{3 \\times 2} = 2^6 = 64$.' },
    { id: 'q6_004', topic: 'Chia hết', question: 'Số nào sau đây chia hết cho cả 2 và 3?', options: ['12', '10', '9', '14'], answer: 'A', rationale: '$12 = 4 \\times 3 = 6 \\times 2$, nên 12 chia hết cho cả 2 và 3.' },
    { id: 'q6_005', topic: 'Chia hết', question: 'Số 126 có chia hết cho 9 không?', options: ['Có, vì 1+2+6=9', 'Không', 'Có, vì chữ số tận cùng là 6', 'Không đủ thông tin'], answer: 'A', rationale: 'Kiểm tra chia hết cho 9: tổng chữ số $1+2+6=9$, mà 9 chia hết cho 9, nên 126 chia hết cho 9.' },
    { id: 'q6_006', topic: 'ƯCLN', question: 'ƯCLN(24, 36) = ?', options: ['12', '6', '8', '72'], answer: 'A', rationale: '$24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2$. ƯCLN = $2^2 \\cdot 3 = 12$.' },
    { id: 'q6_007', topic: 'BCNN', question: 'BCNN(4, 6) = ?', options: ['12', '24', '6', '2'], answer: 'A', rationale: 'BCNN(4,6) = $\\frac{4 \\times 6}{ƯCLN(4,6)} = \\frac{24}{2} = 12$.' },
    { id: 'q6_008', topic: 'Số ước', question: 'Số ước dương của 12 là bao nhiêu?', options: ['6', '4', '5', '8'], answer: 'A', rationale: '$12 = 2^2 \\cdot 3^1 \\Rightarrow d(12) = (2+1)(1+1) = 6$ ước.' },
    { id: 'q6_009', topic: 'Phân số', question: '\\frac{1}{3} + \\frac{1}{4} = ?', options: ['\\frac{7}{12}', '\\frac{2}{7}', '\\frac{1}{7}', '\\frac{5}{12}'], answer: 'A', rationale: '$\\frac{1}{3} + \\frac{1}{4} = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$.' },
    { id: 'q6_010', topic: 'Phân số', question: '25\\% của 80 là bao nhiêu?', options: ['20', '25', '40', '15'], answer: 'A', rationale: '$25\\% \\times 80 = \\frac{25}{100} \\times 80 = 20$.' },
    { id: 'q6_011', topic: 'Dấu ngoặc', question: '-(3 + 5 - 2) = ?', options: ['-6', '6', '-10', '4'], answer: 'A', rationale: '$-(3+5-2) = -3-5+2 = -6$. Dấu trừ đổi tất cả dấu trong ngoặc!' },
    { id: 'q6_012', topic: 'Lũy thừa', question: '10^0 = ?', options: ['1', '0', '10', '100'], answer: 'A', rationale: 'Mọi số (khác 0) mũ 0 đều bằng 1: $10^0 = 1$.' },
    { id: 'q6_013', topic: 'Chia hết', question: 'Số nào sau đây KHÔNG chia hết cho 4?', options: ['10', '12', '16', '8'], answer: 'A', rationale: '$10 \\div 4 = 2$ dư $2$, nên 10 không chia hết cho 4.' },
    { id: 'q6_014', topic: 'Phân số', question: '\\frac{3}{4} \\times \\frac{2}{9} = ?', options: ['\\frac{1}{6}', '\\frac{6}{36}', '\\frac{5}{13}', '\\frac{1}{3}'], answer: 'A', rationale: '$\\frac{3}{4} \\times \\frac{2}{9} = \\frac{6}{36} = \\frac{1}{6}$.' },
    { id: 'q6_015', topic: 'ƯCLN', question: 'Số tự nhiên a chia hết cho 6 và 8. Vậy a nhỏ nhất (a>0) là?', options: ['24', '48', '12', '6'], answer: 'A', rationale: 'BCNN(6,8) = 24. Vậy a nhỏ nhất là 24.' },
    { id: 'q6_016', topic: 'Lũy thừa', question: '3^1 + 3^2 + 3^0 = ?', options: ['13', '9', '12', '6'], answer: 'A', rationale: '$3^1 + 3^2 + 3^0 = 3 + 9 + 1 = 13$.' },
    { id: 'q6_017', topic: 'Phân số', question: 'Rút gọn \\frac{18}{24} = ?', options: ['\\frac{3}{4}', '\\frac{9}{12}', '\\frac{2}{3}', '\\frac{6}{8}'], answer: 'A', rationale: 'ƯCLN(18,24)=6. $\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}$.' },
    { id: 'q6_018', topic: 'Chia hết', question: 'Tổng hai số lẻ là số gì?', options: ['Số chẵn', 'Số lẻ', 'Số nguyên tố', 'Không xác định'], answer: 'A', rationale: 'Số lẻ = 2k+1. Tổng hai số lẻ = $(2a+1)+(2b+1)=2(a+b+1)$ = số chẵn.' },
    { id: 'q6_019', topic: 'Số ước', question: 'Số nguyên tố p có bao nhiêu ước dương?', options: ['2', '1', '3', 'p'], answer: 'A', rationale: 'Số nguyên tố chỉ có đúng 2 ước: 1 và chính nó.' },
    { id: 'q6_020', topic: 'Phân số', question: 'Số học sinh đạt loại giỏi chiếm 40% lớp 40 em. Số học sinh giỏi là?', options: ['16', '14', '20', '18'], answer: 'A', rationale: '$40\\% \\times 40 = \\frac{40}{100} \\times 40 = 16$ học sinh.' }
  ],

  7: [
    { id: 'q7_001', topic: 'Lũy thừa hữu tỉ', question: '\\left(\\frac{2}{3}\\right)^2 \\cdot \\left(\\frac{2}{3}\\right)^3 = ?', options: ['\\left(\\frac{2}{3}\\right)^5', '\\left(\\frac{2}{3}\\right)^6', '\\left(\\frac{4}{9}\\right)^3', '\\left(\\frac{2}{3}\\right)^{-1}'], answer: 'A', rationale: 'Nhân lũy thừa cùng cơ số: $(\\frac{2}{3})^{2+3} = (\\frac{2}{3})^5$.' },
    { id: 'q7_002', topic: 'Lũy thừa âm', question: '2^{-3} = ?', options: ['\\frac{1}{8}', '-8', '-6', '\\frac{1}{6}'], answer: 'A', rationale: '$2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}$.' },
    { id: 'q7_003', topic: 'Tỉ lệ thuận', question: 'y tỉ lệ thuận với x với k=3. Khi x=5, y=?', options: ['15', '5', '\\frac{5}{3}', '8'], answer: 'A', rationale: '$y = kx = 3 \\times 5 = 15$.' },
    { id: 'q7_004', topic: 'Tỉ lệ nghịch', question: 'x và y tỉ lệ nghịch, xy=24. Khi x=6, y=?', options: ['4', '6', '18', '3'], answer: 'A', rationale: '$xy=24 \\Rightarrow y = 24 \\div 6 = 4$.' },
    { id: 'q7_005', topic: 'Dãy tỉ số', question: '\\frac{a}{2} = \\frac{b}{3} và a+b=10. Tìm a?', options: ['4', '6', '2', '5'], answer: 'A', rationale: 'Từ tỉ số: $a = \\frac{2}{2+3} \\times 10 = \\frac{2}{5} \\times 10 = 4$.' },
    { id: 'q7_006', topic: 'Đa thức', question: 'P(x) = x^2 - 3x + 2. Tính P(2)?', options: ['0', '2', '-2', '4'], answer: 'A', rationale: '$P(2) = 4 - 6 + 2 = 0$. Vậy x=2 là nghiệm của P(x).' },
    { id: 'q7_007', topic: 'Nghiệm đa thức', question: 'Q(x) = x + 5. Nghiệm của Q(x) là?', options: ['-5', '5', '0', '-\\frac{1}{5}'], answer: 'A', rationale: '$Q(x)=0 \\Rightarrow x+5=0 \\Rightarrow x=-5$.' },
    { id: 'q7_008', topic: 'Lũy thừa hữu tỉ', question: '(-1)^{100} = ?', options: ['1', '-1', '100', '0'], answer: 'A', rationale: '(-1) lũy thừa bậc chẵn = 1. $(-1)^{100} = 1$.' },
    { id: 'q7_009', topic: 'Tỉ lệ thuận', question: 'Nếu y tỉ lệ thuận x và y=12 khi x=4 thì k=?', options: ['3', '8', '\\frac{1}{3}', '48'], answer: 'A', rationale: '$k = \\frac{y}{x} = \\frac{12}{4} = 3$.' },
    { id: 'q7_010', topic: 'Đa thức', question: 'Bậc của đa thức 5x^3 - 2x^2 + 7 là?', options: ['3', '2', '1', '7'], answer: 'A', rationale: 'Bậc của đa thức là bậc của hạng tử có bậc cao nhất: $5x^3$ có bậc 3.' },
    { id: 'q7_011', topic: 'Dãy tỉ số', question: '\\frac{a}{3}=\\frac{b}{4}=\\frac{c}{5} và a+b+c=36. Tìm b?', options: ['12', '9', '15', '8'], answer: 'A', rationale: '$b = \\frac{4}{3+4+5} \\times 36 = \\frac{4}{12} \\times 36 = 12$.' },
    { id: 'q7_012', topic: 'Lũy thừa âm', question: '10^{-2} = ?', options: ['0.01', '0.1', '-100', '\\frac{1}{20}'], answer: 'A', rationale: '$10^{-2} = \\frac{1}{10^2} = \\frac{1}{100} = 0.01$.' },
    { id: 'q7_013', topic: 'Nghiệm đa thức', question: 'Đa thức nào sau đây có nghiệm x=3?', options: ['x^2-9', 'x^2+9', 'x^2-3', 'x-9'], answer: 'A', rationale: '$x^2-9: 3^2-9=9-9=0$ ✓. Vậy x=3 là nghiệm.' },
    { id: 'q7_014', topic: 'Tỉ lệ nghịch', question: 'Nếu x tăng 2 lần thì y tỉ lệ nghịch sẽ?', options: ['Giảm 2 lần', 'Tăng 2 lần', 'Không đổi', 'Tăng 4 lần'], answer: 'A', rationale: 'Tỉ lệ nghịch: $xy = k$. Nếu x tăng 2 lần thì y phải giảm 2 lần.' },
    { id: 'q7_015', topic: 'Lũy thừa hữu tỉ', question: '\\left(\\frac{1}{2}\\right)^{-2} = ?', options: ['4', '\\frac{1}{4}', '-4', '\\frac{1}{2}'], answer: 'A', rationale: '$(\\frac{1}{2})^{-2} = \\frac{1}{(\\frac{1}{2})^2} = \\frac{1}{\\frac{1}{4}} = 4$.' },
    { id: 'q7_016', topic: 'Đa thức', question: 'Thu gọn: 3x^2 + 2x - x^2 + 5x = ?', options: ['2x^2+7x', '3x^2+7x', '2x^2-7x', '4x^2+5x'], answer: 'A', rationale: 'Nhóm đồng dạng: $(3x^2-x^2)+(2x+5x) = 2x^2+7x$.' },
    { id: 'q7_017', topic: 'Tỉ lệ thuận', question: 'Hai lớp có 80 học sinh theo tỉ lệ 3:5. Lớp nhỏ có bao nhiêu em?', options: ['30', '50', '24', '40'], answer: 'A', rationale: 'Lớp nhỏ: $\\frac{3}{3+5} \\times 80 = \\frac{3}{8} \\times 80 = 30$ em.' },
    { id: 'q7_018', topic: 'Dãy tỉ số', question: 'Từ \\frac{a}{b}=\\frac{3}{5}, tính \\frac{a+b}{b}?', options: ['\\frac{8}{5}', '\\frac{3}{5}', '\\frac{8}{3}', '\\frac{5}{8}'], answer: 'A', rationale: '$\\frac{a+b}{b} = \\frac{a}{b}+1 = \\frac{3}{5}+1 = \\frac{8}{5}$.' },
    { id: 'q7_019', topic: 'Nghiệm đa thức', question: 'P(x) = 2x - 6. Nghiệm của P(x) là?', options: ['3', '-3', '6', '\\frac{1}{3}'], answer: 'A', rationale: '$2x-6=0 \\Rightarrow 2x=6 \\Rightarrow x=3$.' },
    { id: 'q7_020', topic: 'Lũy thừa hữu tỉ', question: 'x^5 \\div x^3 = ? (x \\neq 0)', options: ['x^2', 'x^{15}', '1', 'x^8'], answer: 'A', rationale: '$x^5 \\div x^3 = x^{5-3} = x^2$.' }
  ],

  8: [
    { id: 'q8_001', topic: 'Hằng đẳng thức', question: '(x+3)^2 = ?', options: ['x^2+6x+9', 'x^2+3x+9', 'x^2+9', 'x^2+6x+6'], answer: 'A', rationale: '$(A+B)^2 = A^2+2AB+B^2$: $(x+3)^2 = x^2+2(x)(3)+9 = x^2+6x+9$.' },
    { id: 'q8_002', topic: 'Hằng đẳng thức', question: '(x-4)^2 = ?', options: ['x^2-8x+16', 'x^2-4x+16', 'x^2-16', 'x^2+8x+16'], answer: 'A', rationale: '$(A-B)^2 = A^2-2AB+B^2$: $(x-4)^2=x^2-8x+16$.' },
    { id: 'q8_003', topic: 'Hằng đẳng thức', question: 'x^2-9 = ?', options: ['(x+3)(x-3)', '(x-3)^2', '(x+3)^2', '(x-9)(x+1)'], answer: 'A', rationale: '$A^2-B^2=(A+B)(A-B)$: $x^2-9=(x+3)(x-3)$.' },
    { id: 'q8_004', topic: 'Phương trình', question: '3x - 9 = 0. Nghiệm x = ?', options: ['3', '-3', '9', '\\frac{1}{3}'], answer: 'A', rationale: '$3x=9 \\Rightarrow x=3$.' },
    { id: 'q8_005', topic: 'Bất phương trình', question: '-2x > 6. Nghiệm x < ?', options: ['-3', '3', '-12', '12'], answer: 'A', rationale: '⚠️ Chia hai vế cho -2, đổi chiều: $x < \\frac{6}{-2} = -3$.' },
    { id: 'q8_006', topic: 'Trị tuyệt đối', question: '|x-3|=5. Tập nghiệm là?', options: ['\\{8;-2\\}', '\\{8;2\\}', '\\{-8;2\\}', '\\{5;3\\}'], answer: 'A', rationale: '$x-3=5 \\Rightarrow x=8$ hoặc $x-3=-5 \\Rightarrow x=-2$.' },
    { id: 'q8_007', topic: 'Hằng đẳng thức', question: '(x+2)^3 = ?', options: ['x^3+6x^2+12x+8', 'x^3+2x^2+4x+8', 'x^3+8', 'x^3+3x^2+6x+8'], answer: 'A', rationale: '$(A+B)^3=A^3+3A^2B+3AB^2+B^3$: hệ số $1,3,3,1$. $(x+2)^3=x^3+6x^2+12x+8$.' },
    { id: 'q8_008', topic: 'Phân thức', question: '\\frac{x^2-4}{x-2} = ? \\quad (x \\neq 2)', options: ['x+2', 'x-2', '\\frac{x+2}{1}', 'x^2+2'], answer: 'A', rationale: '$\\frac{x^2-4}{x-2} = \\frac{(x+2)(x-2)}{x-2} = x+2$.' },
    { id: 'q8_009', topic: 'Bất phương trình', question: '2x + 3 > 7. Nghiệm x > ?', options: ['2', '5', '-2', '\\frac{1}{2}'], answer: 'A', rationale: '$2x>4 \\Rightarrow x>2$. (Chia số dương, không đổi chiều.)' },
    { id: 'q8_010', topic: 'Hằng đẳng thức', question: 'x^3 - 8 = ?', options: ['(x-2)(x^2+2x+4)', '(x-2)^3', '(x+2)(x-2)^2', '(x-2)(x+4)^2'], answer: 'A', rationale: '$A^3-B^3=(A-B)(A^2+AB+B^2)$: $x^3-8=(x-2)(x^2+2x+4)$.' },
    { id: 'q8_011', topic: 'Phương trình', question: '\\frac{x}{2} + 3 = 7. Nghiệm x = ?', options: ['8', '4', '20', '10'], answer: 'A', rationale: '$\\frac{x}{2}=4 \\Rightarrow x=8$.' },
    { id: 'q8_012', topic: 'Hằng đẳng thức nâng cao', question: '(a+b+c)^2 bao gồm những hạng tử nào?', options: ['a^2+b^2+c^2+2ab+2bc+2ca', 'a^2+b^2+c^2+ab+bc+ca', 'a^2+b^2+c^2', '(a+b)^2+c^2'], answer: 'A', rationale: '$(A+B+C)^2=A^2+B^2+C^2+2AB+2BC+2CA$. Ba bình phương + ba tích chéo nhân 2.' },
    { id: 'q8_013', topic: 'Trị tuyệt đối', question: '|2x+1|=7. Nghiệm là?', options: ['x=3 \\text{ hoặc } x=-4', 'x=4 \\text{ hoặc } x=-3', 'x=3 \\text{ hoặc } x=4', 'x=-3 \\text{ hoặc } x=-4'], answer: 'A', rationale: '$2x+1=7 \\Rightarrow x=3$ hoặc $2x+1=-7 \\Rightarrow x=-4$.' },
    { id: 'q8_014', topic: 'Hằng đẳng thức', question: 'Phân tích x^2+6x+9 = ?', options: ['(x+3)^2', '(x+6)^2', '(x+3)(x-3)', 'x(x+6)+9'], answer: 'A', rationale: 'Nhận dạng $(A+B)^2=A^2+2AB+B^2$: $x^2+6x+9=(x+3)^2$.' },
    { id: 'q8_015', topic: 'Phương trình', question: '2(x-3) = 4x - 2. Nghiệm x = ?', options: ['-2', '2', '-1', '4'], answer: 'A', rationale: '$2x-6=4x-2 \\Rightarrow -2x=4 \\Rightarrow x=-2$.' },
    { id: 'q8_016', topic: 'Bất phương trình', question: 'Biểu diễn nghiệm 3x-1 \\leq 8 trên trục số?', options: ['x \\leq 3', 'x \\geq 3', 'x < 3', 'x > 3'], answer: 'A', rationale: '$3x \\leq 9 \\Rightarrow x \\leq 3$. (Chia số dương, không đổi chiều.)' },
    { id: 'q8_017', topic: 'Phân thức', question: 'Điều kiện để \\frac{x+1}{x-2} có nghĩa là?', options: ['x \\neq 2', 'x \\neq -1', 'x \\neq 0', 'x > 0'], answer: 'A', rationale: 'Phân thức có nghĩa khi mẫu khác 0: $x-2 \\neq 0 \\Rightarrow x \\neq 2$.' },
    { id: 'q8_018', topic: 'Hằng đẳng thức', question: 'x^3+y^3 = ?', options: ['(x+y)(x^2-xy+y^2)', '(x+y)^3', '(x+y)(x-y)^2', '(x+y)(x^2+y^2)'], answer: 'A', rationale: '$A^3+B^3=(A+B)(A^2-AB+B^2)$: $x^3+y^3=(x+y)(x^2-xy+y^2)$.' },
    { id: 'q8_019', topic: 'Phương trình', question: '\\frac{2x-1}{3} = \\frac{x+2}{2}. Nghiệm x = ?', options: ['8', '-8', '4', '-4'], answer: 'A', rationale: 'Nhân chéo: $2(2x-1)=3(x+2) \\Rightarrow 4x-2=3x+6 \\Rightarrow x=8$.' },
    { id: 'q8_020', topic: 'Trị tuyệt đối', question: '|x|=0. Nghiệm là?', options: ['0', 'Vô nghiệm', '\\pm 1', 'Mọi x'], answer: 'A', rationale: '$|x|=0$ chỉ khi $x=0$. Trị tuyệt đối = 0 duy nhất khi chính nó bằng 0.' }
  ],

  9: [
    { id: 'q9_001', topic: 'Căn thức', question: '\\sqrt{50} = ?', options: ['5\\sqrt{2}', '25\\sqrt{2}', '\\sqrt{25}+\\sqrt{25}', '10\\sqrt{5}'], answer: 'A', rationale: '$\\sqrt{50}=\\sqrt{25 \\cdot 2}=5\\sqrt{2}$.' },
    { id: 'q9_002', topic: 'Căn thức', question: '\\frac{1}{\\sqrt{3}+1} = ?', options: ['\\frac{\\sqrt{3}-1}{2}', '\\frac{\\sqrt{3}+1}{2}', '\\sqrt{3}-1', '\\frac{1}{\\sqrt{3}-1}'], answer: 'A', rationale: 'Liên hợp: $\\frac{1}{\\sqrt{3}+1} \\cdot \\frac{\\sqrt{3}-1}{\\sqrt{3}-1} = \\frac{\\sqrt{3}-1}{3-1} = \\frac{\\sqrt{3}-1}{2}$.' },
    { id: 'q9_003', topic: 'Phương trình bậc hai', question: 'x^2-5x+6=0. Nghiệm là?', options: ['x=2; x=3', 'x=-2; x=-3', 'x=1; x=6', 'x=5; x=6'], answer: 'A', rationale: '$\\Delta=25-24=1 > 0$. $x_{1,2}=\\frac{5\\pm1}{2} \\Rightarrow x_1=3, x_2=2$.' },
    { id: 'q9_004', topic: 'Vieta', question: 'PT bậc 2: x^2-7x+12=0. Tổng và tích nghiệm là?', options: ['7 và 12', '-7 và 12', '7 và -12', '-7 và -12'], answer: 'A', rationale: 'Vieta: $x_1+x_2=-\\frac{b}{a}=-\\frac{-7}{1}=7$ và $x_1 x_2=\\frac{c}{a}=12$.' },
    { id: 'q9_005', topic: 'Hàm bậc nhất', question: 'y=2x+1 song song với đường nào?', options: ['y=2x-3', 'y=3x+1', 'y=-\\frac{1}{2}x+1', 'y=2x+1'], answer: 'A', rationale: 'Song song: cùng hệ số góc $a=2$, khác tung độ gốc. $y=2x-3$ thỏa mãn.' },
    { id: 'q9_006', topic: 'Hàm bậc nhất', question: 'y=3x+2 vuông góc với đường nào?', options: ['y=-\\frac{1}{3}x+5', 'y=3x-2', 'y=\\frac{1}{3}x+1', 'y=-3x+2'], answer: 'A', rationale: 'Vuông góc: $a_1 \\cdot a_2=-1 \\Rightarrow 3 \\cdot a_2=-1 \\Rightarrow a_2=-\\frac{1}{3}$.' },
    { id: 'q9_007', topic: 'Hệ phương trình', question: '\\begin{cases}x+y=5\\\\x-y=1\\end{cases}. Nghiệm (x,y) = ?', options: ['(3;2)', '(2;3)', '(4;1)', '(5;0)'], answer: 'A', rationale: 'Cộng: $2x=6 \\Rightarrow x=3$. Trừ: $2y=4 \\Rightarrow y=2$.' },
    { id: 'q9_008', topic: 'Phương trình bậc hai', question: 'Điều kiện để PT ax^2+bx+c=0 có 2 nghiệm phân biệt?', options: ['\\Delta > 0', '\\Delta = 0', '\\Delta < 0', '\\Delta \\geq 0'], answer: 'A', rationale: 'Hai nghiệm phân biệt $\\Leftrightarrow \\Delta = b^2 - 4ac > 0$.' },
    { id: 'q9_009', topic: 'Căn thức', question: '\\sqrt{a^2} = ? \\quad (a < 0)', options: ['-a', 'a', 'a^2', '|a|'], answer: 'A', rationale: 'Vì $a<0$, $|a|=-a$. $\\sqrt{a^2}=|a|=-a$ (số dương).' },
    { id: 'q9_010', topic: 'AM-GM', question: 'Bất đẳng thức AM-GM: Với a,b>0, \\frac{a+b}{2} \\geq ?', options: ['\\sqrt{ab}', '\\frac{\\sqrt{a}+\\sqrt{b}}{2}', 'ab', '\\frac{ab}{2}'], answer: 'A', rationale: 'AM-GM chuẩn: $\\frac{a+b}{2} \\geq \\sqrt{ab}$. Đẳng thức khi $a=b$.' },
    { id: 'q9_011', topic: 'Phương trình bậc hai', question: '2x^2-3x+1=0. Nhẩm nhanh: a+b+c=?', options: ['0', '1', '-1', '2'], answer: 'A', rationale: '$a+b+c=2-3+1=0 \\Rightarrow x=1$ là nghiệm, nghiệm kia $x_2=\\frac{c}{a}=\\frac{1}{2}$.' },
    { id: 'q9_012', topic: 'Hệ phương trình', question: '\\begin{cases}2x+y=7\\\\x-y=2\\end{cases}. Tìm x?', options: ['3', '1', '5', '-3'], answer: 'A', rationale: 'Cộng 2 PT: $3x=9 \\Rightarrow x=3$. Sau đó $y=7-2(3)=1$.' },
    { id: 'q9_013', topic: 'Vieta', question: 'PT x^2+px+q=0 có nghiệm x_1=2, x_2=3. Giá trị p,q là?', options: ['p=-5, q=6', 'p=5, q=6', 'p=-5, q=-6', 'p=5, q=-6'], answer: 'A', rationale: '$x_1+x_2=5=-p \\Rightarrow p=-5$. $x_1 x_2=6=q$.' },
    { id: 'q9_014', topic: 'Căn thức', question: '\\sqrt{18} + \\sqrt{8} = ?', options: ['5\\sqrt{2}', '\\sqrt{26}', '3\\sqrt{2}+2\\sqrt{2}', '4\\sqrt{2}'], answer: 'A', rationale: '$\\sqrt{18}=3\\sqrt{2}$, $\\sqrt{8}=2\\sqrt{2}$. Tổng: $5\\sqrt{2}$.' },
    { id: 'q9_015', topic: 'Hàm bậc nhất', question: 'Đường thẳng y=ax+b qua O(0,0) và A(2,4). Hệ số góc a=?', options: ['2', '4', '\\frac{1}{2}', '-2'], answer: 'A', rationale: '$a=\\frac{y_A-y_O}{x_A-x_O}=\\frac{4-0}{2-0}=2$.' },
    { id: 'q9_016', topic: 'Phương trình bậc hai', question: 'PT x^2-4=0. Nghiệm là?', options: ['\\pm 2', '2', '-2', '\\pm 4'], answer: 'A', rationale: '$x^2=4 \\Rightarrow x=\\pm2$. (Hoặc: $(x-2)(x+2)=0$.)' },
    { id: 'q9_017', topic: 'Hệ phương trình', question: 'Hệ vô nghiệm khi hai đường thẳng như thế nào?', options: ['Song song', 'Cắt nhau', 'Trùng nhau', 'Vuông góc'], answer: 'A', rationale: 'Hệ vô nghiệm ↔ hai đường thẳng song song (không có điểm chung).' },
    { id: 'q9_018', topic: 'AM-GM', question: 'Cho x>0. Biểu thức x + \\frac{4}{x} đạt giá trị nhỏ nhất khi?', options: ['x=2', 'x=4', 'x=1', 'x=\\frac{1}{2}'], answer: 'A', rationale: 'AM-GM: $x+\\frac{4}{x} \\geq 2\\sqrt{x \\cdot \\frac{4}{x}}=4$. Đẳng thức khi $x=\\frac{4}{x} \\Rightarrow x=2$.' },
    { id: 'q9_019', topic: 'Căn thức', question: '\\sqrt{(x-1)^2} = ?', options: ['|x-1|', 'x-1', '(x-1)', '\\pm(x-1)'], answer: 'A', rationale: '$\\sqrt{(x-1)^2}=|x-1|$. Kết quả luôn không âm!' },
    { id: 'q9_020', topic: 'Phương trình bậc hai', question: 'PT x^2-2x-3=0. Kiểm tra x=3?', options: ['Đúng, là nghiệm', 'Sai, không phải nghiệm', 'Phụ thuộc dấu', 'Cần tính Delta'], answer: 'A', rationale: '$3^2-2(3)-3=9-6-3=0$ ✓. Vậy x=3 là nghiệm.' }
  ]
};

module.exports = questions;
