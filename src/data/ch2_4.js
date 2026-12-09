// Auto-generated from verified Analog Electronics bank (231 questions)
export const CH2_4_QUESTIONS = [
  {
    "id": "2.1",
    "chapter": 2,
    "stem": "Mạch điện dưới đây gọi là mạch:",
    "correct": "Chỉnh lưu cầu một pha",
    "distractors": [
      "Chỉnh lưu một pha nửa chu kỳ",
      "Chỉnh lưu cả chu kỳ ba pha",
      "Chỉnh lưu một pha hình tia"
    ],
    "orderedOptions": [
      {
        "text": "Chỉnh lưu cầu một pha",
        "isCorrect": true
      },
      {
        "text": "Chỉnh lưu một pha nửa chu kỳ",
        "isCorrect": false
      },
      {
        "text": "Chỉnh lưu cả chu kỳ ba pha",
        "isCorrect": false
      },
      {
        "text": "Chỉnh lưu một pha hình tia",
        "isCorrect": false
      }
    ],
    "explanation": "Nguồn xoay chiều một pha qua máy biến áp đưa vào cầu chỉnh lưu gồm 4 điôt $D_1 \\div D_4$, thực hiện chỉnh lưu cả hai nửa chu kỳ và lọc phẳng bằng tụ $C$ trước khi cấp cho tải $R$. Đây là mạch chỉnh lưu cầu một pha.",
    "image": "diagrams/fig_2_1.webp"
  },
  {
    "id": "2.2",
    "chapter": 2,
    "stem": "Mạch điện dưới đây gọi là mạch:",
    "correct": "Chỉnh lưu một pha hình tia",
    "distractors": [
      "Chỉnh lưu cầu một pha",
      "Chỉnh lưu một pha nửa chu kỳ",
      "Chỉnh lưu ba pha hình tia"
    ],
    "orderedOptions": [
      {
        "text": "Chỉnh lưu cầu một pha",
        "isCorrect": false
      },
      {
        "text": "Chỉnh lưu một pha nửa chu kỳ",
        "isCorrect": false
      },
      {
        "text": "Chỉnh lưu một pha hình tia",
        "isCorrect": true
      },
      {
        "text": "Chỉnh lưu ba pha hình tia",
        "isCorrect": false
      }
    ],
    "explanation": "Sơ đồ dùng biến áp thứ cấp có điểm giữa và 2 điôt $D_1, D_2$ mắc chung catốt để chỉnh lưu cả hai nửa chu kỳ cho tải $R$. Đây là mạch chỉnh lưu một pha hình tia (chỉnh lưu toàn sóng dùng biến áp điểm giữa).",
    "image": "diagrams/fig_2_2.webp"
  },
  {
    "id": "2.3",
    "chapter": 2,
    "stem": "Trong sơ đồ hình dưới đây điôt $D_2$ dẫn cùng lúc với:",
    "correct": "$D_3$",
    "distractors": [
      "$D_1$",
      "$D_4$",
      "Tất cả đều sai"
    ],
    "orderedOptions": [
      {
        "text": "$D_1$",
        "isCorrect": false
      },
      {
        "text": "$D_3$",
        "isCorrect": true
      },
      {
        "text": "$D_4$",
        "isCorrect": false
      },
      {
        "text": "Tất cả đều sai",
        "isCorrect": false
      }
    ],
    "explanation": "- Nửa chu kỳ $u > 0$ (đầu trái dương, đầu phải âm): dòng điện đi từ đầu trái $\\to D_1$ (thuận) $\\to$ thanh trên $\\to R \\to$ thanh dưới $\\to D_4$ (thuận) $\\to$ đầu phải, nên $D_1$ dẫn cùng $D_4$.\n  - Nửa chu kỳ $u < 0$ (đầu phải dương, đầu trái âm): dòng điện đi từ đầu phải $\\to D_3$ (thuận) $\\to$ thanh trên $\\to R \\to$ thanh dưới $\\to D_2$ (thuận) $\\to$ đầu trái, nên $D_2$ dẫn cùng lúc với $D_3$.",
    "image": "diagrams/fig_2_3.webp"
  },
  {
    "id": "2.4",
    "chapter": 2,
    "stem": "Mạch chỉnh lưu sẽ làm nhiệm vụ:",
    "correct": "Biến đổi dòng AC thành dòng DC",
    "distractors": [
      "Biến đổi dòng DC thành dòng AC",
      "Thay đổi biên độ của điện áp AC",
      "Biến đổi tần số của điện áp vào"
    ],
    "orderedOptions": [
      {
        "text": "Biến đổi dòng DC thành dòng AC",
        "isCorrect": false
      },
      {
        "text": "Thay đổi biên độ của điện áp AC",
        "isCorrect": false
      },
      {
        "text": "Biến đổi tần số của điện áp vào",
        "isCorrect": false
      },
      {
        "text": "Biến đổi dòng AC thành dòng DC",
        "isCorrect": true
      }
    ],
    "explanation": "Mạch chỉnh lưu (rectifier) dùng tính dẫn điện một chiều của điôt để biến đổi dòng/điện áp xoay chiều (AC) thành dòng/điện áp một chiều (DC)."
  },
  {
    "id": "2.5",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, điện áp trung bình trên tải của mạch chỉnh lưu một pha nửa chu kỳ bằng:",
    "correct": "$U_d \\approx 0,45U_2$",
    "distractors": [
      "$U_d = U_2$",
      "$U_d = 1,1U_2$",
      "$U_d \\approx 0,25U_2$"
    ],
    "orderedOptions": [
      {
        "text": "$U_d = U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_d \\approx 0,45U_2$",
        "isCorrect": true
      },
      {
        "text": "$U_d = 1,1U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_d \\approx 0,25U_2$",
        "isCorrect": false
      }
    ],
    "explanation": "Điôt chỉ dẫn trong nửa chu kỳ dương $[0, \\pi]$ nên điện áp trung bình trên tải thuần trở là:\n  $$U_d = \\frac{1}{2\\pi}\\int_0^\\pi \\sqrt{2}U_2\\sin(\\omega t)\\,d(\\omega t) = \\frac{\\sqrt{2}}{\\pi}U_2 \\approx 0{,}4502\\,U_2 \\approx 0{,}45\\,U_2.$$"
  },
  {
    "id": "2.6",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, điện áp ngược cực đại đặt lên điôt trong mạch chỉnh lưu một pha nửa chu kỳ bằng:",
    "correct": "$U_{im} = \\sqrt{2}U_2$",
    "distractors": [
      "$U_{im} = U_2$",
      "$U_{im} = 0,45U_2$",
      "$U_{im} = 1,25U_2$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{im} = \\sqrt{2}U_2$",
        "isCorrect": true
      },
      {
        "text": "$U_{im} = U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = 0,45U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = 1,25U_2$",
        "isCorrect": false
      }
    ],
    "explanation": "Trong nửa chu kỳ âm ($u_2 < 0$), điôt khóa và điện áp trên tải thuần trở bằng $0$, nên toàn bộ điện áp thứ cấp đặt ngược lên điôt. Trị cực đại bằng biên độ điện áp thứ cấp: $U_{im} = U_{2m} = \\sqrt{2}U_2$."
  },
  {
    "id": "2.7",
    "chapter": 2,
    "stem": "Hệ số đập mạch của điện áp chỉnh lưu trong sơ đồ chỉnh lưu một pha nửa chu kỳ bằng:",
    "correct": "$1,57$",
    "distractors": [
      "$1,27$",
      "$0,67$",
      "$1,75$"
    ],
    "orderedOptions": [
      {
        "text": "$1,27$",
        "isCorrect": false
      },
      {
        "text": "$0,67$",
        "isCorrect": false
      },
      {
        "text": "$1,57$",
        "isCorrect": true
      },
      {
        "text": "$1,75$",
        "isCorrect": false
      }
    ],
    "explanation": "Từ khai triển Furiê của điện áp chỉnh lưu một pha nửa chu kỳ (Câu 2.9):\n  $$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} + \\frac{1}{2}\\sin\\omega t - \\frac{2}{3\\pi}\\cos 2\\omega t - \\dots\\right)$$\n  Hệ số đập mạch theo định nghĩa trong giáo trình (tỉ số giữa biên độ thành phần xoay chiều bậc 1 và thành phần một chiều $U_d$) là:\n  $$K_{\\text{đm}} = \\frac{U_{(1)m}}{U_d} = \\frac{1/2}{1/\\pi} = \\frac{\\pi}{2} \\approx 1{,}5708 \\approx 1{,}57.$$"
  },
  {
    "id": "2.8",
    "chapter": 2,
    "stem": "Trong sơ đồ chỉnh lưu một pha nửa chu kỳ có dòng chỉnh lưu trung bình là $I_d = U_d/R$, dòng hiệu dụng qua cuộn thứ cấp của máy biến áp có giá trị bằng:",
    "correct": "$I_2 = \\frac{\\pi}{2}I_d$",
    "distractors": [
      "$I_2 = I_d$",
      "$I_2 = \\frac{\\pi}{3}I_d$",
      "$I_2 = \\frac{2\\pi}{3}I_d$"
    ],
    "orderedOptions": [
      {
        "text": "$I_2 = \\frac{\\pi}{2}I_d$",
        "isCorrect": true
      },
      {
        "text": "$I_2 = I_d$",
        "isCorrect": false
      },
      {
        "text": "$I_2 = \\frac{\\pi}{3}I_d$",
        "isCorrect": false
      },
      {
        "text": "$I_2 = \\frac{2\\pi}{3}I_d$",
        "isCorrect": false
      }
    ],
    "explanation": "Dòng thứ cấp chỉ tồn tại trong nửa chu kỳ dương: $i_2(\\theta) = I_m\\sin\\theta$ trên $[0, \\pi]$ và bằng $0$ trên $(\\pi, 2\\pi)$.\n  - Giá trị trung bình: $I_d = \\frac{1}{2\\pi}\\int_0^\\pi I_m\\sin\\theta\\,d\\theta = \\frac{I_m}{\\pi} \\Rightarrow I_m = \\pi I_d$.\n  - Giá trị hiệu dụng: $I_2 = \\sqrt{\\frac{1}{2\\pi}\\int_0^\\pi I_m^2\\sin^2\\theta\\,d\\theta} = \\frac{I_m}{2} = \\frac{\\pi}{2}I_d$."
  },
  {
    "id": "2.9",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, phân tích Furiê điện áp trên tải thuần trở của mạch chỉnh lưu một pha nửa chu kỳ có dạng:",
    "correct": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} + \\frac{1}{2}\\sin\\omega t - \\frac{2}{3\\pi}\\cos 2\\omega t - \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
    "distractors": [
      "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{1}{2}\\sin\\omega t - \\frac{2}{3\\pi}\\cos 2\\omega t - \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
      "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} + \\frac{1}{2}\\sin\\omega t + \\frac{2}{3\\pi}\\cos 2\\omega t + \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
      "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{1}{2}\\sin\\omega t + \\frac{2}{3\\pi}\\cos 2\\omega t + \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$"
    ],
    "orderedOptions": [
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} + \\frac{1}{2}\\sin\\omega t - \\frac{2}{3\\pi}\\cos 2\\omega t - \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": true
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{1}{2}\\sin\\omega t - \\frac{2}{3\\pi}\\cos 2\\omega t - \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} + \\frac{1}{2}\\sin\\omega t + \\frac{2}{3\\pi}\\cos 2\\omega t + \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{1}{2}\\sin\\omega t + \\frac{2}{3\\pi}\\cos 2\\omega t + \\frac{2}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      }
    ],
    "explanation": "Khai triển Furiê hàm chỉnh lưu nửa sóng $f(\\theta) = \\sin\\theta$ trên $[0, \\pi]$ và $0$ trên $(\\pi, 2\\pi)$:\n  $$\\frac{a_0}{2} = \\frac{1}{2\\pi}\\int_0^\\pi \\sin\\theta\\,d\\theta = \\frac{1}{\\pi},\\quad b_1 = \\frac{1}{\\pi}\\int_0^\\pi \\sin^2\\theta\\,d\\theta = \\frac{1}{2},$$\n  $$a_{2k} = \\frac{1}{\\pi}\\int_0^\\pi \\sin\\theta\\cos(2k\\theta)\\,d\\theta = -\\frac{2}{\\pi(4k^2-1)}\\quad (k \\ge 1).$$\n  Với $k=1,2$ được hệ số của $\\cos 2\\omega t$ là $-\\frac{2}{3\\pi}$ và $\\cos 4\\omega t$ là $-\\frac{2}{15\\pi}$, khớp duy nhất phương án `a`."
  },
  {
    "id": "2.10",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, điện áp trung bình trên tải của mạch chỉnh lưu một pha hai nửa chu kỳ bằng:",
    "correct": "$U_d \\approx 0,9U_2$",
    "distractors": [
      "$U_d = U_2$",
      "$U_d \\approx 0,45U_2$",
      "$U_d \\approx 1,25U_2$"
    ],
    "orderedOptions": [
      {
        "text": "$U_d = U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_d \\approx 0,45U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_d \\approx 0,9U_2$",
        "isCorrect": true
      },
      {
        "text": "$U_d \\approx 1,25U_2$",
        "isCorrect": false
      }
    ],
    "explanation": "Chỉnh lưu cả hai nửa chu kỳ cho điện áp trung bình gấp đôi mạch nửa chu kỳ:\n  $$U_d = \\frac{1}{\\pi}\\int_0^\\pi \\sqrt{2}U_2\\sin\\theta\\,d\\theta = \\frac{2\\sqrt{2}}{\\pi}U_2 \\approx 0{,}9003\\,U_2 \\approx 0{,}9\\,U_2.$$"
  },
  {
    "id": "2.11",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, điện áp ngược cực đại đặt lên điôt trong mạch chỉnh lưu hình tia một pha bằng:",
    "correct": "$U_{im} = 2\\sqrt{2}U_2$",
    "distractors": [
      "$U_{im} = 2U_2$",
      "$U_{im} = 0,9U_2$",
      "$U_{im} = \\sqrt{2}U_2$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{im} = 2\\sqrt{2}U_2$",
        "isCorrect": true
      },
      {
        "text": "$U_{im} = 2U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = 0,9U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = \\sqrt{2}U_2$",
        "isCorrect": false
      }
    ],
    "explanation": "Trong mạch chỉnh lưu hình tia một pha (mỗi nửa cuộn thứ cấp có điện áp hiệu dụng $U_2$), khi một điôt dẫn thì điện áp ngược cực đại đặt lên điôt khóa bằng tổng biên độ của cả hai nửa cuộn thứ cấp: $U_{im} = 2U_{2m} = 2\\sqrt{2}U_2$."
  },
  {
    "id": "2.12",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, điện áp ngược cực đại đặt lên điôt trong mạch chỉnh lưu cầu một pha bằng:",
    "correct": "$U_{im} = \\sqrt{2}U_2$",
    "distractors": [
      "$U_{im} = 2\\sqrt{2}U_2$",
      "$U_{im} = 0,9U_2$",
      "$U_{im} = 2U_2$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{im} = 2\\sqrt{2}U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = \\sqrt{2}U_2$",
        "isCorrect": true
      },
      {
        "text": "$U_{im} = 0,9U_2$",
        "isCorrect": false
      },
      {
        "text": "$U_{im} = 2U_2$",
        "isCorrect": false
      }
    ],
    "explanation": "Trong chỉnh lưu cầu một pha, mỗi cặp điôt đang khóa chịu điện áp ngược bằng đúng điện áp tức thời của cuộn thứ cấp (khi cặp còn lại dẫn nối tắt tải vào nguồn $u_2$), nên $U_{im} = U_{2m} = \\sqrt{2}U_2$."
  },
  {
    "id": "2.13",
    "chapter": 2,
    "stem": "Hệ số đập mạch của điện áp chỉnh lưu trong sơ đồ chỉnh lưu một pha hai nửa chu kỳ bằng:",
    "correct": "$0,67$",
    "distractors": [
      "$1,27$",
      "$1,57$",
      "$1,75$"
    ],
    "orderedOptions": [
      {
        "text": "$1,27$",
        "isCorrect": false
      },
      {
        "text": "$0,67$",
        "isCorrect": true
      },
      {
        "text": "$1,57$",
        "isCorrect": false
      },
      {
        "text": "$1,75$",
        "isCorrect": false
      }
    ],
    "explanation": "Từ khai triển Furiê của điện áp chỉnh lưu hai nửa chu kỳ (Câu 2.15):\n  $$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t - \\dots\\right)$$\n  Hệ số đập mạch (tỉ số biên độ sóng hài cơ bản bậc $2\\omega$ trên thành phần một chiều $U_d$) là:\n  $$K_{\\text{đm}} = \\frac{4/(3\\pi)}{2/\\pi} = \\frac{2}{3} \\approx 0{,}6667 \\approx 0{,}67.$$"
  },
  {
    "id": "2.14",
    "chapter": 2,
    "stem": "Trong sơ đồ chỉnh lưu hình tia một pha có dòng chỉnh lưu trung bình là $I_d = U_d/R$, dòng hiệu dụng qua cuộn thứ cấp của máy biến áp có giá trị bằng:",
    "correct": "$I_2 = \\frac{\\pi}{4}I_d$",
    "distractors": [
      "$I_2 = I_d$",
      "$I_2 = \\frac{\\pi}{3}I_d$",
      "$I_2 = \\frac{2\\pi}{3}I_d$"
    ],
    "orderedOptions": [
      {
        "text": "$I_2 = \\frac{\\pi}{4}I_d$",
        "isCorrect": true
      },
      {
        "text": "$I_2 = I_d$",
        "isCorrect": false
      },
      {
        "text": "$I_2 = \\frac{\\pi}{3}I_d$",
        "isCorrect": false
      },
      {
        "text": "$I_2 = \\frac{2\\pi}{3}I_d$",
        "isCorrect": false
      }
    ],
    "explanation": "Trên tải thuần trở $R$, dòng chỉnh lưu hai nửa chu kỳ có giá trị trung bình $I_d = \\frac{2I_m}{\\pi} \\Rightarrow I_m = \\frac{\\pi}{2}I_d$. Mỗi nửa cuộn thứ cấp chỉ dẫn dòng trong một nửa chu kỳ ($i_2(\\theta) = I_m\\sin\\theta$ trên $[0,\\pi]$), nên dòng hiệu dụng qua mỗi nửa cuộn thứ cấp là:\n  $$I_2 = \\sqrt{\\frac{1}{2\\pi}\\int_0^\\pi I_m^2\\sin^2\\theta\\,d\\theta} = \\frac{I_m}{2} = \\frac{\\pi}{4}I_d.$$"
  },
  {
    "id": "2.15",
    "chapter": 2,
    "stem": "Với điện áp thứ cấp biến áp là $u_2 = \\sqrt{2}U_2 \\sin\\omega t$, phân tích Furiê điện áp trên tải thuần trở của mạch chỉnh lưu một pha hai nửa chu kỳ có dạng:",
    "correct": "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
    "distractors": [
      "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} + \\frac{4}{3\\pi}\\cos 2\\omega t + \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
      "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} + \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
      "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$"
    ],
    "orderedOptions": [
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": true
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} + \\frac{4}{3\\pi}\\cos 2\\omega t + \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{2}{\\pi} + \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      },
      {
        "text": "$u_d = \\sqrt{2}U_2\\left(\\frac{1}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t \\dots\\right)$",
        "isCorrect": false
      }
    ],
    "explanation": "Khai triển Furiê của hàm chỉnh lưu toàn sóng $|\\sin(\\omega t)|$:\n  $$|\\sin(\\omega t)| = \\frac{2}{\\pi} - \\frac{4}{\\pi}\\sum_{k=1}^{\\infty}\\frac{\\cos(2k\\omega t)}{4k^2-1} = \\frac{2}{\\pi} - \\frac{4}{3\\pi}\\cos 2\\omega t - \\frac{4}{15\\pi}\\cos 4\\omega t - \\dots$$\n  Nhân với $\\sqrt{2}U_2$ cho đúng phương án `a`."
  },
  {
    "id": "2.16",
    "chapter": 2,
    "stem": "Nói về ưu điểm của sơ đồ chỉnh lưu cầu một pha so với chỉnh lưu hình tia (sơ đồ chỉnh lưu biến áp cuộn thứ cấp có điểm giữa), phát biểu nào dưới đây là **sai**?",
    "correct": "Sơ đồ cầu cần ít điôt hơn so với sơ đồ hình tia",
    "distractors": [
      "Có thể mắc thẳng cầu vào lưới điện xoay chiều nếu có sự phù hợp điện áp và không yêu cầu cách ly giữa mạch một chiều và xoay chiều",
      "Điện áp ngược khi giữ cùng trị số điện áp chỉnh lưu $U_d$ nhỏ hơn 2 lần so với sơ đồ dùng biến áp cuộn thứ cấp có điểm giữa",
      "Công suất tính toán của biến áp chỉnh lưu nhỏ hơn đặc trưng cho việc sử dụng biến áp tốt hơn"
    ],
    "orderedOptions": [
      {
        "text": "Có thể mắc thẳng cầu vào lưới điện xoay chiều nếu có sự phù hợp điện áp và không yêu cầu cách ly giữa mạch một chiều và xoay chiều",
        "isCorrect": false
      },
      {
        "text": "Điện áp ngược khi giữ cùng trị số điện áp chỉnh lưu $U_d$ nhỏ hơn 2 lần so với sơ đồ dùng biến áp cuộn thứ cấp có điểm giữa",
        "isCorrect": false
      },
      {
        "text": "Công suất tính toán của biến áp chỉnh lưu nhỏ hơn đặc trưng cho việc sử dụng biến áp tốt hơn",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ cầu cần ít điôt hơn so với sơ đồ hình tia",
        "isCorrect": true
      }
    ],
    "explanation": "Các phát biểu `a`, `b`, `c` đều là ưu điểm đúng của sơ đồ cầu một pha so với hình tia. Phát biểu `d` **sai** vì sơ đồ cầu một pha cần **4 điôt**, nhiều gấp đôi so với sơ đồ hình tia một pha (chỉ cần **2 điôt**)."
  },
  {
    "id": "2.17",
    "chapter": 2,
    "stem": "Cho sơ đồ chỉnh lưu một pha dưới đây với giả thiết máy biến áp MBA và điôt là lý tưởng. Hãy tính trị số trung bình của điện áp ra trên tải $R_{t1}$. Đáp án nào **đúng**?",
    "correct": "$U_{d1} = -45\\text{V}$",
    "distractors": [
      "$U_{d1} = 45\\text{V}$",
      "$U_{d1} = 55\\text{V}$",
      "$U_{d1} = -55\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{d1} = 45\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{d1} = -45\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_{d1} = 55\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{d1} = -55\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện áp hiệu dụng giữa đầu trên cùng của cuộn thứ cấp và đất bằng tổng hai đoạn nối tiếp cùng cực tính: $U_2 = 90 + 10 = 100\\text{ V}$.\n  - $D_1$ là chỉnh lưu nửa chu kỳ có catốt nối nguồn xoay chiều và anốt nối vào đầu tải $u_{d1}$, nên $D_1$ chỉ dẫn trong nửa chu kỳ đầu trên biến áp âm so với đất, tạo điện áp trung bình âm trên $R_{t1}$:\n    $$U_{d1} = -0{,}45\\,U_2 = -0{,}45 \\times 100\\text{ V} = -45\\text{ V}\\quad \\left(\\text{chính xác } -\\frac{\\sqrt{2}\\cdot 100}{\\pi} \\approx -45{,}02\\text{ V}\\right).$$\n\n**Lưu ý giáo trình:** 100` (bỏ sót dấu trừ) cùng mũi tên $u_{d1}, u_{d2}$",
    "image": "diagrams/fig_2_17_19.webp"
  },
  {
    "id": "2.18",
    "chapter": 2,
    "stem": "Cho sơ đồ chỉnh lưu một pha dưới đây với giả thiết máy biến áp MBA và điôt là lý tưởng. Hãy tính trị số trung bình của điện áp ra trên tải $R_{t2}$. Đáp án nào **đúng**?",
    "correct": "$U_{d2} = 9\\text{V}$",
    "distractors": [
      "$U_{d2} = -9\\text{V}$",
      "$U_{d2} = 12\\text{V}$",
      "$U_{d2} = -12\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{d2} = -9\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{d2} = 9\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_{d2} = 12\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{d2} = -12\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- $D_2$ và $D_3$ tạo thành mạch chỉnh lưu hình tia một pha (hai nửa chu kỳ) với mỗi nửa cuộn thứ cấp có điện áp hiệu dụng $U_2' = 10\\text{ V}$ đối xứng qua điểm đất.\n  - Vì catốt chung nối vào $u_{d2}$ và đầu kia của $R_{t2}$ nối đất, dòng điện đi từ $u_{d2}$ qua $R_{t2}$ về đất nên điện áp $u_{d2}$ dương so với đất:\n    $$U_{d2} = +0{,}9\\,U_2' = 0{,}9 \\times 10\\text{ V} = 9\\text{ V}\\quad \\left(\\text{chính xác } \\frac{2\\sqrt{2}\\cdot 10}{\\pi} \\approx 9{,}003\\text{ V}\\right).$$",
    "image": "diagrams/fig_2_17_19.webp"
  },
  {
    "id": "2.19",
    "chapter": 2,
    "stem": "Cho sơ đồ chỉnh lưu một pha dưới đây với giả thiết máy biến áp MBA và điôt là lý tưởng. Hãy tính trị số điện áp ngược cực đại đặt lên các điôt. Đáp án nào **sai**?",
    "correct": "$U_{im2} = \\sqrt{2}\\cdot 10\\text{V}$",
    "distractors": [
      "$U_{im1} = \\sqrt{2}\\cdot 100\\text{V}$",
      "$U_{im2} = U_{im3} = 2\\sqrt{2}\\cdot 10\\text{V}$",
      "$U_{im3} = 2\\sqrt{2}\\cdot 10\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{im1} = \\sqrt{2}\\cdot 100\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{im2} = U_{im3} = 2\\sqrt{2}\\cdot 10\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{im2} = \\sqrt{2}\\cdot 10\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_{im3} = 2\\sqrt{2}\\cdot 10\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- $D_1$ thuộc mạch chỉnh lưu nửa chu kỳ lấy điện áp $U_2 = 90 + 10 = 100\\text{ V}$, nên $U_{im1} = \\sqrt{2}\\cdot 100\\text{ V}$ (`a` đúng).\n  - $D_2, D_3$ thuộc mạch chỉnh lưu hình tia hai nửa chu kỳ với mỗi nửa cuộn thứ cấp $10\\text{ V}$, nên $U_{im2} = U_{im3} = 2\\sqrt{2}\\cdot 10\\text{ V}$ (`b`, `d` đúng).\n  - Phương án `c` viết $U_{im2} = \\sqrt{2}\\cdot 10\\text{ V}$ là **sai**.",
    "image": "diagrams/fig_2_17_19.webp"
  },
  {
    "id": "2.20",
    "chapter": 2,
    "stem": "Cho sơ đồ chỉnh lưu một pha dưới đây với giả thiết máy biến áp MBA và điôt là lý tưởng. Tính trị số trung bình của điện áp và dòng điện trên $R_1$ và $R_2$ khi khóa $K$ đóng. Đáp án nào **sai**?",
    "correct": "$I_{R2} = 1\\text{A}$",
    "distractors": [
      "$U_{d1} = 18\\text{V}$",
      "$I_{R1} = 180\\text{mA}$",
      "$U_{d2} = 45\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{d1} = 18\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{R1} = 180\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{d2} = 45\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{R2} = 1\\text{A}$",
        "isCorrect": true
      }
    ],
    "explanation": "Khi khóa $K$ đóng, $R_1$ nối song song trực tiếp với ngõ ra `CCL1` và $R_2$ nối song song trực tiếp với ngõ ra `CCL2`:\n  - $U_{d1} = 0{,}9 \\times 20\\text{ V} = 18\\text{ V}$ (`a` đúng).\n  - $I_{R1} = \\frac{U_{d1}}{R_1} = \\frac{18}{100} = 0{,}18\\text{ A} = 180\\text{ mA}$ (`b` đúng).\n  - $U_{d2} = 0{,}9 \\times 50\\text{ V} = 45\\text{ V}$ (`c` đúng).\n  - $I_{R2} = \\frac{U_{d2}}{R_2} = \\frac{45}{30} = 1{,}5\\text{ A} \\ne 1\\text{ A}$ $\\Rightarrow$ **`d` sai**.\n\n**Lưu ý giáo trình:** Hình vẽ câu 2.20 in thiếu dấu cực tính `*` trên cuộn thứ cấp `~50V` (ở câu 2.21 có in đủ cả 3 dấu `*`), nhưng không ảnh hưởng đến kết quả vì khi $K$ đóng hai mạch độc lập nhau và đầu ra đã chỉnh lưu một chiều",
    "image": "diagrams/fig_2_20_21.webp"
  },
  {
    "id": "2.21",
    "chapter": 2,
    "stem": "Cho sơ đồ chỉnh lưu một pha dưới đây với giả thiết máy biến áp MBA và điôt là lý tưởng. Tính trị số trung bình của điện áp và dòng điện trên $R_1$ và $R_2$ khi khóa $K$ mở. Đáp án nào **sai**?",
    "correct": "$U_d = U_{d1} + U_{d2} = 83\\text{V}$",
    "distractors": [
      "$U_d = U_{d1} + U_{d2} = 63\\text{V}$",
      "$I_{R1} = 485\\text{mA}$",
      "$I_{R2} = 485\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_d = U_{d1} + U_{d2} = 63\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{R1} = 485\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_d = U_{d1} + U_{d2} = 83\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_{R2} = 485\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Khi khóa $K$ mở, hai bộ chỉnh lưu cầu `CCL1` và `CCL2` mắc nối tiếp cộng điện áp một chiều cấp cho tải nối tiếp $R_1 + R_2$:\n  - $U_{d1} = 0{,}9 \\times 20 = 18\\text{ V}$, $U_{d2} = 0{,}9 \\times 50 = 45\\text{ V}$.\n  - $U_d = U_{d1} + U_{d2} = 18 + 45 = 63\\text{ V}$ (`a` đúng, **`c` ghi $83\\text{ V}$ là sai**).\n  - $I_{R1} = I_{R2} = \\frac{U_d}{R_1+R_2} = \\frac{63}{100+30} = \\frac{63}{130}\\text{ A} \\approx 0{,}4846\\text{ A} \\approx 485\\text{ mA}$ (`b`, `d` đúng).",
    "image": "diagrams/fig_2_20_21.webp"
  },
  {
    "id": "2.22",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận là $0,7\\text{V}$. Tính dòng điện trong mạch. Đáp án nào **đúng**?",
    "correct": "$I_D = 3,32\\,\\text{mA}$",
    "distractors": [
      "$I_D = 0\\,\\text{mA}$",
      "$I_D = 2,32\\,\\text{mA}$",
      "$I_D = 4,42\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_D = 0\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_D = 3,32\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I_D = 2,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_D = 4,42\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $E = 8\\text{ V} > 0{,}7\\text{ V}$ và $D$ phân cực thuận nên $D$ dẫn với $U_D = 0{,}7\\text{ V}$:\n  $$I_D = \\frac{E - U_D}{R} = \\frac{8 - 0{,}7}{2{,}2\\,\\text{k}\\Omega} = \\frac{7{,}3}{2{,}2}\\text{ mA} \\approx 3{,}318\\text{ mA} \\approx 3{,}32\\text{ mA}.$$",
    "image": "diagrams/fig_2_22_23.webp"
  },
  {
    "id": "2.23",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận là $0,7\\text{V}$ tính $U_D$, $U_R$ và $I_R$. Đáp án nào **đúng**?",
    "correct": "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 3,32\\,\\text{mA}$",
    "distractors": [
      "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 4,32\\,\\text{mA}$",
      "$U_D = 0,73\\text{V}$; $U_R = 0,7\\text{V}$; $I_D = 2,32\\,\\text{mA}$",
      "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 1,32\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 4,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_D = 0,73\\text{V}$; $U_R = 0,7\\text{V}$; $I_D = 2,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 1,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_D = 0,7\\text{V}$; $U_R = 7,3\\text{V}$; $I_D = 3,32\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Điôt Si dẫn thuận nên $U_D = 0{,}7\\text{ V}$, $U_R = E - U_D = 8 - 0{,}7 = 7{,}3\\text{ V}$, và dòng điện trong mạch nối tiếp là $I_R = I_D = \\frac{7{,}3}{2{,}2\\,\\text{k}\\Omega} \\approx 3{,}32\\text{ mA}$.\n\n**Lưu ý giáo trình:** Lỗi ký hiệu nhỏ trong sách: đề hỏi `I_R`, nhưng cả 4 phương án đều ghi `I_D` (trong mạch nối tiếp $I_R = I_D$)",
    "image": "diagrams/fig_2_22_23.webp"
  },
  {
    "id": "2.24",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận là $0,7\\text{V}$. Tính $U_D$, $U_R$ và $I_R$. Đáp án nào **đúng**?",
    "correct": "$U_D = 0,5\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0\\,\\text{mA}$",
    "distractors": [
      "$U_D = 0,7\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0\\,\\text{mA}$",
      "$U_D = 0,3\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0,1\\,\\text{mA}$",
      "$U_D = 0,2\\text{V}$; $U_R = 0,3\\text{V}$; $I_D = 0,2\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_D = 0,7\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_D = 0,3\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0,1\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_D = 0,5\\text{V}$; $U_R = 0\\text{V}$; $I_D = 0\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_D = 0,2\\text{V}$; $U_R = 0,3\\text{V}$; $I_D = 0,2\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì điện áp nguồn $+0{,}5\\text{ V}$ nhỏ hơn điện áp mở thuận $0{,}7\\text{ V}$ của điôt Si nên điôt $D$ khóa:\n  $$I_D = I_R = 0\\text{ mA},\\quad U_R = I_R R = 0\\text{ V},\\quad U_D = 0{,}5\\text{ V} - U_R = 0{,}5\\text{ V}.$$\n\n**Lưu ý giáo trình:** Lỗi ký hiệu nhỏ trong sách: đề hỏi `I_R`, nhưng các phương án ghi `I_D` ($I_R = I_D = 0$)",
    "image": "diagrams/fig_2_24.webp"
  },
  {
    "id": "2.25",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$; LED đỏ có điện áp mở thuận bằng $1,8\\text{V}$. Tính $I_D$, $I_R$ và $U_0$. Đáp án nào **đúng**?",
    "correct": "$I_D = 13,97\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
    "distractors": [
      "$I_D = 13,97\\,\\text{mA}$; $I_R = 10,57\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
      "$I_D = 10,57\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
      "$I_D = 13,97\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 8,5\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_D = 13,97\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_D = 13,97\\,\\text{mA}$; $I_R = 10,57\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_D = 10,57\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 9,5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_D = 13,97\\,\\text{mA}$; $I_R = 13,97\\,\\text{mA}$; $U_0 = 8,5\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $12\\text{ V} > 0{,}7 + 1{,}8 = 2{,}5\\text{ V}$, cả điôt Si và LED đỏ đều dẫn thuận:\n  $$U_0 = 12 - 0{,}7 - 1{,}8 = 9{,}5\\text{ V},\\quad I_D = I_R = \\frac{U_0}{R} = \\frac{9{,}5}{680}\\text{ A} \\approx 0{,}01397\\text{ A} = 13{,}97\\text{ mA}.$$",
    "image": "diagrams/fig_2_25.webp"
  },
  {
    "id": "2.26",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$. Tính dòng điện trong mạch. Đáp án nào **đúng**?",
    "correct": "$I = 2,07\\,\\text{mA}$",
    "distractors": [
      "$I = 3,07\\,\\text{mA}$",
      "$I = 3,2\\,\\text{mA}$",
      "$I = 1,5\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I = 3,07\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I = 3,2\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I = 2,07\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I = 1,5\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Hiệu điện thế $E_1 - E_2 = 10 - (-5) = 15\\text{ V} > 0{,}7\\text{ V}$ phân cực thuận cho $D$ dẫn:\n  $$I = \\frac{E_1 - E_2 - U_D}{R_1 + R_2} = \\frac{10 - (-5) - 0{,}7}{4{,}7 + 2{,}2\\,\\text{k}\\Omega} = \\frac{14{,}3}{6{,}9}\\text{ mA} \\approx 2{,}072\\text{ mA} \\approx 2{,}07\\text{ mA}.$$",
    "image": "diagrams/fig_2_26.webp"
  },
  {
    "id": "2.27",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết hai điôt Si có đặc tính giống nhau và có điện áp mở thuận bằng $0,7\\text{V}$. Tính dòng điện $I_1$ trong mạch. Đáp án nào **đúng**?",
    "correct": "$I_1 = 28,18\\,\\text{mA}$",
    "distractors": [
      "$I_1 = 20,18\\,\\text{mA}$",
      "$I_1 = 30,18\\,\\text{mA}$",
      "$I_1 = 25,18\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_1 = 20,18\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_1 = 30,18\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_1 = 25,18\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_1 = 28,18\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Hai điôt $D_1, D_2$ dẫn thuận nên $U_0 = 0{,}7\\text{ V}$:\n  $$I_1 = \\frac{E - U_0}{R} = \\frac{10 - 0{,}7}{330}\\text{ A} = \\frac{9{,}3}{330}\\text{ A} \\approx 0{,}02818\\text{ A} = 28{,}18\\text{ mA}.$$",
    "image": "diagrams/fig_2_27_30.webp"
  },
  {
    "id": "2.28",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết hai điôt Si có đặc tính giống nhau và có điện áp mở thuận bằng $0,7\\text{V}$. Tính dòng điện $I_{D1}$ và $I_{D2}$. Đáp án nào **đúng**?",
    "correct": "$I_{D1} = I_{D2} = 14,09\\,\\text{mA}$",
    "distractors": [
      "$I_{D1} = I_{D2} = 28,18\\,\\text{mA}$",
      "$I_{D1} = 13\\,\\text{mA}$; $I_{D2} = 15,18\\,\\text{mA}$",
      "$I_{D1} = I_{D2} = 10,09\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_{D1} = I_{D2} = 28,18\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D1} = 13\\,\\text{mA}$; $I_{D2} = 15,18\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D1} = I_{D2} = 14,09\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I_{D1} = I_{D2} = 10,09\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì hai điôt Si có đặc tính giống hệt nhau mắc song song, dòng tổng $I_1$ từ Câu 2.27 chia đều qua hai nhánh:\n  $$I_{D1} = I_{D2} = \\frac{I_1}{2} = \\frac{28{,}1818}{2}\\text{ mA} \\approx 14{,}09\\text{ mA}.$$",
    "image": "diagrams/fig_2_27_30.webp"
  },
  {
    "id": "2.29",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết hai điôt Si có đặc tính giống nhau và có điện áp mở thuận bằng $0,7\\text{V}$. Tính điện áp trên điện trở $R$. Đáp án nào **đúng**?",
    "correct": "$U_R = 9,3\\text{V}$",
    "distractors": [
      "$U_R = 8,6\\text{V}$",
      "$U_R = 9,7\\text{V}$",
      "$U_R = 0,7\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_R = 8,6\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_R = 9,3\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_R = 9,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_R = 0,7\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo định luật Kirchhoff II: $U_R = E - U_D = 10 - 0{,}7 = 9{,}3\\text{ V}$.",
    "image": "diagrams/fig_2_27_30.webp"
  },
  {
    "id": "2.30",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết hai điôt Si có đặc tính giống nhau và có điện áp mở thuận bằng $0,7\\text{V}$. Tính điện áp $U_0$. Đáp án nào **đúng**?",
    "correct": "$U_0 = 0,7\\text{V}$",
    "distractors": [
      "$U_0 = 1,4\\text{V}$",
      "$U_0 = 0,35\\text{V}$",
      "$U_0 = 1,7\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_0 = 1,4\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_0 = 0,35\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_0 = 1,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_0 = 0,7\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Đầu ra $U_0$ mắc song song trực tiếp với hai điôt Si $D_1, D_2$ đang dẫn thuận nên $U_0 = U_D = 0{,}7\\text{ V}$.",
    "image": "diagrams/fig_2_27_30.webp"
  },
  {
    "id": "2.31",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$; LED xanh có điện áp mở thuận bằng $2,2\\text{V}$. Tính điện áp $U_0$. Đáp án nào **đúng**?",
    "correct": "$U_0 = 11,3\\text{V}$",
    "distractors": [
      "$U_0 = 9,8\\text{V}$",
      "$U_0 = 11,7\\text{V}$",
      "$U_0 = 10,3\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_0 = 9,8\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_0 = 11,3\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_0 = 11,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_0 = 10,3\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Trên hai nhánh mắc song song, điôt Si có ngưỡng mở thấp hơn ($0{,}7\\text{ V} < 2{,}2\\text{ V}$) sẽ dẫn trước và ghim điện áp trên cả hai nhánh song song ở mức $0{,}7\\text{ V}$. Vì $0{,}7\\text{ V} < 2{,}2\\text{ V}$, LED xanh không đủ áp mở nên tắt. Do đó:\n  $$U_0 = 12 - 0{,}7 = 11{,}3\\text{ V}.$$",
    "image": "diagrams/fig_2_31_32.webp"
  },
  {
    "id": "2.32",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$; LED xanh có điện áp mở thuận bằng $2,2\\text{V}$. Tính điện áp dòng qua điện trở $2,2\\,\\text{k}\\Omega$. Đáp án nào **đúng**?",
    "correct": "$5,136\\,\\text{mA}$",
    "distractors": [
      "$4,136\\,\\text{mA}$",
      "$6,136\\,\\text{mA}$",
      "$12,56\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$5,136\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$4,136\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$6,136\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$12,56\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Từ Câu 2.31 có $U_0 = 11{,}3\\text{ V}$, dòng điện qua điện trở $R = 2{,}2\\,\\text{k}\\Omega$ là:\n  $$I_R = \\frac{U_0}{R} = \\frac{11{,}3}{2{,}2\\,\\text{k}\\Omega} \\approx 5{,}1364\\text{ mA} \\approx 5{,}136\\text{ mA}.$$\n\n**Lưu ý giáo trình:** Lỗi in câu hỏi: `\"Tính điện áp dòng qua điện trở 2,2kOm\"` bị dư hai chữ `\"điện áp\"` trước chữ `\"dòng\"` (thực chất hỏi dòng điện qua $R$ vì cả 4 đáp án đều có đơn vị `mA`)",
    "image": "diagrams/fig_2_31_32.webp"
  },
  {
    "id": "2.33",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$. Tính dòng qua điện trở $3,3\\,\\text{k}\\Omega$. Đáp án nào **đúng**?",
    "correct": "$0,212\\,\\text{mA}$",
    "distractors": [
      "$1,212\\,\\text{mA}$",
      "$0,312\\,\\text{mA}$",
      "$0,412\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$1,212\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$0,312\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$0,412\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$0,212\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Nguồn $E = 30\\text{ V}$ phân cực thuận cả $D_1$ và $D_2$. Do $R_1$ mắc song song trực tiếp với $D_2$ đang dẫn thuận nên điện áp trên $R_1$ bị ghim bằng $U_{D2} = 0{,}7\\text{ V}$. Dòng qua $R_1 = 3{,}3\\,\\text{k}\\Omega$:\n  $$I_1 = \\frac{U_{D2}}{R_1} = \\frac{0{,}7}{3{,}3\\,\\text{k}\\Omega} \\approx 0{,}2121\\text{ mA} \\approx 0{,}212\\text{ mA}.$$\n  *(Kiểm tra: $I_2 = \\frac{30 - 1{,}4}{5{,}6\\,\\text{k}\\Omega} \\approx 5{,}11\\text{ mA} > I_1 \\Rightarrow I_{D2} = I_2 - I_1 > 0$, xác nhận $D_2$ thực sự dẫn.)*",
    "image": "diagrams/fig_2_33_34.webp"
  },
  {
    "id": "2.34",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau, biết điôt Si có điện áp mở thuận bằng $0,7\\text{V}$. Tính dòng qua điện trở $5,6\\,\\text{k}\\Omega$. Đáp án nào **đúng**? *(Lưu ý: sơ đồ gốc in nhầm $E = 30\\,\\text{V}$ từ câu 2.33, tính theo nguồn chuẩn $E = 20\\,\\text{V}$)*",
    "correct": "$3,32\\,\\text{mA}$",
    "distractors": [
      "$1,32\\,\\text{mA}$",
      "$2,32\\,\\text{mA}$",
      "$4,32\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$1,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$2,32\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$3,32\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$4,32\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Cả $D_1$ và $D_2$ đều dẫn thuận nên tổng sụt áp qua hai điôt là $U_{D1} + U_{D2} = 0{,}7 + 0{,}7 = 1{,}4\\text{ V}$.\n  - Với trị số $E = 30\\text{ V}$ in rõ trên hình vẽ:\n    $$I_2 = \\frac{E - U_{D1} - U_{D2}}{R_2} = \\frac{30 - 1{,}4}{5{,}6\\,\\text{k}\\Omega} = \\frac{28{,}6}{5{,}6}\\text{ mA} \\approx 5{,}107\\text{ mA} \\approx 5{,}11\\text{ mA}.$$\n    Giá trị $5{,}11\\text{ mA}$ không trùng với bất kỳ phương án nào (`1,32 mA`, `2,32 mA`, `3,32 mA`, `4,32 mA`).\n  - Kiểm tra ngược từ các đáp án cho thấy với $E = 20\\text{ V}$:\n    $$I_2 = \\frac{20 - 1{,}4}{5{,}6\\,\\text{k}\\Omega} = \\frac{18{,}6}{5{,}6}\\text{ mA} \\approx 3{,}321\\text{ mA} \\approx 3{,}32\\text{ mA}\\quad (\\text{khớp phương án } c).$$\n\n**Lưu ý giáo trình:** **Lỗi in ấn nghiêm trọng ở sơ đồ:** Sách in `E = 30V` ở cả Câu 2.33 và 2.34 thay vì `E = 20V` (Câu 2.33 không bị ảnh hưởng vì $I_1 = 0{,}7/3{,}3\\text{ k}\\Omega$ độc lập với $E$, nhưng Câu 2.34 bị lệch toàn bộ các đáp án)",
    "image": "diagrams/fig_2_33_34.webp"
  },
  {
    "id": "2.35",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau với tín hiệu vào hình sin có biên độ $20\\text{V}$, giả thiết điôt là lý tưởng. Tính trị số trung bình của điện áp ra. Đáp án nào **đúng**?",
    "correct": "$-6,36\\,\\text{V}$",
    "distractors": [
      "$6,36\\,\\text{V}$",
      "$7,52\\,\\text{V}$",
      "$-7,52\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$6,36\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-6,36\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$7,52\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-7,52\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $D$ quay catốt về phía nguồn $u_v$, $D$ khóa ở nửa chu kỳ dương ($u_{ra} = 0$) và dẫn ở nửa chu kỳ âm ($u_v < 0 \\Rightarrow u_{ra} = u_v$). Do đó điện áp ra chỉnh lưu là nửa sóng âm biên độ $-20\\text{ V}$:\n  $$U_d = -\\frac{U_m}{\\pi} = -\\frac{20}{\\pi} \\approx -6{,}366\\text{ V} \\approx -6{,}36\\text{ V}.$$",
    "images": [
      "diagrams/fig_2_35_36_wave.webp",
      "diagrams/fig_2_35_36_circuit.webp"
    ]
  },
  {
    "id": "2.36",
    "chapter": 2,
    "stem": "Cho mạch điện như hình sau với tín hiệu vào hình sin có biên độ $20\\text{V}$, điôt loại Si có sụt áp thuận là $0,7\\text{V}$. Tính trị số trung bình của điện áp ra khi kể đến tổn hao điện áp trên điôt. Đáp án nào **đúng**?",
    "correct": "$-6,14\\,\\text{V}$",
    "distractors": [
      "$6,36\\,\\text{V}$",
      "$-6,36\\,\\text{V}$",
      "$6,14\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$6,36\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-6,36\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$6,14\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-6,14\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Khi kể đến sụt áp thuận $U_D = 0{,}7\\text{ V}$, biên độ đỉnh âm của điện áp ra còn $-(U_m - 0{,}7) = -19{,}3\\text{ V}$. Áp dụng công thức chuẩn của giáo trình (xem Câu 2.37d):\n  $$U_d \\approx -0{,}318(U_m - 0{,}7) = -0{,}318 \\times (20 - 0{,}7) \\approx -6{,}137\\text{ V} \\approx -6{,}14\\text{ V}.$$",
    "images": [
      "diagrams/fig_2_35_36_wave.webp",
      "diagrams/fig_2_35_36_circuit.webp"
    ]
  },
  {
    "id": "2.37",
    "chapter": 2,
    "stem": "Cho mạch điện như hình 2 với tín hiệu vào hình sin có biên độ $20\\text{V}$ như hình 1. Chú thích nào dưới đây là **sai**?",
    "correct": "Khi bỏ qua sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = 0,318U_m = 0,45U_m/\\sqrt{2} = 0,45\\cdot 20/\\sqrt{2} = 6,36\\text{V}$",
    "distractors": [
      "Hình 3 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi bỏ qua sụt áp trên điôt khi dẫn",
      "Hình 4 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi kể đến sụt áp trên điôt là $0,7\\text{V}$",
      "Khi kể đến sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = -0,318(U_m - 0,7) = -0,45(U_m - 0,7)/\\sqrt{2} = -0,45(20 - 0,7)/\\sqrt{2} = -6,14\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi bỏ qua sụt áp trên điôt khi dẫn",
        "isCorrect": false
      },
      {
        "text": "Hình 4 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi kể đến sụt áp trên điôt là $0,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Khi bỏ qua sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = 0,318U_m = 0,45U_m/\\sqrt{2} = 0,45\\cdot 20/\\sqrt{2} = 6,36\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "Khi kể đến sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = -0,318(U_m - 0,7) = -0,45(U_m - 0,7)/\\sqrt{2} = -0,45(20 - 0,7)/\\sqrt{2} = -6,14\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì dạng sóng ra ở `H.3` hoàn toàn âm nên giá trị trung bình của điện áp chỉnh lưu phải mang dấu âm ($U_d = -6{,}36\\text{ V}$). Phương án `c` bỏ sót dấu trừ (`6,36V`) nên `c` là chú thích **sai**.",
    "image": "diagrams/fig_2_37.webp"
  },
  {
    "id": "2.38",
    "chapter": 2,
    "stem": "Cho mạch điện như hình 2 với tín hiệu vào hình sin có biên độ $20\\text{V}$ như hình 1. Chú thích nào dưới đây là **sai**?",
    "correct": "Khi kể đến sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = -0,636(U_m - 2U_D) = -0,9(U_m - 2U_D)/\\sqrt{2}$",
    "distractors": [
      "Hình 3 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi bỏ qua sụt áp trên điôt khi dẫn",
      "Hình 4 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi kể đến sụt áp trên điôt là $U_D$",
      "Khi bỏ qua sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = 0,636U_m = 0,9U_m/\\sqrt{2}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi bỏ qua sụt áp trên điôt khi dẫn",
        "isCorrect": false
      },
      {
        "text": "Hình 4 là đồ thị thời gian dạng điện áp ra trên tải $R$ khi kể đến sụt áp trên điôt là $U_D$",
        "isCorrect": false
      },
      {
        "text": "Khi bỏ qua sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = 0,636U_m = 0,9U_m/\\sqrt{2}$",
        "isCorrect": false
      },
      {
        "text": "Khi kể đến sụt áp trên điôt trị số trung bình của điện áp chỉnh lưu bằng: $U_d = -0,636(U_m - 2U_D) = -0,9(U_m - 2U_D)/\\sqrt{2}$",
        "isCorrect": true
      }
    ],
    "explanation": "Trên đồ thị `H.3` và `H.4`, điện áp chỉnh lưu ra trên tải đều nằm phía dương của trục hoành trên cả hai nửa chu kỳ, do đó $U_d > 0$ ($U_d = +0{,}636(U_m - 2U_D)$). Phương án `d` mang dấu âm ($U_d = -0{,}636(U_m - 2U_D) = -0{,}9(U_m - 2U_D)/\\sqrt{2}$) nên là chú thích **sai** đúng theo ý đồ câu hỏi.\n\n**Lưu ý giáo trình:** **Lỗi in sơ đồ `H.2`:** Điôt $D_3$ bị vẽ ngược chiều (anốt ở đỉnh dưới, catốt ở đỉnh trái thay vì anốt ở đỉnh trái, catốt ở đỉnh dưới). Ngoài ra, lời dẫn ghi `biên độ 20V` trong khi `H.1, H.3, H.4` và phương án `c, d` dùng ký hiệu tổng quát $U_m$",
    "image": "diagrams/fig_2_38.webp"
  },
  {
    "id": "2.39",
    "chapter": 2,
    "stem": "Cho mạch điện như hình 2 với tín hiệu vào hình sin có biên độ $10\\text{V}$ như hình 1, giả thiết điôt là lý tưởng. Tính trị số trung bình của điện áp ra $U_0$. Đáp án nào **đúng**?",
    "correct": "$U_d = 3,18\\text{V}$",
    "distractors": [
      "$U_d = 2,18\\text{V}$",
      "$U_d = 5,28\\text{V}$",
      "$U_d = 7,23\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_d = 3,18\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_d = 2,18\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_d = 5,28\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_d = 7,23\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Nửa chu kỳ dương ($u_v > 0$, đỉnh trên dương so với đỉnh dưới $=0$): $D_2$ dẫn ($V_{\\text{phải}} = u_v$), $D_1$ khóa; cầu chia áp gồm điện trở ngang $2\\,\\text{k}\\Omega$ và nhánh dưới-trái $2\\,\\text{k}\\Omega$ cho $V_{\\text{trái}} = 0{,}5\\,u_v \\Rightarrow u_{ra} = V_{\\text{phải}} - V_{\\text{trái}} = +0{,}5\\,u_v$ (đỉnh $+5\\text{ V}$).\n  - Nửa chu kỳ âm ($u_v < 0$): $D_1$ dẫn ($V_{\\text{trái}} = u_v$), $D_2$ khóa; $V_{\\text{phải}} = 0{,}5\\,u_v \\Rightarrow u_{ra} = 0{,}5\\,u_v - u_v = -0{,}5\\,u_v = +0{,}5|u_v|$ (đỉnh $+5\\text{ V}$).\n  - Giá trị trung bình của sóng chỉnh lưu toàn kỳ biên độ $U_{m(\\text{ra})} = 5\\text{ V}$ (đúng như `H.3`) là:\n    $$U_d = \\frac{2 U_{m(\\text{ra})}}{\\pi} = \\frac{2 \\times 5}{\\pi} = \\frac{10}{\\pi} \\approx 3{,}183\\text{ V} \\approx 3{,}18\\text{ V}.$$\n\n**Lưu ý giáo trình:** Lỗi ký hiệu nhỏ: đề hỏi $U_0$, các phương án ghi $U_d$",
    "image": "diagrams/fig_2_39.webp"
  },
  {
    "id": "2.40",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện sau, điôt coi là lý tưởng. Hãy xác định các điện áp $u_{ra}$, $u_R$ và $u_D$ khi điôt $D$ dẫn và khóa. Đáp án nào **sai**?",
    "correct": "Khi $D$ khóa $u_D = u_v + E$",
    "distractors": [
      "Khi $D$ dẫn $u_D = 0$, $u_{ra} = E$",
      "Khi $D$ dẫn $u_R = u_v - E$",
      "Khi $D$ khóa $u_{ra} = u_v$, $u_R = 0$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $D$ dẫn $u_D = 0$, $u_{ra} = E$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ dẫn $u_R = u_v - E$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_{ra} = u_v$, $u_R = 0$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_D = u_v + E$",
        "isCorrect": true
      }
    ],
    "explanation": "- Khi $D$ dẫn (lý tưởng): $u_D = 0 \\Rightarrow u_{ra} = E$, $u_R = u_v - E$ (`a`, `b` đúng).\n  - Khi $D$ khóa: dòng qua $R$ bằng $0 \\Rightarrow u_R = 0 \\Rightarrow u_{ra} = u_v$ (`c` đúng), suy ra $u_D = u_{ra} - E = u_v - E \\ne u_v + E$ (**`d` sai**).",
    "image": "diagrams/fig_2_40.webp"
  },
  {
    "id": "2.41",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện sau, điôt coi là lý tưởng. Hãy xác định các điện áp $u_{ra}$, $u_R$ và $u_D$ khi điôt $D$ dẫn và khóa. Đáp án nào **sai**?",
    "correct": "Khi $D$ dẫn $u_R = u_v + E$",
    "distractors": [
      "Khi $D$ dẫn $u_D = 0$, $u_{ra} = u_v$",
      "Khi $D$ khóa $u_{ra} = E$, $u_R = 0$",
      "Khi $D$ khóa $u_D = -u_v + E$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $D$ dẫn $u_D = 0$, $u_{ra} = u_v$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ dẫn $u_R = u_v + E$",
        "isCorrect": true
      },
      {
        "text": "Khi $D$ khóa $u_{ra} = E$, $u_R = 0$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_D = -u_v + E$",
        "isCorrect": false
      }
    ],
    "explanation": "- Luôn có $u_{ra} = u_R + E \\Rightarrow u_R = u_{ra} - E$ và $u_D = u_{ra} - u_v$.\n  - Khi $D$ dẫn: $u_D = 0 \\Rightarrow u_{ra} = u_v$ (`a` đúng), suy ra $u_R = u_v - E \\ne u_v + E$ (**`b` sai**).\n  - Khi $D$ khóa: $u_R = 0 \\Rightarrow u_{ra} = E$ (`c` đúng) và $u_D = E - u_v = -u_v + E$ (`d` đúng).",
    "image": "diagrams/fig_2_41.webp"
  },
  {
    "id": "2.42",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện sau, điôt coi là lý tưởng. Hãy xác định các điện áp $u_{ra}$, $u_R$ và $u_D$ khi điôt $D$ dẫn và khóa. Đáp án nào **sai**?",
    "correct": "Khi $D$ khóa $u_D = -u_v - E$",
    "distractors": [
      "Khi $D$ dẫn $u_D = 0$, $u_{ra} = E$",
      "Khi $D$ dẫn $u_R = u_v - E$",
      "Khi $D$ khóa $u_{ra} = u_v$, $u_R = 0$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $D$ dẫn $u_D = 0$, $u_{ra} = E$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ dẫn $u_R = u_v - E$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_{ra} = u_v$, $u_R = 0$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_D = -u_v - E$",
        "isCorrect": true
      }
    ],
    "explanation": "- Khi $D$ dẫn: $u_D = 0 \\Rightarrow u_{ra} = E$, $u_R = u_v - E$ (`a`, `b` đúng).\n  - Khi $D$ khóa: $u_R = 0 \\Rightarrow u_{ra} = u_v$ (`c` đúng), và theo mũi tên $u_D$ hướng lên: $u_D = E - u_{ra} = -u_v + E \\ne -u_v - E$ (**`d` sai**).",
    "image": "diagrams/fig_2_42.webp"
  },
  {
    "id": "2.43",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện sau, điôt coi là lý tưởng. Hãy xác định các điện áp $u_{ra}$, $u_R$ và $u_D$ khi điôt $D$ dẫn và khóa. Đáp án nào **sai**?",
    "correct": "Khi $D$ dẫn $u_R = u_v + E$",
    "distractors": [
      "Khi $D$ dẫn $u_D = 0$, $u_{ra} = u_v$",
      "Khi $D$ khóa $u_{ra} = E$, $u_R = 0$",
      "Khi $D$ khóa $u_D = u_v - E$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $D$ dẫn $u_D = 0$, $u_{ra} = u_v$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ dẫn $u_R = u_v + E$",
        "isCorrect": true
      },
      {
        "text": "Khi $D$ khóa $u_{ra} = E$, $u_R = 0$",
        "isCorrect": false
      },
      {
        "text": "Khi $D$ khóa $u_D = u_v - E$",
        "isCorrect": false
      }
    ],
    "explanation": "- Luôn có $u_R = u_{ra} - E$ và $u_D = u_v - u_{ra}$.\n  - Khi $D$ dẫn: $u_D = 0 \\Rightarrow u_{ra} = u_v$ (`a` đúng), suy ra $u_R = u_v - E \\ne u_v + E$ (**`b` sai**).\n  - Khi $D$ khóa: $u_R = 0 \\Rightarrow u_{ra} = E$ (`c` đúng) và $u_D = u_v - E$ (`d` đúng).",
    "image": "diagrams/fig_2_43.webp"
  },
  {
    "id": "2.44",
    "chapter": 2,
    "stem": "Tính điện áp ra $U_{ra}$, dòng điện qua điện trở $R$ và dòng qua các điôt trong sơ đồ sau. Giả thiết coi điôt là lý tưởng và biết $U_1 = U_2 = 0$. Đáp án nào **sai**?",
    "correct": "$I_R = 4,08\\text{mA}$",
    "distractors": [
      "$U_{ra} = 0$",
      "$I_R = 3,08\\text{mA}$",
      "$I_{D1} = I_{D2} = 1,54\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = 0$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 3,08\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 4,08\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I_{D1} = I_{D2} = 1,54\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Với $U_1 = U_2 = 0\\text{ V}$ và điôt lý tưởng, cả $D_1$ và $D_2$ đều dẫn:\n  - $U_{ra} = 0\\text{ V}$ (`a` đúng).\n  - $I_R = \\frac{12 - 0}{3{,}9\\,\\text{k}\\Omega} \\approx 3{,}077\\text{ mA} \\approx 3{,}08\\text{ mA}$ (`b` đúng, **`c` ghi $4{,}08\\text{ mA}$ là sai**).\n  - $I_{D1} = I_{D2} = \\frac{I_R}{2} \\approx 1{,}538\\text{ mA} \\approx 1{,}54\\text{ mA}$ (`d` đúng).",
    "image": "diagrams/fig_2_44_46.webp"
  },
  {
    "id": "2.45",
    "chapter": 2,
    "stem": "Tính điện áp ra $U_{ra}$, dòng điện qua điện trở $R$ và dòng qua các điôt trong sơ đồ sau. Giả thiết coi điôt là lý tưởng và biết $U_1 = 3\\text{V}$; $U_2 = 0$. Đáp án nào **sai**?",
    "correct": "$I_{D2} = 1,54\\text{mA}$",
    "distractors": [
      "$U_{ra} = 0$",
      "$I_R = 3,08\\text{mA}$",
      "$I_{D1} = 0$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = 0$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 3,08\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D1} = 0$",
        "isCorrect": false
      },
      {
        "text": "$I_{D2} = 1,54\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Vì $U_2 = 0\\text{ V} < U_1 = 3\\text{ V}$, điôt $D_2$ dẫn trước và ghim $U_{ra} = 0\\text{ V}$ (`a` đúng), làm $D_1$ chịu áp ngược $0 - 3 = -3\\text{ V}$ nên $D_1$ khóa ($I_{D1} = 0$, `c` đúng). Dòng qua điện trở $I_R = \\frac{12 - 0}{3{,}9\\,\\text{k}\\Omega} \\approx 3{,}08\\text{ mA}$ (`b` đúng) đi toàn bộ qua $D_2$, nên $I_{D2} = I_R = 3{,}08\\text{ mA} \\ne 1{,}54\\text{ mA}$ (**`d` sai**).",
    "image": "diagrams/fig_2_44_46.webp"
  },
  {
    "id": "2.46",
    "chapter": 2,
    "stem": "Tính điện áp ra $U_{ra}$, dòng điện qua điện trở $R$ và dòng qua các điôt trong sơ đồ sau. Giả thiết coi điôt là lý tưởng và biết $U_1 = U_2 = 3\\text{V}$. Đáp án nào **sai**?",
    "correct": "$I_R = 4,3\\text{mA}$",
    "distractors": [
      "$U_{ra} = 3\\text{V}$",
      "$I_R = 2,3\\text{mA}$",
      "$I_{D1} = I_{D2} = 1,15\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = 3\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 2,3\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 4,3\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I_{D1} = I_{D2} = 1,15\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Do $U_1 = U_2 = 3\\text{ V} < +12\\text{ V}$ và hai điôt lý tưởng mắc đối xứng nên cả $D_1$ và $D_2$ đều dẫn thuận: $U_{ra} = U_1 = U_2 = 3\\text{ V}$ (`a` đúng).\n  - Dòng qua điện trở $R$:\n    $$I_R = \\frac{12 - U_{ra}}{R} = \\frac{12 - 3}{3{,}9\\,\\text{k}\\Omega} = \\frac{9}{3{,}9}\\text{ mA} \\approx 2{,}3077\\text{ mA} \\approx 2{,}3\\text{ mA}\\quad (\\text{`b` đúng, \\textbf{`c` sai}}).$$\n  - Dòng qua mỗi điôt (chia đều do đối xứng):\n    $$I_{D1} = I_{D2} = \\frac{I_R}{2} \\approx \\frac{2{,}3077}{2} \\approx 1{,}1538\\text{ mA} \\approx 1{,}15\\text{ mA}\\quad (\\text{`d` đúng}).$$",
    "image": "diagrams/fig_2_44_46.webp"
  },
  {
    "id": "2.47",
    "chapter": 2,
    "stem": "Tính điện áp ra $U_{ra}$, dòng điện qua điện trở $R$ và dòng qua các điôt trong sơ đồ sau. Giả thiết coi điôt là lý tưởng và biết $U_1 = 10\\text{V}$; $U_2 = 0\\text{V}$. Đáp án nào **sai**?",
    "correct": "$I_{D2} = 1\\text{mA}$",
    "distractors": [
      "$U_{ra} = 9\\text{V}$",
      "$I_R = 1\\text{mA}$",
      "$I_{D1} = 1\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = 9\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_R = 1\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D1} = 1\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D2} = 1\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Vì $U_1 = 10\\text{ V} > U_2 = 0\\text{ V}$, điôt $D_1$ dẫn thuận kéo $U_{ra} > 0$, làm $D_2$ bị phân cực ngược ($U_{A2} = 0\\text{ V} < U_{ra}$) nên $D_2$ khóa: $I_{D2} = 0\\text{ mA}$ (**`d` sai**).\n  - Dòng qua $R_1, D_1, R$: $I_R = I_{D1} = \\frac{U_1}{R_1 + R} = \\frac{10}{1 + 9} = 1\\text{ mA}$ (`b`, `c` đúng).\n  - Điện áp ra: $U_{ra} = I_R \\cdot R = 1\\text{ mA} \\cdot 9\\,\\text{k}\\Omega = 9\\text{ V}$ (`a` đúng).",
    "image": "diagrams/fig_2_47_48.webp"
  },
  {
    "id": "2.48",
    "chapter": 2,
    "stem": "Tính điện áp ra $U_{ra}$, dòng điện qua điện trở $R$ và dòng qua các điôt trong sơ đồ sau. Giả thiết coi điôt là lý tưởng và biết $U_1 = U_2 = 5\\text{V}$. Đáp án nào **sai**?",
    "correct": "$U_{ra} = 2,37\\text{V}$",
    "distractors": [
      "$U_{ra} = 4,74\\text{V}$",
      "$I_R = 0,53\\text{mA}$",
      "$I_{D1} = I_{D2} = 0,265\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = 4,74\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{ra} = 2,37\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_R = 0,53\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{D1} = I_{D2} = 0,265\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Do $U_1 = U_2 = 5\\text{ V}$ đối xứng nên cả $D_1$ và $D_2$ đều dẫn thuận, tương đương $R_1 \\parallel R_2 = 0{,}5\\,\\text{k}\\Omega$ nối tiếp với $R = 9\\,\\text{k}\\Omega$:\n    $$I_R = \\frac{5}{0{,}5 + 9} = \\frac{5}{9{,}5}\\text{ mA} \\approx 0{,}5263\\text{ mA} \\approx 0{,}53\\text{ mA}\\quad (\\text{`c` đúng}),$$\n    $$U_{ra} = I_R \\cdot R = 0{,}5263 \\times 9 \\approx 4{,}7368\\text{ V} \\approx 4{,}74\\text{ V}\\quad (\\text{`a` đúng, \\textbf{`b` sai}}),$$\n    $$I_{D1} = I_{D2} = \\frac{I_R}{2} \\approx \\frac{0{,}53}{2} = 0{,}265\\text{ mA}\\quad (\\text{`d` đúng}).$$",
    "image": "diagrams/fig_2_47_48.webp"
  },
  {
    "id": "2.49",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Không có hình nào"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Không có hình nào",
        "isCorrect": false
      }
    ],
    "explanation": "- Catốt của $D$ đặt tại điện thế $+E$.\n  - Khi $u_v \\ge +E$: $D$ dẫn, ghim $u_{ra} = +E$.\n  - Khi $u_v < +E$: $D$ khóa, $u_{ra} = u_v$ (bán kỳ âm đạt $-U_m$).\n  - Đồ thị đúng là **H.3** (xén phần trên ở mức $+E$, phần dưới đạt $-U_m$).",
    "images": [
      "diagrams/fig_2_49_h123.webp",
      "diagrams/fig_2_49_50_h45.webp"
    ]
  },
  {
    "id": "2.50",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Không có hình nào"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Không có hình nào",
        "isCorrect": false
      }
    ],
    "explanation": "- Anốt của $D$ đặt tại điện thế $-E$.\n  - Khi $u_v \\le -E$: $D$ dẫn, ghim $u_{ra} = -E$.\n  - Khi $u_v > -E$: $D$ khóa, $u_{ra} = u_v$ (bán kỳ dương đạt $+U_m$).\n  - Đồ thị đúng là **H.4** (đỉnh dương $+U_m$, xén phần dưới ở $-E$).",
    "images": [
      "diagrams/fig_2_50_h123.webp",
      "diagrams/fig_2_49_50_h45.webp"
    ]
  },
  {
    "id": "2.51",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 5",
      "Hình 4",
      "Không có hình nào"
    ],
    "orderedOptions": [
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Không có hình nào",
        "isCorrect": false
      }
    ],
    "explanation": "- Catốt của $D$ đặt tại điện thế $-E$.\n  - Khi $u_v \\ge -E$: $D$ dẫn, ghim $u_{ra} = -E$.\n  - Khi $u_v < -E$: $D$ khóa, $u_{ra} = u_v$ (xuống tới đáy $-U_m$).\n  - Đồ thị đúng là **H.3** (đường nằm ngang ở $-E$, chỉ có đỉnh âm nhô xuống $-U_m$).",
    "images": [
      "diagrams/fig_2_51_h12.webp",
      "diagrams/fig_2_51_52_h3.webp",
      "diagrams/fig_2_51_52_h45.webp"
    ]
  },
  {
    "id": "2.52",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Không có hình nào",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Không có hình nào",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      }
    ],
    "explanation": "- Anốt của $D$ đặt tại điện thế $+E$.\n  - Khi $u_v \\le +E$: $D$ dẫn, ghim $u_{ra} = +E$.\n  - Khi $u_v > +E$: $D$ khóa, $u_{ra} = u_v$ (lên tới $+U_m$).\n  - Đồ thị đúng là **H.5** (đường nằm ngang ở $+E$, chỉ có đỉnh dương nhô lên $+U_m$).",
    "images": [
      "diagrams/fig_2_52_h12.webp",
      "diagrams/fig_2_51_52_h3.webp",
      "diagrams/fig_2_51_52_h45.webp"
    ]
  },
  {
    "id": "2.53",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Dạng sóng H.2 đòi hỏi ghim mức trên ở $+E$ ($u_{ra} \\le +E$), tức catốt của $D$ nối với $+E$ và anốt nối với $u_{ra}$ ($D$ trỏ XUỐNG, $E$ `+` trên / `-` dưới) $\\implies$ **H.3**.",
    "images": [
      "diagrams/fig_2_53_h12.webp",
      "diagrams/fig_2_53_56_h34.webp",
      "diagrams/fig_2_53_56_h56.webp"
    ]
  },
  {
    "id": "2.54",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Dạng sóng H.2 đòi hỏi ghim mức dưới ở $-E$ ($u_{ra} \\ge -E$), tức anốt của $D$ nối với $-E$ và catốt nối với $u_{ra}$ ($D$ trỏ LÊN, $E$ `-` trên / `+` dưới) $\\implies$ **H.5**.",
    "images": [
      "diagrams/fig_2_54_h12.webp",
      "diagrams/fig_2_53_56_h34.webp",
      "diagrams/fig_2_53_56_h56.webp"
    ]
  },
  {
    "id": "2.55",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Dạng sóng H.2 đòi hỏi ghim mức trên ở $-E$ ($u_{ra} \\le -E$), tức catốt của $D$ nối với $-E$ và anốt nối với $u_{ra}$ ($D$ trỏ XUỐNG, $E$ `-` trên / `+` dưới) $\\implies$ **H.4**.",
    "images": [
      "diagrams/fig_2_55_h12.webp",
      "diagrams/fig_2_53_56_h34.webp",
      "diagrams/fig_2_53_56_h56.webp"
    ]
  },
  {
    "id": "2.56",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 6",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 5"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": true
      }
    ],
    "explanation": "Dạng sóng H.2 đòi hỏi ghim mức dưới ở $+E$ ($u_{ra} \\ge +E$), tức anốt của $D$ nối với $+E$ và catốt nối với $u_{ra}$ ($D$ trỏ LÊN, $E$ `+` trên / `-` dưới) $\\implies$ **H.6**.",
    "images": [
      "diagrams/fig_2_56_h12.webp",
      "diagrams/fig_2_53_56_h34.webp",
      "diagrams/fig_2_53_56_h56.webp"
    ]
  },
  {
    "id": "2.57",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện thế tại catốt của $D$ là $u_K = u_v - E$. Khi $D$ khóa, $u_{ra} = 0$ (qua $R$ xuống đất).\n  - $D$ dẫn khi $u_K < 0 \\iff u_v < E$, lúc này $u_{ra} = u_v - E < 0$: tại $t=0$ ($u_v = 0 < E$) thì $u_{ra} = -E$; khi $u_v = -U_m$ thì $u_{ra} = -(E + U_m)$; khi $u_v \\ge E$ thì $D$ khóa nên $u_{ra} = 0$.\n  - Đồ thị đúng là **H.3**.",
    "images": [
      "diagrams/fig_2_57_h12.webp",
      "diagrams/fig_2_57_60_h36.webp"
    ]
  },
  {
    "id": "2.58",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện thế tại catốt của $D$ là $u_K = u_v + E$.\n  - $D$ dẫn khi $u_K < 0 \\iff u_v < -E$, khi đó $u_{ra} = u_v + E < 0$, đạt đáy âm $-(U_m - E)$ tại $u_v = -U_m$. Khi $u_v \\ge -E$, $D$ khóa nên $u_{ra} = 0$.\n  - Đồ thị đúng là **H.4** (bằng $0$, chỉ có chỏm âm xuống mức $-(U_m - E)$).",
    "images": [
      "diagrams/fig_2_58_h12.webp",
      "diagrams/fig_2_57_60_h36.webp"
    ]
  },
  {
    "id": "2.59",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện thế tại anốt của $D$ là $u_A = u_v - E$.\n  - $D$ dẫn khi $u_A > 0 \\iff u_v > E$, khi đó $u_{ra} = u_v - E > 0$, đạt đỉnh dương $(U_m - E)$ tại $u_v = +U_m$. Khi $u_v \\le E$, $D$ khóa nên $u_{ra} = 0$.\n  - Đồ thị đúng là **H.5** (bằng $0$, chỉ có chỏm dương lên tới $(U_m - E)$).",
    "images": [
      "diagrams/fig_2_59_h12.webp",
      "diagrams/fig_2_57_60_h36.webp"
    ]
  },
  {
    "id": "2.60",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng). Đáp án nào **đúng**?",
    "correct": "Hình 6",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 5"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": true
      }
    ],
    "explanation": "- Điện thế tại anốt của $D$ là $u_A = u_v + E$.\n  - $D$ dẫn khi $u_v + E > 0 \\iff u_v > -E$, khi đó $u_{ra} = u_v + E$ (tại $t=0$: $u_{ra} = E$; tại $u_v = +U_m$: $u_{ra} = E + U_m$; khi $u_v \\le -E$: $D$ khóa nên $u_{ra} = 0$).\n  - Đồ thị đúng là **H.6**.",
    "images": [
      "diagrams/fig_2_60_h12.webp",
      "diagrams/fig_2_57_60_h36.webp"
    ]
  },
  {
    "id": "2.61",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Theo phân tích ở Câu 2.57, dạng sóng H.2 ứng với $u_{ra} = \\min(0, u_v - E)$, tức sơ đồ **H.3**.",
    "images": [
      "diagrams/fig_2_61_h12.webp",
      "diagrams/fig_2_61_64_h36.webp"
    ]
  },
  {
    "id": "2.62",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Theo phân tích ở Câu 2.58, dạng sóng H.2 ứng với $u_{ra} = \\min(0, u_v + E)$, tức sơ đồ **H.4**.",
    "images": [
      "diagrams/fig_2_62_h12.webp",
      "diagrams/fig_2_61_64_h36.webp"
    ]
  },
  {
    "id": "2.63",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Theo phân tích ở Câu 2.59, dạng sóng H.2 ứng với $u_{ra} = \\max(0, u_v - E)$, tức sơ đồ **H.5**.",
    "images": [
      "diagrams/fig_2_63_h12.webp",
      "diagrams/fig_2_61_64_h36.webp"
    ]
  },
  {
    "id": "2.64",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2. Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 6",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 5"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": true
      }
    ],
    "explanation": "Theo phân tích ở Câu 2.60, dạng sóng H.2 ứng với $u_{ra} = \\max(0, u_v + E)$, tức sơ đồ **H.6**.",
    "images": [
      "diagrams/fig_2_64_h12.webp",
      "diagrams/fig_2_61_64_h36.webp"
    ]
  },
  {
    "id": "2.65",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "- Vì $5RC \\gg T/2$, điện áp trên tụ $C$ gần như không đổi ở chế độ xác lập và bảo toàn biên độ đỉnh–đỉnh $2U$ của sóng ra.\n  - Điôt $D$ trỏ XUỐNG xuống đất nên $D$ dẫn khi $u_{ra} > 0$, ghim **mức cao (đỉnh dương)** của $u_{ra}$ tại $0\\text{ V}$.\n  - Do biên độ đỉnh–đỉnh bằng $2U$, sóng ra dao động từ mức cao $0\\text{ V}$ xuống mức thấp $-2U$, khớp **H.3**.",
    "images": [
      "diagrams/fig_2_65_h1.webp",
      "diagrams/fig_2_65_h2.webp",
      "diagrams/fig_2_65_67_h36.webp"
    ]
  },
  {
    "id": "2.66",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Catốt của $D$ đặt ở $+E$, nên $D$ dẫn khi $u_{ra} > +E$ và ghim mức cao của sóng ra tại $+E$. Biên độ đỉnh–đỉnh $2U$ hướng xuống dưới (từ $+E$ xuống $E - 2U$), khớp **H.4**.",
    "images": [
      "diagrams/fig_2_66_h12.webp",
      "diagrams/fig_2_65_67_h36.webp"
    ]
  },
  {
    "id": "2.67",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Catốt của $D$ đặt ở $-E$, nên ở xác lập mức cao của $u_{ra}$ bị ghim tại $-E$, biên độ đỉnh–đỉnh $2U$ hướng xuống dưới (từ $-E$ xuống $-E - 2U$), khớp **H.5**.",
    "images": [
      "diagrams/fig_2_67_h12.webp",
      "diagrams/fig_2_65_67_h36.webp"
    ]
  },
  {
    "id": "2.68",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 6",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 5"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": true
      }
    ],
    "explanation": "Anốt của $D$ nối đất ($0\\text{ V}$), nên $D$ dẫn khi $u_{ra} < 0\\text{ V}$ và ghim **mức thấp (đáy âm)** của $u_{ra}$ tại $0\\text{ V}$. Biên độ đỉnh–đỉnh $2U$ hướng lên trên (từ $0\\text{ V}$ lên $+2U$), khớp **H.6**.",
    "images": [
      "diagrams/fig_2_68_h12.webp",
      "diagrams/fig_2_68_70_h36.webp"
    ]
  },
  {
    "id": "2.69",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "- Anốt của $D$ đặt ở điện thế $+E$ (vì $D$ trỏ lên và cực `+` của $E$ ở trên).\n  - $D$ dẫn khi $u_{ra} < +E$, nên tụ $C$ nạp tới giá trị xác lập sao cho **mức thấp** của $u_{ra}$ bị ghim tại $+E$.\n  - Biên độ đỉnh–đỉnh của xung vuông giữ nguyên bằng $2U$, nên $u_{ra}$ dao động từ mức thấp $+E$ lên mức cao $E + 2U$.\n  - Đối chiếu các đồ thị trên trang 75: **H.4** có mức thấp ở đường nét đứt $+E$ (phía trên trục $0$) và xung vươn lên trên một khoảng $2U$, nên chọn `b` (`Hình 4`).",
    "images": [
      "diagrams/fig_2_69_h12.webp",
      "diagrams/fig_2_68_70_h36.webp"
    ]
  },
  {
    "id": "2.70",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện như hình 2 và biết điện áp vào có dạng như hình 1. Hãy vẽ dạng của điện áp ra (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Đáp án nào **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Anốt của $D$ đặt ở $-E$. Ở chế độ xác lập, mức thấp của $u_{ra}$ bị ghim tại $-E$ và biên độ đỉnh–đỉnh $2U$ hướng lên trên (từ $-E$ lên $2U - E$), khớp **H.5**.",
    "images": [
      "diagrams/fig_2_70_h12.webp",
      "diagrams/fig_2_68_70_h36.webp"
    ]
  },
  {
    "id": "2.71",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2 (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 4",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Ghim mức cao tại $+E$ đòi hỏi $D$ trỏ XUỐNG tới $+E$ $\\implies$ **H.3** (tương ứng Câu 2.66).",
    "images": [
      "diagrams/fig_2_71_h12.webp",
      "diagrams/fig_2_71_74_h36.webp"
    ]
  },
  {
    "id": "2.72",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2 (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 3",
      "Hình 5",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Ghim mức cao tại $-E$ đòi hỏi $D$ trỏ XUỐNG tới $-E$ $\\implies$ **H.4** (tương ứng Câu 2.67).",
    "images": [
      "diagrams/fig_2_72_h12.webp",
      "diagrams/fig_2_71_74_h36.webp"
    ]
  },
  {
    "id": "2.73",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2 (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 5",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 6"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": true
      },
      {
        "text": "Hình 6",
        "isCorrect": false
      }
    ],
    "explanation": "Ghim mức thấp tại $+E$ đòi hỏi $D$ trỏ LÊN từ $+E$ $\\implies$ **H.5** (tương ứng Câu 2.69).",
    "images": [
      "diagrams/fig_2_73_h12.webp",
      "diagrams/fig_2_71_74_h36.webp"
    ]
  },
  {
    "id": "2.74",
    "chapter": 2,
    "stem": "Cho biết dạng điện áp vào và điện áp ra của một sơ đồ như hình 1 và 2 (giả thiết điôt là lý tưởng và $5\\tau = 5RC \\gg T/2$). Hãy cho biết đồ thị thời gian dạng sóng của các điện áp là ứng với sơ đồ ở hình vẽ nào? Chọn đáp án **đúng**?",
    "correct": "Hình 6",
    "distractors": [
      "Hình 3",
      "Hình 4",
      "Hình 5"
    ],
    "orderedOptions": [
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      },
      {
        "text": "Hình 5",
        "isCorrect": false
      },
      {
        "text": "Hình 6",
        "isCorrect": true
      }
    ],
    "explanation": "Ghim mức thấp tại $-E$ đòi hỏi $D$ trỏ LÊN từ $-E$ $\\implies$ **H.6** (tương ứng Câu 2.70).",
    "images": [
      "diagrams/fig_2_74_h12.webp",
      "diagrams/fig_2_71_74_h36.webp"
    ]
  },
  {
    "id": "2.75",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch điện sau biết $E = 20\\text{V}$, $R_1 = 900\\,\\Omega$, $R_2 = 1100\\,\\Omega$, điôt ổn áp $D_Z$ có điện áp $U_Z = 10\\text{V}$. Tính dòng điện qua điôt $I_Z$ và dòng qua các điện trở $R_1$ và $R_2$. Đáp án nào **sai**?",
    "correct": "$I_Z = 3\\text{mA}$",
    "distractors": [
      "$I_Z = 2\\text{mA}$",
      "$I_{R1} = 11\\text{mA}$",
      "$I_{R2} = 9\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_Z = 2\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_Z = 3\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I_{R1} = 11\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_{R2} = 9\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện áp hở mạch khi tháo nhánh $D_Z$:\n    $$U_{ho} = E \\cdot \\frac{R_2}{R_1 + R_2} = 20 \\cdot \\frac{1100}{900 + 1100} = 11\\text{ V} > U_Z = 10\\text{ V}.$$\n  - Do $U_{ho} > U_Z$, $D_Z$ dẫn ổn áp ở vùng đánh thủng và ghim điện áp trên $R_2$ tại $U_Z = 10\\text{ V}$:\n    $$I_{R1} = \\frac{E - U_Z}{R_1} = \\frac{20 - 10}{900}\\text{ A} \\approx 11{,}11\\text{ mA} \\approx 11\\text{ mA}\\quad (\\text{`c` đúng}),$$\n    $$I_{R2} = \\frac{U_Z}{R_2} = \\frac{10}{1100}\\text{ A} \\approx 9{,}09\\text{ mA} \\approx 9\\text{ mA}\\quad (\\text{`d` đúng}),$$\n    $$I_Z = I_{R1} - I_{R2} \\approx 11{,}11 - 9{,}09 = 2{,}02\\text{ mA} \\approx 2\\text{ mA}\\quad (\\text{`a` đúng, \\textbf{`b` sai}}).$$",
    "image": "diagrams/fig_2_75.webp"
  },
  {
    "id": "2.76",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều sau. Để phân tích mạch người ta thực hiện các bước sau. Chú giải nào là **sai**?",
    "correct": "Nếu $U_{ho} < U_Z$ thì điôt ở trạng thái dẫn và có $U_L = U_Z$",
    "distractors": [
      "Hở mạch nhánh điôt Zener, tính điện áp trên hai đầu nhánh hở $U_{ho} = \\frac{U_i}{R + R_L}R_L$",
      "Nếu $U_{ho} \\ge U_Z$ thì điôt ở trạng thái dẫn và có $U_L = U_Z$",
      "Nếu $U_{ho} < U_Z$ thì điôt ở trạng thái khóa và $U_L = U_{ho} = \\frac{U_i}{R + R_L}R_L$"
    ],
    "orderedOptions": [
      {
        "text": "Hở mạch nhánh điôt Zener, tính điện áp trên hai đầu nhánh hở $U_{ho} = \\frac{U_i}{R + R_L}R_L$",
        "isCorrect": false
      },
      {
        "text": "Nếu $U_{ho} \\ge U_Z$ thì điôt ở trạng thái dẫn và có $U_L = U_Z$",
        "isCorrect": false
      },
      {
        "text": "Nếu $U_{ho} < U_Z$ thì điôt ở trạng thái khóa và $U_L = U_{ho} = \\frac{U_i}{R + R_L}R_L$",
        "isCorrect": false
      },
      {
        "text": "Nếu $U_{ho} < U_Z$ thì điôt ở trạng thái dẫn và có $U_L = U_Z$",
        "isCorrect": true
      }
    ],
    "explanation": "Các bước `a`, `b`, `c` là quy trình phân tích mạch ổn áp Zener đúng. Phát biểu ở `d` sai về bản chất vật lý vì khi $U_{ho} < U_Z$, điện áp đặt lên Zener chưa đạt ngưỡng đánh thủng $U_Z$ nên điôt **khóa** (không dẫn) và $U_L = U_{ho} < U_Z$, không phải dẫn và giữ $U_L = U_Z$.\n\n**Lưu ý giáo trình:** **Lỗi in ấn sách giáo khoa:** Đáp án `d` trên trang 77  bị in thừa nhãn `\"b.\"` ngay sau `\"d.\"`: `d. b. Nếu U_{ho} < U_Z thì điôt ở trạng thái dẫn và có U_L=U_Z`",
    "image": "diagrams/fig_2_76.webp"
  },
  {
    "id": "2.77",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều sau, hãy tính điện áp trên tải $R_L$ là $U_L$. Đáp án nào **đúng**?\nCho $U_i = 16\\text{V}$; $R = 1\\,\\text{k}\\Omega$; $R_L = 1,2\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 10\\text{V}$; $P_{ZM} = 30\\text{mW}$.",
    "correct": "$U_L = 8,73\\text{V}$",
    "distractors": [
      "$U_L = 10\\text{V}$",
      "$U_L = 7,83\\text{V}$",
      "$U_L = 9,73\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_L = 10\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_L = 8,73\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_L = 7,83\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_L = 9,73\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Tính điện áp hở mạch khi tháo $D_Z$:\n    $$U_{ho} = U_i \\cdot \\frac{R_L}{R + R_L} = 16 \\cdot \\frac{1{,}2}{1 + 1{,}2} = \\frac{19{,}2}{2{,}2}\\text{ V} \\approx 8{,}7273\\text{ V} \\approx 8{,}73\\text{ V}.$$\n  - Vì $U_{ho} = 8{,}73\\text{ V} < U_Z = 10\\text{ V}$, điôt Zener khóa ($I_Z = 0$), do đó $U_L = U_{ho} = 8{,}73\\text{ V}$.",
    "image": "diagrams/fig_2_77_79.webp"
  },
  {
    "id": "2.78",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều sau, hãy tính điện áp trên tải $R_L$ là $U_L$. Đáp án nào **đúng**?\nCho $U_i = 16\\text{V}$; $R = 1\\,\\text{k}\\Omega$; $R_L = 3\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 10\\text{V}$; $P_{ZM} = 30\\text{mW}$.",
    "correct": "$U_L = 10\\text{V}$",
    "distractors": [
      "$U_L = 8,73\\text{V}$",
      "$U_L = 7,83\\text{V}$",
      "$U_L = 9,73\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_L = 10\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_L = 8,73\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_L = 7,83\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_L = 9,73\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện áp hở mạch khi tháo $D_Z$: $U_{ho} = 16 \\cdot \\frac{3}{1 + 3} = 12\\text{ V} \\ge U_Z = 10\\text{ V}$.\n  - Điôt Zener dẫn ổn áp nên $U_L = U_Z = 10\\text{ V}$.\n  - Kiểm tra giới hạn công suất: $I_R = \\frac{16 - 10}{1\\,\\text{k}\\Omega} = 6\\text{ mA}$, $I_L = \\frac{10}{3\\,\\text{k}\\Omega} \\approx 3{,}33\\text{ mA}$, $I_Z = 6 - 3{,}33 = 2{,}67\\text{ mA} \\le I_{ZM} = \\frac{30\\text{ mW}}{10\\text{ V}} = 3\\text{ mA}$ (đạt yêu cầu).",
    "image": "diagrams/fig_2_77_79.webp"
  },
  {
    "id": "2.79",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều sau, hãy tính điện áp trên điện trở $R$ là $U_R$. Đáp án nào **đúng**?\nCho $U_i = 16\\text{V}$; $R = 1\\,\\text{k}\\Omega$; $R_L = 3\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 10\\text{V}$; $P_{ZM} = 30\\text{mW}$.",
    "correct": "$U_R = 6\\text{V}$",
    "distractors": [
      "$U_R = 10\\text{V}$",
      "$U_R = 8\\text{V}$",
      "$U_R = 5\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_R = 10\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_R = 8\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_R = 6\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_R = 5\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Từ Câu 2.78, điôt Zener dẫn nên $U_L = U_Z = 10\\text{ V}$, suy ra điện áp rơi trên điện trở hạn dòng $R$ là:\n  $$U_R = U_i - U_L = 16 - 10 = 6\\text{ V}.$$",
    "image": "diagrams/fig_2_77_79.webp"
  },
  {
    "id": "2.80",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Việc xác định phạm vi thay đổi của điện trở tải $R_L$ để điôt ổn áp làm việc trong vùng đánh thủng được chú thích như sau:\n1. Điện trở tải nhỏ nhất để điôt làm việc ở phần đánh thủng là $R_{Lmin} = \\frac{U_Z}{U_i - U_Z}R$\n2. Dòng điện tải lớn nhất cho phép để điôt làm việc trong vùng đánh thủng $I_{Lmax} = \\frac{U_Z}{R_{Lmin}}$\n3. Dòng điện tải nhỏ nhất cho phép để điôt làm việc trong vùng đánh thủng $I_{Lmin} = I_R - I_{Zmax}$; $I_R = \\frac{U_i - U_Z}{R}$\n4. Điện trở tải lớn nhất cho phép để điôt làm việc trong vùng đánh thủng $R_{Lmax} = \\frac{U_Z}{I_{Lmin}}$\nChú thích nào là **đúng**?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ câu 1",
      "Chỉ câu 2 và 3",
      "Chỉ câu 4"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ câu 1",
        "isCorrect": false
      },
      {
        "text": "Chỉ câu 2 và 3",
        "isCorrect": false
      },
      {
        "text": "Chỉ câu 4",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "- Điều kiện dẫn ổn áp ($U_{ho} \\ge U_Z$): $U_i \\frac{R_L}{R + R_L} \\ge U_Z \\implies R_{Lmin} = \\frac{U_Z}{U_i - U_Z} R$ (câu 1 đúng).\n  - Tại $R_L = R_{Lmin}$, dòng tải đạt cực đại $I_{Lmax} = \\frac{U_Z}{R_{Lmin}}$ (câu 2 đúng).\n  - Dòng qua $R$ cố định là $I_R = \\frac{U_i - U_Z}{R}$; để $I_Z = I_R - I_L \\le I_{Zmax}$ thì dòng tải tối thiểu là $I_{Lmin} = I_R - I_{Zmax}$ (câu 3 đúng).\n  - Điện trở tải lớn nhất tương ứng dòng tải nhỏ nhất: $R_{Lmax} = \\frac{U_Z}{I_{Lmin}}$ (câu 4 đúng).\n  - Cả 4 chú thích đều đúng.",
    "image": "diagrams/fig_2_80.webp"
  },
  {
    "id": "2.81",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Xác định trị số $R_{Lmin}$ để điôt zener ở trạng thái dẫn. Đáp án nào **đúng**?\nCho $U_i = 50\\text{V}$; $R = 1\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 10\\text{V}$; $I_{ZM} = 32\\text{mA}$.",
    "correct": "$250\\,\\Omega$",
    "distractors": [
      "$300\\,\\Omega$",
      "$220\\,\\Omega$",
      "$400\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$250\\,\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$300\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$220\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$400\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R_{Lmin} = \\frac{U_Z}{U_i - U_Z} R = \\frac{10}{50 - 10} \\times 1000\\,\\Omega = \\frac{10}{40} \\times 1000 = 250\\,\\Omega.$$",
    "image": "diagrams/fig_2_81_82.webp"
  },
  {
    "id": "2.82",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Xác định trị số $R_{Lmax}$ để điôt zener ở trạng thái dẫn. Đáp án nào **đúng**?\nCho $U_i = 50\\text{V}$; $R = 1\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 10\\text{V}$; $I_{ZM} = 32\\text{mA}$.",
    "correct": "$1,25\\,\\text{k}\\Omega$",
    "distractors": [
      "$2,5\\,\\text{k}\\Omega$",
      "$0,52\\,\\text{k}\\Omega$",
      "$920\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$2,5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$0,52\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1,25\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$920\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "- Dòng điện qua điện trở $R$: $I_R = \\frac{U_i - U_Z}{R} = \\frac{50 - 10}{1\\,\\text{k}\\Omega} = 40\\text{ mA}$.\n  - Dòng tải nhỏ nhất cho phép (khi $I_Z = I_{ZM} = 32\\text{ mA}$): $I_{Lmin} = I_R - I_{ZM} = 40 - 32 = 8\\text{ mA}$.\n  - Điện trở tải lớn nhất cho phép:\n    $$R_{Lmax} = \\frac{U_Z}{I_{Lmin}} = \\frac{10\\text{ V}}{8\\text{ mA}} = 1{,}25\\,\\text{k}\\Omega.$$",
    "image": "diagrams/fig_2_81_82.webp"
  },
  {
    "id": "2.83",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Việc xác định phạm vi thay đổi của điện áp vào $U_i$ để điôt ổn áp làm việc trong vùng đánh thủng được chú thích như sau:\n1. Điện áp vào nhỏ nhất để điôt làm việc ở phần đánh thủng là $U_{imin} = \\frac{(R + R_L)U_Z}{R_L}$\n2. Dòng điện lớn nhất cho phép qua điện trở $R$ để điôt làm việc trong vùng đánh thủng $I_{Rmax} = I_L + I_{Zmax}$; $I_L = \\frac{U_Z}{R_L}$\n3. Điện áp vào lớn nhất để điôt làm việc ở phần đánh thủng là $U_{imax} = I_{Rmax}R + U_Z$\nChú thích nào là **đúng**?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ câu 1",
      "Chỉ câu 2",
      "Chỉ câu 3"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ câu 1",
        "isCorrect": false
      },
      {
        "text": "Chỉ câu 2",
        "isCorrect": false
      },
      {
        "text": "Chỉ câu 3",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "- Điều kiện dẫn ổn áp ($U_{ho} \\ge U_Z$): $U_i \\frac{R_L}{R + R_L} \\ge U_Z \\implies U_{imin} = \\frac{(R + R_L)U_Z}{R_L}$ (câu 1 đúng).\n  - Khi ổn áp, $I_L = \\frac{U_Z}{R_L}$ không đổi; dòng qua $R$ cực đại ứng với $I_Z = I_{Zmax}$ là $I_{Rmax} = I_L + I_{Zmax}$ (câu 2 đúng).\n  - Suy ra $U_{imax} = I_{Rmax} R + U_Z$ (câu 3 đúng).\n  - Cả 3 chú thích đều đúng.",
    "image": "diagrams/fig_2_83.webp"
  },
  {
    "id": "2.84",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Xác định trị số điện áp vào nhỏ nhất $U_{imin}$ để điôt zener ở trạng thái dẫn. Đáp án nào **đúng**?\nCho $R = 220\\,\\Omega$; $R_L = 1,2\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 20\\text{V}$; $I_{ZM} = 60\\text{mA}$.",
    "correct": "$23,67\\text{V}$",
    "distractors": [
      "$25,6\\text{V}$",
      "$27\\text{V}$",
      "$21,65\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$25,6\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$27\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$21,65\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$23,67\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "$$U_{imin} = \\frac{(R + R_L) U_Z}{R_L} = \\frac{(220 + 1200) \\times 20}{1200} = \\frac{1420 \\times 20}{1200} = \\frac{71}{3}\\text{ V} \\approx 23{,}6667\\text{ V} \\approx 23{,}67\\text{ V}.$$",
    "image": "diagrams/fig_2_84_85.webp"
  },
  {
    "id": "2.85",
    "chapter": 2,
    "stem": "Cho sơ đồ mạch ổn áp một chiều như hình dưới đây. Xác định trị số điện áp vào lớn nhất $U_{imax}$ để mạch làm việc bình thường. Đáp án nào **đúng**?\nCho $R = 220\\,\\Omega$; $R_L = 1,2\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 20\\text{V}$; $I_{ZM} = 60\\text{mA}$.",
    "correct": "$36,87\\text{V}$",
    "distractors": [
      "$42,15\\text{V}$",
      "$26,8\\text{V}$",
      "$23,67\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$42,15\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$26,8\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$36,87\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$23,67\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Dòng qua tải khi ổn áp: $I_L = \\frac{U_Z}{R_L} = \\frac{20}{1200}\\text{ A} \\approx 16{,}6667\\text{ mA}$.\n  - Dòng cực đại cho phép qua $R$: $I_{Rmax} = I_L + I_{ZM} = 16{,}6667 + 60 = 76{,}6667\\text{ mA} \\approx 0{,}076667\\text{ A}$.\n  - Điện áp vào lớn nhất:\n    $$U_{imax} = I_{Rmax} \\cdot R + U_Z = \\frac{76{,}6667}{1000} \\times 220 + 20 \\approx 16{,}8667 + 20 = 36{,}8667\\text{ V} \\approx 36{,}87\\text{ V}.$$",
    "image": "diagrams/fig_2_84_85.webp"
  },
  {
    "id": "2.86",
    "chapter": 2,
    "stem": "Hình sau mô tả một ứng dụng của điôt dùng để bảo vệ đầu vào cho các IC tuyến tính. Giả thiết điôt là loại Si. Chú thích nào dưới đây là **đúng**?",
    "correct": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 0,7\\,\\text{V}$",
    "distractors": [
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $0,7\\text{V}$ và $-1,4\\text{V}$",
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $-0,7\\text{V}$ và $1,4\\text{V}$",
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 1,4\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $0,7\\text{V}$ và $-1,4\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $-0,7\\text{V}$ và $1,4\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 0,7\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 1,4\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Mỗi điôt Si có điện áp mở thuận $U_D \\approx 0{,}7\\text{ V}$. Khi $u_i > +0{,}7\\text{ V}$, $D_2$ dẫn thuận ghim $u_- = +0{,}7\\text{ V}$; khi $u_i < -0{,}7\\text{ V}$, $D_1$ dẫn thuận ghim $u_- = -0{,}7\\text{ V}$. Vậy điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 0{,}7\\text{ V}$.",
    "image": "diagrams/fig_2_86.webp"
  },
  {
    "id": "2.87",
    "chapter": 2,
    "stem": "Hình sau mô tả một ứng dụng của điôt dùng để bảo vệ đầu vào cho các IC tuyến tính. Giả thiết điôt là loại Si. Chú thích nào dưới đây là **đúng**?",
    "correct": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $6,7\\text{V}$ và $-0,7\\text{V}$",
    "distractors": [
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $0,7\\text{V}$ và $-0,67\\text{V}$",
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 6,7\\,\\text{V}$",
      "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 0,7\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $0,7\\text{V}$ và $-0,67\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $6,7\\text{V}$ và $-0,7\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 6,7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đặt vào đầu đảo của IC được hạn chế ở mức $\\pm 0,7\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Khi điện áp đầu vào dương vượt quá $6\\text{ V} + 0{,}7\\text{ V} = 6{,}7\\text{ V}$, điôt $D_1$ dẫn thuận và ghim mức trên ở $+6{,}7\\text{ V}$.\n  - Khi điện áp đầu vào âm thấp hơn $-0{,}7\\text{ V}$, điôt $D_2$ (anốt nối đất) dẫn thuận và ghim mức dưới ở $-0{,}7\\text{ V}$.\n  - Khớp với đồ thị đầu ra trên hình vẽ (`6,7 V` và `-0,7 V`).\n\n**Lưu ý giáo trình:** Nhãn `+6 V` dưới chân $D_1$ in hơi mờ dấu `+`",
    "image": "diagrams/fig_2_87.webp"
  },
  {
    "id": "2.88",
    "chapter": 2,
    "stem": "Hình sau mô tả một số ứng dụng của điôt. Chú thích nào dưới đây là **sai**?",
    "correct": "Trong hình 1, điôt bảo vệ hạn chế quá điện áp khi đóng mạch cuộn dây rơle",
    "distractors": [
      "Trong hình 1, điôt bảo vệ hạn chế quá điện áp khi cắt mạch cuộn dây rơle",
      "Trong hình 2, điôt bảo vệ tiếp giáp BE khi bị phân cực ngược hạn chế ở mức $0,7\\text{V}$",
      "Trong hình 3, điôt bảo vệ chống dòng ngược qua tranzito"
    ],
    "orderedOptions": [
      {
        "text": "Trong hình 1, điôt bảo vệ hạn chế quá điện áp khi cắt mạch cuộn dây rơle",
        "isCorrect": false
      },
      {
        "text": "Trong hình 2, điôt bảo vệ tiếp giáp BE khi bị phân cực ngược hạn chế ở mức $0,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Trong hình 3, điôt bảo vệ chống dòng ngược qua tranzito",
        "isCorrect": false
      },
      {
        "text": "Trong hình 1, điôt bảo vệ hạn chế quá điện áp khi đóng mạch cuộn dây rơle",
        "isCorrect": true
      }
    ],
    "explanation": "Trong H.1, khi **đóng** mạch (BJT dẫn), $D$ bị phân cực ngược (khóa) và không dẫn dòng. Hiện tượng quá điện áp tự cảm chỉ xuất hiện khi **cắt** mạch cuộn dây rơle (BJT ngắt đột ngột, $di/dt < 0$ sinh suất điện động cảm ứng ngược chiều làm $D$ phân cực thuận, dẫn dòng xả năng lượng từ trường cuộn dây và hạn chế quá áp). Do đó `a`, `b`, `c` đúng và `d` là chú thích **sai**.",
    "images": [
      "diagrams/fig_2_88_h1.webp",
      "diagrams/fig_2_88_h2.webp",
      "diagrams/fig_2_88_h3.webp"
    ]
  },
  {
    "id": "2.89",
    "chapter": 2,
    "stem": "Hình sau mô tả một số ứng dụng của điôt. Chú thích nào dưới đây là **sai**?",
    "correct": "Trong sơ đồ hình 1 nếu cắm nguồn $12\\text{V}$ thì cả $D_1$ và $D_2$ đều dẫn",
    "distractors": [
      "Trong hình 1 các điôt $D_1$ và $D_2$ làm nhiệm vụ cách ly giữa hai nguồn nuôi (nguồn $9\\text{V}$ và nguồn $12\\text{V}$)",
      "Trong hình 2 các điôt $D_1$ và $D_2$ dùng để hạn chế điện áp ngược bảo vệ các LED khi ở trạng thái khóa do các LED có điện áp mở thuận khác nhau và điện áp ngược cho phép nhỏ",
      "Trong sơ đồ hình 1 nếu cắm nguồn $12\\text{V}$ thì cả $D_1$ dẫn và $D_2$ khóa"
    ],
    "orderedOptions": [
      {
        "text": "Trong hình 1 các điôt $D_1$ và $D_2$ làm nhiệm vụ cách ly giữa hai nguồn nuôi (nguồn $9\\text{V}$ và nguồn $12\\text{V}$)",
        "isCorrect": false
      },
      {
        "text": "Trong hình 2 các điôt $D_1$ và $D_2$ dùng để hạn chế điện áp ngược bảo vệ các LED khi ở trạng thái khóa do các LED có điện áp mở thuận khác nhau và điện áp ngược cho phép nhỏ",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1 nếu cắm nguồn $12\\text{V}$ thì cả $D_1$ và $D_2$ đều dẫn",
        "isCorrect": true
      },
      {
        "text": "Trong sơ đồ hình 1 nếu cắm nguồn $12\\text{V}$ thì cả $D_1$ dẫn và $D_2$ khóa",
        "isCorrect": false
      }
    ],
    "explanation": "Trong H.1, khi cắm nguồn ngoài $12\\text{ V}$, điôt $D_1$ dẫn thuận và đặt điện thế tại nút catốt chung (của cả $D_1$ và $D_2$) khoảng $12\\text{ V} - U_D > 9\\text{ V}$. Khi đó catốt của $D_2$ có điện thế cao hơn anốt ($9\\text{ V}$), khiến $D_2$ phân cực ngược (**khóa**), ngắt pin $9\\text{ V}$ và cách ly hai nguồn. Do đó phát biểu `c` (\"cả $D_1$ và $D_2$ đều dẫn\") là **sai**.",
    "images": [
      "diagrams/fig_2_89_h1.webp",
      "diagrams/fig_2_89_h2.webp"
    ]
  },
  {
    "id": "2.90",
    "chapter": 2,
    "stem": "Hình sau mô tả một ứng dụng của điôt. Chú thích nào dưới đây là **sai**?",
    "correct": "Không cần điện trở $R$ mạch vẫn làm việc bình thường",
    "distractors": [
      "Đây là mạch bảo vệ chống mắc ngược cực tính nguồn cung cấp",
      "Khi mắc đúng cực tính nguồn, điôt coi hở mạch vì phân cực ngược",
      "Khi mắc sai cực tính nguồn, điôt dẫn và ghim mức điện áp ở mức $0,7\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "Đây là mạch bảo vệ chống mắc ngược cực tính nguồn cung cấp",
        "isCorrect": false
      },
      {
        "text": "Khi mắc đúng cực tính nguồn, điôt coi hở mạch vì phân cực ngược",
        "isCorrect": false
      },
      {
        "text": "Khi mắc sai cực tính nguồn, điôt dẫn và ghim mức điện áp ở mức $0,7\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Không cần điện trở $R$ mạch vẫn làm việc bình thường",
        "isCorrect": true
      }
    ],
    "explanation": "Điện trở $R$ đóng vai trò bắt buộc: vừa hạ áp từ $16\\text{ V}$ xuống $12\\text{ V}$ khi mắc đúng cực tính, vừa **hạn chế dòng ngắn mạch** qua điôt $D$ khi mắc ngược cực tính (nếu bỏ $R$, khi mắc ngược cực tính thì $D$ dẫn nối ngắn mạch trực tiếp nguồn $16\\text{ V}$, gây quá dòng phá hủy điôt hoặc nguồn). Vì vậy phát biểu `d` là **sai**.",
    "image": "diagrams/fig_2_90.webp"
  },
  {
    "id": "3.1",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được phân cực theo phương pháp nào?",
    "correct": "Mạch phân áp",
    "distractors": [
      "Dòng cực gốc cố định",
      "Hồi tiếp âm điện áp",
      "Hồi tiếp âm dòng điện (ổn định cực phát)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch phân áp",
        "isCorrect": true
      },
      {
        "text": "Dòng cực gốc cố định",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm dòng điện (ổn định cực phát)",
        "isCorrect": false
      }
    ],
    "explanation": "Điện áp một chiều trên cực gốc $U_B$ được thiết lập bởi cầu phân áp hai điện trở $R_1, R_2$ nối từ nguồn $+E_C$ xuống đất. Đây chính là phương pháp phân cực bằng mạch phân áp.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.2",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được phân cực theo phương pháp nào?",
    "correct": "Mạch phân áp",
    "distractors": [
      "Dòng cực gốc cố định",
      "Hồi tiếp âm điện áp",
      "Hồi tiếp âm dòng điện (ổn định cực phát)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch phân áp",
        "isCorrect": true
      },
      {
        "text": "Dòng cực gốc cố định",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm dòng điện (ổn định cực phát)",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_B$ nối tắt cực B xuống đất (cách mắc BC). Tuy nhiên về một chiều, các tụ $C_1, C_2, C_B$ đều hở mạch nên cực B vẫn được định thiên bởi cầu phân áp $R_1, R_2$. Do đó phương pháp phân cực là mạch phân áp.",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.3",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được phân cực theo phương pháp nào?",
    "correct": "Hồi tiếp âm dòng điện (ổn định cực phát)",
    "distractors": [
      "Mạch phân áp",
      "Dòng cực gốc cố định",
      "Hồi tiếp âm điện áp"
    ],
    "orderedOptions": [
      {
        "text": "Mạch phân áp",
        "isCorrect": false
      },
      {
        "text": "Dòng cực gốc cố định",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm dòng điện (ổn định cực phát)",
        "isCorrect": true
      }
    ],
    "explanation": "Mạch phân cực gồm điện trở $R_B$ nối nguồn $+E_C$ tới cực B kết hợp điện trở cực phát $R_E$ không nối tắt một chiều để tạo hồi tiếp âm dòng điện DC ổn định điểm làm việc tĩnh:\n  $$I_B = \\frac{E_C - U_{BE}}{R_B + (1+\\beta)R_E}$$\n  Theo Tóm tắt lý thuyết (tr. 81), đây là phân cực hồi tiếp âm dòng điện (ổn định cực phát).",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.4",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được phân cực theo phương pháp nào?",
    "correct": "Hồi tiếp âm điện áp",
    "distractors": [
      "Mạch phân áp",
      "Dòng cực gốc cố định",
      "Hồi tiếp âm dòng điện (ổn định cực phát)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch phân áp",
        "isCorrect": false
      },
      {
        "text": "Dòng cực gốc cố định",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm điện áp",
        "isCorrect": true
      },
      {
        "text": "Hồi tiếp âm dòng điện (ổn định cực phát)",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở phân cực cực gốc ($R_{B1}+R_{B2}$) không lấy từ nguồn $+E_C$ mà lấy từ cực góp C (tụ $C_B$ chỉ khử hồi tiếp xoay chiều, vẫn giữ hồi tiếp một chiều). Khi dòng $I_C$ tăng làm điện áp $U_C$ giảm, dòng $I_B$ giảm theo để kéo $I_C$ giảm lại. Đây là mạch phân cực hồi tiếp âm điện áp.",
    "image": "diagrams/fig_bjt_ec_htap.webp"
  },
  {
    "id": "3.5",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được phân cực theo phương pháp nào?",
    "correct": "Dòng cực gốc cố định",
    "distractors": [
      "Mạch phân áp",
      "Hồi tiếp âm điện áp",
      "Hồi tiếp âm dòng điện (ổn định cực phát)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch phân áp",
        "isCorrect": false
      },
      {
        "text": "Dòng cực gốc cố định",
        "isCorrect": true
      },
      {
        "text": "Hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp âm dòng điện (ổn định cực phát)",
        "isCorrect": false
      }
    ],
    "explanation": "Cực E nối đất trực tiếp ($R_E = 0$) và cực B chỉ nối qua $R_B$ lên nguồn $+E_C$ nên dòng cực gốc cố định bằng $I_B = \\frac{E_C - U_{BE}}{R_B}$. Đây là phương pháp phân cực bằng dòng cực gốc cố định.",
    "image": "diagrams/fig_3_5.webp"
  },
  {
    "id": "3.6",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được mắc theo cách nào?",
    "correct": "Cực gốc chung (BC)",
    "distractors": [
      "Dalington",
      "Cực phát chung (EC)",
      "Cực góp chung (CC)"
    ],
    "orderedOptions": [
      {
        "text": "Dalington",
        "isCorrect": false
      },
      {
        "text": "Cực phát chung (EC)",
        "isCorrect": false
      },
      {
        "text": "Cực góp chung (CC)",
        "isCorrect": false
      },
      {
        "text": "Cực gốc chung (BC)",
        "isCorrect": true
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_B$ nối tắt cực gốc B xuống đất nên B là cực chung. Tín hiệu vào đưa tới cực phát E, tín hiệu ra lấy ở cực góp C $\\Rightarrow$ BJT mắc theo kiểu cực gốc chung (BC).\n\n**Lưu ý giáo trình:** Lỗi in chính tả ở phương án `a`: in thiếu chữ `r` thành `Dalington` (đúng là `Darlington`); phương án `d.Cực gốc chung (BC)` thiếu dấu cách sau dấu chấm",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.7",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được mắc theo cách nào?",
    "correct": "Cực góp chung (CC)",
    "distractors": [
      "Dalington",
      "Cực phát chung (EC)",
      "Cực gốc chung (BC)"
    ],
    "orderedOptions": [
      {
        "text": "Dalington",
        "isCorrect": false
      },
      {
        "text": "Cực phát chung (EC)",
        "isCorrect": false
      },
      {
        "text": "Cực góp chung (CC)",
        "isCorrect": true
      },
      {
        "text": "Cực gốc chung (BC)",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, nguồn $+E_C$ được coi là đất xoay chiều nên cực góp C nối đất (cực chung). Tín hiệu vào đặt vào cực B và tín hiệu ra lấy trên cực E $\\Rightarrow$ mắc cực góp chung (CC).\n\n**Lưu ý giáo trình:** Lỗi in chính tả `a. Dalington` và thiếu dấu cách sau `d.`",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.8",
    "chapter": 3,
    "stem": "Hãy cho biết BJT trong sơ đồ mạch khuếch đại sau đây được mắc theo cách nào?",
    "correct": "Cực phát chung (EC)",
    "distractors": [
      "Dalington",
      "Cực góp chung (CC)",
      "Cực gốc chung (BC)"
    ],
    "orderedOptions": [
      {
        "text": "Dalington",
        "isCorrect": false
      },
      {
        "text": "Cực phát chung (EC)",
        "isCorrect": true
      },
      {
        "text": "Cực góp chung (CC)",
        "isCorrect": false
      },
      {
        "text": "Cực gốc chung (BC)",
        "isCorrect": false
      }
    ],
    "explanation": "Tín hiệu vào đưa tới cực B, tín hiệu ra lấy từ cực C, cực phát E làm cực chung (có điện trở hồi tiếp $R_{E1}$ chưa nối tắt) $\\Rightarrow$ mắc cực phát chung (EC).\n\n**Lưu ý giáo trình:** Lỗi in chính tả `a. Dalington` và thiếu dấu cách sau `d.`",
    "image": "diagrams/fig_bjt_ec_re1_re2.webp"
  },
  {
    "id": "3.9",
    "chapter": 3,
    "stem": "Cho sơ đồ mạch khuếch đại sau biết BJT có $U_{BE}$ và $\\beta$. Hãy nêu các công thức tính phân cực cho BJT. Đáp án nào **sai**?",
    "correct": "$U_C = E_C - R_C I_B$",
    "distractors": [
      "$U_B \\approx \\dfrac{E_C}{R_1 + R_2} R_2 \\;;\\; U_E = U_B - U_{BE}$",
      "$I_E = \\dfrac{U_E}{R_E} \\;;\\; I_B = \\dfrac{I_E}{1 + \\beta} \\;;\\; I_C = \\beta I_B$",
      "$U_C = E_C - R_C I_C$"
    ],
    "orderedOptions": [
      {
        "text": "$U_B \\approx \\dfrac{E_C}{R_1 + R_2} R_2 \\;;\\; U_E = U_B - U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = \\dfrac{U_E}{R_E} \\;;\\; I_B = \\dfrac{I_E}{1 + \\beta} \\;;\\; I_C = \\beta I_B$",
        "isCorrect": false
      },
      {
        "text": "$U_C = E_C - R_C I_C$",
        "isCorrect": false
      },
      {
        "text": "$U_C = E_C - R_C I_B$",
        "isCorrect": true
      }
    ],
    "explanation": "Theo phương pháp tính gần đúng mạch phân áp (tr. 81), các biểu thức `a`, `b`, `c` đều đúng. Tại phương án `d`, dòng điện chạy qua $R_C$ là dòng cực góp $I_C$, không phải dòng cực gốc $I_B$, nên $U_C = E_C - R_C I_B$ là **sai**.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.10",
    "chapter": 3,
    "stem": "Cho sơ đồ mạch khuếch đại sau biết BJT có $U_{BE}$ và $\\beta$. Hãy nêu các công thức tính phân cực cho BJT. Đáp án nào **sai**?",
    "correct": "$U_C = E_C + R_C I_C$",
    "distractors": [
      "$U_B \\approx \\dfrac{E_C}{R_1 + R_2} R_2 \\;;\\; U_E = U_B - U_{BE}$",
      "$I_E = \\dfrac{U_E}{R_E} \\;;\\; I_B = \\dfrac{I_E}{1 + \\beta} \\;;\\; I_C = \\beta I_B$",
      "$U_C = E_C - R_C I_C$"
    ],
    "orderedOptions": [
      {
        "text": "$U_B \\approx \\dfrac{E_C}{R_1 + R_2} R_2 \\;;\\; U_E = U_B - U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = \\dfrac{U_E}{R_E} \\;;\\; I_B = \\dfrac{I_E}{1 + \\beta} \\;;\\; I_C = \\beta I_B$",
        "isCorrect": false
      },
      {
        "text": "$U_C = E_C + R_C I_C$",
        "isCorrect": true
      },
      {
        "text": "$U_C = E_C - R_C I_C$",
        "isCorrect": false
      }
    ],
    "explanation": "BJT là loại NPN có dòng $I_C$ đi từ nguồn $+E_C$ qua điện trở $R_C$ vào cực góp C, gây sụt áp $R_C I_C$. Do đó $U_C = E_C - R_C I_C$ (`d` đúng), còn `c` ghi dấu cộng $+ R_C I_C$ là **sai**.",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.11",
    "chapter": 3,
    "stem": "Cho sơ đồ mạch khuếch đại sau biết BJT có $U_{BE}$ và $\\beta$. Hãy nêu các công thức tính phân cực cho BJT. Đáp án nào **sai**?",
    "correct": "$U_C = E_C - R_C I_C$",
    "distractors": [
      "$I_B = \\dfrac{E_C - U_{BE}}{R_B + (1 + \\beta) R_E}$",
      "$I_E = (1 + \\beta) I_B \\;;\\; I_C = \\beta I_B$",
      "$U_E = R_E I_E \\;;\\; U_B = U_E + U_{BE}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = \\dfrac{E_C - U_{BE}}{R_B + (1 + \\beta) R_E}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = (1 + \\beta) I_B \\;;\\; I_C = \\beta I_B$",
        "isCorrect": false
      },
      {
        "text": "$U_E = R_E I_E \\;;\\; U_B = U_E + U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "$U_C = E_C - R_C I_C$",
        "isCorrect": true
      }
    ],
    "explanation": "Các công thức `a`, `b`, `c` đều đúng với vòng phân cực B–E của mạch CC. Phương án `d` **sai** vì mạch cực góp chung nối cực C trực tiếp lên nguồn $+E_C$ (không có $R_C$, nên $U_C = E_C$).",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.12",
    "chapter": 3,
    "stem": "Cho sơ đồ mạch khuếch đại sau biết BJT có $U_{BE}$ và $\\beta$. Hãy nêu các công thức tính phân cực cho BJT. Đáp án nào **sai**?",
    "correct": "$U_E = R_E I_E \\;;\\; U_B = U_E - U_{BE}$",
    "distractors": [
      "$I_B = \\dfrac{E_C - U_{BE}}{R_{B1} + R_{B2} + (1 + \\beta)(R_E + R_C)}$",
      "$I_E = (1 + \\beta) I_B \\;;\\; I_C = \\beta I_B$",
      "$U_C = E_C - R_C I_E$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = \\dfrac{E_C - U_{BE}}{R_{B1} + R_{B2} + (1 + \\beta)(R_E + R_C)}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = (1 + \\beta) I_B \\;;\\; I_C = \\beta I_B$",
        "isCorrect": false
      },
      {
        "text": "$U_E = R_E I_E \\;;\\; U_B = U_E - U_{BE}$",
        "isCorrect": true
      },
      {
        "text": "$U_C = E_C - R_C I_E$",
        "isCorrect": false
      }
    ],
    "explanation": "- `a` đúng theo KVL vòng $+E_C \\to R_C \\to R_{B2} \\to R_{B1} \\to B \\to E \\to R_E$: $E_C - (I_C+I_B)R_C - I_B(R_{B1}+R_{B2}) - U_{BE} - I_E R_E = 0$, với $I_C + I_B = I_E = (1+\\beta)I_B$.\n  - `b` đúng theo quan hệ dòng BJT.\n  - `d` đúng vì dòng chảy qua $R_C$ bằng tổng $I_C + I_B = I_E$, nên $U_C = E_C - R_C I_E$.\n  - `c` **sai** vì với BJT NPN thì $U_{BE} = U_B - U_E > 0 \\Rightarrow U_B = U_E + U_{BE}$, không phải $U_E - U_{BE}$.",
    "image": "diagrams/fig_bjt_ec_htap.webp"
  },
  {
    "id": "3.13",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau. Hãy tính gần đúng phân cực cho BJT. Đáp án nào **sai**? Biết $E_C = 20\\,\\text{V};\\; R_1 = 91\\,\\text{k}\\Omega;\\; R_2 = 12\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}2\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_s = 0{,}6\\,\\text{k}\\Omega;\\; r_0 = 50\\,\\text{k}\\Omega;\\; \\beta = 90/\\text{Si}$.",
    "correct": "$U_B = 3{,}33\\,\\text{V}$",
    "distractors": [
      "$U_B = 2{,}33\\,\\text{V}$",
      "$U_E = 1{,}63\\,\\text{V}$",
      "$U_C = 10{,}87\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_B = 2{,}33\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_E = 1{,}63\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_C = 10{,}87\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_B = 3{,}33\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Áp dụng phương pháp tính gần đúng theo yêu cầu đề bài:\n  $$U_B \\approx \\frac{E_C R_2}{R_1 + R_2} = \\frac{20 \\times 12}{91 + 12} = \\frac{240}{103} \\approx 2{,}3301\\text{ V} \\approx 2{,}33\\text{ V} \\quad (\\text{`a` đúng})$$\n  $$U_E = U_B - U_{BE} = 2{,}33 - 0{,}7 = 1{,}63\\text{ V} \\quad (\\text{`b` đúng})$$\n  $$I_E = \\frac{U_E}{R_E} = \\frac{1{,}63}{1{,}2\\text{ k}\\Omega} \\approx 1{,}3584\\text{ mA}; \\quad I_C = \\frac{\\beta}{1+\\beta}I_E = \\frac{90}{91}\\times 1{,}3584 \\approx 1{,}3435\\text{ mA}$$\n  $$U_C = E_C - R_C I_C = 20 - 6{,}8 \\times 1{,}3435 \\approx 10{,}864\\text{ V} \\approx 10{,}87\\text{ V} \\quad (\\text{`c` đúng})$$\n  Do đó phương án `d` ($U_B = 3{,}33\\text{ V}$) là **sai**.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.14",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau. Hãy tính gần đúng phân cực cho BJT. Đáp án nào **sai**? Biết $E_C = 20\\,\\text{V};\\; R_1 = 91\\,\\text{k}\\Omega;\\; R_2 = 12\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}2\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_s = 0{,}6\\,\\text{k}\\Omega;\\; r_0 = 50\\,\\text{k}\\Omega;\\; \\beta = 90/\\text{Si}$.",
    "correct": "$U_C = 15{,}2\\,\\text{V}$",
    "distractors": [
      "$I_E = 1{,}36\\,\\text{mA}$",
      "$I_B = 14{,}9\\,\\mu\\text{A}$",
      "$I_C = 1{,}34\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_E = 1{,}36\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 14{,}9\\,\\mu\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "$I_C = 1{,}34\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_C = 15{,}2\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Từ các giá trị tính gần đúng ở Câu `3.13`:\n  - $I_E = \\frac{1{,}63\\text{ V}}{1{,}2\\text{ k}\\Omega} = 1{,}3584\\text{ mA} \\approx 1{,}36\\text{ mA}$ (`a` đúng).\n  - $I_B = \\frac{I_E}{1+\\beta} = \\frac{1{,}3584\\text{ mA}}{91} \\approx 14{,}93\\ \\mu\\text{A} \\approx 14{,}9\\ \\mu\\text{A}$ (`b` đúng).\n  - $I_C = \\beta I_B = 90 \\times 14{,}93\\ \\mu\\text{A} \\approx 1{,}3435\\text{ mA} \\approx 1{,}34\\text{ mA}$ (`c` đúng).\n  - $U_C = 20 - 6{,}8 \\times 1{,}3435 \\approx 10{,}87\\text{ V} \\neq 15{,}2\\text{ V}$ $\\Rightarrow$ `d` **sai**.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.15",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở vào, điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại dòng điện. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0$.",
    "correct": "$K_i = K_u \\dfrac{R_v}{R_t}$",
    "distractors": [
      "$R_v = R_1 // R_2 // \\beta r_e$",
      "$R_{ra} = r_0 // R_C$",
      "$K_u = -\\dfrac{r_0 // R_C // R_t}{r_e}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_1 // R_2 // \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = r_0 // R_C$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -\\dfrac{r_0 // R_C // R_t}{r_e}$",
        "isCorrect": false
      },
      {
        "text": "$K_i = K_u \\dfrac{R_v}{R_t}$",
        "isCorrect": true
      }
    ],
    "explanation": "Theo quy ước chiều dòng điện của giáo trình (tr. 82, $i_{ra}$ đi vào cực góp và ngược chiều với $u_{ra}/R_t$), hệ số khuếch đại dòng điện là $K_i = -K_u \\frac{R_v}{R_t}$ (vì với EC thì $K_u < 0$ nên $K_i > 0$). Phương án `d` thiếu dấu trừ (`-`) nên **sai**. Các phương án `a`, `b`, `c` đều đúng.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.16",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại điện áp tổng và hệ số khuếch đại công suất. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0 = \\infty$.",
    "correct": "$R_{ra} = r_0 + R_C = \\infty$",
    "distractors": [
      "$K_u = -\\dfrac{R_C // R_t}{r_e}$",
      "$K_{u\\Sigma} = K_u \\dfrac{R_v}{R_s + R_v}$",
      "$K_p = |K_u||K_i|$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = r_0 + R_C = \\infty$",
        "isCorrect": true
      },
      {
        "text": "$K_u = -\\dfrac{R_C // R_t}{r_e}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u\\Sigma} = K_u \\dfrac{R_v}{R_s + R_v}$",
        "isCorrect": false
      },
      {
        "text": "$K_p = |K_u||K_i|$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở ra của mạch EC là $R_{ra} = r_0 // R_C$. Khi $r_0 = \\infty$ thì $R_{ra} = \\infty // R_C = R_C$, không thể bằng $r_0 + R_C = \\infty$. Vậy `a` **sai**. Các phương án `b`, `c`, `d` đều đúng.",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.17",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở vào, điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại dòng điện. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0$.",
    "correct": "$K_u = -\\dfrac{r_0 // R_C // R_t}{r_e}$",
    "distractors": [
      "$R_v = R_E // r_e$",
      "$R_{ra} = r_0 // R_C$",
      "$K_i = -K_u \\dfrac{R_v}{R_t}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_E // r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = r_0 // R_C$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -\\dfrac{r_0 // R_C // R_t}{r_e}$",
        "isCorrect": true
      },
      {
        "text": "$K_i = -K_u \\dfrac{R_v}{R_t}$",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch khuếch đại cực gốc chung (BC) cho điện áp ra **cùng pha** với điện áp vào nên $K_u > 0$: $K_u = +\\frac{r_0 // R_C // R_t}{r_e}$. Phương án `c` có dấu trừ (`-`) nên **sai**. Các công thức `a`, `b`, `d` đều đúng theo Tóm tắt lý thuyết (tr. 82).",
    "image": "diagrams/fig_bjt_bc_rng.webp"
  },
  {
    "id": "3.18",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại điện áp tổng và hệ số khuếch đại công suất. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0 = \\infty$.",
    "correct": "$K_p = -|K_u||K_i|$",
    "distractors": [
      "$R_{ra} = R_C$",
      "$K_u = \\dfrac{R_C // R_t}{r_e}$",
      "$K_{u\\Sigma} = K_u \\dfrac{R_v}{R_s + R_v}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_C$",
        "isCorrect": false
      },
      {
        "text": "$K_u = \\dfrac{R_C // R_t}{r_e}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u\\Sigma} = K_u \\dfrac{R_v}{R_s + R_v}$",
        "isCorrect": false
      },
      {
        "text": "$K_p = -|K_u||K_i|$",
        "isCorrect": true
      }
    ],
    "explanation": "Hệ số khuếch đại công suất $K_p = \\frac{P_{ra}}{P_v} = |K_u||K_i| > 0$, không thể mang dấu âm. Do đó `d` **sai**.",
    "image": "diagrams/fig_bjt_bc_rng.webp"
  },
  {
    "id": "3.19",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở vào, điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại dòng điện. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0$.",
    "correct": "$K_u = \\dfrac{(r_0 // R_E // R_t)}{(r_0 // R_E // R_t) - r_e}$",
    "distractors": [
      "$R_v = R_B // [\\beta r_e + (1 + \\beta) R'_t] \\;;\\; R'_t = (r_0 // R_E // R_t)$",
      "$R_{ra} = r_0 // R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
      "$K_i = -K_u \\dfrac{R_v}{R_t}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_B // [\\beta r_e + (1 + \\beta) R'_t] \\;;\\; R'_t = (r_0 // R_E // R_t)$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = r_0 // R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
        "isCorrect": false
      },
      {
        "text": "$K_u = \\dfrac{(r_0 // R_E // R_t)}{(r_0 // R_E // R_t) - r_e}$",
        "isCorrect": true
      },
      {
        "text": "$K_i = -K_u \\dfrac{R_v}{R_t}$",
        "isCorrect": false
      }
    ],
    "explanation": "Ở mạch lặp lại cực phát (CC) với $R'_t = r_0 // R_E // R_t$, theo mạch phân áp xoay chiều từ cực gốc đến cực phát ta có $K_u = \\frac{R'_t}{R'_t + r_e} < 1$. Phương án `c` ghi mẫu số là $(r_0 // R_E // R_t) - r_e$ (sai dấu ở $-r_e$) nên **sai**. Các phương án `a`, `b`, `d` đều đúng.",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.20",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại có sơ đồ sau. Hãy nêu các công thức tính điện trở ra, hệ số khuếch đại điện áp, hệ số khuếch đại điện áp tổng và điện trở vào. Đáp án nào **sai**? Biết BJT có $r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$, $\\beta$ và $r_0 = \\infty$.",
    "correct": "$K_{u\\Sigma} = K_u \\dfrac{R_s + R_v}{R_v}$",
    "distractors": [
      "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
      "$K_u = \\dfrac{(R_E // R_t)}{r_e + (R_E // R_t)} \\approx 1$",
      "$R_v = R_B // [\\beta r_e + (1 + \\beta) R'_t] \\;;\\; R'_t = (R_E // R_t)$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
        "isCorrect": false
      },
      {
        "text": "$K_u = \\dfrac{(R_E // R_t)}{r_e + (R_E // R_t)} \\approx 1$",
        "isCorrect": false
      },
      {
        "text": "$K_{u\\Sigma} = K_u \\dfrac{R_s + R_v}{R_v}$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_B // [\\beta r_e + (1 + \\beta) R'_t] \\;;\\; R'_t = (R_E // R_t)$",
        "isCorrect": false
      }
    ],
    "explanation": "Do cầu chia áp đầu vào giữa nội trở nguồn $R_s$ và điện trở vào $R_v$ nên $u_v = u_s \\frac{R_v}{R_s + R_v} \\Rightarrow K_{u\\Sigma} = \\frac{u_{ra}}{u_s} = K_u \\frac{R_v}{R_s + R_v}$. Phương án `c` viết nghịch đảo phân thức thành $\\frac{R_s + R_v}{R_v}$ nên **sai**.",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.21",
    "chapter": 3,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Mạch khuếch đại cực góp chung khuếch đại cả điện áp và dòng điện",
    "distractors": [
      "Mạch khuếch đại cực góp chung còn gọi là mạch khuếch đại lặp lại điện áp",
      "Mạch khuếch đại cực góp chung còn gọi là mạch khuếch đại tải cực phát",
      "Mạch khuếch đại cực góp chung có điện áp ra lặp lại điện áp vào"
    ],
    "orderedOptions": [
      {
        "text": "Mạch khuếch đại cực góp chung còn gọi là mạch khuếch đại lặp lại điện áp",
        "isCorrect": false
      },
      {
        "text": "Mạch khuếch đại cực góp chung còn gọi là mạch khuếch đại tải cực phát",
        "isCorrect": false
      },
      {
        "text": "Mạch khuếch đại cực góp chung có điện áp ra lặp lại điện áp vào",
        "isCorrect": false
      },
      {
        "text": "Mạch khuếch đại cực góp chung khuếch đại cả điện áp và dòng điện",
        "isCorrect": true
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 81 mục 3), mạch CC có hệ số khuếch đại dòng lớn nhưng **không khuếch đại được điện áp** ($K_u \\le 1$). Vì vậy phát biểu `d` là **sai**."
  },
  {
    "id": "3.22",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết dòng phân cực $I_E = 1{,}36\\,\\text{mA}$. Hãy tính hệ số khuếch đại điện áp $K_u$. Đáp án nào **đúng**? Biết $E_C = 20\\,\\text{V};\\; R_1 = 91\\,\\text{k}\\Omega;\\; R_2 = 12\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}2\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_s = 0{,}6\\,\\text{k}\\Omega;\\; r_0 = \\infty;\\; \\beta = 90/\\text{Si}$.",
    "correct": "$-101$",
    "distractors": [
      "$101$",
      "$-138$",
      "$=138$"
    ],
    "orderedOptions": [
      {
        "text": "$-101$",
        "isCorrect": true
      },
      {
        "text": "$101$",
        "isCorrect": false
      },
      {
        "text": "$-138$",
        "isCorrect": false
      },
      {
        "text": "$=138$",
        "isCorrect": false
      }
    ],
    "explanation": "$$r_e = \\frac{26\\text{ mV}}{I_E(\\text{mA})} = \\frac{26}{1{,}36} \\approx 19{,}118\\ \\Omega$$\n  $$R'_t = R_C // R_t = \\frac{6{,}8 \\times 2{,}7}{6{,}8 + 2{,}7} = \\frac{18{,}36}{9{,}5} \\approx 1{,}9326\\text{ k}\\Omega = 1932{,}6\\ \\Omega$$\n  $$K_u = -\\frac{R'_t}{r_e} = -\\frac{1932{,}6}{19{,}118} \\approx -101{,}09 \\approx -101$$\n  Chọn `a`.\n\n**Lưu ý giáo trình:** Phương án nhiễu `d` bị lỗi in ký tự thành `=138` (lẽ ra là `138` hoặc `+138`)",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.23",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết điện trở $r_e = 19{,}1\\,\\Omega$. Hãy tính điện trở vào. Đáp án nào **đúng**? Biết $E_C = 20\\,\\text{V};\\; R_1 = 91\\,\\text{k}\\Omega;\\; R_2 = 12\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}2\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_s = 0{,}6\\,\\text{k}\\Omega;\\; r_0 = \\infty;\\; \\beta = 90/\\text{Si}$.",
    "correct": "$R_v = 1{,}47\\,\\text{k}\\Omega$",
    "distractors": [
      "$R_v = 2{,}47\\,\\text{k}\\Omega$",
      "$R_v = 0{,}47\\,\\text{k}\\Omega$",
      "$R_v = 1{,}17\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = 2{,}47\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_v = 0{,}47\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_v = 1{,}47\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$R_v = 1{,}17\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "$$\\beta r_e = 90 \\times 19{,}1\\ \\Omega = 1719\\ \\Omega = 1{,}719\\text{ k}\\Omega$$\n  $$R_1 // R_2 = \\frac{91 \\times 12}{91 + 12} = \\frac{1092}{103} \\approx 10{,}602\\text{ k}\\Omega$$\n  $$R_v = R_1 // R_2 // \\beta r_e = \\frac{10{,}602 \\times 1{,}719}{10{,}602 + 1{,}719} \\approx 1{,}479\\text{ k}\\Omega$$\n  (Nếu làm tròn trung gian $R_1 // R_2 \\approx 10{,}6\\text{ k}\\Omega$ và $\\beta r_e \\approx 1{,}71\\text{ k}\\Omega$ theo thói quen của sách sẽ thu được $10{,}6 // 1{,}71 = 1{,}472\\text{ k}\\Omega \\approx 1{,}47\\text{ k}\\Omega$). Chọn `c`.\n\n**Lưu ý giáo trình:** Sai khác làm tròn nhỏ ở chữ số thập phân thứ hai (`1,479 kΩ` vs `1,47 kΩ`); phương án `c` là đáp án đúng duy nhất",
    "image": "diagrams/fig_bjt_ec_phanap.webp"
  },
  {
    "id": "3.24",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau. Hãy tính gần đúng phân cực cho BJT. Đáp án nào **sai**? Biết $E_C = 22\\,\\text{V};\\; R_1 = 56\\,\\text{k}\\Omega;\\; R_2 = 8{,}2\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}5\\,\\text{k}\\Omega;\\; R_t = 5{,}6\\,\\text{k}\\Omega;\\; r_0 = \\infty;\\; \\beta = 99/\\text{Si}$.",
    "correct": "$I_E = 1{,}64\\,\\text{mA}$",
    "distractors": [
      "$U_B \\approx 2{,}8\\,\\text{V}$",
      "$U_E = 2{,}1\\,\\text{V}$",
      "$I_E = 1{,}4\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_B \\approx 2{,}8\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_E = 2{,}1\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = 1{,}4\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I_E = 1{,}64\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Kiểm tra điều kiện tính gần đúng: $\\beta R_E = 99 \\times 1{,}5 = 148{,}5\\text{ k}\\Omega \\ge 10 R_2 = 82\\text{ k}\\Omega$ (thỏa mãn).\n  $$U_B \\approx \\frac{22 \\times 8{,}2}{56 + 8{,}2} = \\frac{180{,}4}{64{,}2} \\approx 2{,}81\\text{ V} \\approx 2{,}8\\text{ V} \\quad (\\text{`a` đúng})$$\n  $$U_E = U_B - U_{BE} = 2{,}8 - 0{,}7 = 2{,}1\\text{ V} \\quad (\\text{`b` đúng})$$\n  $$I_E = \\frac{U_E}{R_E} = \\frac{2{,}1\\text{ V}}{1{,}5\\text{ k}\\Omega} = 1{,}4\\text{ mA} \\quad (\\text{`c` đúng})$$\n  Do đó `d` ($I_E = 1{,}64\\text{ mA}$) là **sai**.",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.25",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết $r_e = 18{,}6\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp $K_u$. Đáp án nào **đúng**? Biết $E_C = 22\\,\\text{V};\\; R_1 = 56\\,\\text{k}\\Omega;\\; R_2 = 8{,}2\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}5\\,\\text{k}\\Omega;\\; R_t = 5{,}6\\,\\text{k}\\Omega;\\; r_0 = \\infty;\\; \\beta = 99/\\text{Si}$.",
    "correct": "$K_u = 167$",
    "distractors": [
      "$K_u = -167$",
      "$K_u = 67$",
      "$K_u = -67$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = 167$",
        "isCorrect": true
      },
      {
        "text": "$K_u = -167$",
        "isCorrect": false
      },
      {
        "text": "$K_u = 67$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -67$",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch BC có điện áp ra cùng pha với điện áp vào nên $K_u > 0$:\n  $$R'_t = R_C // R_t = \\frac{6{,}8 \\times 5{,}6}{6{,}8 + 5{,}6} = \\frac{38{,}08}{12{,}4} \\approx 3{,}071\\text{ k}\\Omega \\approx 3{,}1\\text{ k}\\Omega$$\n  $$K_u = \\frac{R'_t}{r_e} = \\frac{3100}{18{,}6} \\approx 166{,}7 \\approx 167$$\n  *(nếu không làm tròn $R'_t$: $\\frac{3071}{18{,}6} \\approx 165{,}1$)*. Chọn `a`.\n\n**Lưu ý giáo trình:** Kết quả `167` thu được do sách làm tròn trung gian $R'_t \\approx 3{,}1\\text{ k}\\Omega$",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.26",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết $r_e = 18{,}6\\,\\Omega$. Hãy tính điện trở vào. Đáp án nào **đúng**? Biết $E_C = 22\\,\\text{V};\\; R_1 = 56\\,\\text{k}\\Omega;\\; R_2 = 8{,}2\\,\\text{k}\\Omega;\\; R_C = 6{,}8\\,\\text{k}\\Omega;\\; R_E = 1{,}5\\,\\text{k}\\Omega;\\; R_t = 5{,}6\\,\\text{k}\\Omega;\\; r_0 = \\infty;\\; \\beta = 99/\\text{Si}$.",
    "correct": "$R_v = 18{,}4\\,\\Omega$",
    "distractors": [
      "$R_v = 28{,}4\\,\\Omega$",
      "$R_v = 8{,}4\\,\\Omega$",
      "$R_v = 25{,}4\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = 28{,}4\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_v = 18{,}4\\,\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$R_v = 8{,}4\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_v = 25{,}4\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Với mạch cực gốc chung (BC):\n  $$R_v = R_E // r_e = \\frac{1500 \\times 18{,}6}{1500 + 18{,}6} = \\frac{27900}{1518{,}6} \\approx 18{,}372\\ \\Omega \\approx 18{,}4\\ \\Omega$$\n  Chọn `b`.",
    "image": "diagrams/fig_bjt_bc_phanap.webp"
  },
  {
    "id": "3.27",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại biết các thông số như hình dưới đây. Công thức nào cho phép tính được hệ số khuếch đại điện áp của mạch? Biết $E_C = 12\\,\\text{V};\\; R_1 = 40\\,\\text{k}\\Omega;\\; R_2 = 10\\,\\text{k}\\Omega;\\; R_C = 5\\,\\text{k}\\Omega;\\; R_{E1} = 200\\,\\Omega;\\; R_{E2} = 1{,}8\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_S = 500\\,\\Omega;\\; r_0 = \\infty;\\; \\beta = 100/\\text{Si};\\; R'_t = R_C // R_t;\\; r_e = \\dfrac{26(\\text{mV})}{I_E(\\text{mA})}$.",
    "correct": "$K_u = -\\dfrac{R'_t}{r_e + R_{E1}}$",
    "distractors": [
      "$K_u = \\dfrac{R'_t}{r_e + R_{E1}}$",
      "$K_u = -\\dfrac{R'_t}{r_e}$",
      "$K_u = -\\dfrac{R'_t}{R_{E1}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = \\dfrac{R'_t}{r_e + R_{E1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -\\dfrac{R'_t}{r_e + R_{E1}}$",
        "isCorrect": true
      },
      {
        "text": "$K_u = -\\dfrac{R'_t}{r_e}$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -\\dfrac{R'_t}{R_{E1}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_E$ nối tắt $R_{E2}$ xuống đất nên ở cực phát chỉ còn điện trở $R_{E1}$ không bị nối tắt. Do mạch EC đảo pha ($K_u < 0$), $K_u = -\\frac{R'_t}{r_e + R_{E1}}$. Chọn `b`.",
    "image": "diagrams/fig_bjt_ec_re1_re2.webp"
  },
  {
    "id": "3.28",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết các thông số như hình dưới đây. Công thức nào cho phép tính được điện trở vào của mạch? Biết $E_C = 12\\,\\text{V};\\; R_1 = 40\\,\\text{k}\\Omega;\\; R_2 = 10\\,\\text{k}\\Omega;\\; R_C = 5\\,\\text{k}\\Omega;\\; R_{E1} = 200\\,\\Omega;\\; R_{E2} = 1{,}8\\,\\text{k}\\Omega;\\; R_t = 2{,}7\\,\\text{k}\\Omega;\\; R_S = 500\\,\\Omega;\\; r_0 = \\infty;\\; \\beta = 100/\\text{Si}$.",
    "correct": "$R_v = R_1 // R_2 // [\\beta r_e + (1 + \\beta) R_{E1}]$",
    "distractors": [
      "$R_v = R_1 // [\\beta r_e + (1 + \\beta) R_{E1}]$",
      "$R_v = R_1 // R_2 // \\beta r_e$",
      "$R_v = R_2 // [\\beta r_e + (1 + \\beta) R_{E1}]$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_1 // [\\beta r_e + (1 + \\beta) R_{E1}]$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_2 // \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_2 // [\\beta r_e + (1 + \\beta) R_{E1}]$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_2 // [\\beta r_e + (1 + \\beta) R_{E1}]$",
        "isCorrect": true
      }
    ],
    "explanation": "Trở kháng nhìn vào cực gốc B khi cực E còn $R_{E1}$ chưa nối tắt là $Z_b = \\beta r_e + (1+\\beta)R_{E1}$. Mắc song song với cầu phân áp $R_1 // R_2$ ở xoay chiều ta có $R_v = R_1 // R_2 // [\\beta r_e + (1+\\beta)R_{E1}]$. Chọn `d`.",
    "image": "diagrams/fig_bjt_ec_re1_re2.webp"
  },
  {
    "id": "3.29",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết BJT có $r_0 = \\infty;\\; r_e;\\; \\beta$. Công thức nào cho phép tính được điện trở vào của mạch?",
    "correct": "$R_V = R_{B1} // \\beta r_e$",
    "distractors": [
      "$R_V = R_{B1} // R_{B2} // \\beta r_e$",
      "$R_V = R_{B2} // \\beta r_e$",
      "$R_V = R_{B1} // R_{B2}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_V = R_{B1} // R_{B2} // \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_V = R_{B2} // \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_V = R_{B1} // \\beta r_e$",
        "isCorrect": true
      },
      {
        "text": "$R_V = R_{B1} // R_{B2}$",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_B$ nối tắt nút giữa $R_{B1}$ và $R_{B2}$ xuống đất, nên ở phía đầu vào chỉ còn điện trở $R_{B1}$ mắc song song với trở kháng cực B ($\\beta r_e$, do $C_E$ nối tắt $R_E$). Do đó $R_V = R_{B1} // \\beta r_e$. Chọn `c`.",
    "image": "diagrams/fig_bjt_ec_htap.webp"
  },
  {
    "id": "3.30",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết BJT có $r_0 = \\infty;\\; r_e;\\; \\beta$. Công thức nào cho phép tính được điện trở ra của mạch?",
    "correct": "$R_{ra} = R_{B2} // R_C$",
    "distractors": [
      "$R_{ra} = R_{B1} // R_C$",
      "$R_{ra} = R_{B1} // R_{B2} // R_C$",
      "$R_{ra} = R_{B1} // R_{B2}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_{B2} // R_C$",
        "isCorrect": true
      },
      {
        "text": "$R_{ra} = R_{B1} // R_C$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_{B1} // R_{B2} // R_C$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_{B1} // R_{B2}$",
        "isCorrect": false
      }
    ],
    "explanation": "Do tụ $C_B$ nối tắt đầu bên trái của $R_{B2}$ xuống đất về xoay chiều, khi tắt nguồn vào ($i_b = 0 \\Rightarrow \\beta i_b = 0$) nhìn từ cực C có $R_{B2}$ mắc song song với $R_C$ (và $r_0 = \\infty$). Vậy $R_{ra} = R_{B2} // R_C$. Chọn `a`.",
    "image": "diagrams/fig_bjt_ec_htap.webp"
  },
  {
    "id": "3.31",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết BJT có $r_0 = \\infty;\\; r_e;\\; \\beta;\\; R'_t = R_E // R_t$. Công thức nào cho phép tính được điện trở ra của mạch?",
    "correct": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
    "distractors": [
      "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + R_B}{\\beta + 1}$",
      "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = r_e$",
      "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{(R_B // R_S)}{\\beta + 1}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$",
        "isCorrect": true
      },
      {
        "text": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{\\beta r_e + R_B}{\\beta + 1}$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_E // R'_{ra} \\;;\\; R'_{ra} = \\dfrac{(R_B // R_S)}{\\beta + 1}$",
        "isCorrect": false
      }
    ],
    "explanation": "Khi ngắn mạch nguồn tín hiệu $u_s = 0$, điện trở tương đương nối từ cực B xuống đất là $R_B // R_S$. Điện trở nhìn ngược vào cực phát E là $R'_{ra} = \\frac{\\beta r_e + (R_B // R_S)}{\\beta + 1}$, mắc song song với $R_E$ cho $R_{ra} = R_E // R'_{ra}$. Chọn `a`.",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.32",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại hình sau biết BJT có $r_0 = \\infty;\\; r_e;\\; \\beta;\\; R'_t = R_E // R_t$. Công thức nào cho phép tính được điện trở vào của mạch?",
    "correct": "$R_v = R_B // R'_v \\;;\\; R'_v = \\beta r_e + (\\beta + 1) R'_t$",
    "distractors": [
      "$R_v = R_B // R'_v \\;;\\; R'_v = \\beta r_e$",
      "$R_v = R_B // R'_v \\;;\\; R'_v = (\\beta + 1) R'_t$",
      "$R_v = R_B$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_B // R'_v \\;;\\; R'_v = \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_B // R'_v \\;;\\; R'_v = \\beta r_e + (\\beta + 1) R'_t$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_B // R'_v \\;;\\; R'_v = (\\beta + 1) R'_t$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_B$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 82 mục CC), trở kháng nhìn vào cực B khi tải cực phát tương đương là $R'_t = R_E // R_t$ bằng $R'_v = \\beta r_e + (\\beta + 1)R'_t$, do đó $R_v = R_B // R'_v$. Chọn `b`.",
    "image": "diagrams/fig_bjt_cc.webp"
  },
  {
    "id": "3.33",
    "chapter": 3,
    "stem": "Trong các phát biểu dưới đây phát biểu nào **sai**? Mạch khuếch đại dùng BJT mắc cực phát chung (EC) có đặc điểm:",
    "correct": "Trở kháng vào lớn",
    "distractors": [
      "Hệ số khuếch đại điện áp và dòng điện lớn",
      "Điện áp ra đảo pha với điện áp vào",
      "Trở kháng ra lớn"
    ],
    "orderedOptions": [
      {
        "text": "Hệ số khuếch đại điện áp và dòng điện lớn",
        "isCorrect": false
      },
      {
        "text": "Trở kháng vào lớn",
        "isCorrect": true
      },
      {
        "text": "Điện áp ra đảo pha với điện áp vào",
        "isCorrect": false
      },
      {
        "text": "Trở kháng ra lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 81 mục 2), mạch khuếch đại cực phát chung (EC) có **điện trở vào nhỏ**, không phải lớn. Vậy `b` **sai**."
  },
  {
    "id": "3.34",
    "chapter": 3,
    "stem": "Trong các phát biểu dưới đây phát biểu nào **sai**? Mạch khuếch đại dùng BJT mắc cực gốc chung (BC) có đặc điểm:",
    "correct": "Điện áp ra ngược pha với điện áp vào",
    "distractors": [
      "Không khuếch đại được dòng chỉ khuếch đại được áp",
      "Trở kháng vào nhỏ",
      "Trở kháng ra lớn"
    ],
    "orderedOptions": [
      {
        "text": "Không khuếch đại được dòng chỉ khuếch đại được áp",
        "isCorrect": false
      },
      {
        "text": "Trở kháng vào nhỏ",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ngược pha với điện áp vào",
        "isCorrect": true
      },
      {
        "text": "Trở kháng ra lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 81 mục 4), mạch khuếch đại cực gốc chung (BC) có điện áp ra **cùng pha** với điện áp vào. Do đó `c` **sai**."
  },
  {
    "id": "3.35",
    "chapter": 3,
    "stem": "Trong các phát biểu dưới đây phát biểu nào **sai**? Mạch khuếch đại dùng BJT mắc cực góp chung (CC) có đặc điểm:",
    "correct": "Không khuếch đại được dòng chỉ khuếch đại được áp",
    "distractors": [
      "Trở kháng vào rất lớn",
      "Điện áp ra cùng pha với điện áp vào",
      "Trở kháng ra rất thấp"
    ],
    "orderedOptions": [
      {
        "text": "Không khuếch đại được dòng chỉ khuếch đại được áp",
        "isCorrect": true
      },
      {
        "text": "Trở kháng vào rất lớn",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra cùng pha với điện áp vào",
        "isCorrect": false
      },
      {
        "text": "Trở kháng ra rất thấp",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch cực góp chung (CC) có hệ số khuếch đại dòng lớn và **không khuếch đại được áp** ($K_u \\le 1$). Phương án `a` mô tả đặc điểm của mạch BC nên **sai**."
  },
  {
    "id": "3.36",
    "chapter": 3,
    "stem": "Cho mạch điện như hình vẽ, tính điện áp $U_{DS}$. Đáp án nào **đúng**?",
    "correct": "$9\\,\\text{V}$",
    "distractors": [
      "$11\\,\\text{V}$",
      "$17\\,\\text{V}$",
      "$5\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$11\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$17\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$9\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "$$U_{GS} = U_G - U_S = 0 - 0 = 0\\text{ V}$$\n  $$I_D = I_{DSS}\\left(1 - \\frac{U_{GS}}{U_P}\\right)^2 = 5\\text{ mA} \\times (1 - 0)^2 = 5\\text{ mA}$$\n  $$U_{DS} = V_{DD} - I_D R_D = 20 - 5 \\times 2{,}2 = 20 - 11 = 9\\text{ V}$$\n  Kiểm tra điều kiện thắt kênh: $U_{DS} = 9\\text{ V} \\ge U_{GS} - U_P = 3\\text{ V}$ (thỏa mãn). Chọn `d`.",
    "image": "diagrams/fig_3_36.webp"
  },
  {
    "id": "3.37",
    "chapter": 3,
    "stem": "Hãy cho biết JFET trong sơ đồ sau được mắc theo cách nào?",
    "correct": "Cực nguồn chung",
    "distractors": [
      "Cực cửa chung",
      "Cực máng chung",
      "Cực phát chung"
    ],
    "orderedOptions": [
      {
        "text": "Cực cửa chung",
        "isCorrect": false
      },
      {
        "text": "Cực máng chung",
        "isCorrect": false
      },
      {
        "text": "Cực nguồn chung",
        "isCorrect": true
      },
      {
        "text": "Cực phát chung",
        "isCorrect": false
      }
    ],
    "explanation": "Tín hiệu vào đặt vào cực cửa (G), tín hiệu ra lấy trên cực máng (D), cực nguồn (S) nối đất xoay chiều qua tụ thoát $C_S$ làm cực chung $\\Rightarrow$ mắc cực nguồn chung. Chọn `c`.",
    "image": "diagrams/fig_jfet_cs_tuphancuc.webp"
  },
  {
    "id": "3.38",
    "chapter": 3,
    "stem": "JFET trong sơ đồ sau được phân cực theo cách nào?",
    "correct": "Tự phân cực",
    "distractors": [
      "Phân cực hồi tiếp âm điện áp",
      "Phân cực cố định",
      "Phân cực bằng mạch phân áp"
    ],
    "orderedOptions": [
      {
        "text": "Tự phân cực",
        "isCorrect": true
      },
      {
        "text": "Phân cực hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Phân cực cố định",
        "isCorrect": false
      },
      {
        "text": "Phân cực bằng mạch phân áp",
        "isCorrect": false
      }
    ],
    "explanation": "Do $I_G = 0 \\Rightarrow U_G = 0\\text{ V}$, nên điện áp phân cực $U_{GS} = -R_S I_D$ được tạo tự động bởi chính sụt áp của dòng $I_D$ trên $R_S$. Đây là phương pháp tự phân cực. Chọn `a`.",
    "image": "diagrams/fig_jfet_cs_tuphancuc.webp"
  },
  {
    "id": "3.39",
    "chapter": 3,
    "stem": "JFET trong sơ đồ sau được phân cực theo cách nào?",
    "correct": "Phân cực cố định",
    "distractors": [
      "Tự phân cực",
      "Phân cực hồi tiếp âm điện áp",
      "Phân cực bằng mạch phân áp"
    ],
    "orderedOptions": [
      {
        "text": "Tự phân cực",
        "isCorrect": false
      },
      {
        "text": "Phân cực hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Phân cực cố định",
        "isCorrect": true
      },
      {
        "text": "Phân cực bằng mạch phân áp",
        "isCorrect": false
      }
    ],
    "explanation": "Nguồn một chiều $E_G$ đặt trực tiếp điện áp âm cố định lên cực G ($U_{GS} = -E_G$ vì $I_G = 0$). Đây là phương pháp phân cực cố định. Chọn `c`.",
    "image": "diagrams/fig_3_39.webp"
  },
  {
    "id": "3.40",
    "chapter": 3,
    "stem": "JFET trong sơ đồ sau được phân cực theo cách nào?",
    "correct": "Phân cực bằng mạch phân áp",
    "distractors": [
      "Tự phân cực",
      "Phân cực hồi tiếp âm điện áp",
      "Phân cực cố định"
    ],
    "orderedOptions": [
      {
        "text": "Tự phân cực",
        "isCorrect": false
      },
      {
        "text": "Phân cực hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Phân cực cố định",
        "isCorrect": false
      },
      {
        "text": "Phân cực bằng mạch phân áp",
        "isCorrect": true
      }
    ],
    "explanation": "Điện áp $U_G = \\frac{E_D R_2}{R_1 + R_2}$ do cầu phân áp $R_1, R_2$ cung cấp $\\Rightarrow$ phân cực bằng mạch phân áp. Chọn `d`.",
    "image": "diagrams/fig_3_40.webp"
  },
  {
    "id": "3.41",
    "chapter": 3,
    "stem": "E-MOSFET trong sơ đồ sau được phân cực theo cách nào?",
    "correct": "Phân cực hồi tiếp âm điện áp",
    "distractors": [
      "Tự phân cực",
      "Phân cực cố định",
      "Phân cực bằng mạch phân áp"
    ],
    "orderedOptions": [
      {
        "text": "Tự phân cực",
        "isCorrect": false
      },
      {
        "text": "Phân cực hồi tiếp âm điện áp",
        "isCorrect": true
      },
      {
        "text": "Phân cực cố định",
        "isCorrect": false
      },
      {
        "text": "Phân cực bằng mạch phân áp",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở $R_G$ nối trực tiếp từ cực máng D về cực cửa G tạo vòng hồi tiếp âm điện áp một chiều ($U_{GS} = U_{DS} = E_D - R_D I_D$ vì $I_G = 0$). Đây là phân cực hồi tiếp âm điện áp. Chọn `b`.",
    "image": "diagrams/fig_3_41.webp"
  },
  {
    "id": "3.42",
    "chapter": 3,
    "stem": "E-MOSFET trong sơ đồ sau được phân cực theo cách nào?",
    "correct": "Phân cực bằng mạch phân áp",
    "distractors": [
      "Tự phân cực",
      "Phân cực hồi tiếp âm điện áp",
      "Phân cực cố định"
    ],
    "orderedOptions": [
      {
        "text": "Tự phân cực",
        "isCorrect": false
      },
      {
        "text": "Phân cực hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Phân cực cố định",
        "isCorrect": false
      },
      {
        "text": "Phân cực bằng mạch phân áp",
        "isCorrect": true
      }
    ],
    "explanation": "Điện áp một chiều tại cực G được thiết lập qua cầu chia áp $R_1, R_2$ $\\Rightarrow$ phân cực bằng mạch phân áp. Chọn `d`.",
    "image": "diagrams/fig_3_42.webp"
  },
  {
    "id": "3.43",
    "chapter": 3,
    "stem": "Cho mạch điện như hình vẽ, tính điện áp $U_{DS}$. Đáp án nào **đúng**?",
    "correct": "$7{,}5\\,\\text{V}$",
    "distractors": [
      "$11\\,\\text{V}$",
      "$0\\,\\text{V}$",
      "$9\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$11\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$0\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$9\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$7{,}5\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "$$U_{GS} = U_G = -2\\text{ V}$$\n  $$I_D = I_{DSS}\\left(1 - \\frac{U_{GS}}{U_P}\\right)^2 = 3\\left(1 - \\frac{-2}{-4}\\right)^2 = 3 \\times 0{,}5^2 = 0{,}75\\text{ mA}$$\n  $$U_{DS} = V_{DD} - I_D R_D = 15 - 0{,}75 \\times 10 = 7{,}5\\text{ V}$$\n  Kiểm tra vùng thắt kênh: $U_{DS} = 7{,}5\\text{ V} \\ge U_{GS} - U_P = -2 - (-4) = 2\\text{ V}$ (thỏa mãn). Chọn `d`.",
    "image": "diagrams/fig_3_43.webp"
  },
  {
    "id": "3.44",
    "chapter": 3,
    "stem": "Cho mạch điện như hình vẽ, tính điện áp $U_{DS}$ nếu biết $I_D = 12\\,\\text{mA}$. Đáp án nào **đúng**? Cho $U_{DD} = 25\\,\\text{V};\\; R_G = 100\\,\\text{M}\\Omega;\\; R_D = 1\\,\\text{k}\\Omega$.",
    "correct": "$13\\,\\text{V}$",
    "distractors": [
      "$25\\,\\text{V}$",
      "$0\\,\\text{V}$",
      "$15\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$25\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$0\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$15\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$13\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Vì cực S nối đất ($U_S = 0\\text{ V}$):\n  $$U_{DS} = U_{DD} - I_D R_D = 25 - 12 \\times 1 = 13\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_3_44.webp"
  },
  {
    "id": "3.45",
    "chapter": 3,
    "stem": "Cho mạch điện như hình vẽ, tính điện áp $U_{DS}$ nếu biết $I_D = 10\\,\\text{mA}$. Đáp án nào **đúng**? Cho $U_{DD} = 25\\,\\text{V};\\; R_G = 100\\,\\text{M}\\Omega;\\; R_D = 1\\,\\text{k}\\Omega;\\; R_S = 0{,}5\\,\\text{k}\\Omega$.",
    "correct": "$10\\,\\text{V}$",
    "distractors": [
      "$5\\,\\text{V}$",
      "$25\\,\\text{V}$",
      "$15\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$10\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$25\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$15\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì dòng cực cửa $I_G = 0$ nên $I_S = I_D = 10\\text{ mA}$:\n  $$U_{DS} = U_{DD} - I_D(R_D + R_S) = 25 - 10 \\times (1 + 0{,}5) = 25 - 15 = 10\\text{ V}$$\n  Chọn `b`.",
    "image": "diagrams/fig_jfet_cs_tuphancuc.webp"
  },
  {
    "id": "3.46",
    "chapter": 3,
    "stem": "Cho mạch điện như hình vẽ, tính dòng điện cực máng $I_D$. Đáp án nào **đúng**?",
    "correct": "$0{,}25\\,\\text{mA}$",
    "distractors": [
      "$5{,}55\\,\\text{mA}$",
      "$0{,}5\\,\\text{mA}$",
      "$4{,}72\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$5{,}55\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$0{,}25\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$0{,}5\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$4{,}72\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$k = \\frac{I_{D(on)}}{(U_{GS(on)} - U_T)^2} = \\frac{1\\text{ mA}}{(5 - 1)^2} = \\frac{1}{16} = 0{,}0625\\text{ mA/V}^2$$\n  Vì cực S nối đất ($U_S = 0\\text{ V}$) nên $U_{GS} = U_G = 3\\text{ V} > U_T = 1\\text{ V}$:\n  $$I_D = k(U_{GS} - U_T)^2 = 0{,}0625 \\times (3 - 1)^2 = 0{,}0625 \\times 4 = 0{,}25\\text{ mA}$$\n  Kiểm tra vùng bão hòa: $U_{DS} = 20 - 3{,}6 \\times 0{,}25 = 19{,}1\\text{ V} > U_{GS} - U_T = 2\\text{ V}$ (thỏa mãn). Chọn `b`.",
    "image": "diagrams/fig_3_46.webp"
  },
  {
    "id": "3.47",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của JFET như hình vẽ. Hãy tính hệ số khuếch đại điện áp $K_u$. Đáp án nào **đúng**? Biết $E_D = 15\\,\\text{V};\\; R_D = 2{,}7\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_S = 450\\,\\Omega;\\; R_t = 4{,}7\\,\\text{k}\\Omega;\\; I_{DSS} = 10\\,\\text{mA};\\; U_P = -3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$-6{,}1$",
    "distractors": [
      "$6{,}1$",
      "$-10{,}5$",
      "$10{,}5$"
    ],
    "orderedOptions": [
      {
        "text": "$-6{,}1$",
        "isCorrect": true
      },
      {
        "text": "$6{,}1$",
        "isCorrect": false
      },
      {
        "text": "$-10{,}5$",
        "isCorrect": false
      },
      {
        "text": "$10{,}5$",
        "isCorrect": false
      }
    ],
    "explanation": "$$g_{m0} = \\frac{2I_{DSS}}{|U_P|} = \\frac{2 \\times 10}{3} \\approx 6{,}667\\text{ mS}$$\n  $$R'_t = R_D // R_t = \\frac{2{,}7 \\times 4{,}7}{2{,}7 + 4{,}7} \\approx 1{,}7149\\text{ k}\\Omega$$\n  - Giải số chính xác phương trình bậc 2 cho điểm $Q$: $I_D = 10\\left(1 - \\frac{0{,}45 I_D}{3}\\right)^2 \\Rightarrow 0{,}225 I_D^2 - 4 I_D + 10 = 0 \\Rightarrow I_{DQ} = 3{,}009\\text{ mA}, U_{GSQ} = -1{,}354\\text{ V} \\Rightarrow g_m = 3{,}657\\text{ mS} \\Rightarrow K_u = -g_m R'_t \\approx -6{,}27$.\n  - Theo đọc đồ thị từ hình vẽ của sách ($U_{GSQ} \\approx -1{,}4\\text{ V}$):\n    $$g_m = 6{,}667\\left(1 - \\frac{-1{,}4}{-3}\\right) \\approx 3{,}556\\text{ mS} \\Rightarrow K_u = -3{,}556 \\times 1{,}7149 \\approx -6{,}10 \\approx -6{,}1$$\n    Giá trị $K_u = -6{,}1$ trùng khớp chính xác với giá trị cho trước lại ở đề Câu `3.49`. Chọn `a`.",
    "image": "diagrams/fig_3_47_50.webp"
  },
  {
    "id": "3.48",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại như hình vẽ, hãy tính điện trở vào $R_V$. Đáp án nào **đúng**? Biết $E_D = 15\\,\\text{V};\\; R_D = 2{,}7\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_S = 450\\,\\Omega;\\; R_t = 4{,}7\\,\\text{k}\\Omega;\\; I_{DSS} = 10\\,\\text{mA};\\; U_P = -3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$1\\,\\text{M}\\Omega$",
    "distractors": [
      "$820\\,\\text{k}\\Omega$",
      "$620\\,\\text{k}\\Omega$",
      "$1{,}2\\,\\text{M}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$820\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$620\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1\\,\\text{M}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$1{,}2\\,\\text{M}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì cực cửa G của JFET cách ly gần như hoàn toàn ($I_G \\approx 0 \\Rightarrow R_{i,\\text{FET}} \\to \\infty$), điện trở vào của tầng khuếch đại bằng chính điện trở thoát cực cửa $R_v = R_G = 1\\text{ M}\\Omega$. Chọn `c`.",
    "image": "diagrams/fig_3_47_50.webp"
  },
  {
    "id": "3.49",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại như hình vẽ. Hãy tính hệ số khuếch đại dòng điện $K_i$ nếu biết hệ số khuếch đại điện áp $K_u = -6{,}1$. Đáp án nào **đúng**? Biết $E_D = 15\\,\\text{V};\\; R_D = 2{,}7\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_S = 450\\,\\Omega;\\; R_t = 4{,}7\\,\\text{k}\\Omega;\\; I_{DSS} = 10\\,\\text{mA};\\; U_P = -3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$1298$",
    "distractors": [
      "$760$",
      "$1050$",
      "$850$"
    ],
    "orderedOptions": [
      {
        "text": "$760$",
        "isCorrect": false
      },
      {
        "text": "$1298$",
        "isCorrect": true
      },
      {
        "text": "$1050$",
        "isCorrect": false
      },
      {
        "text": "$850$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo quy ước công thức của giáo trình (tr. 82):\n  $$K_i = -K_u \\frac{R_v}{R_t} = -(-6{,}1)\\frac{10^6}{4{,}7 \\times 10^3} = \\frac{6100}{4{,}7} \\approx 1297{,}87 \\approx 1298$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_47_50.webp"
  },
  {
    "id": "3.50",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại như hình vẽ, hãy tính điện trở ra $R_{ra}$. Đáp án nào **đúng**? Biết $E_D = 15\\,\\text{V};\\; R_D = 2{,}7\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_S = 450\\,\\Omega;\\; R_t = 4{,}7\\,\\text{k}\\Omega;\\; I_{DSS} = 10\\,\\text{mA};\\; U_P = -3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$2{,}7\\,\\text{k}\\Omega$",
    "distractors": [
      "$1{,}7\\,\\text{k}\\Omega$",
      "$1\\,\\text{k}\\Omega$",
      "$450\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$2{,}7\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$1{,}7\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$450\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở ra của tầng khuếch đại (nhìn từ cực máng D không tính tải $R_t$, theo quy ước giáo trình tr. 82):\n  $$R_{ra} = r_d // R_D = \\infty // 2{,}7\\text{ k}\\Omega = 2{,}7\\text{ k}\\Omega$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_47_50.webp"
  },
  {
    "id": "3.51",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ, hãy nêu công thức tính điện trở vào $R_v$. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$R_v = R_G + (R_1 // R_2)$",
    "distractors": [
      "$R_v = R_1 // R_2$",
      "$R_v = R_G // R_1 // R_2$",
      "$R_v = R_G$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_1 // R_2$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_G // R_1 // R_2$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_G + (R_1 // R_2)$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_G$",
        "isCorrect": false
      }
    ],
    "explanation": "Ở chế độ xoay chiều, nguồn $+E_D$ nối đất xoay chiều nên $R_1$ mắc song song với $R_2$ tạo điện trở $R_1 // R_2$ nối xuống đất. Theo đúng sơ đồ vẽ trên hình, nhánh $R_1 // R_2$ mắc **nối tiếp** với $R_G$ từ cực G xuống đất (do $C_1$ nối trực tiếp vào cực G còn $R_G$ nằm giữa G và nút $R_1, R_2$). Vì trở kháng vào cực G của MOSFET rất lớn ($R_{i,\\text{MOS}} \\to \\infty$), ta thu được:\n  $$R_v = R_G + (R_1 // R_2)$$\n  Chọn `c`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.52",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ, hãy tính điện trở vào $R_v$. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$1{,}041\\,\\text{M}\\Omega$",
    "distractors": [
      "$200\\,\\text{k}\\Omega$",
      "$51\\,\\text{k}\\Omega$",
      "$41\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$200\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1{,}041\\,\\text{M}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$51\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$41\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R_1 // R_2 = \\frac{200 \\times 51}{200 + 51} = \\frac{10200}{251} \\approx 40{,}637\\text{ k}\\Omega \\approx 0{,}0406\\text{ M}\\Omega$$\n  $$R_v = R_G + (R_1 // R_2) = 1000 + 40{,}637 = 1040{,}637\\text{ k}\\Omega \\approx 1{,}041\\text{ M}\\Omega$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.53",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ có $U_{GSQ}$ và $g_{m0}$. Hãy nêu công thức tính độ dẫn $g_m$ của FET. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$g_m = g_{m0}\\left(1 - \\dfrac{U_{GSQ}}{U_P}\\right)$",
    "distractors": [
      "$g_m = g_{m0}\\left(\\dfrac{U_{GSQ}}{U_P} - 1\\right)$",
      "$g_m = g_{m0}\\left(1 + \\dfrac{U_{GSQ}}{U_P}\\right)$",
      "$g_m = g_{m0}\\left(1 - \\dfrac{U_{GSQ}}{U_P}\\right)^2$"
    ],
    "orderedOptions": [
      {
        "text": "$g_m = g_{m0}\\left(\\dfrac{U_{GSQ}}{U_P} - 1\\right)$",
        "isCorrect": false
      },
      {
        "text": "$g_m = g_{m0}\\left(1 - \\dfrac{U_{GSQ}}{U_P}\\right)$",
        "isCorrect": true
      },
      {
        "text": "$g_m = g_{m0}\\left(1 + \\dfrac{U_{GSQ}}{U_P}\\right)$",
        "isCorrect": false
      },
      {
        "text": "$g_m = g_{m0}\\left(1 - \\dfrac{U_{GSQ}}{U_P}\\right)^2$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 83) và đạo hàm phương trình Shockley $I_D = I_{DSS}(1 - U_{GS}/U_P)^2$ tại $Q$:\n  $$g_m = \\left.\\frac{dI_D}{dU_{GS}}\\right|_Q = \\frac{2I_{DSS}}{|U_P|}\\left(1 - \\frac{U_{GSQ}}{U_P}\\right) = g_{m0}\\left(1 - \\frac{U_{GSQ}}{U_P}\\right)$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.54",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ có $U_{GSQ} = -0{,}6\\,\\text{V},\\; I_{DQ} = 0{,}47\\,\\text{mA}$. Hãy tính độ dẫn $g_m$ của FET. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$0{,}38\\,\\text{mS}$",
    "distractors": [
      "$3{,}8\\,\\text{mS}$",
      "$38\\,\\text{mS}$",
      "$0{,}038\\,\\text{mS}$"
    ],
    "orderedOptions": [
      {
        "text": "$0{,}38\\,\\text{mS}$",
        "isCorrect": true
      },
      {
        "text": "$3{,}8\\,\\text{mS}$",
        "isCorrect": false
      },
      {
        "text": "$38\\,\\text{mS}$",
        "isCorrect": false
      },
      {
        "text": "$0{,}038\\,\\text{mS}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$g_{m0} = \\frac{2I_{DSS}}{|U_P|} = \\frac{2 \\times 0{,}9}{4} = 0{,}45\\text{ mS}$$\n  $$g_m = g_{m0}\\left(1 - \\frac{U_{GSQ}}{U_P}\\right) = 0{,}45\\left(1 - \\frac{-0{,}6}{-4}\\right) = 0{,}45 \\times 0{,}85 = 0{,}3825\\text{ mS} \\approx 0{,}38\\text{ mS}$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.55",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m$. Hãy nêu các công thức tính hệ số khuếch đại điện áp $K_u$ của mạch. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$K_u = -g_m R'_t = -g_m(R_D // R_t)$",
    "distractors": [
      "$K_u = -g_m R_D$",
      "$K_u = -g_m R_t$",
      "$K_u = g_m R'_t = g_m(R_D // R_t)$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = -g_m R_D$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -g_m R_t$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -g_m R'_t = -g_m(R_D // R_t)$",
        "isCorrect": true
      },
      {
        "text": "$K_u = g_m R'_t = g_m(R_D // R_t)$",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch mắc cực nguồn chung (CS) có $C_S$ nối tắt $R_S$ xuống đất về xoay chiều nên $u_{gs} = u_v$, còn dòng máng $i_d = g_m u_{gs}$ chạy qua tải xoay chiều tương đương $R'_t = R_D // R_t$ tạo điện áp ra ngược pha $u_{ra} = -g_m u_v (R_D // R_t) \\Rightarrow K_u = -g_m R'_t = -g_m(R_D // R_t)$. Chọn `c`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.56",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m = 0{,}38\\,\\text{mS}$. Hãy tính hệ số khuếch đại điện áp $K_u$ của mạch. Đáp án nào **đúng**? Biết $E_D = 20\\,\\text{V};\\; R_1 = 200\\,\\text{k}\\Omega;\\; R_2 = 51\\,\\text{k}\\Omega;\\; R_D = 10\\,\\text{k}\\Omega;\\; R_S = 10\\,\\text{k}\\Omega;\\; R_G = 1\\,\\text{M}\\Omega;\\; R_t = 8{,}2\\,\\text{k}\\Omega;\\; I_{DSS} = 0{,}9\\,\\text{mA};\\; U_P = -4\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$-1{,}71$",
    "distractors": [
      "$1{,}71$",
      "$2{,}71$",
      "$-2{,}71$"
    ],
    "orderedOptions": [
      {
        "text": "$1{,}71$",
        "isCorrect": false
      },
      {
        "text": "$-1{,}71$",
        "isCorrect": true
      },
      {
        "text": "$2{,}71$",
        "isCorrect": false
      },
      {
        "text": "$-2{,}71$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R'_t = R_D // R_t = \\frac{10 \\times 8{,}2}{10 + 8{,}2} = \\frac{82}{18{,}2} \\approx 4{,}5055\\text{ k}\\Omega$$\n  $$K_u = -g_m R'_t = -0{,}38 \\times 4{,}5055 \\approx -1{,}712 \\approx -1{,}71$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_51_56.webp"
  },
  {
    "id": "3.57",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại với thông số và đặc tính của E-MOSFET như hình vẽ sau. Hãy nêu công thức tính hệ số $k$. Đáp án nào **đúng**? Biết $E_D = 12\\,\\text{V};\\; R_D = 2\\,\\text{k}\\Omega;\\; R_G = 22\\,\\text{M}\\Omega;\\; R_t = 10\\,\\text{k}\\Omega;\\; I_{D(ON)} = 6\\,\\text{mA};\\; U_{GS(ON)} = 8\\,\\text{V};\\; U_T = 3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]^2}$",
    "distractors": [
      "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]^3}$",
      "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} + U_T]^2}$",
      "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]}$"
    ],
    "orderedOptions": [
      {
        "text": "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]^3}$",
        "isCorrect": false
      },
      {
        "text": "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} + U_T]^2}$",
        "isCorrect": false
      },
      {
        "text": "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]}$",
        "isCorrect": false
      },
      {
        "text": "$k = \\dfrac{I_{D(ON)}}{[U_{GS(ON)} - U_T]^2}$",
        "isCorrect": true
      }
    ],
    "explanation": "Phương trình đặc tuyến truyền đạt của E-MOSFET là $I_D = k(U_{GS} - U_T)^2$. Thay cặp tọa độ định mức $(U_{GS(ON)}, I_{D(ON)})$ ta có $k = \\frac{I_{D(ON)}}{[U_{GS(ON)} - U_T]^2}$. Chọn `d`.",
    "image": "diagrams/fig_3_57_61.webp"
  },
  {
    "id": "3.58",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của E-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ có $U_{GSQ}$. Hãy nêu công thức tính độ dẫn $g_m$ của E-MOSFET. Đáp án nào **đúng**? Biết $E_D = 12\\,\\text{V};\\; R_D = 2\\,\\text{k}\\Omega;\\; R_G = 22\\,\\text{M}\\Omega;\\; R_t = 10\\,\\text{k}\\Omega;\\; I_{D(ON)} = 6\\,\\text{mA};\\; U_{GS(ON)} = 8\\,\\text{V};\\; U_T = 3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$g_m = 2k(U_{GSQ} - U_T)$",
    "distractors": [
      "$g_m = 2k(U_{GSQ} + U_T)^2$",
      "$g_m = 2k(U_{GSQ} - U_T)^2$",
      "$g_m = 2k(U_{GSQ} + U_T)$"
    ],
    "orderedOptions": [
      {
        "text": "$g_m = 2k(U_{GSQ} + U_T)^2$",
        "isCorrect": false
      },
      {
        "text": "$g_m = 2k(U_{GSQ} - U_T)^2$",
        "isCorrect": false
      },
      {
        "text": "$g_m = 2k(U_{GSQ} + U_T)$",
        "isCorrect": false
      },
      {
        "text": "$g_m = 2k(U_{GSQ} - U_T)$",
        "isCorrect": true
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (tr. 83), lấy đạo hàm $I_D = k(U_{GS} - U_T)^2$ theo $U_{GS}$ tại điểm tĩnh $Q$ cho $g_m = 2k(U_{GSQ} - U_T)$. Chọn `d`.",
    "image": "diagrams/fig_3_57_61.webp"
  },
  {
    "id": "3.59",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của E-MOSFET như hình vẽ. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m$. Hãy nêu công thức tính điện trở vào $R_v$ của mạch. Đáp án nào **đúng**? Biết $E_D = 12\\,\\text{V};\\; R_D = 2\\,\\text{k}\\Omega;\\; R_G = 22\\,\\text{M}\\Omega;\\; R_t = 10\\,\\text{k}\\Omega;\\; I_{D(ON)} = 6\\,\\text{mA};\\; U_{GS(ON)} = 8\\,\\text{V};\\; U_T = 3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$R_v \\approx \\dfrac{R_G}{1 + g_m(R_D // R_t)}$",
    "distractors": [
      "$R_v = \\dfrac{R_G}{g_m(R_D // R_t)}$",
      "$R_v = R_G // [1 + g_m(R_D // R_t)]$",
      "$R_v = R_G$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v \\approx \\dfrac{R_G}{1 + g_m(R_D // R_t)}$",
        "isCorrect": true
      },
      {
        "text": "$R_v = \\dfrac{R_G}{g_m(R_D // R_t)}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_G // [1 + g_m(R_D // R_t)]$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_G$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng định lý Miller cho điện trở hồi tiếp $R_G$ nối giữa đầu vào G và đầu ra D có hệ số khuếch đại điện áp $K_u \\approx -g_m(R_D // R_t)$ (khi $R_G \\gg R_D // R_t$):\n  $$R_v = \\frac{R_G}{1 - K_u} \\approx \\frac{R_G}{1 + g_m(R_D // R_t)}$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_57_61.webp"
  },
  {
    "id": "3.60",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của E-MOSFET như hình vẽ. Hãy nêu công thức tính điện trở ra $R_{ra}$ của mạch. Đáp án nào **đúng**? Biết $E_D = 12\\,\\text{V};\\; R_D = 2\\,\\text{k}\\Omega;\\; R_G = 22\\,\\text{M}\\Omega;\\; R_t = 10\\,\\text{k}\\Omega;\\; I_{D(ON)} = 6\\,\\text{mA};\\; U_{GS(ON)} = 8\\,\\text{V};\\; U_T = 3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$R_{ra} \\approx R_D$",
    "distractors": [
      "$R_{ra} = R_D // R_G$",
      "$R_{ra} = R_D // R_t$",
      "$R_{ra} \\approx R_G$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_D // R_G$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} \\approx R_D$",
        "isCorrect": true
      },
      {
        "text": "$R_{ra} = R_D // R_t$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} \\approx R_G$",
        "isCorrect": false
      }
    ],
    "explanation": "Khi nối tắt nguồn tín hiệu vào ($u_v = 0$) để tính điện trở ra (không tính tải $R_t$), ta có $u_{gs} = u_v = 0 \\Rightarrow g_m u_{gs} = 0$ (nguồn dòng hở mạch). Khi đó, nhánh $R_D$ nối từ D xuống đất xoay chiều, nhánh $R_G$ nối từ D về G (tức xuống đất do $u_v = 0$), mắc song song với $r_d = \\infty$:\n  $$R_{ra} = r_d // R_D // R_G = R_D // R_G$$\n  Vì $R_G = 22\\text{ M}\\Omega \\gg R_D = 2\\text{ k}\\Omega$ nên $R_D // R_G = 1{,}9998\\text{ k}\\Omega \\approx R_D$.\n  Theo quy ước công thức xấp xỉ chuẩn của giáo trình và sách Boylestad (giống ký hiệu `≈` ở câu `3.59` và phần *Tóm tắt lý thuyết* tr. 82), chọn `b` (`R_{ra} ≈ R_D`).",
    "image": "diagrams/fig_3_57_61.webp"
  },
  {
    "id": "3.61",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại và đặc tính của D-MOSFET. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m = 1{,}68\\,\\text{mS}$. Hãy tính hệ số khuếch đại điện áp $K_u$ của mạch. Đáp án nào **đúng**? Biết $E_D = 12\\,\\text{V};\\; R_D = 2\\,\\text{k}\\Omega;\\; R_G = 22\\,\\text{M}\\Omega;\\; R_t = 10\\,\\text{k}\\Omega;\\; I_{D(ON)} = 6\\,\\text{mA};\\; U_{GS(ON)} = 8\\,\\text{V};\\; U_T = 3\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$K_u = -2{,}8$",
    "distractors": [
      "$K_u = 2{,}8$",
      "$K_u = 4{,}8$",
      "$K_u = -4{,}8$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = -2{,}8$",
        "isCorrect": true
      },
      {
        "text": "$K_u = 2{,}8$",
        "isCorrect": false
      },
      {
        "text": "$K_u = 4{,}8$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -4{,}8$",
        "isCorrect": false
      }
    ],
    "explanation": "Do $R_G = 22\\text{ M}\\Omega \\gg R_D // R_t$:\n  $$R'_t = R_D // R_t = \\frac{2 \\times 10}{2 + 10} = \\frac{20}{12} \\approx 1{,}6667\\text{ k}\\Omega$$\n  $$K_u = -g_m R'_t = -1{,}68 \\times 1{,}6667 = -2{,}8$$\n  Chọn `a`.\n\n**Lưu ý giáo trình:** **Lỗi in đề:** Lời dẫn đề bài in nhầm chữ `D-MOSFET` (`\"Cho mạch khuếch đại và đặc tính của D-MOSFET\"`), nhưng sơ đồ ký hiệu linh kiện, đường đặc tuyến truyền đạt và thông số ($U_T = 3\\text{ V}, I_{D(ON)} = 6\\text{ mA}, U_{GS(ON)} = 8\\text{ V}$) là **E-MOSFET** (cùng mạch với `3.57`–`3.60`)",
    "image": "diagrams/fig_3_57_61.webp"
  },
  {
    "id": "3.62",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại với thông số và đặc tính của E-MOSFET như hình vẽ sau. Hãy tính hệ số $k$. Đáp án nào **đúng**? Biết $E_D = 40\\,\\text{V};\\; R_1 = 22\\,\\text{M}\\Omega;\\; R_2 = 18\\,\\text{M}\\Omega;\\; R_D = 3\\,\\text{k}\\Omega;\\; R_S = 10{,}5\\,\\text{k}\\Omega;\\; R_t = 6{,}8\\,\\text{k}\\Omega;\\; I_{D(ON)} = 3\\,\\text{mA};\\; U_{GS(ON)} = 10\\,\\text{V};\\; U_T = 5\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$k = 0{,}12 \\cdot 10^{-3}\\,\\text{A/V}^2$",
    "distractors": [
      "$k = 1{,}2 \\cdot 10^{-3}\\,\\text{A/V}^2$",
      "$k = 0{,}12 \\cdot 10^{-4}\\,\\text{A/V}^2$",
      "$k = 0{,}12 \\cdot 10^{-2}\\,\\text{A/V}^2$"
    ],
    "orderedOptions": [
      {
        "text": "$k = 1{,}2 \\cdot 10^{-3}\\,\\text{A/V}^2$",
        "isCorrect": false
      },
      {
        "text": "$k = 0{,}12 \\cdot 10^{-3}\\,\\text{A/V}^2$",
        "isCorrect": true
      },
      {
        "text": "$k = 0{,}12 \\cdot 10^{-4}\\,\\text{A/V}^2$",
        "isCorrect": false
      },
      {
        "text": "$k = 0{,}12 \\cdot 10^{-2}\\,\\text{A/V}^2$",
        "isCorrect": false
      }
    ],
    "explanation": "$$k = \\frac{I_{D(ON)}}{(U_{GS(ON)} - U_T)^2} = \\frac{3 \\times 10^{-3}}{(10 - 5)^2} = \\frac{3 \\times 10^{-3}}{25} = 0{,}12 \\times 10^{-3}\\text{ A/V}^2$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_62_64.webp"
  },
  {
    "id": "3.63",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại với thông số và đặc tính của E-MOSFET như hình vẽ sau. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m$. Hãy nêu công thức tính hệ số khuếch đại điện áp $K_u$. Đáp án nào **đúng**? Biết $E_D = 40\\,\\text{V};\\; R_1 = 22\\,\\text{M}\\Omega;\\; R_2 = 18\\,\\text{M}\\Omega;\\; R_D = 3\\,\\text{k}\\Omega;\\; R_S = 10{,}5\\,\\text{k}\\Omega;\\; R_t = 6{,}8\\,\\text{k}\\Omega;\\; I_{D(ON)} = 3\\,\\text{mA};\\; U_{GS(ON)} = 10\\,\\text{V};\\; U_T = 5\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$K_u \\approx -\\dfrac{g_m(R_D // R_t)}{1 + g_m R_S}$",
    "distractors": [
      "$K_u \\approx \\dfrac{g_m(R_D // R_t)}{1 + g_m R_S}$",
      "$K_u \\approx -\\dfrac{g_m(R_D // R_t)}{1 - g_m R_S}$",
      "$K_u \\approx \\dfrac{g_m(R_D // R_t)}{1 - g_m R_S}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u \\approx \\dfrac{g_m(R_D // R_t)}{1 + g_m R_S}$",
        "isCorrect": false
      },
      {
        "text": "$K_u \\approx -\\dfrac{g_m(R_D // R_t)}{1 + g_m R_S}$",
        "isCorrect": true
      },
      {
        "text": "$K_u \\approx -\\dfrac{g_m(R_D // R_t)}{1 - g_m R_S}$",
        "isCorrect": false
      },
      {
        "text": "$K_u \\approx \\dfrac{g_m(R_D // R_t)}{1 - g_m R_S}$",
        "isCorrect": false
      }
    ],
    "explanation": "Với mạch CS không nối tắt $R_S$ ($r_d = \\infty$), dòng xoay chiều $i_d = g_m u_{gs}$ đi qua $R_S$ gây sụt áp $u_s = g_m R_S u_{gs}$, nên:\n  $$u_v = u_{gs} + u_s = u_{gs}(1 + g_m R_S), \\quad u_{ra} = -g_m u_{gs}(R_D // R_t)$$\n  $$\\Rightarrow K_u = \\frac{u_{ra}}{u_v} = -\\frac{g_m(R_D // R_t)}{1 + g_m R_S}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_62_64.webp"
  },
  {
    "id": "3.64",
    "chapter": 3,
    "stem": "Cho mạch khuếch đại với thông số và đặc tính của E-MOSFET như hình vẽ sau. Biết tại điểm làm việc tĩnh $Q$ tranzito có độ dẫn là $g_m = 0{,}72\\,\\text{mS}$. Hãy tính hệ số khuếch đại điện áp $K_u$. Đáp án nào **đúng**? Biết $E_D = 40\\,\\text{V};\\; R_1 = 22\\,\\text{M}\\Omega;\\; R_2 = 18\\,\\text{M}\\Omega;\\; R_D = 3\\,\\text{k}\\Omega;\\; R_S = 10{,}5\\,\\text{k}\\Omega;\\; R_t = 6{,}8\\,\\text{k}\\Omega;\\; I_{D(ON)} = 3\\,\\text{mA};\\; U_{GS(ON)} = 10\\,\\text{V};\\; U_T = 5\\,\\text{V};\\; r_d = \\infty$.",
    "correct": "$-0{,}18$",
    "distractors": [
      "$0{,}18$",
      "$1{,}8$",
      "$-12{,}8$"
    ],
    "orderedOptions": [
      {
        "text": "$-0{,}18$",
        "isCorrect": true
      },
      {
        "text": "$0{,}18$",
        "isCorrect": false
      },
      {
        "text": "$1{,}8$",
        "isCorrect": false
      },
      {
        "text": "$-12{,}8$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R_D // R_t = \\frac{3 \\times 6{,}8}{3 + 6{,}8} = \\frac{20{,}4}{9{,}8} \\approx 2{,}0816\\text{ k}\\Omega$$\n  $$K_u = -\\frac{g_m(R_D // R_t)}{1 + g_m R_S} = -\\frac{0{,}72 \\times 2{,}0816}{1 + 0{,}72 \\times 10{,}5} = -\\frac{1{,}4988}{1 + 7{,}56} = -\\frac{1{,}4988}{8{,}56} \\approx -0{,}1751 \\approx -0{,}18$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_62_64.webp"
  },
  {
    "id": "3.65",
    "chapter": 3,
    "stem": "Cho sơ đồ mạch khuếch đại vi sai như hình sau. Tùy theo cách đưa tín hiệu tới đầu vào mà bộ khuếch đại vi sai có các chế độ làm việc khác nhau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Nếu đưa hai tín hiệu khác nhau tới hai đầu vào có chế độ đồng pha",
    "distractors": [
      "Nếu đưa tín hiệu tới một đầu vào, đầu còn lại nối mass có chế độ đơn",
      "Nếu đưa hai tín hiệu khác nhau tới hai đầu vào có chế độ vi sai",
      "Nếu đưa cùng một tín hiệu đồng thời tới hai đầu vào có chế độ đồng pha"
    ],
    "orderedOptions": [
      {
        "text": "Nếu đưa tín hiệu tới một đầu vào, đầu còn lại nối mass có chế độ đơn",
        "isCorrect": false
      },
      {
        "text": "Nếu đưa hai tín hiệu khác nhau tới hai đầu vào có chế độ vi sai",
        "isCorrect": false
      },
      {
        "text": "Nếu đưa hai tín hiệu khác nhau tới hai đầu vào có chế độ đồng pha",
        "isCorrect": true
      },
      {
        "text": "Nếu đưa cùng một tín hiệu đồng thời tới hai đầu vào có chế độ đồng pha",
        "isCorrect": false
      }
    ],
    "explanation": "Khi đưa hai tín hiệu khác nhau (cụ thể là lệch/ngược pha) tới hai đầu vào $u_{v1}, u_{v2}$ thì mạch làm việc ở **chế độ vi sai** (`b` đúng), không phải chế độ đồng pha (chế độ đồng pha là khi $u_{v1} = u_{v2}$, như nêu ở `d`). Do đó `c` là phát biểu **sai**.",
    "image": "diagrams/fig_3_65.webp"
  },
  {
    "id": "3.66",
    "chapter": 3,
    "stem": "Một bộ khuếch đại vi sai tốt cần có:",
    "correct": "Hệ số khuếch đại vi sai lớn và hệ số khuếch đại đồng pha nhỏ",
    "distractors": [
      "Hệ số khuếch đại vi sai nhỏ và hệ số khuếch đại đồng pha lớn",
      "Trở kháng vào lớn và hệ số khuếch đại đồng pha lớn",
      "Hệ số khuếch đại vi sai lớn và hệ số khuếch đại đồng pha lớn"
    ],
    "orderedOptions": [
      {
        "text": "Hệ số khuếch đại vi sai nhỏ và hệ số khuếch đại đồng pha lớn",
        "isCorrect": false
      },
      {
        "text": "Hệ số khuếch đại vi sai lớn và hệ số khuếch đại đồng pha nhỏ",
        "isCorrect": true
      },
      {
        "text": "Trở kháng vào lớn và hệ số khuếch đại đồng pha lớn",
        "isCorrect": false
      },
      {
        "text": "Hệ số khuếch đại vi sai lớn và hệ số khuếch đại đồng pha lớn",
        "isCorrect": false
      }
    ],
    "explanation": "Bộ khuếch đại vi sai tốt phải khuếch đại mạnh tín hiệu vi sai hữu ích ($K_{vs}$ lớn) đồng thời triệt tiêu tối đa nhiễu đồng pha ($K_{đp}$ nhỏ) để hệ số nén tín hiệu đồng pha $CMRR = \\left|\\frac{K_{vs}}{K_{đp}}\\right|$ càng lớn càng tốt. Chọn `b`."
  },
  {
    "id": "3.67",
    "chapter": 3,
    "stem": "Các bộ khuếch đại chọn lọc cao tần thường dùng khung cộng hưởng làm trở kháng tải nên còn được gọi là bộ khuếch đại cộng hưởng. Sơ đồ nguyên lý một số bộ khuếch đại cộng hưởng như hỡnh sau. Phớt biểu nào dưới đây là **sai**?",
    "correct": "Trong sơ đồ hình 2 BJT mắc cực gốc chung, sơ đồ hình 3 BJT mắc cực phát chung",
    "distractors": [
      "Sơ đồ tầng khuếch đại cộng hưởng về cơ bản cũng giống như các sơ đồ mạch khuếch đại tín hiệu nhỏ đó biết, chỉ khác là điện trở tải $R_C$ được thay thế bằng một khung cộng hưởng LC",
      "Hệ số KĐ điện áp của mạch hình 1 bằng $\\dot{K}_u = -\\dfrac{\\beta Z_{LC}}{r_{be}}$, với $Z_{LC}$ là trở kháng của khung cộng hưởng LC",
      "Trong các sơ đồ thực tế (hình 2 và 3), để tránh dòng một chiều chảy qua cuộn cảm của khung có lõi ferit làm ảnh hưởng đến từ thông của nó thường đấu cực góp của tranzito qua một phần cuộn cảm"
    ],
    "orderedOptions": [
      {
        "text": "Sơ đồ tầng khuếch đại cộng hưởng về cơ bản cũng giống như các sơ đồ mạch khuếch đại tín hiệu nhỏ đó biết, chỉ khác là điện trở tải $R_C$ được thay thế bằng một khung cộng hưởng LC",
        "isCorrect": false
      },
      {
        "text": "Hệ số KĐ điện áp của mạch hình 1 bằng $\\dot{K}_u = -\\dfrac{\\beta Z_{LC}}{r_{be}}$, với $Z_{LC}$ là trở kháng của khung cộng hưởng LC",
        "isCorrect": false
      },
      {
        "text": "Trong các sơ đồ thực tế (hình 2 và 3), để tránh dòng một chiều chảy qua cuộn cảm của khung có lõi ferit làm ảnh hưởng đến từ thông của nó thường đấu cực góp của tranzito qua một phần cuộn cảm",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 2 BJT mắc cực gốc chung, sơ đồ hình 3 BJT mắc cực phát chung",
        "isCorrect": true
      }
    ],
    "explanation": "- Hình 2: cực E nối đất xoay chiều qua tụ thoát $C_E$, tín hiệu vào ở B và ra ở C $\\Rightarrow$ BJT mắc **cực phát chung (EC)**.\n  - Hình 3: cực B nối đất xoay chiều qua tụ $C_1$, tín hiệu vào ở E và ra ở C $\\Rightarrow$ BJT mắc **cực gốc chung (BC)**.\n  Phát biểu `d` kết luận ngược hoàn toàn giữa Hình 2 và Hình 3 nên `d` là phát biểu **sai**.\n\n**Lưu ý giáo trình:** **Lỗi chính tả in ấn:** trong đề bài in `\"hỡnh sau\"` (đúng là `\"hình sau\"`), `\"Phớt biểu\"` (đúng là `\"Phát biểu\"`), và trong phương án `a` in `\"đó biết\"` (đúng là `\"đã biết\"`). Lưu ý kỹ thuật phụ ở phương án `c`: việc trích một phần cuộn cảm $L_3$ chủ yếu nhằm phối hợp trở kháng để giảm suy giảm phẩm chất $Q$ của khung cộng hưởng, tuy nhiên sách chấp nhận phát biểu `c` là đúng và đặt lỗi trực tiếp hiển nhiên ở `d`",
    "image": "diagrams/fig_3_67.webp"
  },
  {
    "id": "3.68",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 12\\,\\text{V};\\; R_B = 240\\,\\text{k}\\Omega;\\; R_C = 2{,}2\\,\\text{k}\\Omega$; BJT Si có $\\beta = 50$.",
    "correct": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
    "distractors": [
      "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
      "$I_B = 37{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}23\\,\\text{V}$",
      "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 37{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}23\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$I_B = \\frac{U_{CC} - U_{BE}}{R_B} = \\frac{12 - 0{,}7}{240\\text{ k}\\Omega} = 47{,}083\\ \\mu\\text{A} \\approx 47{,}08\\ \\mu\\text{A}$$\n  $$I_C = \\beta I_B = 50 \\times 47{,}083\\ \\mu\\text{A} = 2{,}354\\text{ mA} \\approx 2{,}35\\text{ mA}$$\n  $$U_C = U_{CC} - I_C R_C = 12 - 2{,}35 \\times 2{,}2 = 12 - 5{,}17 = 6{,}83\\text{ V}$$\n  Chọn `c`.",
    "image": "diagrams/fig_3_68.webp"
  },
  {
    "id": "3.69",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 20\\,\\text{V};\\; R_B = 430\\,\\text{k}\\Omega;\\; R_C = 2\\,\\text{k}\\Omega;\\; R_E = 1\\,\\text{k}\\Omega$; BJT Si có $\\beta = 50$.",
    "correct": "$I_B = 40{,}1\\,\\mu\\text{A};\\; I_C = 2{,}01\\,\\text{mA};\\; U_C = 15{,}98\\,\\text{V}$",
    "distractors": [
      "$I_B = 40{,}1\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 14{,}98\\,\\text{V}$",
      "$I_B = 37{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 12{,}32\\,\\text{V}$",
      "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 15{,}98\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 40{,}1\\,\\mu\\text{A};\\; I_C = 1{,}35\\,\\text{mA};\\; U_C = 14{,}98\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 37{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 12{,}32\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 15{,}98\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 40{,}1\\,\\mu\\text{A};\\; I_C = 2{,}01\\,\\text{mA};\\; U_C = 15{,}98\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "$$I_B = \\frac{U_{CC} - U_{BE}}{R_B + (1+\\beta)R_E} = \\frac{20 - 0{,}7}{430 + 51 \\times 1} = \\frac{19{,}3}{481} \\approx 40{,}125\\ \\mu\\text{A} \\approx 40{,}1\\ \\mu\\text{A}$$\n  $$I_C = \\beta I_B = 50 \\times 40{,}125\\ \\mu\\text{A} \\approx 2{,}006\\text{ mA} \\approx 2{,}01\\text{ mA}$$\n  $$U_C = U_{CC} - I_C R_C = 20 - 2{,}01 \\times 2 = 15{,}98\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_3_69.webp"
  },
  {
    "id": "3.70",
    "chapter": 3,
    "stem": "Tính áp và dòng phân cực $U_B$, $I_E$ và $I_B$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 22\\,\\text{V};\\; R_1 = 39\\,\\text{k}\\Omega;\\; R_2 = 3{,}9\\,\\text{k}\\Omega;\\; R_C = 10\\,\\text{k}\\Omega;\\; R_E = 1{,}5\\,\\text{k}\\Omega$; BJT có $\\beta = 100$.",
    "correct": "$U_B = 2\\,\\text{V};\\; I_E = 0{,}867\\,\\text{mA};\\; I_B = 8{,}67\\,\\mu\\text{A}$",
    "distractors": [
      "$U_B = 2\\,\\text{V};\\; I_E = 0{,}567\\,\\text{mA};\\; I_B = 5{,}67\\,\\mu\\text{A}$",
      "$U_B = 2{,}5\\,\\text{V};\\; I_E = 0{,}767\\,\\text{mA};\\; I_B = 7{,}67\\,\\mu\\text{A}$",
      "$U_B = 2{,}2\\,\\text{V};\\; I_E = 0{,}767\\,\\text{mA};\\; I_B = 8{,}67\\,\\mu\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_B = 2\\,\\text{V};\\; I_E = 0{,}567\\,\\text{mA};\\; I_B = 5{,}67\\,\\mu\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "$U_B = 2\\,\\text{V};\\; I_E = 0{,}867\\,\\text{mA};\\; I_B = 8{,}67\\,\\mu\\text{A}$",
        "isCorrect": true
      },
      {
        "text": "$U_B = 2{,}5\\,\\text{V};\\; I_E = 0{,}767\\,\\text{mA};\\; I_B = 7{,}67\\,\\mu\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "$U_B = 2{,}2\\,\\text{V};\\; I_E = 0{,}767\\,\\text{mA};\\; I_B = 8{,}67\\,\\mu\\text{A}$",
        "isCorrect": false
      }
    ],
    "explanation": "Kiểm tra điều kiện tính gần đúng (tr. 81): $\\beta R_E = 100 \\times 1{,}5 = 150\\text{ k}\\Omega \\ge 10 R_2 = 39\\text{ k}\\Omega$ (thỏa mãn).\n  $$U_B \\approx \\frac{U_{CC} R_2}{R_1 + R_2} = \\frac{22 \\times 3{,}9}{39 + 3{,}9} = \\frac{85{,}8}{42{,}9} = 2\\text{ V}$$\n  $$U_E = U_B - U_{BE} = 2 - 0{,}7 = 1{,}3\\text{ V} \\Rightarrow I_E = \\frac{U_E}{R_E} = \\frac{1{,}3}{1{,}5\\text{ k}\\Omega} \\approx 0{,}8667\\text{ mA} \\approx 0{,}867\\text{ mA}$$\n  $$I_B = \\frac{I_E}{1+\\beta} = \\frac{0{,}8667\\text{ mA}}{101} \\approx 8{,}58\\ \\mu\\text{A}; \\quad \\text{theo xấp xỉ sách } I_B \\approx \\frac{I_E}{\\beta} = \\frac{0{,}867\\text{ mA}}{100} = 8{,}67\\ \\mu\\text{A}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_70.webp"
  },
  {
    "id": "3.71",
    "chapter": 3,
    "stem": "Tính áp và dòng phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 10\\,\\text{V};\\; R_B = 250\\,\\text{k}\\Omega;\\; R_C = 4{,}7\\,\\text{k}\\Omega;\\; R_E = 1{,}2\\,\\text{k}\\Omega$; BJT có $\\beta = 90$.",
    "correct": "$I_B = 11{,}91\\,\\mu\\text{A};\\; I_C = 1{,}07\\,\\text{mA};\\; U_C = 4{,}91\\,\\text{V}$",
    "distractors": [
      "$I_B = 21{,}91\\,\\mu\\text{A};\\; I_C = 1{,}07\\,\\text{mA};\\; U_C = 5{,}13\\,\\text{V}$",
      "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
      "$I_B = 17{,}12\\,\\mu\\text{A};\\; I_C = 1{,}15\\,\\text{mA};\\; U_C = 3{,}67\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 11{,}91\\,\\mu\\text{A};\\; I_C = 1{,}07\\,\\text{mA};\\; U_C = 4{,}91\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_B = 21{,}91\\,\\mu\\text{A};\\; I_C = 1{,}07\\,\\text{mA};\\; U_C = 5{,}13\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}35\\,\\text{mA};\\; U_C = 6{,}83\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 17{,}12\\,\\mu\\text{A};\\; I_C = 1{,}15\\,\\text{mA};\\; U_C = 3{,}67\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo quy ước xấp xỉ $\\beta \\approx 1 + \\beta$ ở mẫu thức trong giáo trình gốc Boylestad:\n  $$I_B \\approx \\frac{U_{CC} - U_{BE}}{R_B + \\beta(R_C + R_E)} = \\frac{10 - 0{,}7}{250 + 90(4{,}7 + 1{,}2)} = \\frac{9{,}3}{781} \\approx 11{,}908\\ \\mu\\text{A} \\approx 11{,}91\\ \\mu\\text{A}$$\n  *(nếu dùng $1+\\beta = 91$ theo Tóm tắt lý thuyết tr. 81 cho $11{,}82\\ \\mu\\text{A}$)*.\n  $$I_C = \\beta I_B = 90 \\times 11{,}908\\ \\mu\\text{A} \\approx 1{,}072\\text{ mA} \\approx 1{,}07\\text{ mA}$$\n  $$U_C = U_{CC} - (I_C + I_B)R_C = 10 - (1{,}0717 + 0{,}0119) \\times 4{,}7 \\approx 4{,}907\\text{ V} \\approx 4{,}91\\text{ V}$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_71.webp"
  },
  {
    "id": "3.72",
    "chapter": 3,
    "stem": "Tính áp và dòng phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 18\\,\\text{V};\\; R_{B1} = 91\\,\\text{k}\\Omega;\\; R_{B2} = 110\\,\\text{k}\\Omega;\\; R_C = 3{,}3\\,\\text{k}\\Omega;\\; R_E = 510\\,\\Omega$; BJT có $\\beta = 75$.",
    "correct": "$I_B = 35{,}5\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 9{,}1\\,\\text{V}$",
    "distractors": [
      "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_C = 1{,}95\\,\\text{mA};\\; U_C = 9{,}5\\,\\text{V}$",
      "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 8{,}6\\,\\text{V}$",
      "$I_B = 35{,}5\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 10{,}2\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_C = 1{,}95\\,\\text{mA};\\; U_C = 9{,}5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 35{,}5\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 9{,}1\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 8{,}6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 35{,}5\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 10{,}2\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Về một chiều tụ $C_3$ hở mạch nên $R_B = R_{B1} + R_{B2} = 91 + 110 = 201\\text{ k}\\Omega$. Dùng xấp xỉ $\\beta = 75$ ở mẫu thức (theo Boylestad):\n  $$I_B \\approx \\frac{U_{CC} - U_{BE}}{R_B + \\beta(R_C + R_E)} = \\frac{18 - 0{,}7}{201 + 75(3{,}3 + 0{,}51)} = \\frac{17{,}3}{486{,}75} \\approx 35{,}54\\ \\mu\\text{A} \\approx 35{,}5\\ \\mu\\text{A}$$\n  *(nếu dùng $1+\\beta = 76$ cho $35{,}27\\ \\mu\\text{A}$)*.\n  $$I_C = 75 \\times 35{,}5\\ \\mu\\text{A} = 2{,}6625\\text{ mA} \\approx 2{,}66\\text{ mA}$$\n  *(nếu giữ $I_B = 35{,}54\\ \\mu\\text{A}$ chưa làm tròn cho $2{,}666\\text{ mA} \\approx 2{,}67\\text{ mA}$)*.\n  $$U_C = 18 - (I_C + I_B)R_C = 18 - 2{,}701 \\times 3{,}3 \\approx 9{,}086\\text{ V} \\approx 9{,}1\\text{ V}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_72.webp"
  },
  {
    "id": "3.73",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_B$, $I_E$ và $U_E$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{EE} = -20\\,\\text{V};\\; R_B = 240\\,\\text{k}\\Omega;\\; R_E = 2\\,\\text{k}\\Omega$; BJT có $\\beta = 90$.",
    "correct": "$I_B = 45{,}73\\,\\mu\\text{A};\\; I_E = 4{,}16\\,\\text{mA};\\; U_E = -11{,}68\\,\\text{V}$",
    "distractors": [
      "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_E = 5{,}35\\,\\text{mA};\\; U_E = -12{,}6\\,\\text{V}$",
      "$I_B = 45{,}73\\,\\mu\\text{A};\\; I_E = 4{,}16\\,\\text{mA};\\; U_E = 11{,}68\\,\\text{V}$",
      "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_E = 3{,}35\\,\\text{mA};\\; U_E = 10{,}83\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 40{,}08\\,\\mu\\text{A};\\; I_E = 5{,}35\\,\\text{mA};\\; U_E = -12{,}6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 45{,}73\\,\\mu\\text{A};\\; I_E = 4{,}16\\,\\text{mA};\\; U_E = 11{,}68\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 47{,}08\\,\\mu\\text{A};\\; I_E = 3{,}35\\,\\text{mA};\\; U_E = 10{,}83\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 45{,}73\\,\\mu\\text{A};\\; I_E = 4{,}16\\,\\text{mA};\\; U_E = -11{,}68\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Viết KVL vòng đất – $R_B$ – B – E – $R_E$ – $U_{EE}$:\n  $$0 - I_B R_B - U_{BE} - I_E R_E = U_{EE} \\Rightarrow I_B = \\frac{|U_{EE}| - U_{BE}}{R_B + (1+\\beta)R_E} = \\frac{20 - 0{,}7}{240 + 91 \\times 2} = \\frac{19{,}3}{422} \\approx 45{,}735\\ \\mu\\text{A} \\approx 45{,}73\\ \\mu\\text{A}$$\n  $$I_E = (1+\\beta)I_B = 91 \\times 45{,}735\\ \\mu\\text{A} \\approx 4{,}162\\text{ mA} \\approx 4{,}16\\text{ mA}$$\n  $$U_E = U_{EE} + I_E R_E = -20 + 4{,}162 \\times 2 \\approx -11{,}676\\text{ V} \\approx -11{,}68\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_3_73.webp"
  },
  {
    "id": "3.74",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 20\\,\\text{V};\\; R_B = 680\\,\\text{k}\\Omega;\\; R_C = 4{,}7\\,\\text{k}\\Omega$; BJT có $\\beta = 120$.",
    "correct": "$I_B = 15{,}51\\,\\mu\\text{A};\\; I_C = 1{,}86\\,\\text{mA};\\; U_C = 11{,}18\\,\\text{V}$",
    "distractors": [
      "$I_B = 15{,}51\\,\\mu\\text{A};\\; I_C = 1{,}86\\,\\text{mA};\\; U_C = 12{,}04\\,\\text{V}$",
      "$I_B = 17{,}08\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 9{,}61\\,\\text{V}$",
      "$I_B = 20{,}51\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 8{,}83\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 15{,}51\\,\\mu\\text{A};\\; I_C = 1{,}86\\,\\text{mA};\\; U_C = 12{,}04\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 15{,}51\\,\\mu\\text{A};\\; I_C = 1{,}86\\,\\text{mA};\\; U_C = 11{,}18\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_B = 17{,}08\\,\\mu\\text{A};\\; I_C = 2{,}66\\,\\text{mA};\\; U_C = 9{,}61\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 20{,}51\\,\\mu\\text{A};\\; I_C = 3{,}35\\,\\text{mA};\\; U_C = 8{,}83\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo xấp xỉ $\\beta = 120$ ở mẫu thức:\n  $$I_B \\approx \\frac{U_{CC} - U_{BE}}{R_B + \\beta R_C} = \\frac{20 - 0{,}7}{680 + 120 \\times 4{,}7} = \\frac{19{,}3}{1244} \\approx 15{,}514\\ \\mu\\text{A} \\approx 15{,}51\\ \\mu\\text{A}$$\n  *(nếu dùng $1+\\beta = 121$ cho $15{,}46\\ \\mu\\text{A}$)*.\n  $$I_C = 120 \\times 15{,}514\\ \\mu\\text{A} \\approx 1{,}862\\text{ mA} \\approx 1{,}86\\text{ mA}$$\n  $$U_C = U_{CC} - (I_C + I_B)R_C = 20 - (1{,}862 + 0{,}0155) \\times 4{,}7 \\approx 11{,}177\\text{ V} \\approx 11{,}18\\text{ V}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_74.webp"
  },
  {
    "id": "3.75",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_B$, $I_C$ và $U_C$ của BJT trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{EE} = -9\\,\\text{V};\\; R_B = 100\\,\\text{k}\\Omega;\\; R_C = 1{,}2\\,\\text{k}\\Omega$; BJT có $\\beta = 45$.",
    "correct": "$I_B = 83\\,\\mu\\text{A};\\; I_C = 3{,}735\\,\\text{mA};\\; U_C = -4{,}48\\,\\text{V}$",
    "distractors": [
      "$I_B = 83\\,\\mu\\text{A};\\; I_C = 3{,}735\\,\\text{mA};\\; U_C = 4{,}48\\,\\text{V}$",
      "$I_B = 72\\,\\mu\\text{A};\\; I_C = 2{,}86\\,\\text{mA};\\; U_C = 3{,}85\\,\\text{V}$",
      "$I_B = 72\\,\\mu\\text{A};\\; I_C = 2{,}86\\,\\text{mA};\\; U_C = -3{,}85\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_B = 83\\,\\mu\\text{A};\\; I_C = 3{,}735\\,\\text{mA};\\; U_C = -4{,}48\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_B = 83\\,\\mu\\text{A};\\; I_C = 3{,}735\\,\\text{mA};\\; U_C = 4{,}48\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 72\\,\\mu\\text{A};\\; I_C = 2{,}86\\,\\text{mA};\\; U_C = 3{,}85\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_B = 72\\,\\mu\\text{A};\\; I_C = 2{,}86\\,\\text{mA};\\; U_C = -3{,}85\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$I_B = \\frac{0 - U_{BE} - U_{EE}}{R_B} = \\frac{9 - 0{,}7}{100\\text{ k}\\Omega} = 83\\ \\mu\\text{A}$$\n  $$I_C = \\beta I_B = 45 \\times 83\\ \\mu\\text{A} = 3{,}735\\text{ mA}$$\n  $$U_C = 0 - I_C R_C = -3{,}735 \\times 1{,}2 = -4{,}482\\text{ V} \\approx -4{,}48\\text{ V}$$\n  Kiểm tra vùng tích cực: $U_C = -4{,}48\\text{ V} > U_B = -8{,}3\\text{ V}$ (BJT ở chế độ khuếch đại). Chọn `a`.",
    "image": "diagrams/fig_3_75.webp"
  },
  {
    "id": "3.76",
    "chapter": 3,
    "stem": "Hình sau là sơ đồ tạo nguồn dòng không đổi dùng BJT và điôt ổn áp. Tính dòng $I$ trong sơ đồ sau biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{EE} = -18\\,\\text{V};\\; R_B = 2{,}2\\,\\text{k}\\Omega;\\; R_E = 1{,}8\\,\\text{k}\\Omega$; điôt ổn áp có $U_Z = 6{,}2\\,\\text{V}$.",
    "correct": "$I \\approx I_E \\approx 3\\,\\text{mA}$",
    "distractors": [
      "$I \\approx I_E \\approx 2\\,\\text{mA}$",
      "$I \\approx I_E \\approx 4\\,\\text{mA}$",
      "$I \\approx I_E \\approx 5\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I \\approx I_E \\approx 3\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I \\approx I_E \\approx 2\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I \\approx I_E \\approx 4\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I \\approx I_E \\approx 5\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Điôt ổn áp giữ điện áp giữa cực B và nguồn $U_{EE}$ bằng $U_Z = 6{,}2\\text{ V}$. Khi đó điện áp rơi trên $R_E$ là:\n  $$U_{R_E} = U_Z - U_{BE} = 6{,}2 - 0{,}7 = 5{,}5\\text{ V}$$\n  $$I \\approx I_E = \\frac{U_{R_E}}{R_E} = \\frac{5{,}5\\text{ V}}{1{,}8\\text{ k}\\Omega} \\approx 3{,}056\\text{ mA} \\approx 3\\text{ mA}$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_76.webp"
  },
  {
    "id": "3.77",
    "chapter": 3,
    "stem": "Hình sau là sơ đồ tạo nguồn dòng không đổi dùng BJT. Tính dòng $I$ trong sơ đồ biết tranzito loại Si. Đáp án nào **đúng**? Cho $U_{EE} = -20\\,\\text{V};\\; R_1 = R_2 = 5{,}1\\,\\text{k}\\Omega;\\; R_E = 2\\,\\text{k}\\Omega$.",
    "correct": "$I \\approx I_E = 4{,}65\\,\\text{mA}$",
    "distractors": [
      "$I \\approx I_E = 3{,}45\\,\\text{mA}$",
      "$I \\approx I_E = 5{,}25\\,\\text{mA}$",
      "$I \\approx I_E = 5{,}46\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$I \\approx I_E = 3{,}45\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I \\approx I_E = 4{,}65\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$I \\approx I_E = 5{,}25\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$I \\approx I_E = 5{,}46\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "Hiệu điện thế giữa cực B và nguồn $U_{EE}$ (bỏ qua dòng $I_B$ rất nhỏ):\n  $$U_B - U_{EE} = \\frac{R_2}{R_1 + R_2}(0 - U_{EE}) = \\frac{5{,}1}{5{,}1 + 5{,}1} \\times 20 = 10\\text{ V}$$\n  $$I \\approx I_E = \\frac{(U_B - U_{EE}) - U_{BE}}{R_E} = \\frac{10 - 0{,}7}{2\\text{ k}\\Omega} = \\frac{9{,}3}{2} = 4{,}65\\text{ mA}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_77.webp"
  },
  {
    "id": "3.78",
    "chapter": 3,
    "stem": "Tính dòng và áp phân cực $I_C$, $U_C$ cho mạch khuếch đại vi sai sau, biết $Q_1$ và $Q_2$ cùng loại Si. Đáp án nào **đúng**? Cho $U_{CC} = 9\\,\\text{V};\\; U_{EE} = -20\\,\\text{V};\\; R_{C1} = R_{C2} = R_C = 3{,}9\\,\\text{k}\\Omega;\\; R_E = 3{,}3\\,\\text{k}\\Omega$.",
    "correct": "$I_C = 1{,}25\\,\\text{mA};\\; U_C = 4{,}1\\,\\text{V}$",
    "distractors": [
      "$I_C = 2{,}25\\,\\text{mA};\\; U_C = 4{,}1\\,\\text{V}$",
      "$I_C = 1{,}25\\,\\text{mA};\\; U_C = 5{,}1\\,\\text{V}$",
      "$I_C = 2{,}25\\,\\text{mA};\\; U_C = 5{,}1\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_C = 2{,}25\\,\\text{mA};\\; U_C = 4{,}1\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_C = 1{,}25\\,\\text{mA};\\; U_C = 5{,}1\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_C = 1{,}25\\,\\text{mA};\\; U_C = 4{,}1\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_C = 2{,}25\\,\\text{mA};\\; U_C = 5{,}1\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- **Với số liệu in sai trên đề ($U_{EE} = -20\\text{ V}$):**\n    $$I_{EE} = \\frac{|U_{EE}| - U_{BE}}{R_E} = \\frac{20 - 0{,}7}{3{,}3} \\approx 5{,}848\\text{ mA} \\Rightarrow I_C \\approx \\frac{I_{EE}}{2} \\approx 2{,}924\\text{ mA}$$\n    $$U_C = U_{CC} - I_C R_C = 9 - 2{,}924 \\times 3{,}9 \\approx -2{,}405\\text{ V}$$\n    (Khi đó $U_C < U_B = 0\\text{ V}$ nên BJT rơi vào bão hòa và kết quả không khớp bất kỳ phương án `a`–`d` nào).\n  - **Hiệu chỉnh lỗi in theo bài toán gốc (Boylestad, nguồn đối xứng $U_{CC} = +9\\text{ V}, U_{EE} = -9\\text{ V}$):**\n    $$I_{EE} = \\frac{9 - 0{,}7}{3{,}3\\text{ k}\\Omega} = \\frac{8{,}3}{3{,}3} \\approx 2{,}515\\text{ mA} \\approx 2{,}5\\text{ mA}$$\n    $$I_C \\approx \\frac{I_{EE}}{2} = \\frac{2{,}5}{2} = 1{,}25\\text{ mA}$$\n    $$U_C = U_{CC} - I_C R_C = 9 - 1{,}25 \\times 3{,}9 = 9 - 4{,}875 = 4{,}125\\text{ V} \\approx 4{,}1\\text{ V}$$\n    *(nếu giữ nguyên $I_C = 1{,}258\\text{ mA}$ chưa làm tròn cho $U_C = 4{,}095\\text{ V} \\approx 4{,}1\\text{ V}$)*. Kết quả khớp chính xác phương án `c`.\n\n**Lưu ý giáo trình:** **Lỗi in thông số nghiêm trọng:** Đề bài in nhầm `U_{EE}=-20V` thay vì nguồn đối xứng gốc `U_{EE}=-9V`. Với `-20V` mạch bị bão hòa và  đáp án đúng trong `a`–`d`; với thông số đúng `-9V` thì `c` (`I_C=1,25mA; U_C=4,1V`) là đáp án đúng duy nhất",
    "image": "diagrams/fig_3_78.webp"
  },
  {
    "id": "3.79",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 16\\,\\text{V};\\; R_G = 1\\,\\text{M}\\Omega;\\; R_D = 2\\,\\text{k}\\Omega;\\; E_G = 2\\,\\text{V}$; J-FET có $I_{DSS} = 10\\,\\text{mA},\\; U_P = -8\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -2\\,\\text{V};\\; I_{DQ} = 5{,}625\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = 2\\,\\text{V};\\; I_{DQ} = 5{,}625\\,\\text{mA}$",
      "$U_{GSQ} = -2\\,\\text{V};\\; I_{DQ} = 3{,}625\\,\\text{mA}$",
      "$U_{GSQ} = 2\\,\\text{V};\\; I_{DQ} = 3{,}625\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = 2\\,\\text{V};\\; I_{DQ} = 5{,}625\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -2\\,\\text{V};\\; I_{DQ} = 5{,}625\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_{GSQ} = -2\\,\\text{V};\\; I_{DQ} = 3{,}625\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 2\\,\\text{V};\\; I_{DQ} = 3{,}625\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$U_{GSQ} = -E_G = -2\\text{ V}$$\n  $$I_{DQ} = I_{DSS}\\left(1 - \\frac{U_{GSQ}}{U_P}\\right)^2 = 10\\left(1 - \\frac{-2}{-8}\\right)^2 = 10 \\times 0{,}75^2 = 5{,}625\\text{ mA}$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_79.webp"
  },
  {
    "id": "3.80",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 20\\,\\text{V};\\; R_G = 1\\,\\text{M}\\Omega;\\; R_D = 3{,}3\\,\\text{k}\\Omega;\\; R_S = 1\\,\\text{k}\\Omega$; J-FET có $I_{DSS} = 8\\,\\text{mA},\\; U_P = -6\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -2{,}6\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = 2{,}6\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
      "$U_{GSQ} = -3{,}6\\,\\text{V};\\; I_{DQ} = 3{,}6\\,\\text{mA}$",
      "$U_{GSQ} = 3{,}6\\,\\text{V};\\; I_{DQ} = 3{,}6\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = -2{,}6\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_{GSQ} = 2{,}6\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -3{,}6\\,\\text{V};\\; I_{DQ} = 3{,}6\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 3{,}6\\,\\text{V};\\; I_{DQ} = 3{,}6\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$U_{GS} = -R_S I_D = -I_D \\quad (I_D\\text{ tính theo mA}, U_{GS}\\text{ theo V})$$\n  Thay vào phương trình Shockley:\n  $$I_D = 8\\left(1 - \\frac{-I_D}{-6}\\right)^2 = 8\\left(1 - \\frac{I_D}{6}\\right)^2 \\Rightarrow \\frac{8}{36}I_D^2 - \\left(1 + \\frac{8}{3}\\right)I_D + 8 = 0$$\n  Giải nghiệm thỏa điều kiện $|U_{GS}| < |U_P|$: $I_{DQ} = 2{,}588\\text{ mA} \\approx 2{,}6\\text{ mA}$, $U_{GSQ} = -2{,}588\\text{ V} \\approx -2{,}6\\text{ V}$. Chọn `a`.",
    "image": "diagrams/fig_3_80.webp"
  },
  {
    "id": "3.81",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 16\\,\\text{V};\\; R_1 = 2{,}1\\,\\text{M}\\Omega;\\; R_2 = 270\\,\\text{k}\\Omega;\\; R_D = 2{,}4\\,\\text{k}\\Omega;\\; R_S = 1{,}5\\,\\text{k}\\Omega$; J-FET có $I_{DSS} = 8\\,\\text{mA},\\; U_P = -4\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -1{,}8\\,\\text{V};\\; I_{DQ} = 2{,}4\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = 2{,}3\\,\\text{V};\\; I_{DQ} = 3{,}5\\,\\text{mA}$",
      "$U_{GSQ} = 1{,}8\\,\\text{V};\\; I_{DQ} = 2{,}4\\,\\text{mA}$",
      "$U_{GSQ} = -2{,}3\\,\\text{V};\\; I_{DQ} = 3{,}5\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = 2{,}3\\,\\text{V};\\; I_{DQ} = 3{,}5\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 1{,}8\\,\\text{V};\\; I_{DQ} = 2{,}4\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -1{,}8\\,\\text{V};\\; I_{DQ} = 2{,}4\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_{GSQ} = -2{,}3\\,\\text{V};\\; I_{DQ} = 3{,}5\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$U_G = \\frac{U_{DD} R_2}{R_1 + R_2} = \\frac{16 \\times 270}{2100 + 270} = \\frac{4320}{2370} \\approx 1{,}8228\\text{ V}$$\n  $$U_{GS} = U_G - R_S I_D = 1{,}8228 - 1{,}5 I_D$$\n  Thay vào $I_D = 8\\left(1 + \\frac{U_{GS}}{4}\\right)^2$ và giải nghiệm vùng tích cực ($U_{GS} > U_P = -4\\text{ V}$):\n  $$I_{DQ} = 2{,}416\\text{ mA} \\approx 2{,}4\\text{ mA}, \\quad U_{GSQ} = 1{,}8228 - 1{,}5 \\times 2{,}416 = -1{,}802\\text{ V} \\approx -1{,}8\\text{ V}$$\n  Chọn `c`.",
    "image": "diagrams/fig_3_81.webp"
  },
  {
    "id": "3.82",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 12\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega;\\; R_S = 680\\,\\Omega$; J-FET có $I_{DSS} = 12\\,\\text{mA},\\; U_P = -6\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -2{,}6\\,\\text{V};\\; I_{DQ} = 3{,}8\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = 3{,}4\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
      "$U_{GSQ} = -3{,}4\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
      "$U_{GSQ} = 2{,}6\\,\\text{V};\\; I_{DQ} = 3{,}8\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = 3{,}4\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -3{,}4\\,\\text{V};\\; I_{DQ} = 2{,}6\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 2{,}6\\,\\text{V};\\; I_{DQ} = 3{,}8\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -2{,}6\\,\\text{V};\\; I_{DQ} = 3{,}8\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "Vì cực G nối đất nên $U_{GS} = -R_S I_D = -0{,}68 I_D$. Giải:\n  $$I_D = 12\\left(1 - \\frac{0{,}68 I_D}{6}\\right)^2 \\Rightarrow I_{DQ} = 3{,}835\\text{ mA} \\approx 3{,}8\\text{ mA}, \\quad U_{GSQ} = -0{,}68 \\times 3{,}835 = -2{,}608\\text{ V} \\approx -2{,}6\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_jfet_cg.webp"
  },
  {
    "id": "3.83",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 18\\,\\text{V};\\; R_1 = 110\\,\\text{M}\\Omega;\\; R_2 = 10\\,\\text{M}\\Omega;\\; R_D = 1{,}8\\,\\text{k}\\Omega;\\; R_S = 750\\,\\Omega$; D-MOSFET có $I_{DSS} = 6\\,\\text{mA},\\; U_P = -3\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -0{,}8\\,\\text{V};\\; I_{DQ} = 3{,}1\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = 0{,}8\\,\\text{V};\\; I_{DQ} = 3{,}1\\,\\text{mA}$",
      "$U_{GSQ} = -1{,}5\\,\\text{V};\\; I_{DQ} = 1{,}5\\,\\text{mA}$",
      "$U_{GSQ} = 1{,}5\\,\\text{V};\\; I_{DQ} = 1{,}5\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = -0{,}8\\,\\text{V};\\; I_{DQ} = 3{,}1\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_{GSQ} = 0{,}8\\,\\text{V};\\; I_{DQ} = 3{,}1\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -1{,}5\\,\\text{V};\\; I_{DQ} = 1{,}5\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 1{,}5\\,\\text{V};\\; I_{DQ} = 1{,}5\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$U_G = \\frac{18 \\times 10}{110 + 10} = 1{,}5\\text{ V}, \\quad U_{GS} = 1{,}5 - 0{,}75 I_D$$\n  Giải hệ với $I_D = 6\\left(1 + \\frac{U_{GS}}{3}\\right)^2$:\n  $$I_{DQ} = 3{,}117\\text{ mA} \\approx 3{,}1\\text{ mA}, \\quad U_{GSQ} = 1{,}5 - 0{,}75 \\times 3{,}117 = -0{,}838\\text{ V} \\approx -0{,}8\\text{ V}$$\n  Chọn `a`.",
    "image": "diagrams/fig_3_83.webp"
  },
  {
    "id": "3.84",
    "chapter": 3,
    "stem": "Tính điện áp và dòng phân cực $U_{GSQ}$, $I_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 20\\,\\text{V};\\; R_G = 1\\,\\text{M}\\Omega;\\; R_D = 6{,}2\\,\\text{k}\\Omega;\\; R_S = 2{,}4\\,\\text{k}\\Omega$; D-MOSFET có $I_{DSS} = 8\\,\\text{mA},\\; U_P = -8\\,\\text{V}$.",
    "correct": "$U_{GSQ} = -4{,}3\\,\\text{V};\\; I_{DQ} = 1{,}7\\,\\text{mA}$",
    "distractors": [
      "$U_{GSQ} = -4\\,\\text{V};\\; I_{DQ} = 2\\,\\text{mA}$",
      "$U_{GSQ} = 4\\,\\text{V};\\; I_{DQ} = 2\\,\\text{mA}$",
      "$U_{GSQ} = 4{,}3\\,\\text{V};\\; I_{DQ} = 1{,}7\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{GSQ} = -4\\,\\text{V};\\; I_{DQ} = 2\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = 4\\,\\text{V};\\; I_{DQ} = 2\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$U_{GSQ} = -4{,}3\\,\\text{V};\\; I_{DQ} = 1{,}7\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$U_{GSQ} = 4{,}3\\,\\text{V};\\; I_{DQ} = 1{,}7\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$U_{GS} = -2{,}4 I_D, \\quad I_D = 8\\left(1 - \\frac{2{,}4 I_D}{8}\\right)^2 = 8(1 - 0{,}3 I_D)^2 \\Rightarrow 0{,}72 I_D^2 - 5{,}8 I_D + 8 = 0$$\n  Nghiệm thỏa $|U_{GS}| < |U_P|$ là $I_{DQ} = 1{,}767\\text{ mA}$ và $U_{GSQ} = -4{,}240\\text{ V}$. Với kênh N tự phân cực thì $U_{GSQ} < 0$, và phương án `c` (`-4,3V; 1,7mA`, theo giá trị đọc đồ thị trong sách Boylestad) là đáp án đúng duy nhất phù hợp. Chọn `c`.",
    "image": "diagrams/fig_3_84.webp"
  },
  {
    "id": "3.85",
    "chapter": 3,
    "stem": "Tính dòng và điện áp phân cực $I_{DQ}$, $U_{DQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 20\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega$; D-MOSFET có $I_{DSS} = 10\\,\\text{mA},\\; U_P = -4\\,\\text{V}$.",
    "correct": "$I_{DQ} = 10\\,\\text{mA};\\; U_{DQ} = 5\\,\\text{V}$",
    "distractors": [
      "$I_{DQ} = 6\\,\\text{mA};\\; U_{DQ} = 6\\,\\text{V}$",
      "$I_{DQ} = 6\\,\\text{mA};\\; U_{DQ} = 7\\,\\text{V}$",
      "$I_{DQ} = 10\\,\\text{mA};\\; U_{DQ} = 6\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_{DQ} = 6\\,\\text{mA};\\; U_{DQ} = 6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 6\\,\\text{mA};\\; U_{DQ} = 7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 10\\,\\text{mA};\\; U_{DQ} = 6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 10\\,\\text{mA};\\; U_{DQ} = 5\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "Vì G và S đều nối đất nên $U_{GSQ} = 0\\text{ V} \\Rightarrow I_{DQ} = I_{DSS} = 10\\text{ mA}$.\n  $$U_{DQ} = U_{DD} - I_{DQ} R_D = 20 - 10 \\times 1{,}5 = 5\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_3_85.webp"
  },
  {
    "id": "3.86",
    "chapter": 3,
    "stem": "Tính dòng và điện áp phân cực $I_{DQ}$, $U_{GSQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 12\\,\\text{V};\\; R_G = 10\\,\\text{M}\\Omega;\\; R_D = 2\\,\\text{k}\\Omega$; E-MOSFET có $I_{D(\\text{on})} = 6\\,\\text{mA},\\; U_{GS(\\text{on})} = 8\\,\\text{V},\\; U_T = 3\\,\\text{V}$.",
    "correct": "$I_{DQ} = 2{,}75\\,\\text{mA};\\; U_{GSQ} = 6{,}4\\,\\text{V}$",
    "distractors": [
      "$I_{DQ} = 2{,}75\\,\\text{mA};\\; U_{GSQ} = -6{,}4\\,\\text{V}$",
      "$I_{DQ} = 3{,}15\\,\\text{mA};\\; U_{GSQ} = 5{,}8\\,\\text{V}$",
      "$I_{DQ} = 3{,}15\\,\\text{mA};\\; U_{GSQ} = -5{,}8\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_{DQ} = 2{,}75\\,\\text{mA};\\; U_{GSQ} = 6{,}4\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$I_{DQ} = 2{,}75\\,\\text{mA};\\; U_{GSQ} = -6{,}4\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 3{,}15\\,\\text{mA};\\; U_{GSQ} = 5{,}8\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 3{,}15\\,\\text{mA};\\; U_{GSQ} = -5{,}8\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "$$k = \\frac{I_{D(on)}}{(U_{GS(on)} - U_T)^2} = \\frac{6\\text{ mA}}{(8 - 3)^2} = 0{,}24\\text{ mA/V}^2$$\n  Vì $I_G = 0$, $U_{GS} = U_{DS} = U_{DD} - R_D I_D = 12 - 2 I_D$. Giải phương trình:\n  $$I_D = 0{,}24(12 - 2 I_D - 3)^2 = 0{,}24(9 - 2 I_D)^2 \\Rightarrow 0{,}96 I_D^2 - 9{,}64 I_D + 19{,}44 = 0$$\n  Nghiệm thỏa $U_{GS} > U_T = 3\\text{ V}$ là $I_{DQ} = 2{,}794\\text{ mA}$, $U_{GSQ} = 6{,}412\\text{ V}$ (khớp phương án đọc đồ thị `a`: `I_{DQ}=2,75mA; U_{GSQ}=6,4V`). Chọn `a`.\n\n**Lưu ý giáo trình:** Bên dưới 4 phương án sách in sót đoạn bài giải mẫu tính $k = 0{,}24 \\times 10^{-3}\\text{ A/V}^2$; có sai số đọc đồ thị nhẹ (`2,75mA; 6,4V` vs giải chính xác `2,79mA; 6,41V`)",
    "image": "diagrams/fig_3_86.webp"
  },
  {
    "id": "3.87",
    "chapter": 3,
    "stem": "Tính dòng và điện áp phân cực $I_{DQ}$, $U_{GSQ}$ của FET trong sơ đồ sau. Đáp án nào **đúng**? Cho $U_{DD} = 40\\,\\text{V};\\; R_1 = 22\\,\\text{M}\\Omega;\\; R_2 = 18\\,\\text{M}\\Omega;\\; R_D = 3\\,\\text{k}\\Omega;\\; R_S = 820\\,\\Omega$; E-MOSFET loại 2N4351 có $I_{D(\\text{on})} = 3\\,\\text{mA},\\; U_{GS(\\text{on})} = 10\\,\\text{V},\\; U_T = 5\\,\\text{V}$.",
    "correct": "$I_{DQ} = 6{,}7\\,\\text{mA};\\; U_{GSQ} = 12{,}5\\,\\text{V}$",
    "distractors": [
      "$I_{DQ} = 4{,}7\\,\\text{mA};\\; U_{GSQ} = -10{,}6\\,\\text{V}$",
      "$I_{DQ} = 4{,}7\\,\\text{mA};\\; U_{GSQ} = 10{,}6\\,\\text{V}$",
      "$I_{DQ} = 6{,}7\\,\\text{mA};\\; U_{GSQ} = -12{,}5\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_{DQ} = 4{,}7\\,\\text{mA};\\; U_{GSQ} = -10{,}6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 4{,}7\\,\\text{mA};\\; U_{GSQ} = 10{,}6\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 6{,}7\\,\\text{mA};\\; U_{GSQ} = -12{,}5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$I_{DQ} = 6{,}7\\,\\text{mA};\\; U_{GSQ} = 12{,}5\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "$$k = \\frac{3}{(10 - 5)^2} = 0{,}12\\text{ mA/V}^2, \\quad U_G = \\frac{40 \\times 18}{22 + 18} = 18\\text{ V}$$\n  $$U_{GS} = 18 - 0{,}82 I_D$$\n  Giải phương trình:\n  $$I_D = 0{,}12(18 - 0{,}82 I_D - 5)^2 = 0{,}12(13 - 0{,}82 I_D)^2 \\Rightarrow I_{DQ} = 6{,}725\\text{ mA} \\approx 6{,}7\\text{ mA}$$\n  $$U_{GSQ} = 18 - 0{,}82 \\times 6{,}725 = 12{,}486\\text{ V} \\approx 12{,}5\\text{ V}$$\n  Chọn `d`.",
    "image": "diagrams/fig_3_87.webp"
  },
  {
    "id": "3.88",
    "chapter": 3,
    "stem": "Xác định trị số của nguồn nuôi $U_{DD}$ và điện trở $R_D$ trong sơ đồ mạch sau sao cho $U_{DS} = U_{DD}/2$ và $I_D = I_{D(\\text{on})}$. Đáp án nào **đúng**? Cho $R_G = 10\\,\\text{M}\\Omega$; E-MOSFET có $I_{D(\\text{on})} = 4\\,\\text{mA},\\; U_{GS(\\text{on})} = 6\\,\\text{V},\\; U_T = 3\\,\\text{V}$.",
    "correct": "$U_{DD} = 12\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega$",
    "distractors": [
      "$U_{DD} = 12\\,\\text{V};\\; R_D = 2{,}5\\,\\text{k}\\Omega$",
      "$U_{DD} = 10\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega$",
      "$U_{DD} = 10\\,\\text{V};\\; R_D = 2{,}5\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{DD} = 12\\,\\text{V};\\; R_D = 2{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$U_{DD} = 12\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$U_{DD} = 10\\,\\text{V};\\; R_D = 1{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$U_{DD} = 10\\,\\text{V};\\; R_D = 2{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì làm việc tại điểm $I_D = I_{D(on)} = 4\\text{ mA}$ nên $U_{GS} = U_{GS(on)} = 6\\text{ V}$.\n  Do $I_G = 0$, không có sụt áp trên $R_G \\Rightarrow U_{DS} = U_{GS} = 6\\text{ V}$.\n  Từ điều kiện $U_{DS} = \\frac{U_{DD}}{2} \\Rightarrow U_{DD} = 2 U_{DS} = 12\\text{ V}$.\n  $$R_D = \\frac{U_{DD} - U_{DS}}{I_D} = \\frac{12 - 6}{4\\text{ mA}} = 1{,}5\\text{ k}\\Omega$$\n  Chọn `b`.",
    "image": "diagrams/fig_3_88.webp"
  },
  {
    "id": "3.89",
    "chapter": 3,
    "stem": "Xác định trị số các điện trở $R_D$ và $R_S$ trong sơ đồ mạch sau sao cho $I_{DQ} = 2{,}5\\,\\text{mA};\\; U_{DQ} = 12\\,\\text{V}$. Đáp án nào **đúng**? Cho $U_{DD} = 20\\,\\text{V}$; J-FET có $I_{DSS} = 6\\,\\text{mA},\\; U_P = -3\\,\\text{V}$.",
    "correct": "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}4\\,\\text{k}\\Omega$",
    "distractors": [
      "$R_D = 2{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}6\\,\\text{k}\\Omega$",
      "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 1{,}4\\,\\text{k}\\Omega$",
      "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}8\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}4\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$R_D = 2{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}6\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 1{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}8\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R_D = \\frac{U_{DD} - U_{DQ}}{I_{DQ}} = \\frac{20 - 12}{2{,}5\\text{ mA}} = \\frac{8}{2{,}5} = 3{,}2\\text{ k}\\Omega$$\n  Từ phương trình Shockley:\n  $$2{,}5 = 6\\left(1 - \\frac{U_{GSQ}}{-3}\\right)^2 \\Rightarrow 1 + \\frac{U_{GSQ}}{3} = \\sqrt{\\frac{2{,}5}{6}} \\approx 0{,}6455 \\Rightarrow U_{GSQ} = -1{,}0635\\text{ V}$$\n  Vì cực G nối đất ($U_G = 0\\text{ V}$) nên $U_{GSQ} = -R_S I_{DQ}$:\n  $$R_S = \\frac{-U_{GSQ}}{I_{DQ}} = \\frac{1{,}0635\\text{ V}}{2{,}5\\text{ mA}} \\approx 0{,}4254\\text{ k}\\Omega \\approx 0{,}4\\text{ k}\\Omega$$\n  Cả phương án `a` và `d` đều trùng khớp kết quả này.\n\n**Lưu ý giáo trình:** **Lỗi in trùng phương án:** Hai phương án `a` và `d` được in giống hệt nhau (`R_D=3,2kΩ ; R_S=0,4kΩ`), và cả hai đều là đáp án đúng",
    "image": "diagrams/fig_jfet_cg.webp"
  },
  {
    "id": "4.1",
    "chapter": 4,
    "stem": "Xét một bộ khuếch đại có nhiều tầng mắc xâu chuỗi nhau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Điện trở vào của bộ khuếch đại bằng điện trở vào của tầng cuối",
    "distractors": [
      "Tín hiệu ra của tầng đầu hay tầng trung gian bất kỳ sẽ là tín hiệu vào của tầng sau đó",
      "Tải của một tầng là điện trở vào của tầng tiếp theo",
      "Điện trở ra của bộ khuếch đại bằng điện trở ra của tầng cuối"
    ],
    "orderedOptions": [
      {
        "text": "Tín hiệu ra của tầng đầu hay tầng trung gian bất kỳ sẽ là tín hiệu vào của tầng sau đó",
        "isCorrect": false
      },
      {
        "text": "Tải của một tầng là điện trở vào của tầng tiếp theo",
        "isCorrect": false
      },
      {
        "text": "Điện trở vào của bộ khuếch đại bằng điện trở vào của tầng cuối",
        "isCorrect": true
      },
      {
        "text": "Điện trở ra của bộ khuếch đại bằng điện trở ra của tầng cuối",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (mục 1, trang `[102]`):\n  - Trong bộ khuếch đại ghép nối tiếp (xâu chuỗi), tín hiệu đi tuần tự từ tầng đầu qua các tầng trung gian đến tầng cuối nên `a` đúng và tải nối tiếp của một tầng chính là điện trở vào của tầng kế tiếp nên `b` đúng.\n  - Đầu ra của toàn mạch lấy tại tầng cuối cùng nên $R_{ra} = R_{ra,n}$ (`d` đúng).\n  - Đầu vào toàn mạch là đầu vào của **tầng đầu tiên** nên $R_v = R_{v1}$, không phải của tầng cuối. Do đó `c` **sai**."
  },
  {
    "id": "4.2",
    "chapter": 4,
    "stem": "Xét một bộ khuếch đại có nhiều tầng mắc xâu chuỗi nhau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Hệ số khuếch đại điện áp bằng tổng hệ số khuếch đại điện áp các tầng",
    "distractors": [
      "Hệ số khuếch đại điện áp bằng tích hệ số khuếch đại các tầng",
      "Điện trở vào của bộ khuếch đại bằng điện trở vào của tầng đầu tiên",
      "Điện trở ra của bộ khuếch đại bằng điện trở ra của tầng cuối"
    ],
    "orderedOptions": [
      {
        "text": "Hệ số khuếch đại điện áp bằng tổng hệ số khuếch đại điện áp các tầng",
        "isCorrect": true
      },
      {
        "text": "Hệ số khuếch đại điện áp bằng tích hệ số khuếch đại các tầng",
        "isCorrect": false
      },
      {
        "text": "Điện trở vào của bộ khuếch đại bằng điện trở vào của tầng đầu tiên",
        "isCorrect": false
      },
      {
        "text": "Điện trở ra của bộ khuếch đại bằng điện trở ra của tầng cuối",
        "isCorrect": false
      }
    ],
    "explanation": "Do $u_{ra,i} = K_{ui} u_{v,i}$ và $u_{v,i+1} = u_{ra,i}$, hệ số khuếch đại điện áp toàn mạch (tính theo tỷ số biên độ, không phải dB) bằng **tích** hệ số khuếch đại các tầng:\n  $$K_u = \\frac{u_{ra,n}}{u_{v,1}} = K_{u1} \\cdot K_{u2} \\cdots K_{un}$$\n  Vậy `b, c, d` đều đúng theo mục 1 trang `[102]`, còn `a` nói bằng *tổng* là **sai**."
  },
  {
    "id": "4.3 (1)",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về ưu điểm của ghép tầng dùng tụ điện?",
    "correct": "Dễ thay đổi cực tính của điện áp ra",
    "distractors": [
      "Đơn giản",
      "Kích thước nhỏ",
      "Dễ vi mạch hóa"
    ],
    "orderedOptions": [
      {
        "text": "Đơn giản",
        "isCorrect": false
      },
      {
        "text": "Kích thước nhỏ",
        "isCorrect": false
      },
      {
        "text": "Dễ vi mạch hóa",
        "isCorrect": false
      },
      {
        "text": "Dễ thay đổi cực tính của điện áp ra",
        "isCorrect": true
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (mục 3, trang `[102]`): ưu điểm của nối tầng dùng tụ điện được giáo trình liệt kê là đơn giản (`a`), kích thước nhỏ (`b`) và dễ vi mạch hóa (`c`). Ghép tụ không có khả năng đảo hay đổi cực tính điện áp ra tùy ý (đó là ưu điểm của ghép biến áp; giáo trình xếp \"không thể thay đổi được cực tính của điện áp ra\" vào nhược điểm của ghép tụ). Do đó `d` **sai**.\n\n**Lưu ý giáo trình:** Đánh số câu bị trùng `4.3` trên trang `103` (câu thứ nhất hỏi **ưu điểm**, câu thứ hai hỏi **nhược điểm**)"
  },
  {
    "id": "4.3 (2)",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về nhược điểm của ghép tầng dùng tụ điện?",
    "correct": "Tụ nối tầng làm tăng biên độ tín hiệu ở tần số thấp",
    "distractors": [
      "Khó phối hợp trở kháng giữa các tầng",
      "Không thể thay đổi cực tính của điện áp ra",
      "Cần nguồn nuôi lớn hơn ghép tầng dùng biến áp"
    ],
    "orderedOptions": [
      {
        "text": "Khó phối hợp trở kháng giữa các tầng",
        "isCorrect": false
      },
      {
        "text": "Không thể thay đổi cực tính của điện áp ra",
        "isCorrect": false
      },
      {
        "text": "Cần nguồn nuôi lớn hơn ghép tầng dùng biến áp",
        "isCorrect": false
      },
      {
        "text": "Tụ nối tầng làm tăng biên độ tín hiệu ở tần số thấp",
        "isCorrect": true
      }
    ],
    "explanation": "Dung kháng của tụ điện nối tầng là $X_C = \\frac{1}{2\\pi f C}$. Khi tần số $f$ giảm (tần số thấp), $X_C$ tăng lên, làm tăng sụt áp trên tụ và **làm suy giảm** (giảm) biên độ tín hiệu truyền sang tầng sau, không phải làm tăng. Theo mục 3 trang `[102]`, các phát biểu `a, b, c` đều là nhược điểm đúng. Vậy `d` **sai**.\n\n**Lưu ý giáo trình:** Đánh số câu bị trùng `4.3` trên trang `103`"
  },
  {
    "id": "4.4",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về ưu điểm của ghép tầng dùng biến áp?",
    "correct": "Dễ vi mạch hóa",
    "distractors": [
      "Có thể dùng nguồn nuôi thấp hơn so với ghép tầng dùng tụ điện",
      "Dễ phối hợp trở kháng giữa các tầng",
      "Có thể thay đổi tùy ý cực tính của điện áp ra"
    ],
    "orderedOptions": [
      {
        "text": "Có thể dùng nguồn nuôi thấp hơn so với ghép tầng dùng tụ điện",
        "isCorrect": false
      },
      {
        "text": "Dễ phối hợp trở kháng giữa các tầng",
        "isCorrect": false
      },
      {
        "text": "Dễ vi mạch hóa",
        "isCorrect": true
      },
      {
        "text": "Có thể thay đổi tùy ý cực tính của điện áp ra",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (mục 4, trang `[102]`): ghép biến áp có các ưu điểm đúng là `a, b, d`. Tuy nhiên cuộn dây và lõi từ của biến áp cồng kềnh, phức tạp nên **không thể vi mạch hóa** (là nhược điểm). Vì vậy `c` **sai**."
  },
  {
    "id": "4.5",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về nhược điểm của ghép tầng dùng biến áp?",
    "correct": "Khó phối hợp trở kháng giữa các tầng",
    "distractors": [
      "Phức tạp",
      "Kích thước lớn",
      "Không thể vi mạch hóa"
    ],
    "orderedOptions": [
      {
        "text": "Phức tạp",
        "isCorrect": false
      },
      {
        "text": "Kích thước lớn",
        "isCorrect": false
      },
      {
        "text": "Không thể vi mạch hóa",
        "isCorrect": false
      },
      {
        "text": "Khó phối hợp trở kháng giữa các tầng",
        "isCorrect": true
      }
    ],
    "explanation": "Theo mục 4 trang `[102]`, biến áp cho phép chọn tỷ số vòng dây $n = n_1/n_2$ để biến đổi trở kháng tải $R_t' = n^2 R_t$, nên **dễ phối hợp trở kháng giữa các tầng** (là ưu điểm, không phải nhược điểm). Các mục `a, b, c` đều là nhược điểm đúng. Do đó `d` **sai**."
  },
  {
    "id": "4.6",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về ưu và nhược điểm của ghép tầng trực tiếp?",
    "correct": "Nhược điểm: Khó vi mạch hóa",
    "distractors": [
      "Ưu điểm: Hiệu suất cao",
      "Ưu điểm: Kích thước nhỏ",
      "Nhược điểm: Thiết kế và điều chỉnh phức tạp"
    ],
    "orderedOptions": [
      {
        "text": "Ưu điểm: Hiệu suất cao",
        "isCorrect": false
      },
      {
        "text": "Ưu điểm: Kích thước nhỏ",
        "isCorrect": false
      },
      {
        "text": "Nhược điểm: Thiết kế và điều chỉnh phức tạp",
        "isCorrect": false
      },
      {
        "text": "Nhược điểm: Khó vi mạch hóa",
        "isCorrect": true
      }
    ],
    "explanation": "Theo mục 2 trang `[102]`, ghép tầng trực tiếp có ưu điểm hiệu suất cao (`a`), kích thước nhỏ (`b`) và nhược điểm thiết kế, điều chỉnh phức tạp do trôi/ảnh hưởng điểm làm việc một chiều (`c`). Vì không dùng tụ hay biến áp nên ghép trực tiếp rất **dễ vi mạch hóa** (là phương pháp chủ đạo trong mạch tích hợp tương tự). Do đó xếp `d. Khó vi mạch hóa` vào nhược điểm là **sai**."
  },
  {
    "id": "4.7",
    "chapter": 4,
    "stem": "Trong bộ khuếch đại có sơ đồ hình sau, tụ điện nào làm nhiệm vụ nối tầng. Đáp án nào **sai**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$C_E$",
    "distractors": [
      "$C_1$",
      "$C_2$",
      "$C_3$"
    ],
    "orderedOptions": [
      {
        "text": "$C_1$",
        "isCorrect": false
      },
      {
        "text": "$C_2$",
        "isCorrect": false
      },
      {
        "text": "$C_3$",
        "isCorrect": false
      },
      {
        "text": "$C_E$",
        "isCorrect": true
      }
    ],
    "explanation": "- $C_1$: tụ nối tầng đầu vào (ghép nguồn tín hiệu $u_i$ vào cực B1).\n  - $C_2$: tụ nối tầng trung gian (ghép tín hiệu xoay chiều từ cực C1 sang cực B2 và cách ly thành phần DC giữa hai tầng).\n  - $C_3$: tụ nối tầng đầu ra (ghép tín hiệu từ cực C2 ra tải $R_t$).\n  - $C_E$: mắc song song với $R_E$ xuống đất để ngắn mạch $R_E$ về xoay chiều — đây là **tụ thoát cực phát** (bypass capacitor), **không** làm nhiệm vụ nối tầng. Vậy `d` sai.\n\n**Lưu ý giáo trình:** Trên hình vẽ câu `4.7`, các điện trở tầng 2 ($R_1, R_2, R_E$) bị in thiếu dấu phẩy (`'`) so với bảng tham số ($R_1', R_2', R_E'$)",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.8",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT1 có $r_{be1} = \\beta_1 r_{e1}$. Nêu công thức tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$R_v = R_1 // R_2 // \\beta_1 r_{e1}$",
    "distractors": [
      "$R_v = R_1 // R_2$",
      "$R_v = (R_1 + R_2) // \\beta_1 r_{e1}$",
      "$R_v = R_1 + R_2$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_1 // R_2$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_2 // \\beta_1 r_{e1}$",
        "isCorrect": true
      },
      {
        "text": "$R_v = (R_1 + R_2) // \\beta_1 r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 + R_2$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện trở vào toàn bộ khuếch đại bằng điện trở vào tầng 1: $R_v = R_{v1}$.\n  - Về xoay chiều, nguồn $+E_C$ là đất xoay chiều, tụ $C_1$ coi như nối tắt và tụ $C_E$ nối tắt $R_E$ xuống đất.\n  - Do đó từ cực B1 nhìn vào có hai nhánh phân áp $R_1$ (lên đất xoay chiều $+E_C$) và $R_2$ (xuống đất) mắc song song với điện trở vào tại cực B của BJT1 ($R_{vb1} = r_{be1} = \\beta_1 r_{e1}$):\n    $$R_v = R_1 // R_2 // \\beta_1 r_{e1}$$\n\n**Lưu ý giáo trình:** Trên hình vẽ câu `4.8`, các điện trở tầng 2 ($R_1, R_2, R_E$) vẫn in thiếu dấu phẩy (`'`) so với bảng tham số",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.9",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT1 có $r_{be1} = \\beta_1 r_{e1} = 3{,}06\\,\\text{k}\\Omega$. Hãy tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$2{,}11\\,\\text{k}\\Omega$",
    "distractors": [
      "$1{,}11\\,\\text{k}\\Omega$",
      "$2{,}41\\,\\text{k}\\Omega$",
      "$1{,}52\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$2{,}11\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$1{,}11\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$2{,}41\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1{,}52\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Kiểm tra điểm làm việc DC tầng 1 (xác nhận $r_{e1}$):\n  $$U_{B1} = E_C \\frac{R_2}{R_1 + R_2} = 12 \\cdot \\frac{10}{40 + 10} = 2{,}4\\text{ V}$$\n  $$I_{E1} = \\frac{U_{B1} - U_{BE}}{R_E} = \\frac{2{,}4 - 0{,}7}{2\\text{ k}\\Omega} = 0{,}85\\text{ mA} \\Rightarrow r_{e1} = \\frac{26\\text{ mV}}{0{,}85\\text{ mA}} \\approx 30{,}59\\ \\Omega \\Rightarrow \\beta_1 r_{e1} \\approx 3{,}06\\text{ k}\\Omega$$\n  Áp dụng công thức câu `4.8`:\n  $$R_1 // R_2 = \\frac{40 \\times 10}{40 + 10} = 8\\text{ k}\\Omega$$\n  $$R_v = R_1 // R_2 // \\beta_1 r_{e1} = 8 // 3{,}06 = \\frac{8 \\times 3{,}06}{8 + 3{,}06} = \\frac{24{,}48}{11{,}06} \\approx 2{,}213\\text{ k}\\Omega \\approx 2{,}21\\text{ k}\\Omega$$\n  Phương án `a` in là $2{,}11\\text{ k}\\Omega$ (sai lệch 1 chữ số ở hàng phần mười so với $2{,}21\\text{ k}\\Omega$, các phương án còn lại lệch xa) nên chọn `a`.\n\n**Lưu ý giáo trình:** **Lỗi in ấn:** phương án `a` in `2,11kΩ` thay vì `2,21kΩ`. Ngoài ra hình vẽ câu `4.9` in thiếu dấu phẩy (`'`) ở $R_1', R_C', R_E', C_E'$ tầng 2",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.10",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT2 có $r_{e2} = 30{,}6\\,\\Omega$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ hai $K_{u2}$. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$K_{u2} = -\\dfrac{R_C' // R_t}{r_{e2}}$",
    "distractors": [
      "$K_{u2} = \\dfrac{R_C' // R_t}{r_{e2}}$",
      "$K_{u2} = -\\dfrac{R_C' + R_t}{r_{e2}}$",
      "$K_{u2} = \\dfrac{R_C' + R_t}{r_{e2}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u2} = \\dfrac{R_C' // R_t}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = -\\dfrac{R_C' // R_t}{r_{e2}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u2} = -\\dfrac{R_C' + R_t}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{R_C' + R_t}{r_{e2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 là tầng mắc EC có tụ $C_E'$ nối tắt $R_E'$ xuống đất về xoay chiều, do đó tín hiệu đầu ra đảo pha so với đầu vào (có dấu trừ `-`). Tải xoay chiều ở cực C của `BJT2` là $R_{t2}' = R_C' // R_t$ (vì $r_{02} = \\infty$, $+E_C$ là đất xoay chiều và $C_3$ nối tắt). Theo quy ước $\\alpha_2 \\approx 1$:\n  $$K_{u2} = -\\frac{R_{t2}'}{r_{e2}} = -\\frac{R_C' // R_t}{r_{e2}}$$\n\n**Lưu ý giáo trình:** Trên hình vẽ câu `4.10`, $R_1'$ bị thiếu dấu phẩy (`'`)",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.11",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT2 có $r_{e2} = 30{,}6\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp của tầng thứ hai $K_{u2}$. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$-81{,}7$",
    "distractors": [
      "$81{,}7$",
      "$124$",
      "$-124$"
    ],
    "orderedOptions": [
      {
        "text": "$81{,}7$",
        "isCorrect": false
      },
      {
        "text": "$-81{,}7$",
        "isCorrect": true
      },
      {
        "text": "$124$",
        "isCorrect": false
      },
      {
        "text": "$-124$",
        "isCorrect": false
      }
    ],
    "explanation": "$$R_{t2}' = R_C' // R_t = 5\\text{ k}\\Omega // 5\\text{ k}\\Omega = 2{,}5\\text{ k}\\Omega = 2500\\ \\Omega$$\n  $$K_{u2} = -\\frac{R_C' // R_t}{r_{e2}} = -\\frac{2500}{30{,}6} \\approx -81{,}70 \\approx -81{,}7$$",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.12",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT2 có $r_{be2} = \\beta_2 r_{e2}$. Hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ nhất. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$R_{t1}' = R_C // R_1' // R_2' // \\beta_2 r_{e2}$",
    "distractors": [
      "$R_{t1}' = R_C // R_1' // R_2'$",
      "$R_{t1}' = R_1' // R_2' // \\beta_2 r_{e2}$",
      "$R_{t1}' = R_C // \\beta_2 r_{e2}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t1}' = R_C // R_1' // R_2' // \\beta_2 r_{e2}$",
        "isCorrect": true
      },
      {
        "text": "$R_{t1}' = R_C // R_1' // R_2'$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_1' // R_2' // \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // \\beta_2 r_{e2}$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở vào của tầng thứ hai (mắc EC có $C_E'$ nối tắt $R_E'$) là:\n  $$R_{v2} = R_1' // R_2' // r_{be2} = R_1' // R_2' // \\beta_2 r_{e2}$$\n  Vì $C_2$ nối tắt về xoay chiều và $r_{01} = \\infty$, điện trở tải xoay chiều của tầng thứ nhất bằng $R_C$ mắc song song với điện trở vào của tầng thứ hai:\n  $$R_{t1}' = R_C // R_{v2} = R_C // R_1' // R_2' // \\beta_2 r_{e2}$$",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.13",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết các BJT có $r_{e1} = r_{e2} = 30{,}6\\,\\Omega$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ nhất $K_{u1}$. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$K_{u1} = -\\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{r_{e1}}$",
    "distractors": [
      "$K_{u1} = \\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{r_{e1}}$",
      "$K_{u1} = -\\dfrac{R_C // R_1' // R_2'}{r_{e1}}$",
      "$K_{u1} = -\\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{\\beta_1 r_{e1}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u1} = \\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{R_C // R_1' // R_2'}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{\\beta_1 r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{r_{e1}}$",
        "isCorrect": true
      }
    ],
    "explanation": "Tầng 1 mắc EC có $C_E$ nối tắt $R_E$ về xoay chiều (đảo pha, có dấu trừ `-`) và tải xoay chiều ở cực C1 là $R_{t1}' = R_C // R_1' // R_2' // \\beta_2 r_{e2}$ (theo câu `4.12`). Vậy:\n  $$K_{u1} = -\\frac{R_{t1}'}{r_{e1}} = -\\frac{R_C // R_1' // R_2' // \\beta_2 r_{e2}}{r_{e1}}$$\n\n**Lưu ý giáo trình:** Câu bị tách qua 2 trang (`[104]`–`105`). Trên hình vẽ trang `105`, các điện trở tầng 2 ($R_1', R_2', R_C', R_E'$) bị in thiếu dấu phẩy (`'`)",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.14",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết các BJT có $r_{e1} = r_{e2} = 30{,}6\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp của tầng thứ nhất $K_{u1}$. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_1' = 40\\,\\text{k}\\Omega$; $R_2' = 10\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 5\\,\\text{k}\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_t = 5\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$-50$",
    "distractors": [
      "$50$",
      "$82$",
      "$-82$"
    ],
    "orderedOptions": [
      {
        "text": "$-50$",
        "isCorrect": true
      },
      {
        "text": "$50$",
        "isCorrect": false
      },
      {
        "text": "$82$",
        "isCorrect": false
      },
      {
        "text": "$-82$",
        "isCorrect": false
      }
    ],
    "explanation": "$$\\beta_2 r_{e2} = 100 \\times 30{,}6 = 3060\\ \\Omega = 3{,}06\\text{ k}\\Omega$$\n  $$R_1' // R_2' = \\frac{40 \\times 10}{40 + 10} = 8\\text{ k}\\Omega$$\n  $$R_C // R_1' // R_2' = 5 // 8 = \\frac{40}{13} \\approx 3{,}0769\\text{ k}\\Omega$$\n  $$R_{t1}' = 3{,}0769 // 3{,}06 = \\frac{3{,}0769 \\times 3{,}06}{3{,}0769 + 3{,}06} \\approx 1{,}5342\\text{ k}\\Omega = 1534{,}2\\ \\Omega$$\n  $$K_{u1} = -\\frac{R_{t1}'}{r_{e1}} = -\\frac{1534{,}2}{30{,}6} \\approx -50{,}14 \\approx -50$$\n\n**Lưu ý giáo trình:** Trên hình vẽ câu `4.14`, $C_E'$ thiếu dấu phẩy (`'`)",
    "image": "diagrams/fig_4_7_14.webp"
  },
  {
    "id": "4.15",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT có $r_{be} = \\beta r_e$. Hãy nêu công thức tính điện trở tải của JFET. Đáp án nào **đúng**?",
    "correct": "$R_{tJFET}' = R_D // R_1 // R_2 // \\beta r_e$",
    "distractors": [
      "$R_{tJFET}' = R_D // R_1 // R_2$",
      "$R_{tJFET}' = R_1 // R_2 // \\beta r_e$",
      "$R_{tJFET}' = R_D // R_2 // \\beta r_e)$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{tJFET}' = R_D // R_1 // R_2$",
        "isCorrect": false
      },
      {
        "text": "$R_{tJFET}' = R_D // R_1 // R_2 // \\beta r_e$",
        "isCorrect": true
      },
      {
        "text": "$R_{tJFET}' = R_1 // R_2 // \\beta r_e$",
        "isCorrect": false
      },
      {
        "text": "$R_{tJFET}' = R_D // R_2 // \\beta r_e)$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 (BJT mắc EC có $C_E$ nối tắt $R_E$) có điện trở vào $R_{v2} = R_1 // R_2 // r_{be} = R_1 // R_2 // \\beta r_e$.\n  Về xoay chiều, $C_2$ nối tắt và $r_d = \\infty$, nên tải xoay chiều tại cực D của JFET là $R_D$ mắc song song với $R_{v2}$:\n  $$R_{tJFET}' = R_D // R_1 // R_2 // \\beta r_e$$\n\n**Lưu ý giáo trình:** Lỗi in nhỏ ở phương án `d`: dư dấu ngoặc đơn `)` ở cuối biểu thức",
    "image": "diagrams/fig_4_15_18.webp"
  },
  {
    "id": "4.16",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau, hãy tính điện dẫn $g_m$ của JFET. Đáp án nào **đúng**?",
    "correct": "$1\\,\\text{mS}$",
    "distractors": [
      "$3{,}5\\,\\text{mS}$",
      "$2\\,\\text{mS}$",
      "$4\\,\\text{mS}$"
    ],
    "orderedOptions": [
      {
        "text": "$3{,}5\\,\\text{mS}$",
        "isCorrect": false
      },
      {
        "text": "$2\\,\\text{mS}$",
        "isCorrect": false
      },
      {
        "text": "$4\\,\\text{mS}$",
        "isCorrect": false
      },
      {
        "text": "$1\\,\\text{mS}$",
        "isCorrect": true
      }
    ],
    "explanation": "Ở chế độ một chiều, dòng cực cổng $I_G \\approx 0$ nên $U_G = -I_G R_G = 0\\text{ V}$. Vì cực S nối đất trực tiếp ($U_S = 0\\text{ V}$) nên $U_{GSQ} = 0\\text{ V}$.\n  Điện dẫn truyền đạt của JFET:\n  $$g_{m0} = \\frac{2 I_{DSS}}{|U_P|} = \\frac{2 \\times 2\\text{ mA}}{4\\text{ V}} = 1\\text{ mS}$$\n  $$g_m = g_{m0}\\left(1 - \\frac{U_{GSQ}}{U_P}\\right) = 1\\text{ mS} \\times (1 - 0) = 1\\text{ mS}$$",
    "image": "diagrams/fig_4_15_18.webp"
  },
  {
    "id": "4.17",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau, biết BJT có $r_e = 20{,}8\\,\\Omega$. Tính hệ số khuếch đại điện áp của tầng thứ hai $K_{u2}$. Đáp án nào **đúng**?",
    "correct": "$-120$",
    "distractors": [
      "$120$",
      "$100$",
      "$-160$"
    ],
    "orderedOptions": [
      {
        "text": "$120$",
        "isCorrect": false
      },
      {
        "text": "$-120$",
        "isCorrect": true
      },
      {
        "text": "$100$",
        "isCorrect": false
      },
      {
        "text": "$-160$",
        "isCorrect": false
      }
    ],
    "explanation": "Kiểm tra phân cực một chiều tầng BJT (xác nhận $R_E = 2\\text{ k}\\Omega$ có mặt ở cực E):\n  $$U_B = 16 \\cdot \\frac{10}{40 + 10} = 3{,}2\\text{ V} \\Rightarrow I_E = \\frac{3{,}2 - 0{,}7}{2\\text{ k}\\Omega} = 1{,}25\\text{ mA} \\Rightarrow r_e = \\frac{26\\text{ mV}}{1{,}25\\text{ mA}} = 20{,}8\\ \\Omega$$\n  Hệ số khuếch đại điện áp của tầng thứ hai (EC có $C_E$ nối tắt $R_E$, đảo pha):\n  $$K_{u2} = -\\frac{R_C // R_t}{r_e} = -\\frac{5000 // 5000}{20{,}8} = -\\frac{2500}{20{,}8} \\approx -120{,}19 \\approx -120$$\n\n**Lưu ý giáo trình:** **Lỗi vẽ hình:** Trong hình vẽ câu `4.17` (và `4.18`), cực E của BJT bị vẽ nối thẳng xuống đất trong khi nhánh $R_E // C_E$ bị dịch sang phải gần nhánh $C_3 / R_t$. Tuy nhiên bảng tham số vẫn ghi $R_E = 2\\text{k}\\Omega$ và giá trị $r_e = 20{,}8\\Omega$ khớp hoàn toàn với mạch EC chuẩn có $R_E // C_E$ ở cực E; về xoay chiều cực E nối đất qua $C_E$ nên $K_{u2}$ không đổi",
    "image": "diagrams/fig_4_15_18.webp"
  },
  {
    "id": "4.18",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ hình sau, tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$1\\,\\text{M}\\Omega$",
    "distractors": [
      "$820\\,\\text{k}\\Omega$",
      "$900\\,\\text{k}\\Omega$",
      "$1{,}2\\,\\text{M}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$820\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$900\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1\\,\\text{M}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$1{,}2\\,\\text{M}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở vào của toàn bộ khuếch đại bằng điện trở vào của tầng đầu tiên (JFET mắc SC). Do cực cổng G của JFET có trở kháng vào rất lớn ($r_{gs} \\to \\infty$), điện trở vào của tầng JFET bằng điện trở $R_G$:\n  $$R_v = R_{v1} = R_G = 1\\text{ M}\\Omega$$\n\n**Lưu ý giáo trình:** Câu bị tách qua 2 trang (`105`–`106`). Hình vẽ trang `106` lặp lại lỗi vẽ vị trí $R_E, C_E$ như câu `4.17` (không ảnh hưởng $R_v$)",
    "image": "diagrams/fig_4_15_18.webp"
  },
  {
    "id": "4.19",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ nhất. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_B = 470\\,\\text{k}\\Omega$; $R_C = 3{,}3\\,\\text{k}\\Omega$; $R_C' = 2\\,\\text{k}\\Omega$; $R_t = 3{,}3\\,\\text{k}\\Omega$; $\\beta_1 = 100/\\text{Si}$; $\\beta_2 = 125/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$R_{t1}' = R_C // r_{e2}$",
    "distractors": [
      "$R_{t1}' = R_C // R_B$",
      "$R_{t1}' = R_C // \\beta_2 r_{e2}$",
      "$R_{t1}' = R_C // R_E // R_B$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t1}' = R_C // R_B$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // r_{e2}$",
        "isCorrect": true
      },
      {
        "text": "$R_{t1}' = R_C // R_E // R_B$",
        "isCorrect": false
      }
    ],
    "explanation": "Ở tầng 2, `BJT2` có cực B nối đất xoay chiều qua tụ $C_B$, tín hiệu đưa vào cực E và lấy ra ở cực C $\\Rightarrow$ `BJT2` mắc theo kiểu **bazơ chung (BC)**.\n  Điện trở vào nhìn vào cực E của tầng BC (khi cực B nối đất xoay chiều và $r_{02} = \\infty$) là:\n  $$R_{v2} = r_{e2} \\quad (\\text{hoặc } r_{e2} // \\dots \\approx r_{e2} \\text{ theo quy ước } \\alpha \\approx 1)$$\n  Do đó tải xoay chiều tại cực C của `BJT1` là $R_C$ mắc song song với $R_{v2}$:\n  $$R_{t1}' = R_C // r_{e2}$$\n\n**Lưu ý giáo trình:** **Lỗi in tham số:** in `R_2 = 10Ω` (thiếu `k`, đúng là `10kΩ`), không ảnh hưởng công thức chữ",
    "image": "diagrams/fig_4_19_21.webp"
  },
  {
    "id": "4.20",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ hai. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_B = 470\\,\\text{k}\\Omega$; $R_C = 3{,}3\\,\\text{k}\\Omega$; $R_C' = 2\\,\\text{k}\\Omega$; $R_t = 3{,}3\\,\\text{k}\\Omega$; $\\beta_1 = 100/\\text{Si}$; $\\beta_2 = 125/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$K_{u2} = \\dfrac{R_C' // R_t}{r_{e2}}$",
    "distractors": [
      "$K_{u2} = -\\dfrac{R_C' // R_t}{r_{e2}}$",
      "$K_{u2} = -\\dfrac{R_C' // R_B // R_t}{r_{e2}}$",
      "$K_{u2} = \\dfrac{R_C' // R_B // R_t}{r_{e2}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u2} = -\\dfrac{R_C' // R_t}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{R_C' // R_t}{r_{e2}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u2} = -\\dfrac{R_C' // R_B // R_t}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{R_C' // R_B // R_t}{r_{e2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 (`BJT2`) mắc kiểu BC nên **không đảo pha** (hệ số khuếch đại dương). Cực C của `BJT2` mang tải xoay chiều $R_{t2}' = R_C' // R_t$ (cực B đã bị $C_B$ tách khỏi đầu ra nên $R_B$ không nằm trong $R_{t2}'$). Vậy:\n  $$K_{u2} = \\frac{R_C' // R_t}{r_{e2}}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in `R_2 = 10Ω` (thay cho `10kΩ`); trên hình vẽ `4.20`, dấu phẩy trên $R_C'$ bị mờ/mất (vẫn rõ trong bảng tham số $R_C' = 2\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_19_21.webp"
  },
  {
    "id": "4.21",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ nhất. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_1 = 40\\,\\text{k}\\Omega$; $R_2 = 10\\,\\Omega$; $R_E = 2\\,\\text{k}\\Omega$; $R_B = 470\\,\\text{k}\\Omega$; $R_C = 3{,}3\\,\\text{k}\\Omega$; $R_C' = 2\\,\\text{k}\\Omega$; $R_t = 3{,}3\\,\\text{k}\\Omega$; $\\beta_1 = 100/\\text{Si}$; $\\beta_2 = 125/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$K_{u1} = -\\dfrac{R_C // r_{e2}}{r_{e1}}$",
    "distractors": [
      "$K_{u1} = \\dfrac{R_C // r_{e2}}{r_{e1}}$",
      "$K_{u1} = -\\dfrac{R_C // \\beta_2 r_{e2}}{r_{e1}}$",
      "$K_{u1} = \\dfrac{R_C // \\beta_2 r_{e2}}{r_{e1}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u1} = -\\dfrac{R_C // r_{e2}}{r_{e1}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u1} = \\dfrac{R_C // r_{e2}}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{R_C // \\beta_2 r_{e2}}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = \\dfrac{R_C // \\beta_2 r_{e2}}{r_{e1}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 1 (`BJT1`) mắc kiểu EC (đảo pha, có dấu trừ `-`) với $C_E$ nối tắt $R_E$ xuống đất về xoay chiều và tải xoay chiều ở cực C1 là $R_{t1}' = R_C // r_{e2}$ (theo câu `4.19`). Do đó:\n  $$K_{u1} = -\\frac{R_{t1}'}{r_{e1}} = -\\frac{R_C // r_{e2}}{r_{e1}}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in `R_2 = 10Ω` (thay cho `10kΩ`); trên hình vẽ `4.21`, dấu phẩy trên $R_C'$ bị mờ/mất",
    "image": "diagrams/fig_4_19_21.webp"
  },
  {
    "id": "4.22",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau, hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ hai. Đáp án nào **đúng**?",
    "correct": "$R_{t2}' = R_C // R_t$",
    "distractors": [
      "$R_{t2}' = R_C + R_t$",
      "$R_{t2}' = R_C$",
      "$R_{t2}' = R_t$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t2}' = R_C + R_t$",
        "isCorrect": false
      },
      {
        "text": "$R_{t2}' = R_C$",
        "isCorrect": false
      },
      {
        "text": "$R_{t2}' = R_C // R_t$",
        "isCorrect": true
      },
      {
        "text": "$R_{t2}' = R_t$",
        "isCorrect": false
      }
    ],
    "explanation": "Ở tần số trung bình, tụ nối tầng $C_2$ coi như ngắn mạch và nguồn $+E_C$ nối đất xoay chiều. Vì $r_{02} = \\infty$, từ cực C của `BJT2` nhìn ra chỉ thấy $R_C$ và $R_t$ mắc song song xuống đất xoay chiều:\n  $$R_{t2}' = R_C // R_t$$\n\n**Lưu ý giáo trình:** Lỗi in tham số $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.23",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ nhất. Đáp án nào **đúng**?",
    "correct": "$R_{t1}' = r_{e2}$",
    "distractors": [
      "$R_{t1}' = \\beta_2 r_{e2}$",
      "$R_{t1}' = R_2 // \\beta_2 r_{e2}$",
      "$R_{t1}' = R_2 // r_{e2}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t1}' = r_{e2}$",
        "isCorrect": true
      },
      {
        "text": "$R_{t1}' = \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_2 // \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_2 // r_{e2}$",
        "isCorrect": false
      }
    ],
    "explanation": "Cực C của `BJT1` nối trực tiếp lên cực E của `BJT2` (không có điện trở collector riêng cho `BJT1`). Vì tụ $C_B$ nối tắt cực B của `BJT2` xuống đất về xoay chiều, tầng 2 là tầng mắc BC có điện trở vào nhìn từ cực E2 bằng $R_{v2} = r_{e2}$. Do đó tải xoay chiều của tầng 1 là:\n  $$R_{t1}' = R_{v2} = r_{e2}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.24",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ hai. Đáp án nào **đúng**?",
    "correct": "$K_{u2} = \\dfrac{R_C // R_t}{r_{e2}}$",
    "distractors": [
      "$K_{u2} = -\\dfrac{R_C // R_t}{r_{e2}}$",
      "$K_{u2} = -\\dfrac{R_C}{r_{e2}}$",
      "$K_{u2} = \\dfrac{R_t}{r_{e2}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u2} = \\dfrac{R_C // R_t}{r_{e2}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u2} = -\\dfrac{R_C // R_t}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = -\\dfrac{R_C}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{R_t}{r_{e2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 (`BJT2`) mắc kiểu BC (không đảo pha, dấu dương `+`) với tải xoay chiều ở cực C là $R_{t2}' = R_C // R_t$ (câu `4.22`). Vậy:\n  $$K_{u2} = \\frac{R_C // R_t}{r_{e2}}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.25",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ nhất. Đáp án nào **đúng**?",
    "correct": "$K_{u1} = -\\dfrac{r_{e2}}{r_{e1}}$",
    "distractors": [
      "$K_{u1} = -\\dfrac{R_C // r_{e2}}{r_{e1}}$",
      "$K_{u1} = \\dfrac{R_C // r_{e2}}{r_{e1}}$",
      "$K_{u1} = \\dfrac{r_{e2}}{r_{e1}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u1} = -\\dfrac{R_C // r_{e2}}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = \\dfrac{R_C // r_{e2}}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{r_{e2}}{r_{e1}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u1} = \\dfrac{r_{e2}}{r_{e1}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 1 (`BJT1`) mắc EC (đảo pha, dấu trừ `-`) có $C_E$ nối tắt $R_E$ về xoay chiều và tải xoay chiều ở cực C1 là $R_{t1}' = r_{e2}$ (câu `4.23`). Do đó:\n  $$K_{u1} = -\\frac{R_{t1}'}{r_{e1}} = -\\frac{r_{e2}}{r_{e1}}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.26",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$R_v = R_3 // R_2 // \\beta_1 r_{e1}$",
    "distractors": [
      "$R_v = R_1 // R_2 // \\beta_1 r_{e1}$",
      "$R_v = R_3 // R_2 // r_{e1}$",
      "$R_v = R_1 // R_3 // \\beta_1 r_{e1}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_3 // R_2 // \\beta_1 r_{e1}$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_1 // R_2 // \\beta_1 r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_3 // R_2 // r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_3 // \\beta_1 r_{e1}$",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_B$ nối tắt nút giữa $R_1$ và $R_2$ (cực B2) xuống đất, nên điện trở $R_2$ có đầu trên nối đất xoay chiều và đầu dưới nối vào cực B1; điện trở $R_3$ nối từ cực B1 xuống đất. Ngoài ra $C_E$ nối tắt $R_E$ nên điện trở vào nhìn vào cực B của `BJT1` là $r_{be1} = \\beta_1 r_{e1}$. Ba nhánh này mắc song song nhau tại cực B1:\n  $$R_v = R_3 // R_2 // \\beta_1 r_{e1}$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.27",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết các BJT có $r_{e1} = r_{e2} = 26\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp tầng thứ hai $K_{u2}$. Đáp án nào **đúng**?",
    "correct": "$59{,}6$",
    "distractors": [
      "$-59{,}6$",
      "$82{,}5$",
      "$-82{,}5$"
    ],
    "orderedOptions": [
      {
        "text": "$-59{,}6$",
        "isCorrect": false
      },
      {
        "text": "$59{,}6$",
        "isCorrect": true
      },
      {
        "text": "$82{,}5$",
        "isCorrect": false
      },
      {
        "text": "$-82{,}5$",
        "isCorrect": false
      }
    ],
    "explanation": "Kiểm tra phân cực DC (chứng minh $R_2$ đúng phải là $10\\text{ k}\\Omega$):\n  $$U_{B1} = 20 \\cdot \\frac{10}{30 + 10 + 10} = 4{,}0\\text{ V} \\Rightarrow I_{E1} = \\frac{4{,}0 - 0{,}7}{3{,}3\\text{ k}\\Omega} = 1{,}0\\text{ mA} \\Rightarrow r_{e1} = \\frac{26\\text{ mV}}{1{,}0\\text{ mA}} = 26\\ \\Omega$$\n  (Nếu $R_2 = 10\\ \\Omega$ theo đúng chữ in thì $U_{B1} \\approx U_{B2} \\approx 5\\text{ V}$, khiến $U_{CE1} < 0$, BJT1 bão hòa — hoàn toàn vô lý).\n  Tính $K_{u2}$ theo công thức `4.24`:\n  $$R_{t2}' = R_C // R_t = \\frac{2 \\times 6{,}8}{2 + 6{,}8} = \\frac{13{,}6}{8{,}8} \\approx 1{,}5455\\text{ k}\\Omega$$\n  - Giá trị chính xác: $K_{u2} = \\frac{1545{,}45}{26} \\approx +59{,}44$.\n  - Sách làm tròn trung gian $R_C // R_t \\approx 1{,}55\\text{ k}\\Omega \\Rightarrow K_{u2} = \\frac{1550}{26} \\approx +59{,}62 \\approx 59{,}6$. Dấu dương vì tầng BC không đảo pha.\n\n**Lưu ý giáo trình:** Lỗi tham số $R_2 = 10\\Omega$ (thiếu `k`); có làm tròn trung gian $1{,}5455\\text{ k}\\Omega \\approx 1{,}55\\text{ k}\\Omega$ dẫn tới $59{,}6$ thay vì $59{,}44$",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.28",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết các BJT có $r_{e1} = r_{e2} = 26\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp của tầng thứ nhất $K_{u1}$. Đáp án nào **đúng**?",
    "correct": "$-1$",
    "distractors": [
      "$1$",
      "$10{,}5$",
      "$-10{,}5$"
    ],
    "orderedOptions": [
      {
        "text": "$-1$",
        "isCorrect": true
      },
      {
        "text": "$1$",
        "isCorrect": false
      },
      {
        "text": "$10{,}5$",
        "isCorrect": false
      },
      {
        "text": "$-10{,}5$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo công thức câu `4.25`:\n  $$K_{u1} = -\\frac{r_{e2}}{r_{e1}} = -\\frac{26}{26} = -1$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$)",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.29",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết các BJT có $r_{e1} = r_{e2} = 26\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp của cả bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$K_u = -59{,}6$",
    "distractors": [
      "$K_u = -100$",
      "$K_u = 100$",
      "$K_u = 59{,}6$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = -100$",
        "isCorrect": false
      },
      {
        "text": "$K_u = 100$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -59{,}6$",
        "isCorrect": true
      },
      {
        "text": "$K_u = 59{,}6$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức tích hệ số khuếch đại các tầng với kết quả câu `4.28` và `4.27`:\n  $$K_u = K_{u1} \\cdot K_{u2} = (-1) \\times 59{,}6 = -59{,}6 \\quad (\\text{giá trị chính xác không làm tròn trung gian: }-59{,}44)$$\n\n**Lưu ý giáo trình:** Lỗi tham số in $R_2 = 10\\Omega$ (đúng là $10\\text{k}\\Omega$); dùng lại giá trị làm tròn $59{,}6$ từ câu `4.27`",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.30",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép Các-cốt có sơ đồ như hình sau biết BJT1 có $r_{e1} = 26\\,\\Omega$. Hãy tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**? *(Lưu ý bản in gốc thiếu chữ `k` ở $R_2 = 10\\,\\text{k}\\Omega$ và giáo trình tính theo $\\beta_1 = 50$)*",
    "correct": "$1{,}031\\,\\text{k}\\Omega$",
    "distractors": [
      "$1{,}52\\,\\text{k}\\Omega$",
      "$920\\,\\Omega$",
      "$1{,}231\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$1{,}031\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$1{,}52\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$920\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1{,}231\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Theo công thức đã thiết lập ở câu `4.26`:\n  $$R_v = R_3 // R_2 // \\beta_1 r_{e1}$$\n  Trong đó:\n  $$\\beta_1 r_{e1} = 100 \\times 26\\ \\Omega = 2600\\ \\Omega = 2{,}6\\text{ k}\\Omega$$\n  1. **Với tham số đúng về phân cực DC ($R_2 = 10\\text{ k}\\Omega$, xem kiểm tra DC ở câu `4.27`):**\n     $$R_3 // R_2 = 10\\text{ k}\\Omega // 10\\text{ k}\\Omega = 5\\text{ k}\\Omega$$\n     $$R_v = 5\\text{ k}\\Omega // 2{,}6\\text{ k}\\Omega = \\frac{5 \\times 2{,}6}{5 + 2{,}6} = \\frac{13}{7{,}6} \\approx 1{,}711\\text{ k}\\Omega$$\n  2. **Nếu tính đúng theo chữ in nguyên văn ($R_2 = 10\\ \\Omega$):**\n     $$R_v = 10\\text{ k}\\Omega // 10\\ \\Omega // 2{,}6\\text{ k}\\Omega \\approx 9{,}95\\ \\Omega$$\n  Cả hai kết quả ($1{,}711\\text{ k}\\Omega$ và $9{,}95\\ \\Omega$) **đều không xuất hiện** trong 4 phương án in sẵn (`1,031kΩ`, `1,52kΩ`, `920Ω`, `1,231kΩ`).\n  - Phương án `a. 1,031kΩ` khớp chính xác đến từng chữ số với phép tính nhầm $5\\text{ k}\\Omega // 1{,}3\\text{ k}\\Omega = \\frac{5 \\times 1{,}3}{6{,}3} = 1{,}0317\\text{ k}\\Omega$ (tức tác giả tính nhầm $\\beta_1 r_{e1} = 1{,}3\\text{ k}\\Omega$ ứng với $\\beta_1 = 50$, hoặc chia đôi nhầm $(10 // 2{,}6)/2 = 1{,}0317\\text{ k}\\Omega$).\n  - Về mặt giá trị số, phương án gần $1{,}711\\text{ k}\\Omega$ nhất là `b` ($1{,}52\\text{ k}\\Omega$), nhưng câu hỏi này **bị lỗi đáp án**.\n\n**Lưu ý giáo trình:** **ĐỀ LỖI NGHIÊM TRỌNG:** (1) In thiếu chữ `k` ở $R_2 = 10\\Omega$ (đúng là $10\\text{ k}\\Omega$); (2)  đáp án nào khớp kết quả đúng $1{,}711\\text{ k}\\Omega$ (hoặc $9{,}95\\ \\Omega$); phương án `a` (`1,031kΩ`) bắt nguồn từ lỗi tính nhầm $(10 // 2{,}6)/2$ hoặc $\\beta_1 r_{e1} = 1{,}3\\text{ k}\\Omega$",
    "image": "diagrams/fig_4_22_30.webp"
  },
  {
    "id": "4.31",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ nhất. Đáp án nào **đúng**?",
    "correct": "$R_{t1}' = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)R_E']$",
    "distractors": [
      "$R_{t1}' = R_C // \\beta_2 r_{e2}$",
      "$R_{t1}' = R_C // (1 + \\beta_2)R_E'$",
      "$R_{t1}' = R_C // R_E'$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t1}' = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)R_E']$",
        "isCorrect": true
      },
      {
        "text": "$R_{t1}' = R_C // \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // (1 + \\beta_2)R_E'$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // R_E'$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 (`BJT2`) mắc EC có điện trở cực phát $R_E'$ **không có tụ thoát song song**, nên điện trở vào nhìn vào cực B2 là:\n  $$R_{v2} = r_{be2} + (1 + \\beta_2)R_E' = \\beta_2 r_{e2} + (1 + \\beta_2)R_E'$$\n  Do nối trực tiếp và $r_{01} = \\infty$, tải xoay chiều ở cực C của tầng 1 bằng $R_C$ mắc song song với $R_{v2}$:\n  $$R_{t1}' = R_C // R_{v2} = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)R_E']$$\n\n**Lưu ý giáo trình:** Câu bị tách qua 2 trang (`[108]`–`[109]`). Hình vẽ ở câu `4.31` trang `[109]` in thiếu dấu phẩy trên $R_C'$ (ghi `R_C`) và ghi nhầm $R_E'$ ở cực E tầng 2 thành `R_t'` (các câu `4.32`–`4.34` vẽ đúng `R_C'` và `R_E'`); ký hiệu $r_{e2}$ ở phương án `a` nét hơi mảnh",
    "image": "diagrams/fig_4_31_35.webp"
  },
  {
    "id": "4.32",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ hai $K_{u2}$. Đáp án nào **đúng**?",
    "correct": "$K_{u2} = -\\dfrac{(R_C' // R_t)}{r_{e2} + R_E'}$",
    "distractors": [
      "$K_{u2} = -\\dfrac{(R_C' // R_t)}{r_{e2}}$",
      "$K_{u2} = \\dfrac{(R_C' // R_t)}{r_{e2} + R_E'}$",
      "$K_{u2} = \\dfrac{(R_C' // R_t)}{r_{e2}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u2} = -\\dfrac{(R_C' // R_t)}{r_{e2} + R_E'}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u2} = -\\dfrac{(R_C' // R_t)}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{(R_C' // R_t)}{r_{e2} + R_E'}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{(R_C' // R_t)}{r_{e2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 mắc EC (đảo pha, có dấu trừ `-`) với tải xoay chiều ở cực C là $R_{t2}' = R_C' // R_t$ và điện trở cực phát không nối tắt là $R_E'$. Áp dụng $\\alpha_2 \\approx 1 \\Rightarrow i_{c2} \\approx i_{e2}$:\n  $$u_{ra2} = -i_{c2}(R_C' // R_t), \\quad u_{v2} = i_{e2}(r_{e2} + R_E') \\Rightarrow K_{u2} = -\\frac{(R_C' // R_t)}{r_{e2} + R_E'}$$",
    "image": "diagrams/fig_4_31_35.webp"
  },
  {
    "id": "4.33",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết các BJT có $r_{e1}$ và $r_{e2}$. Biết tầng thứ hai có điện trở vào bằng $R_{v2} = [\\beta_2 r_{e2} + (1 + \\beta_2)R_E']$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ nhất $K_{u1}$. Đáp án nào **đúng**?",
    "correct": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1} + R_E}$",
    "distractors": [
      "$K_{u1} = \\dfrac{(R_C // R_{v2})}{r_{e1} + R_E}$",
      "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1}}$",
      "$K_{u1} = \\dfrac{(R_C // R_{v2})}{R_E}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u1} = \\dfrac{(R_C // R_{v2})}{r_{e1} + R_E}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1} + R_E}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = \\dfrac{(R_C // R_{v2})}{R_E}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 1 mắc EC (đảo pha, dấu trừ `-`) có điện trở cực phát $R_E$ không nối tắt và tải xoay chiều ở cực C1 là $R_{t1}' = R_C // R_{v2}$. Tương tự câu `4.32`:\n  $$K_{u1} = -\\frac{(R_C // R_{v2})}{r_{e1} + R_E}$$",
    "image": "diagrams/fig_4_31_35.webp"
  },
  {
    "id": "4.34",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$R_v = R_B // [\\beta_1 r_{e1} + (1 + \\beta_1)R_E]$",
    "distractors": [
      "$R_v = R_B // \\beta_1 r_{e1}$",
      "$R_v = R_B // (1 + \\beta_1)R_E$",
      "$R_v = R_B // \\beta_1 R_E$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_B // [\\beta_1 r_{e1} + (1 + \\beta_1)R_E]$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_B // \\beta_1 r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_B // (1 + \\beta_1)R_E$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_B // \\beta_1 R_E$",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, điện trở $R_B$ nối từ cực B1 xuống đất xoay chiều ($+E_C$), mắc song song với điện trở vào nhìn vào cực B của `BJT1` (tầng EC có $R_E$ không nối tắt):\n  $$R_{vb1} = \\beta_1 r_{e1} + (1 + \\beta_1)R_E$$\n  $$R_v = R_B // [\\beta_1 r_{e1} + (1 + \\beta_1)R_E]$$",
    "image": "diagrams/fig_4_31_35.webp"
  },
  {
    "id": "4.35",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT1 có $r_{e1} = 12{,}4\\,\\Omega$. Hãy tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$38{,}5\\,\\text{k}\\Omega$",
    "distractors": [
      "$48{,}5\\,\\text{k}\\Omega$",
      "$58{,}5\\,\\text{k}\\Omega$",
      "$28{,}5\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$48{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$38{,}5\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$58{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$28{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức câu `4.34`:\n  $$R_{vb1} = \\beta_1 r_{e1} + (1 + \\beta_1)R_E = 40 \\times 12{,}4 + (1 + 40) \\times 1200 = 496 + 49200 = 49696\\ \\Omega \\approx 49{,}70\\text{ k}\\Omega$$\n  - Giá trị chính xác:\n    $$R_v = 168 // 49{,}696 = \\frac{168 \\times 49{,}696}{168 + 49{,}696} \\approx 38{,}35\\text{ k}\\Omega$$\n  - Giáo trình làm tròn $R_{vb1} \\approx 50\\text{ k}\\Omega$:\n    $$R_v \\approx 168 // 50 = \\frac{168 \\times 50}{218} \\approx 38{,}53\\text{ k}\\Omega \\approx 38{,}5\\text{ k}\\Omega$$\n  Vậy đáp án đúng là `b`.\n\n**Lưu ý giáo trình:** Câu tách qua 2 trang (`[109]`–`[110]`). Trên hình vẽ trang `[110]`, $R_C'$ bị in nhầm thành $R_C$, còn $R_E$ và $R_E'$ bị in nhầm thành $R_t$; dòng tham số $R_B, R_E$ hơi nhòe mực (đối chiếu rõ từ `4.31`–`4.34`). Ngoài ra có làm tròn trung gian $49{,}7\\text{ k}\\Omega \\approx 50\\text{ k}\\Omega$ cho ra $38{,}5\\text{ k}\\Omega$ (chính xác $38{,}35\\text{ k}\\Omega$)",
    "image": "diagrams/fig_4_31_35.webp"
  },
  {
    "id": "4.36",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ hai $K_{u2}$. Đáp án nào **đúng**?",
    "correct": "$K_{u2} = \\dfrac{(R_E' // R_t)}{r_{e2} + (R_E' // R_t)}$",
    "distractors": [
      "$K_{u2} = -\\dfrac{(R_E' // R_t)}{r_{e2} + (R_E' // R_t)}$",
      "$K_{u2} = \\dfrac{(R_E' // R_t)}{r_{e2}}$",
      "$K_{u2} = -\\dfrac{(R_E' // R_t)}{r_{e2}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u2} = \\dfrac{(R_E' // R_t)}{r_{e2} + (R_E' // R_t)}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u2} = -\\dfrac{(R_E' // R_t)}{r_{e2} + (R_E' // R_t)}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = \\dfrac{(R_E' // R_t)}{r_{e2}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u2} = -\\dfrac{(R_E' // R_t)}{r_{e2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 (`BJT2`) mắc kiểu collector chung (CC — lặp lại cực phát), không đảo pha (dấu dương `+`). Tải xoay chiều ở cực E2 là $R_{tE2} = R_E' // R_t$. Phân áp tín hiệu nhỏ giữa $r_{e2}$ và $R_E' // R_t$:\n  $$K_{u2} = \\frac{u_o}{u_{b2}} = \\frac{(R_E' // R_t)}{r_{e2} + (R_E' // R_t)}$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.37",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính điện trở tải xoay chiều của tầng thứ nhất. Đáp án nào **đúng**?",
    "correct": "$R_{t1}' = R_C // R_{v2} = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)(R_E' // R_t)]$",
    "distractors": [
      "$R_{t1}' = R_C // R_{v2} = R_C // \\beta_2 r_{e2}$",
      "$R_{t1}' = R_C // R_{v2} = R_C // [(1 + \\beta_2)(R_E' // R_t)]$",
      "$R_{t1}' = R_C // R_{v2} = R_C // R_E' // R_t$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{t1}' = R_C // R_{v2} = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)(R_E' // R_t)]$",
        "isCorrect": true
      },
      {
        "text": "$R_{t1}' = R_C // R_{v2} = R_C // \\beta_2 r_{e2}$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // R_{v2} = R_C // [(1 + \\beta_2)(R_E' // R_t)]$",
        "isCorrect": false
      },
      {
        "text": "$R_{t1}' = R_C // R_{v2} = R_C // R_E' // R_t$",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng 2 mắc CC với tải cực phát là $R_E' // R_t$, nên điện trở vào nhìn từ cực B2 là:\n  $$R_{v2} = \\beta_2 r_{e2} + (1 + \\beta_2)(R_E' // R_t)$$\n  Do đó tải xoay chiều tại cực C1 là:\n  $$R_{t1}' = R_C // R_{v2} = R_C // [\\beta_2 r_{e2} + (1 + \\beta_2)(R_E' // R_t)]$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.38",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết các BJT có $r_{e1}$ và $r_{e2}$. Biết tầng thứ hai có điện trở vào bằng $R_{v2} = [\\beta_2 r_{e2} + (1 + \\beta_2)(R_E' // R_t)]$. Hãy nêu công thức tính hệ số khuếch đại điện áp của tầng thứ nhất $K_{u1}$. Đáp án nào **đúng**?",
    "correct": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1} + R_{E1}}$",
    "distractors": [
      "$K_{u1} = \\dfrac{(R_C // R_{v2})}{r_{e1} + R_{E1}}$",
      "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1}}$",
      "$K_{u1} = \\dfrac{(R_C // R_{v2})}{R_{E1}}$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{u1} = \\dfrac{(R_C // R_{v2})}{r_{e1} + R_{E1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1} + R_{E1}}$",
        "isCorrect": true
      },
      {
        "text": "$K_{u1} = -\\dfrac{(R_C // R_{v2})}{r_{e1}}$",
        "isCorrect": false
      },
      {
        "text": "$K_{u1} = \\dfrac{(R_C // R_{v2})}{R_{E1}}$",
        "isCorrect": false
      }
    ],
    "explanation": "Ở tần số trung bình, tụ $C_E$ nối tắt $R_{E2}$ xuống đất, nên tổng trở ở cực E của `BJT1` về xoay chiều chỉ còn $R_{E1}$. Tầng 1 mắc EC (đảo pha, dấu trừ `-`) với tải xoay chiều $R_C // R_{v2}$, nên:\n  $$K_{u1} = -\\frac{(R_C // R_{v2})}{r_{e1} + R_{E1}}$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.39",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$R_v = R_1 // R_2 // [\\beta_1 r_{e1} + (1 + \\beta_1)R_{E1}]$",
    "distractors": [
      "$R_v = R_1 // R_2 // \\beta_1 R_{E1}$",
      "$R_v = R_1 // R_2 // (1 + \\beta_1)R_{E1}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = R_1 // R_2 // \\beta_1 R_{E1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_2 // (1 + \\beta_1)R_{E1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_1 // R_2 // [\\beta_1 r_{e1} + (1 + \\beta_1)R_{E1}]$",
        "isCorrect": true
      }
    ],
    "explanation": "Vì $C_E$ nối tắt $R_{E2}$ về xoay chiều, chỉ còn $R_{E1}$ mắc ở cực E1, nên điện trở vào nhìn vào cực B1 là:\n  $$R_{vb1} = \\beta_1 r_{e1} + (1 + \\beta_1)R_{E1}$$\n  Mắc song song với cầu phân áp $R_1, R_2$ ở đầu vào:\n  $$R_v = R_1 // R_2 // [\\beta_1 r_{e1} + (1 + \\beta_1)R_{E1}]$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.40",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT1 có $r_{e1} = 22{,}6\\,\\Omega$. Hãy tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$4{,}7\\,\\text{k}\\Omega$",
    "distractors": [
      "$3{,}7\\,\\text{k}\\Omega$",
      "$8{,}2\\,\\text{k}\\Omega$",
      "$4{,}3\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$3{,}7\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$4{,}7\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$8{,}2\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$4{,}3\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức câu `4.39`:\n  $$R_{vb1} = \\beta_1 r_{e1} + (1 + \\beta_1)R_{E1} = 40 \\times 22{,}6 + (1 + 40) \\times 390 = 904 + 15990 = 16894\\ \\Omega = 16{,}894\\text{ k}\\Omega$$\n  $$R_1 // R_2 = \\frac{33 \\times 8{,}2}{33 + 8{,}2} = \\frac{270{,}6}{41{,}2} \\approx 6{,}568\\text{ k}\\Omega$$\n  $$R_v = 6{,}568 // 16{,}894 = \\frac{6{,}568 \\times 16{,}894}{6{,}568 + 16{,}894} \\approx 4{,}729\\text{ k}\\Omega \\approx 4{,}7\\text{ k}\\Omega$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.41",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2}$. Hãy nêu công thức tính điện trở ra của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$R_{ra} = R_E' // \\left[\\dfrac{\\beta_2 r_{e2} + R_C}{1 + \\beta_2}\\right]$",
    "distractors": [
      "$R_{ra} = R_E' // \\left[\\dfrac{r_{e2} + R_C}{1 + \\beta_2}\\right]$",
      "$R_{ra} = R_E' // \\left[\\dfrac{\\beta_2 r_{e2}}{1 + \\beta_2}\\right]$",
      "$R_{ra} = R_E' // \\beta_2 r_{e2}$"
    ],
    "orderedOptions": [
      {
        "text": "$R_{ra} = R_E' // \\left[\\dfrac{\\beta_2 r_{e2} + R_C}{1 + \\beta_2}\\right]$",
        "isCorrect": true
      },
      {
        "text": "$R_{ra} = R_E' // \\left[\\dfrac{r_{e2} + R_C}{1 + \\beta_2}\\right]$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_E' // \\left[\\dfrac{\\beta_2 r_{e2}}{1 + \\beta_2}\\right]$",
        "isCorrect": false
      },
      {
        "text": "$R_{ra} = R_E' // \\beta_2 r_{e2}$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở ra của toàn mạch bằng điện trở ra của tầng 2 (CC). Khi ngắn mạch nguồn tín hiệu vào ($u_i = 0$) và xét $r_{01} = \\infty$, trở kháng từ cực C1 (nối với cực B2) nhìn về tầng 1 là $R_{ra1} = R_C$ (đóng vai trò nội trở nguồn đưa vào cực B của tầng CC).\n  Khi đó điện trở ra nhìn vào cực E của `BJT2` là:\n  $$R_{ra,E2} = \\frac{r_{be2} + R_{ra1}}{1 + \\beta_2} = \\frac{\\beta_2 r_{e2} + R_C}{1 + \\beta_2}$$\n  Mắc song song với $R_E'$ (không tính tải $R_t$ trong $R_{ra}$):\n  $$R_{ra} = R_E' // \\left[\\frac{\\beta_2 r_{e2} + R_C}{1 + \\beta_2}\\right]$$",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.42",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại ghép trực tiếp có sơ đồ như hình sau biết BJT2 có $r_{e2} = 24\\,\\Omega$. Hãy tính điện trở ra của bộ khuếch đại. Đáp án nào **đúng**?",
    "correct": "$143{,}5\\,\\Omega$",
    "distractors": [
      "$43{,}5\\,\\Omega$",
      "$14{,}5\\,\\Omega$",
      "$243{,}5\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$43{,}5\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$14{,}5\\,\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$143{,}5\\,\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$243{,}5\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức câu `4.41`:\n  $$R_{ra,E2} = \\frac{\\beta_2 r_{e2} + R_C}{1 + \\beta_2} = \\frac{40 \\times 24 + 5000}{1 + 40} = \\frac{5960}{41} \\approx 145{,}37\\ \\Omega$$\n  $$R_{ra} = R_E' // R_{ra,E2} = \\frac{5100 \\times 145{,}37}{5100 + 145{,}37} \\approx 141{,}34\\ \\Omega$$\n  *(Ghi chú: nếu dùng xấp xỉ $r_{e2} + R_C/\\beta_2 = 24 + 125 = 149\\ \\Omega$ thì $5100 // 149 = 144{,}77\\ \\Omega$; hoặc $5100 // 145{,}95 = 141{,}89\\ \\Omega$ nếu dùng $r_{e2} + R_C/(1+\\beta_2)$).* Trong bốn phương án, chỉ có `c` ($143{,}5\\ \\Omega$) ở đúng bậc giá trị $\\sim 141\\text{–}145\\ \\Omega$.\n\n**Lưu ý giáo trình:** **Sai lệch số học nhỏ:** công thức chuẩn `4.41` cho $141{,}34\\ \\Omega$, trong khi phương án `c` in là `143,5Ω` (lệch $\\approx 2{,}2\\ \\Omega$, nhiều khả năng do làm tròn/xấp xỉ trung gian khi biên soạn đáp án)",
    "image": "diagrams/fig_4_36_42.webp"
  },
  {
    "id": "4.43",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT1 có $r_{e1}$. Hãy nêu công thức tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_E = 1\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 3\\,\\text{k}\\Omega$; $R_t = 10\\,\\text{k}\\Omega$; $R_F = 120\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$R_v = R_F // \\beta_1 r_{e1}$",
    "distractors": [
      "$R_v = \\beta_1 r_{e1}$",
      "$R_v = R_F // r_{e1}$",
      "$R_v = R_F // R_E$"
    ],
    "orderedOptions": [
      {
        "text": "$R_v = \\beta_1 r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_F // \\beta_1 r_{e1}$",
        "isCorrect": true
      },
      {
        "text": "$R_v = R_F // r_{e1}$",
        "isCorrect": false
      },
      {
        "text": "$R_v = R_F // R_E$",
        "isCorrect": false
      }
    ],
    "explanation": "Về xoay chiều, tụ $C_E$ nối tắt $R_E$ xuống đất (nên $R_{vb1} = r_{be1} = \\beta_1 r_{e1}$) và tụ $C_E'$ nối tắt $R_E'$ xuống đất (nên đầu phải của điện trở hồi tiếp $R_F$ nối đất xoay chiều!). Vì vậy $R_F$ mắc song song trực tiếp từ cực B1 xuống đất xoay chiều cùng với $\\beta_1 r_{e1}$:\n  $$R_v = R_F // \\beta_1 r_{e1}$$",
    "image": "diagrams/fig_4_43_44.webp"
  },
  {
    "id": "4.44",
    "chapter": 4,
    "stem": "Cho bộ khuếch đại có sơ đồ như hình sau biết BJT1 có $r_{e1} = 17{,}6\\,\\Omega$. Hãy tính điện trở vào của bộ khuếch đại. Đáp án nào **đúng**? (Biết $E_C = 12\\,\\text{V}$; $R_E = 1\\,\\text{k}\\Omega$; $R_E' = 2\\,\\text{k}\\Omega$; $R_C = 5\\,\\text{k}\\Omega$; $R_C' = 3\\,\\text{k}\\Omega$; $R_t = 10\\,\\text{k}\\Omega$; $R_F = 120\\,\\text{k}\\Omega$; $\\beta_1 = \\beta_2 = 100/\\text{Si}$; $r_{01} = r_{02} = \\infty$.)",
    "correct": "$1{,}73\\,\\text{k}\\Omega$",
    "distractors": [
      "$3{,}73\\,\\text{k}\\Omega$",
      "$2{,}73\\,\\text{k}\\Omega$",
      "$0{,}73\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$3{,}73\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$2{,}73\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1{,}73\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$0{,}73\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức câu `4.43`:\n  $$\\beta_1 r_{e1} = 100 \\times 17{,}6 = 1760\\ \\Omega = 1{,}76\\text{ k}\\Omega$$\n  $$R_v = R_F // \\beta_1 r_{e1} = 120 // 1{,}76 = \\frac{120 \\times 1{,}76}{120 + 1{,}76} \\approx 1{,}7346\\text{ k}\\Omega \\approx 1{,}73\\text{ k}\\Omega$$",
    "image": "diagrams/fig_4_43_44.webp"
  },
  {
    "id": "4.45",
    "chapter": 4,
    "stem": "Hãy cho biết các BJT sau ghép theo cách nào?",
    "correct": "Ghép Darlington (Đa-ling-tơn) cơ bản",
    "distractors": [
      "Ghép Darlington kiểu bù",
      "Ghép Cascode (Các-cốt)",
      "Ghép song song"
    ],
    "orderedOptions": [
      {
        "text": "Ghép Darlington (Đa-ling-tơn) cơ bản",
        "isCorrect": true
      },
      {
        "text": "Ghép Darlington kiểu bù",
        "isCorrect": false
      },
      {
        "text": "Ghép Cascode (Các-cốt)",
        "isCorrect": false
      },
      {
        "text": "Ghép song song",
        "isCorrect": false
      }
    ],
    "explanation": "Cấu hình gồm hai BJT cùng loại (NPN–NPN) với cực C nối chung, cực phát tầng trước (E1) nối trực tiếp vào cực bazơ tầng sau (B2) chính là **ghép Darlington cơ bản**.",
    "image": "diagrams/fig_4_45_47.webp"
  },
  {
    "id": "4.46",
    "chapter": 4,
    "stem": "Hãy cho biết các BJT sau ghép theo cách nào?",
    "correct": "Ghép Darlington kiểu bù",
    "distractors": [
      "Ghép Darlington cơ bản",
      "Ghép Cascode",
      "Ghép song song"
    ],
    "orderedOptions": [
      {
        "text": "Ghép Darlington cơ bản",
        "isCorrect": false
      },
      {
        "text": "Ghép Darlington kiểu bù",
        "isCorrect": true
      },
      {
        "text": "Ghép Cascode",
        "isCorrect": false
      },
      {
        "text": "Ghép song song",
        "isCorrect": false
      }
    ],
    "explanation": "Cấu hình gồm hai BJT khác loại (PNP–NPN, cặp Sziklai), trong đó cực C của `BJT1` nối trực tiếp với cực B của `BJT2`, tương đương một BJT PNP tổng hợp, là **ghép Darlington kiểu bù**.",
    "image": "diagrams/fig_4_46.webp"
  },
  {
    "id": "4.47",
    "chapter": 4,
    "stem": "Sơ đồ mạch hình dưới đây biết BJT1 có hệ số khuếch đại dòng điện $\\beta_1 = 90$, BJT2 có $\\beta_2 = 40$. Tính hệ số khuếch đại dòng điện của BJT tương đương $\\beta$. Đáp án nào **đúng**?",
    "correct": "$3600$",
    "distractors": [
      "$2500$",
      "$130$",
      "$90$"
    ],
    "orderedOptions": [
      {
        "text": "$2500$",
        "isCorrect": false
      },
      {
        "text": "$3600$",
        "isCorrect": true
      },
      {
        "text": "$130$",
        "isCorrect": false
      },
      {
        "text": "$90$",
        "isCorrect": false
      }
    ],
    "explanation": "Biểu thức chính xác hệ số khuếch đại dòng của cặp Darlington là $\\beta = \\beta_1 + \\beta_2 + \\beta_1\\beta_2 = 90 + 40 + 3600 = 3730$. Tuy nhiên giáo trình sử dụng công thức gần đúng chuẩn (khẳng định trực tiếp ở các câu `4.48a`, `4.48b`, `4.49a`, `4.49c`):\n  $$\\beta \\approx \\beta_1 \\beta_2 = 90 \\times 40 = 3600$$\n  Do đó đáp án đúng theo sách là `b` ($3600$).",
    "image": "diagrams/fig_4_45_47.webp"
  },
  {
    "id": "4.48",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Trong cách ghép Darlington, BJT2 quyết định loại BJT tương đương (PNP hay NPN)",
    "distractors": [
      "Hai BJT ghép Darlington cơ bản (hình 1) tương đương với một BJT loại NPN có $\\beta = \\beta_1\\beta_2$",
      "Hai BJT ghép Darlington kiểu bù (hình 2) tương đương với một BJT loại PNP có $\\beta = \\beta_1\\beta_2$",
      "Trong cách ghép Darlington, BJT1 quyết định loại BJT tương đương (PNP hay NPN)"
    ],
    "orderedOptions": [
      {
        "text": "Hai BJT ghép Darlington cơ bản (hình 1) tương đương với một BJT loại NPN có $\\beta = \\beta_1\\beta_2$",
        "isCorrect": false
      },
      {
        "text": "Hai BJT ghép Darlington kiểu bù (hình 2) tương đương với một BJT loại PNP có $\\beta = \\beta_1\\beta_2$",
        "isCorrect": false
      },
      {
        "text": "Trong cách ghép Darlington, BJT1 quyết định loại BJT tương đương (PNP hay NPN)",
        "isCorrect": false
      },
      {
        "text": "Trong cách ghép Darlington, BJT2 quyết định loại BJT tương đương (PNP hay NPN)",
        "isCorrect": true
      }
    ],
    "explanation": "Ở `Hình 2` (ghép Darlington kiểu bù), `BJT1` là **PNP** còn `BJT2` là **NPN**, và mạch tương đương là một BJT loại **PNP** (như chính phát biểu `b` nêu rõ: dòng $I_B$ đi ra khỏi cực B1 để chạy vào mạch ngoài). Như vậy **BJT1** (tầng vào) mới quyết định cực tính (PNP hay NPN) của BJT tương đương (`c` đúng), không phải `BJT2`. Do đó `d` **sai**.",
    "image": "diagrams/fig_4_48_49.webp"
  },
  {
    "id": "4.49",
    "chapter": 4,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Trong cách ghép Darlington, BJT1 quyết định khả năng cấp dòng tải của BJT tương đương",
    "distractors": [
      "Hai BJT ghép Darlington cơ bản (hình 1) tương đương với một BJT loại NPN có $\\beta = \\beta_1\\beta_2$",
      "Hai BJT ghép Darlington kiểu bù (hình 2) tương đương với một BJT loại PNP có $\\beta = \\beta_1\\beta_2$",
      "Trong cách ghép Darlington, BJT2 quyết định khả năng cấp dòng tải của BJT tương đương"
    ],
    "orderedOptions": [
      {
        "text": "Hai BJT ghép Darlington cơ bản (hình 1) tương đương với một BJT loại NPN có $\\beta = \\beta_1\\beta_2$",
        "isCorrect": false
      },
      {
        "text": "Trong cách ghép Darlington, BJT1 quyết định khả năng cấp dòng tải của BJT tương đương",
        "isCorrect": true
      },
      {
        "text": "Hai BJT ghép Darlington kiểu bù (hình 2) tương đương với một BJT loại PNP có $\\beta = \\beta_1\\beta_2$",
        "isCorrect": false
      },
      {
        "text": "Trong cách ghép Darlington, BJT2 quyết định khả năng cấp dòng tải của BJT tương đương",
        "isCorrect": false
      }
    ],
    "explanation": "Trong cặp Darlington, `BJT1` chỉ chịu dòng nhỏ ở đầu vào ($I_{E1} = I_{B2} \\approx \\frac{I_{\\text{tải}}}{\\beta_2}$), còn hầu như toàn bộ dòng tải ở cực E/C đầu ra chạy qua tầng công suất/tầng ra **`BJT2`**. Do đó **`BJT2`** quyết định khả năng cấp dòng tải của BJT tương đương (`d` đúng), nên `b` nói `BJT1` quyết định là **sai**.",
    "image": "diagrams/fig_4_48_49.webp"
  },
  {
    "id": "4.50",
    "chapter": 4,
    "stem": "Cho sơ đồ mạch khuếch đại ghép Darlington thường được sử dụng như hình sau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Hệ số khuếch đại dòng nhỏ",
    "distractors": [
      "Mạch có điện trở vào lớn",
      "Mạch có điện trở ra nhỏ",
      "Mạch như một tầng khuếch đại lặp lại cực phát (lặp lại emitơ)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch có điện trở vào lớn",
        "isCorrect": false
      },
      {
        "text": "Mạch có điện trở ra nhỏ",
        "isCorrect": false
      },
      {
        "text": "Hệ số khuếch đại dòng nhỏ",
        "isCorrect": true
      },
      {
        "text": "Mạch như một tầng khuếch đại lặp lại cực phát (lặp lại emitơ)",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (mục 5, trang `[102]`): mạch khuếch đại lặp lại cực phát (CC) dùng cặp Darlington có điện trở vào rất lớn (`a` đúng), điện trở ra rất nhỏ (`b` đúng), hệ số khuếch đại điện áp $\\approx 1$ (`d` đúng) và **hệ số khuếch đại dòng rất lớn** ($\\approx \\beta_1\\beta_2$). Do đó phát biểu `c` nói hệ số khuếch đại dòng nhỏ là **sai**.\n\n**Lưu ý giáo trình:** Trong hình vẽ câu `4.50`, tụ nối tải đầu ra bị đặt tên là `C_2` trùng ký hiệu với cực collector `C_2` của `BJT2` trong hộp đứt nét (và ký hiệu `B_2` hơi giống `B_1`)",
    "image": "diagrams/fig_4_50.webp"
  },
  {
    "id": "4.51",
    "chapter": 4,
    "stem": "Cho sơ đồ mạch khuếch đại ghép Darlington thường được sử dụng như hình sau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Mạch có điện trở ra lớn",
    "distractors": [
      "Mạch có điện trở vào lớn",
      "Hệ số khuếch đại dòng lớn",
      "Hệ số khuếch đại điện áp gần bằng 1"
    ],
    "orderedOptions": [
      {
        "text": "Mạch có điện trở vào lớn",
        "isCorrect": false
      },
      {
        "text": "Mạch có điện trở ra lớn",
        "isCorrect": true
      },
      {
        "text": "Hệ số khuếch đại dòng lớn",
        "isCorrect": false
      },
      {
        "text": "Hệ số khuếch đại điện áp gần bằng 1",
        "isCorrect": false
      }
    ],
    "explanation": "Theo Tóm tắt lý thuyết (mục 5, trang `[102]`): tương tự Darlington cơ bản, mạch lặp lại cực phát dùng cặp Darlington kiểu bù có điện trở vào lớn (`a` đúng), hệ số khuếch đại dòng lớn (`c` đúng), hệ số khuếch đại điện áp $\\approx 1$ (`d` đúng) và **điện trở ra rất nhỏ**, không phải lớn. Vậy `b` **sai**.\n\n**Lưu ý giáo trình:** Trong hình vẽ câu `4.51`, tụ nối tải đầu ra vẫn trùng nhãn `C_2` với cực collector `C_2` bên trong hộp đứt nét và chữ số `2` bị nhòe nhẹ",
    "image": "diagrams/fig_4_51.webp"
  }
];
