// 33 câu hỏi bổ sung chuẩn giáo trình (Chương 1: +10, Chương 6: +16, Chương 8: +7)
// Giúp tổng ngân hàng đạt đúng 800 câu = 32 đề x 25 câu (đủ 9 chương ở mọi đề, ưu tiên Chương 1, không trùng câu)

export const SUPPLEMENTARY_QUESTIONS = [
  // ==================== BỔ SUNG CHƯƠNG 1 (+10 câu: 1.336 – 1.345) ====================
  {
    id: "1.336",
    chapter: 1,
    stem: "Một điện trở 4 vòng màu có thứ tự các vòng màu lần lượt là: **Đỏ – Tím – Cam – Kim nhũ**. Giá trị điện trở và dung sai của nó là bao nhiêu?",
    correct: "$27\\,\\text{k}\\Omega \\pm 5\\%$",
    distractors: [
      "$27\\,\\text{k}\\Omega \\pm 10\\%$",
      "$2{,}7\\,\\text{k}\\Omega \\pm 5\\%$",
      "$270\\,\\text{k}\\Omega \\pm 5\\%$"
    ],
    explanation: "Quy ước mã 4 vòng màu:\n- Đỏ $= 2$, Tím $= 7$, Cam $= \\times 10^3$, Kim nhũ $= \\pm 5\\%$.\n- Giá trị điện trở: $R = 27 \\times 10^3\\,\\Omega = \\mathbf{27\\,\\text{k}\\Omega \\pm 5\\%}$."
  },
  {
    id: "1.337",
    chapter: 1,
    stem: "Một điện trở chính xác 5 vòng màu có thứ tự các vòng màu: **Vàng – Tím – Đen – Đỏ – Nâu**. Giá trị điện trở bằng bao nhiêu?",
    correct: "$47\\,\\text{k}\\Omega \\pm 1\\%$",
    distractors: [
      "$4{,}7\\,\\text{k}\\Omega \\pm 1\\%$",
      "$470\\,\\Omega \\pm 2\\%$",
      "$47\\,\\text{k}\\Omega \\pm 5\\%$"
    ],
    explanation: "Quy ước mã 5 vòng màu (3 chữ số có nghĩa + hệ số nhân + dung sai):\n- Vàng $= 4$, Tím $= 7$, Đen $= 0$, Đỏ $= \\times 10^2$, Nâu $= \\pm 1\\%$.\n- Suy ra: $R = 470 \\times 10^2\\,\\Omega = 47\\,000\\,\\Omega = \\mathbf{47\\,\\text{k}\\Omega \\pm 1\\%}$."
  },
  {
    id: "1.338",
    chapter: 1,
    stem: "Trên thân một tụ điện gốm có ghi mã **`473K`**. Giá trị điện dung và dung sai của tụ là bao nhiêu?",
    correct: "$47\\,\\text{nF} \\pm 10\\%$",
    distractors: [
      "$473\\,\\text{pF} \\pm 10\\%$",
      "$4{,}7\\,\\text{nF} \\pm 5\\%$",
      "$47\\,\\text{nF} \\pm 5\\%$"
    ],
    explanation: "Mã tụ 3 chữ số (đơn vị $\\text{pF}$) + chữ cái dung sai:\n- `473` $= 47 \\times 10^3\\,\\text{pF} = 47\\,000\\,\\text{pF} = 47\\,\\text{nF}$ ($0{,}047\\,\\mu\\text{F}$).\n- Ký tự `K` biểu thị dung sai $\\pm 10\\%$ (`J` là $\\pm 5\\%$, `M` là $\\pm 20\\%$). Vậy đáp án là **$47\\,\\text{nF} \\pm 10\\%$**."
  },
  {
    id: "1.339",
    chapter: 1,
    stem: "Một BJT làm việc ở chế độ khuếch đại có hệ số khuếch đại dòng điện $\\beta = 120$ và dòng cực gốc $I_B = 25\\,\\mu\\text{A}$. Tính dòng cực góp $I_C$ và dòng cực phát $I_E$ (bỏ qua dòng ngược $I_{C0}$).",
    correct: "$I_C = 3\\,\\text{mA};\\; I_E = 3{,}025\\,\\text{mA}$",
    distractors: [
      "$I_C = 3{,}025\\,\\text{mA};\\; I_E = 3\\,\\text{mA}$",
      "$I_C = 4{,}8\\,\\text{mA};\\; I_E = 4{,}825\\,\\text{mA}$",
      "$I_C = 30\\,\\text{mA};\\; I_E = 30{,}025\\,\\text{mA}$"
    ],
    explanation: "Trong chế độ khuếch đại của BJT:\n- $I_C = \\beta I_B = 120 \\times 25\\,\\mu\\text{A} = 3000\\,\\mu\\text{A} = \\mathbf{3\\,\\text{mA}}$.\n- $I_E = I_C + I_B = 3\\,\\text{mA} + 0{,}025\\,\\text{mA} = \\mathbf{3{,}025\\,\\text{mA}}$."
  },
  {
    id: "1.340",
    chapter: 1,
    stem: "Một BJT có hệ số truyền đạt dòng điện sơ đồ cực gốc chung $\\alpha = 0{,}98$. Hệ số khuếch đại dòng điện $\\beta$ của BJT đó bằng bao nhiêu?",
    correct: "$\\beta = 49$",
    distractors: [
      "$\\beta = 50$",
      "$\\beta = 98$",
      "$\\beta = 100$"
    ],
    explanation: "Quan hệ giữa hai hệ số $\\alpha$ và $\\beta$:\n$$\\beta = \\frac{\\alpha}{1 - \\alpha} = \\frac{0{,}98}{1 - 0{,}98} = \\frac{0{,}98}{0{,}02} = \\mathbf{49}$$"
  },
  {
    id: "1.341",
    chapter: 1,
    stem: "Một JFET kênh N có $I_{DSS} = 12\\,\\text{mA}$ và điện áp thắt kênh $U_P = -4\\,\\text{V}$. Khi đặt điện áp $U_{GS} = -2\\,\\text{V}$ (ở vùng bão hòa), dòng cực máng $I_D$ bằng bao nhiêu?",
    correct: "$3\\,\\text{mA}$",
    distractors: [
      "$6\\,\\text{mA}$",
      "$9\\,\\text{mA}$",
      "$1{,}5\\,\\text{mA}$"
    ],
    explanation: "Áp dụng phương trình Shockley cho JFET:\n$$I_D = I_{DSS}\\left(1 - \\frac{U_{GS}}{U_P}\\right)^2 = 12\\left(1 - \\frac{-2}{-4}\\right)^2 = 12 \\times (0{,}5)^2 = \\mathbf{3\\,\\text{mA}}$$"
  },
  {
    id: "1.342",
    chapter: 1,
    stem: "Một E-MOSFET kênh N có điện áp ngưỡng $U_{GS(\\text{th})} = U_T = 2\\,\\text{V}$, biết $I_{D(\\text{on})} = 4\\,\\text{mA}$ tại $U_{GS(\\text{on})} = 4\\,\\text{V}$. Tính dòng cực máng $I_D$ khi $U_{GS} = 6\\,\\text{V}$ (ở vùng bão hòa).",
    correct: "$16\\,\\text{mA}$",
    distractors: [
      "$8\\,\\text{mA}$",
      "$12\\,\\text{mA}$",
      "$24\\,\\text{mA}$"
    ],
    explanation: "Tính hằng số $K$ của E-MOSFET:\n$$K = \\frac{I_{D(\\text{on})}}{(U_{GS(\\text{on})} - U_T)^2} = \\frac{4}{(4 - 2)^2} = 1\\,\\text{mA/V}^2$$\nTại $U_{GS} = 6\\,\\text{V}$:\n$$I_D = K(U_{GS} - U_T)^2 = 1 \\times (6 - 2)^2 = \\mathbf{16\\,\\text{mA}}$$"
  },
  {
    id: "1.343",
    chapter: 1,
    stem: "Một D-MOSFET kênh N có $I_{DSS} = 8\\,\\text{mA}$ và $U_P = -4\\,\\text{V}$. Khi phân cực làm việc ở chế độ giàu với $U_{GS} = +2\\,\\text{V}$, dòng cực máng $I_D$ bằng bao nhiêu?",
    correct: "$18\\,\\text{mA}$",
    distractors: [
      "$2\\,\\text{mA}$",
      "$12\\,\\text{mA}$",
      "$16\\,\\text{mA}$"
    ],
    explanation: "D-MOSFET tuân theo phương trình Shockley ở cả chế độ nghèo ($U_{GS} < 0$) và chế độ giàu ($U_{GS} > 0$):\n$$I_D = I_{DSS}\\left(1 - \\frac{U_{GS}}{U_P}\\right)^2 = 8\\left(1 - \\frac{+2}{-4}\\right)^2 = 8 \\times (1{,}5)^2 = 8 \\times 2{,}25 = \\mathbf{18\\,\\text{mA}}$$"
  },
  {
    id: "1.344",
    chapter: 1,
    stem: "Một UJT ở trạng thái khóa ($I_E = 0$) có $R_{B1} = 4{,}2\\,\\text{k}\\Omega$, $R_{B2} = 1{,}8\\,\\text{k}\\Omega$, điện áp nguồn $U_{BB} = 15\\,\\text{V}$ và $U_D = 0{,}7\\,\\text{V}$. Tính tỷ số phân áp nội $\\eta$ và điện áp đỉnh $U_P$ để mở UJT.",
    correct: "$\\eta = 0{,}7;\\; U_P = 11{,}2\\,\\text{V}$",
    distractors: [
      "$\\eta = 0{,}3;\\; U_P = 5{,}2\\,\\text{V}$",
      "$\\eta = 0{,}7;\\; U_P = 10{,}5\\,\\text{V}$",
      "$\\eta = 0{,}6;\\; U_P = 9{,}7\\,\\text{V}$"
    ],
    explanation: "Tổng điện trở giữa hai cực gốc: $R_{BB} = R_{B1} + R_{B2} = 4{,}2 + 1{,}8 = 6\\,\\text{k}\\Omega$.\n- Hệ số phân áp nội: $\\eta = \\dfrac{R_{B1}}{R_{BB}} = \\dfrac{4{,}2}{6} = \\mathbf{0{,}7}$.\n- Điện áp mở (điện áp đỉnh): $U_P = \\eta U_{BB} + U_D = 0{,}7 \\times 15 + 0{,}7 = \\mathbf{11{,}2\\,\\text{V}}$."
  },
  {
    id: "1.345",
    chapter: 1,
    stem: "Một JFET có dòng bão hòa cực máng $I_{DSS} = 16\\,\\text{mA}$ và điện áp bão hòa máng – nguồn $U_{DSS} = 4\\,\\text{V}$. Điện trở một chiều của kênh dẫn ở vùng thuần trở bằng bao nhiêu?",
    correct: "$250\\,\\Omega$",
    distractors: [
      "$64\\,\\Omega$",
      "$400\\,\\Omega$",
      "$2{,}5\\,\\text{k}\\Omega$"
    ],
    explanation: "Điện trở một chiều của JFET ở vùng thuần trở (tuyến tính):\n$$R_{DS} = \\frac{U_{DSS}}{I_{DSS}} = \\frac{4\\,\\text{V}}{16 \\times 10^{-3}\\,\\text{A}} = \\mathbf{250\\,\\Omega}$$"
  },

  // ==================== BỔ SUNG CHƯƠNG 6 (+16 câu: 6.19 – 6.34) ====================
  {
    id: "6.19",
    chapter: 6,
    stem: "Một mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với hệ số khuếch đại vòng hở $K = 200$, $R_v = 5\\,\\text{k}\\Omega$, $R_{ra} = 10\\,\\text{k}\\Omega$ và hệ số hồi tiếp $\\beta = 0{,}045$. Tính hệ số khuếch đại điện áp khi có hồi tiếp $K_f$.",
    correct: "$20$",
    distractors: [
      "$22{,}2$",
      "$18{,}2$",
      "$45$"
    ],
    explanation: "Lượng hồi tiếp: $\\beta K = 0{,}045 \\times 200 = 9 \\Rightarrow 1 + \\beta K = 10$.\nHệ số khuếch đại vòng kín:\n$$K_f = \\frac{K}{1 + \\beta K} = \\frac{200}{10} = \\mathbf{20}$$"
  },
  {
    id: "6.20",
    chapter: 6,
    stem: "Một mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = 200$, $R_v = 5\\,\\text{k}\\Omega$, $R_{ra} = 10\\,\\text{k}\\Omega$ và $\\beta = 0{,}045$. Tính trở kháng vào $Z_{vf}$ của mạch.",
    correct: "$50\\,\\text{k}\\Omega$",
    distractors: [
      "$500\\,\\Omega$",
      "$45\\,\\text{k}\\Omega$",
      "$100\\,\\text{k}\\Omega$"
    ],
    explanation: "Với $1 + \\beta K = 1 + 0{,}045 \\times 200 = 10$ và ghép **nối tiếp** ở đầu vào, trở kháng vào tăng $(1 + \\beta K)$ lần:\n$$Z_{vf} = R_v(1 + \\beta K) = 5\\,\\text{k}\\Omega \\times 10 = \\mathbf{50\\,\\text{k}\\Omega}$$"
  },
  {
    id: "6.21",
    chapter: 6,
    stem: "Một mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = 200$, $R_v = 5\\,\\text{k}\\Omega$, $R_{ra} = 10\\,\\text{k}\\Omega$ và $\\beta = 0{,}045$. Tính trở kháng ra $Z_{raf}$ của mạch.",
    correct: "$1\\,\\text{k}\\Omega$",
    distractors: [
      "$100\\,\\text{k}\\Omega$",
      "$1{,}11\\,\\text{k}\\Omega$",
      "$500\\,\\Omega$"
    ],
    explanation: "Với $1 + \\beta K = 10$ và lấy mẫu **điện áp** ở đầu ra, trở kháng ra giảm $(1 + \\beta K)$ lần:\n$$Z_{raf} = \\frac{R_{ra}}{1 + \\beta K} = \\frac{10\\,\\text{k}\\Omega}{10} = \\mathbf{1\\,\\text{k}\\Omega}$$"
  },
  {
    id: "6.22",
    chapter: 6,
    stem: "Một bộ khuếch đại dùng hồi tiếp âm **dòng điện mắc nối tiếp** có $K = 100$, $\\beta = 0{,}09$, trở kháng vào vòng hở $R_v = 2\\,\\text{k}\\Omega$ và trở kháng ra vòng hở $R_{ra} = 4\\,\\text{k}\\Omega$. Tính $Z_{vf}$ và $Z_{raf}$.",
    correct: "$Z_{vf} = 20\\,\\text{k}\\Omega;\\; Z_{raf} = 40\\,\\text{k}\\Omega$",
    distractors: [
      "$Z_{vf} = 20\\,\\text{k}\\Omega;\\; Z_{raf} = 400\\,\\Omega$",
      "$Z_{vf} = 200\\,\\Omega;\\; Z_{raf} = 40\\,\\text{k}\\Omega$",
      "$Z_{vf} = 200\\,\\Omega;\\; Z_{raf} = 400\\,\\Omega$"
    ],
    explanation: "Ta có $1 + \\beta K = 1 + 0{,}09 \\times 100 = 10$.\n- Ghép **nối tiếp** ở đầu vào $\\Rightarrow Z_{vf} = R_v(1 + \\beta K) = 2 \\times 10 = \\mathbf{20\\,\\text{k}\\Omega}$.\n- Lấy mẫu **dòng điện** ở đầu ra $\\Rightarrow Z_{raf} = R_{ra}(1 + \\beta K) = 4 \\times 10 = \\mathbf{40\\,\\text{k}\\Omega}$."
  },
  {
    id: "6.23",
    chapter: 6,
    stem: "Một bộ khuếch đại dùng hồi tiếp âm **điện áp mắc song song** có $K = 250$, $\\beta = 0{,}016$, $R_v = 10\\,\\text{k}\\Omega$ và $R_{ra} = 5\\,\\text{k}\\Omega$. Tính $Z_{vf}$ và $Z_{raf}$.",
    correct: "$Z_{vf} = 2\\,\\text{k}\\Omega;\\; Z_{raf} = 1\\,\\text{k}\\Omega$",
    distractors: [
      "$Z_{vf} = 50\\,\\text{k}\\Omega;\\; Z_{raf} = 1\\,\\text{k}\\Omega$",
      "$Z_{vf} = 2\\,\\text{k}\\Omega;\\; Z_{raf} = 25\\,\\text{k}\\Omega$",
      "$Z_{vf} = 2{,}5\\,\\text{k}\\Omega;\\; Z_{raf} = 1{,}25\\,\\text{k}\\Omega$"
    ],
    explanation: "Ta có $1 + \\beta K = 1 + 0{,}016 \\times 250 = 1 + 4 = 5$.\n- Ghép **song song** ở đầu vào làm giảm $Z_v$: $Z_{vf} = \\dfrac{10\\,\\text{k}\\Omega}{5} = \\mathbf{2\\,\\text{k}\\Omega}$.\n- Lấy mẫu **điện áp** ở đầu ra làm giảm $Z_{ra}$: $Z_{raf} = \\dfrac{5\\,\\text{k}\\Omega}{5} = \\mathbf{1\\,\\text{k}\\Omega}$."
  },
  {
    id: "6.24",
    chapter: 6,
    stem: "Một bộ khuếch đại dùng hồi tiếp âm **dòng điện mắc song song** có lượng hồi tiếp $(1 + \\beta K) = 8$, trở kháng vào $R_v = 16\\,\\text{k}\\Omega$ và trở kháng ra $R_{ra} = 3\\,\\text{k}\\Omega$. Tính $Z_{vf}$ và $Z_{raf}$.",
    correct: "$Z_{vf} = 2\\,\\text{k}\\Omega;\\; Z_{raf} = 24\\,\\text{k}\\Omega$",
    distractors: [
      "$Z_{vf} = 128\\,\\text{k}\\Omega;\\; Z_{raf} = 375\\,\\Omega$",
      "$Z_{vf} = 2\\,\\text{k}\\Omega;\\; Z_{raf} = 375\\,\\Omega$",
      "$Z_{vf} = 128\\,\\text{k}\\Omega;\\; Z_{raf} = 24\\,\\text{k}\\Omega$"
    ],
    explanation: "- Ghép **song song** đầu vào: $Z_{vf} = \\dfrac{R_v}{1 + \\beta K} = \\dfrac{16\\,\\text{k}\\Omega}{8} = \\mathbf{2\\,\\text{k}\\Omega}$.\n- Lấy mẫu **dòng điện** đầu ra: $Z_{raf} = R_{ra}(1 + \\beta K) = 3\\,\\text{k}\\Omega \\times 8 = \\mathbf{24\\,\\text{k}\\Omega}$."
  },
  {
    id: "6.25",
    chapter: 6,
    stem: "Một bộ khuếch đại vòng hở có tần số cắt trên $f_H = 50\\,\\text{kHz}$. Khi áp dụng hồi tiếp âm với $(1 + \\beta K) = 12$, tần số cắt trên mới $f_{Hf}$ của bộ khuếch đại là bao nhiêu?",
    correct: "$600\\,\\text{kHz}$",
    distractors: [
      "$4{,}17\\,\\text{kHz}$",
      "$550\\,\\text{kHz}$",
      "$120\\,\\text{kHz}$"
    ],
    explanation: "Hồi tiếp âm mở rộng dải thông bằng cách nâng tần số cắt trên lên $(1 + \\beta K)$ lần:\n$$f_{Hf} = f_H(1 + \\beta K) = 50\\,\\text{kHz} \\times 12 = \\mathbf{600\\,\\text{kHz}}$$"
  },
  {
    id: "6.26",
    chapter: 6,
    stem: "Một bộ khuếch đại vòng hở có tần số cắt dưới $f_L = 120\\,\\text{Hz}$. Khi mắc hồi tiếp âm có $(1 + \\beta K) = 6$, tần số cắt dưới mới $f_{Lf}$ bằng bao nhiêu?",
    correct: "$20\\,\\text{Hz}$",
    distractors: [
      "$720\\,\\text{Hz}$",
      "$24\\,\\text{Hz}$",
      "$60\\,\\text{Hz}$"
    ],
    explanation: "Hồi tiếp âm mở rộng dải thông về phía tần số thấp bằng cách giảm tần số cắt dưới đi $(1 + \\beta K)$ lần:\n$$f_{Lf} = \\frac{f_L}{1 + \\beta K} = \\frac{120\\,\\text{Hz}}{6} = \\mathbf{20\\,\\text{Hz}}$$"
  },
  {
    id: "6.27",
    chapter: 6,
    stem: "Một tầng khuếch đại khi chưa có hồi tiếp có hệ số méo phi tuyến $D = 10\\%$. Khi đưa hồi tiếp âm vào với lượng hồi tiếp $(1 + \\beta K) = 20$, hệ số méo phi tuyến $D_f$ giảm xuống còn bao nhiêu?",
    correct: "$0{,}5\\%$",
    distractors: [
      "$2\\%$",
      "$1\\%$",
      "$5\\%$"
    ],
    explanation: "Hồi tiếp âm làm giảm méo phi tuyến đi $(1 + \\beta K)$ lần:\n$$D_f = \\frac{D}{1 + \\beta K} = \\frac{10\\%}{20} = \\mathbf{0{,}5\\%}$$"
  },
  {
    id: "6.28",
    chapter: 6,
    stem: "Một bộ khuếch đại có độ lợi vòng hở $K = 1000$ bị biến thiên $\\pm 20\\%$ do thay đổi nhiệt độ. Nếu áp dụng hồi tiếp âm với hệ số hồi tiếp $\\beta = 0{,}019$ (ổn định), độ biến thiên tương đối của độ lợi vòng kín $K_f$ còn khoảng bao nhiêu?",
    correct: "$\\pm 1\\%$",
    distractors: [
      "$\\pm 2\\%$",
      "$\\pm 0{,}5\\%$",
      "$\\pm 5\\%$"
    ],
    explanation: "Lượng hồi tiếp: $1 + \\beta K = 1 + 0{,}019 \\times 1000 = 20$.\nĐộ mất ổn định tương đối của độ lợi giảm đi $(1 + \\beta K)$ lần:\n$$\\frac{\\Delta K_f}{K_f} = \\frac{1}{1 + \\beta K}\\cdot\\frac{\\Delta K}{K} = \\frac{\\pm 20\\%}{20} = \\mathbf{\\pm 1\\%}$$"
  },
  {
    id: "6.29",
    chapter: 6,
    stem: "Trong điều kiện hồi tiếp âm sâu ($\\beta K \\gg 1$), hệ số khuếch đại vòng kín $K_f$ thỏa mãn biểu thức xấp xỉ nào và phụ thuộc chủ yếu vào phần nào của mạch?",
    correct: "$K_f \\approx \\dfrac{1}{\\beta}$, phụ thuộc chủ yếu vào mạng hồi tiếp (các linh kiện thụ động chính xác)",
    distractors: [
      "$K_f \\approx \\beta$, phụ thuộc chủ yếu vào phần tử tích cực BJT/FET",
      "$K_f \\approx K$, không phụ thuộc vào mạng hồi tiếp",
      "$K_f \\approx \\beta K$, tăng tuyến tính theo độ lợi vòng hở $K$"
    ],
    explanation: "Từ công thức $K_f = \\dfrac{K}{1 + \\beta K}$, khi $\\beta K \\gg 1$ ta có $1 + \\beta K \\approx \\beta K \\Rightarrow K_f \\approx \\dfrac{K}{\\beta K} = \\mathbf{\\dfrac{1}{\\beta}}$. Vì mạng hồi tiếp thường làm từ các điện trở thụ động rất ổn định nên $K_f$ gần như không bị ảnh hưởng bởi sự trôi tham số của linh kiện tích cực."
  },
  {
    id: "6.30",
    chapter: 6,
    stem: "Để thiết kế một **bộ khuếch đại điện áp** gần lý tưởng (trở kháng vào rất lớn, trở kháng ra rất nhỏ), nên chọn cấu hình hồi tiếp âm nào?",
    correct: "Hồi tiếp âm điện áp mắc nối tiếp",
    distractors: [
      "Hồi tiếp âm điện áp mắc song song",
      "Hồi tiếp âm dòng điện mắc nối tiếp",
      "Hồi tiếp âm dòng điện mắc song song"
    ],
    explanation: "Bộ khuếch đại điện áp cần $Z_v \\to \\infty$ (ghép **nối tiếp** đầu vào làm tăng $Z_v$) và $Z_{ra} \\to 0$ (lấy mẫu **điện áp** đầu ra làm giảm $Z_{ra}$). Tổ hợp đúng là **hồi tiếp âm điện áp mắc nối tiếp**."
  },
  {
    id: "6.31",
    chapter: 6,
    stem: "Để thiết kế một **bộ khuếch đại dòng điện** gần lý tưởng (trở kháng vào rất nhỏ, trở kháng ra rất lớn), nên chọn cấu hình hồi tiếp âm nào?",
    correct: "Hồi tiếp âm dòng điện mắc song song",
    distractors: [
      "Hồi tiếp âm điện áp mắc nối tiếp",
      "Hồi tiếp âm điện áp mắc song song",
      "Hồi tiếp âm dòng điện mắc nối tiếp"
    ],
    explanation: "Bộ khuếch đại dòng điện cần $Z_v \\to 0$ (ghép **song song** đầu vào làm giảm $Z_v$) và $Z_{ra} \\to \\infty$ (lấy mẫu **dòng điện** đầu ra làm tăng $Z_{ra}$). Tổ hợp đúng là **hồi tiếp âm dòng điện mắc song song**."
  },
  {
    id: "6.32",
    chapter: 6,
    stem: "Một bộ khuếch đại không đảo dùng OA có $R_1 = 2\\,\\text{k}\\Omega$ (nối từ cửa đảo xuống đất), $R_F = 18\\,\\text{k}\\Omega$ (từ đầu ra về cửa đảo) và độ lợi vòng hở $K_{u0} = 10^5$. Hệ số hồi tiếp $\\beta$ và độ lợi vòng kín xấp xỉ $K_{uf}$ lần lượt bằng bao nhiêu?",
    correct: "$\\beta = 0{,}1;\\; K_{uf} \\approx 10$",
    distractors: [
      "$\\beta = 0{,}9;\\; K_{uf} \\approx 1{,}11$",
      "$\\beta = 0{,}111;\\; K_{uf} \\approx 9$",
      "$\\beta = 0{,}05;\\; K_{uf} \\approx 20$"
    ],
    explanation: "Cầu phân áp hồi tiếp âm từ đầu ra về cửa đảo cho:\n- $\\beta = \\dfrac{R_1}{R_1 + R_F} = \\dfrac{2}{2 + 18} = \\mathbf{0{,}1}$.\n- Do $\\beta K_{u0} = 10^4 \\gg 1$, độ lợi vòng kín: $K_{uf} = \\dfrac{K_{u0}}{1 + \\beta K_{u0}} \\approx \\dfrac{1}{\\beta} = 1 + \\dfrac{R_F}{R_1} = \\mathbf{10}$."
  },
  {
    id: "6.33",
    chapter: 6,
    stem: "So sánh tác dụng của hồi tiếp âm và hồi tiếp dương trong mạch điện tử tương tự, phát biểu nào sau đây là **sai**?",
    correct: "Hồi tiếp âm làm tăng hệ số khuếch đại điện áp lên $(1 + \\beta K)$ lần so với khi chưa có hồi tiếp",
    distractors: [
      "Hồi tiếp âm đưa tín hiệu hồi tiếp ngược pha với tín hiệu vào, làm giảm độ lợi nhưng tăng độ ổn định và dải thông",
      "Hồi tiếp dương đưa tín hiệu hồi tiếp cùng pha với tín hiệu vào, được ứng dụng trong các mạch tạo dao động và so sánh có trễ",
      "Hồi tiếp âm làm giảm méo phi tuyến và tạp âm phát sinh bên trong bộ khuếch đại"
    ],
    explanation: "Khi có hồi tiếp âm, hệ số khuếch đại giảm đi $(1 + \\beta K)$ lần ($K_f = \\dfrac{K}{1 + \\beta K}$), **không** phải tăng lên $(1 + \\beta K)$ lần. Ba phát biểu còn lại đều đúng."
  },
  {
    id: "6.34",
    chapter: 6,
    stem: "Trong tầng khuếch đại BJT mắc cực phát chung (EC) lấy điện áp ra tại cực C, nếu điện trở cực phát $R_E$ **không** mắc tụ thoát $C_E$ song song thì mạch có kiểu hồi tiếp âm gì và làm thay đổi $R_v, R_{ra}$ thế nào?",
    correct: "Hồi tiếp âm dòng điện mắc nối tiếp — làm tăng cả trở kháng vào $R_v$ và trở kháng ra $R_{ra}$",
    distractors: [
      "Hồi tiếp âm điện áp mắc nối tiếp — làm tăng $R_v$ và giảm $R_{ra}$",
      "Hồi tiếp âm điện áp mắc song song — làm giảm cả $R_v$ và $R_{ra}$",
      "Hồi tiếp âm dòng điện mắc song song — làm giảm $R_v$ và tăng $R_{ra}$"
    ],
    explanation: "Điện áp hồi tiếp $u_f = i_E R_E \\approx i_C R_E$ tỷ lệ với dòng ra (hồi tiếp **dòng điện**) và trừ nối tiếp trong vòng đầu vào B–E ($u_v = u_{be} + u_f$, mắc **nối tiếp**). Kiểu hồi tiếp âm dòng điện nối tiếp làm **tăng cả $R_v$ và $R_{ra}$**."
  },

  // ==================== BỔ SUNG CHƯƠNG 8 (+7 câu: 8.28 – 8.34) ====================
  {
    id: "8.28",
    chapter: 8,
    stem: "Một mạch khuếch đại công suất đẩy kéo chế độ B có nguồn $E_C = 24\\,\\text{V}$, tải $R_t = 8\\,\\Omega$ và biên độ điện áp ra hình sin trên tải $U_{t(p)} = 16\\,\\text{V}$. Công suất ra xoay chiều $P_{ra(AC)}$ trên tải bằng bao nhiêu?",
    correct: "$16\\,\\text{W}$",
    distractors: [
      "$32\\,\\text{W}$",
      "$36\\,\\text{W}$",
      "$8\\,\\text{W}$"
    ],
    explanation: "Công suất ra xoay chiều hiệu dụng trên tải:\n$$P_{ra(AC)} = \\frac{U_{t(p)}^2}{2 R_t} = \\frac{16^2}{2 \\times 8} = \\frac{256}{16} = \\mathbf{16\\,\\text{W}}$$"
  },
  {
    id: "8.29",
    chapter: 8,
    stem: "Một tầng khuếch đại công suất đẩy kéo chế độ B làm việc với nguồn cung cấp $E_C = 20\\,\\text{V}$ và điện trở tải $R_t = 8\\,\\Omega$. Công suất ra xoay chiều cực đại lý thuyết $P_{ra(AC)\\max}$ đạt bao nhiêu?",
    correct: "$25\\,\\text{W}$",
    distractors: [
      "$50\\,\\text{W}$",
      "$12{,}5\\,\\text{W}$",
      "$31{,}8\\,\\text{W}$"
    ],
    explanation: "Biên độ áp ra cực đại lý thuyết là $U_{t(p)\\max} = E_C = 20\\,\\text{V}$:\n$$P_{ra(AC)\\max} = \\frac{E_C^2}{2 R_t} = \\frac{20^2}{2 \\times 8} = \\frac{400}{16} = \\mathbf{25\\,\\text{W}}$$"
  },
  {
    id: "8.30",
    chapter: 8,
    stem: "Với mạch khuếch đại công suất đẩy kéo chế độ B có $E_C = 20\\,\\text{V}$ và $R_t = 8\\,\\Omega$, công suất tổn hao cực đại trên **mỗi** tranzito $P_{T\\max}$ xấp xỉ bằng bao nhiêu?",
    correct: "$5{,}07\\,\\text{W}$",
    distractors: [
      "$10{,}13\\,\\text{W}$",
      "$2{,}53\\,\\text{W}$",
      "$12{,}5\\,\\text{W}$"
    ],
    explanation: "Công suất tổn hao cực đại trên **mỗi** tranzito xảy ra tại $U_{t(p)} = \\dfrac{2}{\\pi}E_C$ và có giá trị:\n$$P_{T\\max} = \\frac{E_C^2}{\\pi^2 R_t} = \\frac{20^2}{\\pi^2 \\times 8} = \\frac{400}{78{,}957} \\approx \\mathbf{5{,}07\\,\\text{W}}$$\n(Lưu ý $10{,}13\\,\\text{W}$ là tổng tổn hao của cả hai tranzito)."
  },
  {
    id: "8.31",
    chapter: 8,
    stem: "Một mạch khuếch đại công suất đẩy kéo chế độ B có $E_C = 30\\,\\text{V}$, tải $R_t = 8\\,\\Omega$, khi biên độ điện áp ra trên tải $U_{t(p)} = 15\\,\\text{V}$ thì hiệu suất $\\eta$ của tầng công suất bằng bao nhiêu?",
    correct: "$39{,}3\\%$",
    distractors: [
      "$78{,}5\\%$",
      "$50\\%$",
      "$25\\%$"
    ],
    explanation: "Hiệu suất tầng đẩy kéo chế độ B tỷ lệ tuyến tính theo $U_{t(p)}/E_C$:\n$$\\eta = \\frac{\\pi}{4}\\cdot\\frac{U_{t(p)}}{E_C}\\cdot 100\\% = 78{,}54\\% \\times \\frac{15}{30} \\approx \\mathbf{39{,}3\\%}$$"
  },
  {
    id: "8.32",
    chapter: 8,
    stem: "Một tầng khuếch đại công suất đẩy kéo chế độ B tiêu thụ công suất nguồn một chiều $P_{v(DC)} = 64\\,\\text{W}$ và đưa ra tải công suất xoay chiều $P_{ra(AC)} = 40\\,\\text{W}$. Tính công suất tổn hao trên **mỗi** tranzito $P_T$ và hiệu suất $\\eta$.",
    correct: "$P_T = 12\\,\\text{W};\\; \\eta = 62{,}5\\%$",
    distractors: [
      "$P_T = 24\\,\\text{W};\\; \\eta = 62{,}5\\%$",
      "$P_T = 12\\,\\text{W};\\; \\eta = 78{,}5\\%$",
      "$P_T = 16\\,\\text{W};\\; \\eta = 50\\%$"
    ],
    explanation: "- Công suất tổn hao trên **mỗi** tranzito: $P_T = 0{,}5\\,(P_{v(DC)} - P_{ra(AC)}) = 0{,}5 \\times (64 - 40) = \\mathbf{12\\,\\text{W}}$.\n- Hiệu suất: $\\eta = \\dfrac{P_{ra(AC)}}{P_{v(DC)}} \\times 100\\% = \\dfrac{40}{64} \\times 100\\% = \\mathbf{62{,}5\\%}$."
  },
  {
    id: "8.33",
    chapter: 8,
    stem: "Hiệu suất cực đại lý thuyết của tầng khuếch đại công suất chế độ A ghép tải trực tiếp (tải điện trở $R_C$) và ghép tải qua biến áp lần lượt bằng bao nhiêu?",
    correct: "$25\\%$ và $50\\%$",
    distractors: [
      "$50\\%$ và $78{,}5\\%$",
      "$25\\%$ và $78{,}5\\%$",
      "$12{,}5\\%$ và $25\\%$"
    ],
    explanation: "Ở chế độ A, dòng tĩnh $I_{CQ}$ chạy liên tục suốt cả chu kỳ $360^\\circ$: khi mắc tải điện trở trực tiếp (tổn hao DC lớn trên $R_C$), hiệu suất cực đại lý thuyết chỉ đạt **$25\\%$**; khi ghép tải qua biến áp lý tưởng (không sụt áp DC trên cuộn sơ cấp), hiệu suất cực đại nâng lên **$50\\%$**."
  },
  {
    id: "8.34",
    chapter: 8,
    stem: "Để khắc phục hiện tượng **méo xuyên tâm (méo chéo)** khi tín hiệu đi qua điểm 0 của tầng khuếch đại đẩy kéo bổ phụ chế độ B mà vẫn duy trì hiệu suất cao, người ta điều chỉnh điểm làm việc tĩnh sang chế độ nào?",
    correct: "Chế độ AB (phân cực thiên áp nhỏ khoảng $0{,}6\\text{–}0{,}7\\,\\text{V}$ cho mỗi tiếp giáp B–E)",
    distractors: [
      "Chế độ C (góc cắt nhỏ hơn $90^\\circ$)",
      "Chế độ A thuần túy với dòng tĩnh lớn nhất",
      "Chế độ khóa bão hòa hoàn toàn"
    ],
    explanation: "Ở chế độ B thuần, tín hiệu trong vùng $|u_v| < 0{,}7\\,\\text{V}$ không đủ mở tiếp giáp B–E nên gây méo xuyên tâm. Bằng cách cấp thiên áp tĩnh nhỏ (nhờ cặp điôt bù nhiệt hoặc mạch phân áp) để hai tranzito hơi dẫn ở trạng thái tĩnh, tầng công suất chuyển sang **chế độ AB**, triệt tiêu méo xuyên tâm mà hiệu suất vẫn gần chế độ B."
  }
];
