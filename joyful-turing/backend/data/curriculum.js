// MathHub Junior — Curriculum Theory Data
// All equations use KaTeX LaTeX notation

const curriculum = {
  6: {
    title: 'Đại Số Lớp 6',
    color: '#A8D8C0',
    topics: [
      {
        id: 'exp6',
        title: 'Lũy Thừa (Exponents)',
        icon: '⚡',
        rules: [
          {
            title: 'Nhân các lũy thừa cùng cơ số',
            formula: 'a^m \\cdot a^n = a^{m+n}',
            explanation: 'Khi nhân hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và cộng hai số mũ lại với nhau.',
            example: '2^3 \\cdot 2^4 = 2^{3+4} = 2^7 = 128',
            tip: '💡 Nhớ: Chỉ áp dụng khi cùng cơ số!'
          },
          {
            title: 'Chia các lũy thừa cùng cơ số',
            formula: 'a^m \\div a^n = a^{m-n} \\quad (a \\neq 0, m > n)',
            explanation: 'Khi chia hai lũy thừa cùng cơ số, ta giữ nguyên cơ số và lấy số mũ của số bị chia trừ đi số mũ của số chia.',
            example: '5^6 \\div 5^2 = 5^{6-2} = 5^4 = 625',
            tip: '💡 Lưu ý: a ≠ 0 và số mũ phải dương!'
          }
        ]
      },
      {
        id: 'div6',
        title: 'Tính Chất Chia Hết',
        icon: '🔢',
        rules: [
          {
            title: 'Tính chất 1',
            formula: 'a \\mid b \\text{ và } a \\mid c \\Rightarrow a \\mid (b+c)',
            explanation: 'Nếu a chia hết cho b và a chia hết cho c thì a chia hết cho tổng (b+c).',
            example: '6 \\mid 12 \\text{ và } 6 \\mid 18 \\Rightarrow 6 \\mid 30',
            tip: '💡 Áp dụng để kiểm tra tổng/hiệu chia hết!'
          },
          {
            title: 'Tính chất 2',
            formula: 'a \\mid b \\Rightarrow a \\mid kb \\quad (k \\in \\mathbb{Z})',
            explanation: 'Nếu a chia hết cho b thì a chia hết cho mọi bội số nguyên của b.',
            example: '3 \\mid 12 \\Rightarrow 3 \\mid 36 \\text{ (vì } 36 = 3 \\times 12)',
            tip: '💡 Bội số của số chia hết luôn chia hết!'
          }
        ]
      },
      {
        id: 'gcd6',
        title: 'ƯCLN & BCNN',
        icon: '🔗',
        rules: [
          {
            title: 'Quan hệ giữa ƯCLN và BCNN',
            formula: 'BCNN(a,b) = \\frac{a \\times b}{ƯCLN(a,b)}',
            explanation: 'Tích của BCNN và ƯCLN của hai số bằng tích của hai số đó.',
            example: 'ƯCLN(12,8)=4 \\Rightarrow BCNN = \\frac{12 \\times 8}{4} = 24',
            tip: '💡 Công thức vàng để chuyển đổi giữa ƯCLN và BCNN!'
          },
          {
            title: 'Công thức số ước (Nâng cao)',
            formula: 'n = p_1^x \\cdot p_2^y \\cdot p_3^z \\Rightarrow d(n) = (x+1)(y+1)(z+1)',
            explanation: 'Nếu n có dạng tích các lũy thừa nguyên tố thì số ước dương của n tính bằng công thức trên.',
            example: '12 = 2^2 \\cdot 3^1 \\Rightarrow d(12) = (2+1)(1+1) = 6',
            tip: '🌟 Nâng cao: Đây là công thức đếm ước rất mạnh!'
          }
        ]
      },
      {
        id: 'frac6',
        title: 'Phân Số & Quy Tắc Ngoặc',
        icon: '½',
        rules: [
          {
            title: 'Quy tắc dấu ngoặc',
            formula: '-(a + b - c) = -a - b + c',
            explanation: 'Khi bỏ dấu ngoặc có dấu trừ đằng trước, tất cả các dấu bên trong đều đổi ngược lại.',
            example: '-(3 + 5 - 2) = -3 - 5 + 2 = -6',
            tip: '⚠️ Đây là lỗi phổ biến nhất của học sinh lớp 6!'
          },
          {
            title: 'Cộng phân số khác mẫu',
            formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}',
            explanation: 'Quy đồng mẫu số rồi cộng tử số, giữ nguyên mẫu số sau khi quy đồng.',
            example: '\\frac{1}{3} + \\frac{1}{4} = \\frac{4+3}{12} = \\frac{7}{12}',
            tip: '💡 Luôn tối giản kết quả!'
          },
          {
            title: 'Bài toán phân số dạng 1: Tìm số khi biết phần trăm',
            formula: 'x = \\frac{\\text{Giá trị}}{\\text{Phần trăm}} \\times 100',
            explanation: 'Nếu biết m% của x là a thì x = a × 100 ÷ m.',
            example: '25\\% \\text{ của } x = 15 \\Rightarrow x = \\frac{15}{25} \\times 100 = 60',
            tip: '💡 Chia cho % rồi nhân 100!'
          },
          {
            title: 'Bài toán phân số dạng 2: Tìm giá trị phần trăm',
            formula: '\\text{Phần trăm} = \\frac{a}{x} \\times 100\\%',
            explanation: 'Để tìm a chiếm bao nhiêu phần trăm của x, lấy a chia x rồi nhân 100.',
            example: '15 \\text{ chiếm } \\frac{15}{60} \\times 100 = 25\\%',
            tip: '💡 Số nhỏ chia số lớn, nhân 100!'
          }
        ]
      }
    ]
  },

  7: {
    title: 'Đại Số Lớp 7',
    color: '#F2C4A0',
    topics: [
      {
        id: 'exp7',
        title: 'Lũy Thừa Số Hữu Tỉ (Extended)',
        icon: '⚡',
        rules: [
          {
            title: 'Tích lũy thừa số hữu tỉ',
            formula: 'x^m \\cdot x^n = x^{m+n} \\quad (x \\in \\mathbb{Q})',
            explanation: 'Quy tắc nhân lũy thừa mở rộng cho mọi số hữu tỉ.',
            example: '\\left(\\frac{2}{3}\\right)^2 \\cdot \\left(\\frac{2}{3}\\right)^3 = \\left(\\frac{2}{3}\\right)^5',
            tip: '💡 Áp dụng cho cả phân số!'
          },
          {
            title: 'Lũy thừa âm',
            formula: 'x^{-n} = \\frac{1}{x^n} \\quad (x \\neq 0)',
            explanation: 'Lũy thừa với số mũ âm bằng nghịch đảo của lũy thừa với số mũ dương tương ứng.',
            example: '2^{-3} = \\frac{1}{2^3} = \\frac{1}{8}',
            tip: '💡 Số mũ âm = "lật ngược" phân số!'
          }
        ]
      },
      {
        id: 'ratio7',
        title: 'Tỉ Lệ & Dãy Tỉ Số Bằng Nhau',
        icon: '⚖️',
        rules: [
          {
            title: 'Tính chất dãy tỉ số bằng nhau',
            formula: '\\frac{a}{b} = \\frac{c}{d} = \\frac{e}{f} = \\frac{a+c+e}{b+d+f} = \\frac{a-c}{b-d}',
            explanation: 'Trong một dãy tỉ số bằng nhau, tỉ số của tổng các tử số và tổng các mẫu số cũng bằng tỉ số chung đó.',
            example: '\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9} = \\frac{2+4+6}{3+6+9} = \\frac{12}{18} = \\frac{2}{3}',
            tip: '🌟 Tính chất cực mạnh để giải bài toán chia theo tỉ lệ!'
          },
          {
            title: 'Chia theo tỉ lệ',
            formula: '\\frac{a}{m} = \\frac{b}{n} \\Rightarrow a = \\frac{m}{m+n} \\cdot (a+b)',
            explanation: 'Chia tổng theo tỉ lệ m:n, phần thứ nhất chiếm m/(m+n) của tổng.',
            example: '\\text{Chia 100 theo tỉ lệ 2:3: phần 1} = \\frac{2}{5} \\times 100 = 40',
            tip: '💡 Phần trước chia tổng tỉ lệ, nhân tổng số!'
          }
        ]
      },
      {
        id: 'var7',
        title: 'Đại Lượng Tỉ Lệ',
        icon: '📈',
        rules: [
          {
            title: 'Đại lượng tỉ lệ thuận',
            formula: 'y = kx \\quad (k \\neq 0) \\Rightarrow \\frac{y_1}{x_1} = \\frac{y_2}{x_2} = k',
            explanation: 'Hai đại lượng tỉ lệ thuận: khi x tăng k lần thì y tăng k lần.',
            example: 'y = 3x: \\text{ nếu } x=4 \\Rightarrow y=12',
            tip: '💡 Cùng chiều thay đổi — tỉ lệ thuận!'
          },
          {
            title: 'Đại lượng tỉ lệ nghịch',
            formula: 'y = \\frac{k}{x} \\quad (k \\neq 0) \\Rightarrow x_1 y_1 = x_2 y_2 = k',
            explanation: 'Hai đại lượng tỉ lệ nghịch: khi x tăng k lần thì y giảm k lần.',
            example: 'xy = 24: \\text{ nếu } x=6 \\Rightarrow y=4',
            tip: '💡 Ngược chiều thay đổi — tỉ lệ nghịch!'
          }
        ]
      },
      {
        id: 'poly7',
        title: 'Đơn Thức & Đa Thức',
        icon: '🧮',
        rules: [
          {
            title: 'Tính giá trị đa thức',
            formula: 'P(x) = a_n x^n + \\cdots + a_1 x + a_0 \\Rightarrow P(a) = a_n a^n + \\cdots + a_1 a + a_0',
            explanation: 'Để tính giá trị của đa thức tại x=a, thay x bằng a vào biểu thức.',
            example: 'P(x) = x^2 - 3x + 2 \\Rightarrow P(2) = 4 - 6 + 2 = 0',
            tip: '💡 Thay x = a rồi tính từng bước!'
          },
          {
            title: 'Nghiệm của đa thức',
            formula: 'P(a) = 0 \\Leftrightarrow x = a \\text{ là nghiệm của } P(x)',
            explanation: 'Giá trị x=a là nghiệm của đa thức P(x) khi thay vào đa thức cho kết quả bằng 0.',
            example: 'P(x) = x^2 - 5x + 6 \\Rightarrow P(2) = 0, P(3) = 0 \\Rightarrow \\text{nghiệm: } 2, 3',
            tip: '🌟 Thử các giá trị đơn giản trước: 0, 1, -1, 2...'
          }
        ]
      }
    ]
  },

  8: {
    title: 'Đại Số Lớp 8',
    color: '#C4B5E8',
    topics: [
      {
        id: 'identity8',
        title: '7 Hằng Đẳng Thức Đáng Nhớ',
        icon: '🔑',
        rules: [
          { title: 'HĐT 1: Bình phương tổng', formula: '(A+B)^2 = A^2 + 2AB + B^2', explanation: 'Bình phương tổng bằng bình phương hạng thứ nhất cộng hai lần tích hai hạng cộng bình phương hạng thứ hai.', example: '(x+3)^2 = x^2 + 6x + 9', tip: '💡 "Bình phương cộng, giữa dương!"' },
          { title: 'HĐT 2: Bình phương hiệu', formula: '(A-B)^2 = A^2 - 2AB + B^2', explanation: 'Bình phương hiệu bằng bình phương hạng thứ nhất trừ hai lần tích hai hạng cộng bình phương hạng thứ hai.', example: '(x-4)^2 = x^2 - 8x + 16', tip: '💡 "Bình phương trừ, giữa âm!"' },
          { title: 'HĐT 3: Hiệu hai bình phương', formula: 'A^2 - B^2 = (A+B)(A-B)', explanation: 'Hiệu của hai bình phương bằng tích của tổng và hiệu hai số đó.', example: 'x^2 - 9 = (x+3)(x-3)', tip: '⚡ Nhận dạng nhanh: Dạng A² - B²!' },
          { title: 'HĐT 4: Lập phương tổng', formula: '(A+B)^3 = A^3 + 3A^2B + 3AB^2 + B^3', explanation: 'Khai triển lập phương tổng theo tam giác Pascal.', example: '(x+2)^3 = x^3 + 6x^2 + 12x + 8', tip: '💡 Hệ số: 1, 3, 3, 1!' },
          { title: 'HĐT 5: Lập phương hiệu', formula: '(A-B)^3 = A^3 - 3A^2B + 3AB^2 - B^3', explanation: 'Tương tự lập phương tổng nhưng các dấu xen kẽ.', example: '(x-1)^3 = x^3 - 3x^2 + 3x - 1', tip: '💡 Hệ số: 1, -3, 3, -1!' },
          { title: 'HĐT 6: Tổng hai lập phương', formula: 'A^3 + B^3 = (A+B)(A^2 - AB + B^2)', explanation: 'Phân tích tổng hai lập phương thành tích hai nhân tử.', example: 'x^3 + 8 = (x+2)(x^2 - 2x + 4)', tip: '🔑 Nhận dạng: A³ + B³!' },
          { title: 'HĐT 7: Hiệu hai lập phương', formula: 'A^3 - B^3 = (A-B)(A^2 + AB + B^2)', explanation: 'Phân tích hiệu hai lập phương thành tích hai nhân tử.', example: 'x^3 - 27 = (x-3)(x^2 + 3x + 9)', tip: '🔑 Nhận dạng: A³ - B³!' }
        ]
      },
      {
        id: 'adv8',
        title: 'Hằng Đẳng Thức Nâng Cao',
        icon: '🌟',
        rules: [
          {
            title: 'Bình phương tổng 3 hạng',
            formula: '(A+B+C)^2 = A^2+B^2+C^2+2AB+2BC+2CA',
            explanation: 'Khai triển bình phương của tổng 3 hạng tử.',
            example: '(x+y+1)^2 = x^2+y^2+1+2xy+2y+2x',
            tip: '🌟 Nâng cao: 3 bình phương + 3 tích chéo × 2!'
          },
          {
            title: 'Định lý nâng cao',
            formula: 'A^3+B^3+C^3-3ABC = (A+B+C)(A^2+B^2+C^2-AB-BC-CA)',
            explanation: 'Đây là đẳng thức đặc biệt hữu dụng khi A+B+C=0.',
            example: '\\text{Nếu } A+B+C=0 \\Rightarrow A^3+B^3+C^3 = 3ABC',
            tip: '🏆 Hệ quả: A+B+C=0 ⟹ A³+B³+C³=3ABC!'
          }
        ]
      },
      {
        id: 'eq8',
        title: 'Phương Trình & Bất Phương Trình Bậc Nhất',
        icon: '⚖️',
        rules: [
          {
            title: 'Giải phương trình bậc nhất',
            formula: 'ax + b = 0 \\Rightarrow x = -\\frac{b}{a} \\quad (a \\neq 0)',
            explanation: 'Chuyển vế và chia hai vế cho hệ số của ẩn.',
            example: '3x - 6 = 0 \\Rightarrow x = \\frac{6}{3} = 2',
            tip: '💡 Chuyển số về một bên, ẩn về một bên!'
          },
          {
            title: 'Bất phương trình — Cảnh báo quan trọng',
            formula: '\\text{Nếu } a < 0: ax > b \\Rightarrow x < \\frac{b}{a} \\text{ (đổi chiều!)}',
            explanation: 'KHI NHÂN HOẶC CHIA HAI VẾ BẤT PHƯƠNG TRÌNH VỚI SỐ ÂM → PHẢI ĐỔI CHIỀU BẤT ĐẲNG THỨC!',
            example: '-2x > 6 \\Rightarrow x < -3 \\text{ (chiều đổi!)}',
            tip: '⚠️ ĐÂY LÀ BẪY SỐ 1 CỦA LỚP 8! Luôn đổi chiều khi nhân/chia với số âm!'
          }
        ]
      },
      {
        id: 'abs8',
        title: 'Phương Trình Chứa Giá Trị Tuyệt Đối',
        icon: '|x|',
        rules: [
          {
            title: 'Phương trình |A(x)| = B(x)',
            formula: '|A(x)| = B(x) \\Leftrightarrow \\begin{cases} A(x) = B(x) \\\\ A(x) = -B(x) \\end{cases} \\text{ (khi } B(x) \\geq 0)',
            explanation: 'Phương trình trị tuyệt đối tách thành hai trường hợp. Luôn kiểm tra điều kiện B(x) ≥ 0.',
            example: '|x-3| = 5 \\Rightarrow x-3=5 \\Rightarrow x=8 \\text{ hoặc } x-3=-5 \\Rightarrow x=-2',
            tip: '⚠️ Bắt buộc kiểm tra lại nghiệm vào điều kiện!'
          }
        ]
      }
    ]
  },

  9: {
    title: 'Đại Số Lớp 9',
    color: '#A0C8E8',
    topics: [
      {
        id: 'sqrt9',
        title: 'Căn Thức & Căn Bậc Hai',
        icon: '√',
        rules: [
          { title: 'Tính chất căn bậc hai', formula: '\\sqrt{ab} = \\sqrt{a} \\cdot \\sqrt{b} \\quad (a,b \\geq 0)', explanation: 'Căn của tích bằng tích các căn.', example: '\\sqrt{12} = \\sqrt{4 \\cdot 3} = 2\\sqrt{3}', tip: '💡 Tách thừa số chính phương ra ngoài dấu căn!' },
          { title: 'Căn của thương', formula: '\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}} \\quad (b > 0)', explanation: 'Căn của thương bằng thương các căn.', example: '\\sqrt{\\frac{9}{4}} = \\frac{3}{2}', tip: '💡 Đơn giản hóa từng phần!' },
          { title: 'Trục căn thức', formula: '\\frac{1}{\\sqrt{a} + \\sqrt{b}} = \\frac{\\sqrt{a}-\\sqrt{b}}{a-b}', explanation: 'Nhân tử và mẫu với biểu thức liên hợp để trục căn thức ở mẫu.', example: '\\frac{1}{\\sqrt{3}+1} = \\frac{\\sqrt{3}-1}{2}', tip: '⚡ Kỹ thuật liên hợp — rất hay gặp!' }
        ]
      },
      {
        id: 'linear9',
        title: 'Hàm Số Bậc Nhất y = ax + b',
        icon: '📈',
        rules: [
          { title: 'Điều kiện song song', formula: 'y_1 = a_1x+b_1 \\parallel y_2 = a_2x+b_2 \\Leftrightarrow a_1=a_2 \\text{ và } b_1 \\neq b_2', explanation: 'Hai đường thẳng song song khi cùng hệ số góc nhưng khác tung độ gốc.', example: 'y=2x+1 \\parallel y=2x-3 \\text{ (cùng a=2, khác b)}', tip: '💡 Cùng độ dốc = song song!' },
          { title: 'Điều kiện vuông góc', formula: 'y_1 \\perp y_2 \\Leftrightarrow a_1 \\cdot a_2 = -1', explanation: 'Hai đường thẳng vuông góc khi tích hai hệ số góc bằng -1.', example: 'y=2x+1 \\perp y=-\\frac{1}{2}x+3 \\text{ (vì } 2 \\times (-\\frac{1}{2})=-1)', tip: '💡 Hệ số góc nghịch đảo đổi dấu = vuông góc!' }
        ]
      },
      {
        id: 'system9',
        title: 'Hệ Phương Trình Bậc Nhất Hai Ẩn',
        icon: '🔀',
        rules: [
          {
            title: 'Phương pháp thế',
            formula: '\\begin{cases} ax+by=c \\\\ dx+ey=f \\end{cases} \\rightarrow \\text{Từ PT1 biểu diễn x theo y, thế vào PT2}',
            explanation: 'Từ một phương trình biểu diễn một ẩn theo ẩn còn lại, thay vào phương trình kia.',
            example: '\\begin{cases} x+y=5 \\\\ 2x-y=4 \\end{cases} \\Rightarrow x=5-y \\Rightarrow 2(5-y)-y=4 \\Rightarrow y=2, x=3',
            tip: '💡 Chọn phương trình đơn giản nhất để biểu diễn!'
          },
          {
            title: 'Phương pháp cộng đại số',
            formula: '\\text{Nhân các phương trình với hệ số thích hợp sao cho một ẩn bị triệt tiêu}',
            explanation: 'Nhân từng phương trình với số thích hợp rồi cộng/trừ để loại một ẩn.',
            example: '\\begin{cases} 2x+y=7 \\\\ x-y=2 \\end{cases} \\xrightarrow{+} 3x=9 \\Rightarrow x=3, y=1',
            tip: '⚡ Nhanh hơn phương pháp thế khi hệ số đẹp!'
          }
        ]
      },
      {
        id: 'quad9',
        title: 'Phương Trình Bậc Hai & Hàm Số Bậc Hai',
        icon: '📐',
        rules: [
          {
            title: 'Công thức nghiệm (Delta)',
            formula: 'ax^2+bx+c=0 \\Rightarrow \\Delta = b^2-4ac \\Rightarrow x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}',
            explanation: 'Tính Delta trước. Nếu Δ>0: 2 nghiệm phân biệt; Δ=0: nghiệm kép; Δ<0: vô nghiệm.',
            example: 'x^2-5x+6=0 \\Rightarrow \\Delta=1 \\Rightarrow x_1=3, x_2=2',
            tip: '⚡ Đây là công thức nghiệm cơ bản nhất!'
          },
          {
            title: "Công thức nghiệm thu gọn (Delta')",
            formula: "b=2b' \\Rightarrow \\Delta' = b'^2 - ac \\Rightarrow x_{1,2} = \\frac{-b' \\pm \\sqrt{\\Delta'}}{a}",
            explanation: "Khi b chẵn, dùng Delta' để tính nhanh hơn.",
            example: "x^2-6x+8=0: b'=3, \\Delta'=9-8=1 \\Rightarrow x_1=4, x_2=2",
            tip: '💡 Nhanh hơn 30% khi b là số chẵn!'
          },
          {
            title: 'Định lý Vieta',
            formula: 'x_1+x_2 = -\\frac{b}{a} \\quad x_1 \\cdot x_2 = \\frac{c}{a}',
            explanation: 'Quan hệ giữa nghiệm và hệ số phương trình bậc hai — không cần giải để tìm tổng và tích nghiệm.',
            example: 'x^2-5x+6=0 \\Rightarrow x_1+x_2=5, x_1 x_2=6',
            tip: '🌟 Siêu hữu dụng để kiểm tra và giải bài toán ngược!'
          },
          {
            title: 'Đoán nghiệm nhanh (Hệ số nguyên)',
            formula: '\\text{Nếu } a+b+c=0 \\Rightarrow x_1=1, x_2=\\frac{c}{a}',
            explanation: 'Nếu tổng các hệ số bằng 0 thì x=1 luôn là một nghiệm.',
            example: '2x^2-3x+1=0: 2-3+1=0 \\Rightarrow x_1=1, x_2=\\frac{1}{2}',
            tip: '⚡ Mẹo siêu nhanh! Kiểm tra a+b+c trước!'
          }
        ]
      },
      {
        id: 'ineq9',
        title: 'Bất Đẳng Thức Nâng Cao (Mục tiêu top)',
        icon: '🏆',
        rules: [
          {
            title: 'Bất đẳng thức AM-GM (Cauchy)',
            formula: '\\frac{a+b}{2} \\geq \\sqrt{ab} \\quad (a,b \\geq 0)',
            explanation: 'Trung bình cộng luôn lớn hơn hoặc bằng trung bình nhân. Đẳng thức xảy ra khi a=b.',
            example: 'x + \\frac{1}{x} \\geq 2 \\quad (x>0) \\text{ — dấu = khi } x=1',
            tip: '🏆 Dạng tổng quát: \\frac{a_1+...+a_n}{n} \\geq \\sqrt[n]{a_1 \\cdots a_n}'
          },
          {
            title: 'Bất đẳng thức Cauchy-Schwarz (Bunyakovsky)',
            formula: '(a_1^2+a_2^2)(b_1^2+b_2^2) \\geq (a_1b_1+a_2b_2)^2',
            explanation: 'Tích tổng bình phương lớn hơn hoặc bằng bình phương tổng tích. Đẳng thức khi a₁/b₁ = a₂/b₂.',
            example: '(a^2+b^2)(1+1) \\geq (a+b)^2 \\Rightarrow a^2+b^2 \\geq \\frac{(a+b)^2}{2}',
            tip: '🌟 Cực mạnh khi xuất hiện tổng bình phương!'
          },
          {
            title: 'Dạng Engel (Titterington/Sedrakyan)',
            formula: '\\frac{a^2}{x} + \\frac{b^2}{y} \\geq \\frac{(a+b)^2}{x+y} \\quad (x,y>0)',
            explanation: 'Dạng phân thức đặc biệt của Cauchy-Schwarz, cực hữu dụng khi có tổng phân thức cùng dạng.',
            example: '\\frac{1}{a} + \\frac{1}{b} \\geq \\frac{4}{a+b} \\quad (a,b>0)',
            tip: '🏆 Đây là vũ khí tối thượng cho bài thi chọn học sinh giỏi!'
          }
        ]
      }
    ]
  }
};

module.exports = curriculum;
