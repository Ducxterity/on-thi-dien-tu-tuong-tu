// 2 Đề mẫu gốc nguyên bản từ bộ đề thi học phần HUMG (Mã đề 00420 & Mã đề 00207)
// Giữ đúng 25 câu theo đúng thứ tự đề thi thật kèm lời giải chi tiết đầy đủ

export const SAMPLE_EXTRA_QUESTIONS = [
  {
    id: "sample_ch9_mod",
    chapter: 9,
    difficulty: 1,
    stem: "Nói về điều chế tín hiệu, phát biểu nào dưới đây là **sai**?",
    correct: "Dao động cao tần gọi là tín hiệu điều chế",
    distractors: [
      "Tin tức được gọi là tín hiệu điều chế",
      "Dao động cao tần mang tin tức được gọi là dao động cao tần đã điều chế",
      "Dao động cao tần được gọi là tải tin hay sóng mang"
    ],
    explanation:
      "Trong kỹ thuật điều chế tín hiệu: **tin tức (tín hiệu âm tần/tín hiệu cần truyền)** mới là *tín hiệu điều chế*; còn **dao động cao tần** được gọi là *sóng mang (tải tin)*, và sau khi mang tin tức gọi là *dao động cao tần đã điều chế*. Do đó phát biểu **\"Dao động cao tần gọi là tín hiệu điều chế\"** là **sai**."
  },
  {
    id: "sample_bjt_h12",
    chapter: 1,
    difficulty: 3,
    stem: "Hãy xác định trạng thái làm việc của BJT (loại Si, $U_{BE} \\approx 0{,}7\\,\\text{V}$) trong các mạch dưới đây (từ trái sang phải là **Hình 1** và **Hình 2**), biết $I_B = \\dfrac{E_C - U_{BE}}{R_B}$ và $I_{BS} \\approx \\dfrac{E_C}{\\beta R_C}$. Đáp án nào là **đúng**?",
    correct: "BJT trong sơ đồ hình 1 ở chế độ khuếch đại, BJT trong hình 2 ở trạng thái dẫn bão hòa",
    distractors: [
      "BJT trong cả hai sơ đồ hình 1 và 2 đều trạng thái dẫn bão hòa",
      "BJT trong cả hai sơ đồ hình 1 và 2 đều ở chế độ khuếch đại",
      "BJT trong cả hai sơ đồ hình 1 và 2 đều trạng thái khóa cắt dòng"
    ],
    image: "diagrams/fig_sample_bjt_h12.webp",
    explanation:
      "- **Hình 1** ($E_C = 5\\,\\text{V},\\; R_B = 100\\,\\text{k}\\Omega,\\; R_C = 1{,}5\\,\\text{k}\\Omega,\\; \\beta = 50$):\n  $$I_B = \\frac{5 - 0{,}7}{100\\,\\text{k}\\Omega} = 43\\,\\mu\\text{A}, \\qquad I_{BS} \\approx \\frac{5}{50 \\cdot 1{,}5\\,\\text{k}\\Omega} = 66{,}7\\,\\mu\\text{A}$$\n  Vì $0 < I_B < I_{BS}$ nên BJT ở Hình 1 làm việc ở **chế độ khuếch đại**.\n- **Hình 2** ($E_C = 5\\,\\text{V},\\; R_B = 47\\,\\text{k}\\Omega,\\; R_C = 2{,}2\\,\\text{k}\\Omega,\\; \\beta = 30$):\n  $$I_B = \\frac{5 - 0{,}7}{47\\,\\text{k}\\Omega} = 91{,}5\\,\\mu\\text{A}, \\qquad I_{BS} \\approx \\frac{5}{30 \\cdot 2{,}2\\,\\text{k}\\Omega} = 75{,}8\\,\\mu\\text{A}$$\n  Vì $I_B > I_{BS}$ nên BJT ở Hình 2 ở **trạng thái dẫn bão hòa**."
  },
  {
    id: "sample_triac_n",
    chapter: 1,
    difficulty: 2,
    stem: "Cho sơ đồ mạch như hình sau. Hãy cho biết trạng thái của Triăc khi ấn nút $N$. Đáp án nào **đúng**?",
    correct: "Triăc thông theo chiều từ $A_1$ đến $A_2$",
    distractors: [
      "Triăc thông theo chiều từ $A_2$ đến $A_1$",
      "Triăc không dẫn",
      "Tất cả đều sai"
    ],
    image: "diagrams/fig_sample_triac_n.webp",
    explanation:
      "- Nguồn chính $E$ nối cực dương $(+)$ vào $A_1$ và cực âm $(-)$ qua tải vào $A_2 \\Rightarrow V_{A_1} > V_{A_2}$ ($U_{A_2A_1} < 0$).\n- Nguồn điều khiển nối cực dương $(+)$ vào $A_1$ và cực âm $(-)$ qua điện trở $R$ và nút ấn $N$ vào cực điều khiển $G$. Khi ấn nút $N$, cực $G$ nhận xung điện áp âm so với $A_1$ ($U_{GA_1} < 0$).\n- Đây là chế độ mồi ở **góc phần tư thứ III** ($U_{A_2A_1} < 0,\\; U_{GA_1} < 0$): Triăc mở dẫn mạnh và dòng điện chính chạy từ cực dương nguồn qua **$A_1$ đến $A_2$** qua tải về cực âm nguồn."
  }
];

export const ORIGINAL_SAMPLE_EXAM_DEFS = [
  {
    id: "mau-goc-00420",
    num: 1,
    code: "Đề mẫu gốc 00420",
    title: "Đề mẫu gốc 1 (Mã đề 00420)",
    subtitle: "25 câu trắc nghiệm • Đề thi thật gốc HUMG",
    badge: "Đề mẫu gốc",
    timeMinutes: 60,
    seed: 4202024,
    questionIds: [
      "1.157",          // Câu 1: BJT IE=10mA, IC=9.95mA -> IB=0.05mA
      "1.306",          // Câu 2: PUT tính RB1 (eta=0.8, Up=10.3V, RB2=5k)
      "1.6",            // Câu 3: Điện trở hỏng 2kΩ-2W
      "2.19",           // Câu 4: Chỉnh lưu 1 pha MBA 90V-10V-10V (đáp án sai)
      "1.199",          // Câu 5: J-FET kênh N ID=0.5*IDSS
      "2.12",           // Câu 6: Điện áp ngược cực đại chỉnh lưu cầu
      "5.80",           // Câu 7: Trạng thái LED mạch so sánh OA ui=6.2V (u_i vào -)
      "2.27",           // Câu 8: Hai điôt Si giống nhau 0.7V, E=10V, R=330Ω
      "5.76 (2)",       // Câu 9: Dải thông mạch lọc dải thông 2 OA
      "2.49",           // Câu 10: Mạch xén điôt H.1..H.5 (D hướng xuống + E dương trên)
      "3.68",           // Câu 11: Phân cực BJT cố định (12V, 240k, 2.2k, beta=50)
      "3.80",           // Câu 12: JFET tự phân cực (20V, 1M, 3.3k, 1k, 8mA, -6V)
      "5.42",           // Câu 13: Mạch trừ OA R1=R2=R3=RF=10k, uv1=25mV, uv2=100mV
      "3.76",           // Câu 14: Nguồn dòng không đổi BJT + Zener (-18V, 6.2V)
      "sample_ch9_mod", // Câu 15: Điều chế tín hiệu (đáp án sai)
      "5.44",           // Câu 16: Mạch khuếch đại OA R1=2k, R2=2k, RF=10k, R3=18k, uv=100mV
      "6.2",            // Câu 17: Tác dụng của hồi tiếp âm (đáp án sai)
      "10.17",          // Câu 18: Ổn định điện áp 7805 + OA tính Uramax
      "1.307",          // Câu 19: PUT UBB=20V, RB1=3RB2
      "1.272",          // Câu 20: Cấu tạo và ký hiệu Tiristo (SCR) (đáp án sai)
      "sample_bjt_h12", // Câu 21: Trạng thái làm việc BJT Hình 1 & Hình 2
      "5.11",           // Câu 22: Hình nào là mạch vi phân dùng OA
      "1.234",          // Câu 23: E-MOSFET 2N4351 tính k và ID khi UGS=8V
      "3.4",            // Câu 24: BJT phân cực hồi tiếp âm điện áp
      "2.60"            // Câu 25: Mạch xén nối tiếp E(- trái,+ phải) & D hướng phải
    ]
  },
  {
    id: "mau-goc-00207",
    num: 2,
    code: "Đề mẫu gốc 00207",
    title: "Đề mẫu gốc 2 (Mã đề 00207)",
    subtitle: "25 câu trắc nghiệm • Đề thi thật gốc HUMG",
    badge: "Đề mẫu gốc",
    timeMinutes: 60,
    seed: 2072026,
    questionIds: [
      "2.12",           // Câu 1: Điện áp ngược cực đại chỉnh lưu cầu
      "1.97",           // Câu 2: Lớp tiếp xúc PN hai khối điện tích trái dấu
      "3.40",           // Câu 3: JFET phân cực bằng mạch phân áp
      "1.158",          // Câu 4: BJT IC=5mA, IB=0.02mA -> beta=250
      "2.57",           // Câu 5: Mạch xén nối tiếp E(+ trái,- phải) & D hướng trái
      "1.188",          // Câu 6: Phân bố điện thế 3 cực BJT (Hình 3: Mở bão hòa sai)
      "5.73",           // Câu 7: Mạch khuếch đại OA R=2.4k, RF=240k, ui=120uV -> 12.12mV
      "1.47",           // Câu 8: Điện trở không phải điện trở chuẩn (45kΩ)
      "sample_triac_n", // Câu 9: Trạng thái của Triăc khi ấn nút N
      "2.60",           // Câu 10: Mạch xén nối tiếp E(- trái,+ phải) & D hướng phải
      "3.43",           // Câu 11: JFET VDD=15V, RD=10k, UG=-2V -> UDS=7.5V
      "3.77",           // Câu 12: Nguồn dòng không đổi BJT phân áp (-20V, 5.1k, 2k)
      "3.36",           // Câu 13: JFET VDD=20V, RD=2.2k, UG=0V -> UDS=9V
      "1.143",          // Câu 14: Đặc tuyến vôn-ampe điôt (E > UK, R >> rav)
      "sample_bjt_h12", // Câu 15: Trạng thái làm việc BJT Hình 1 & Hình 2
      "2.59",           // Câu 16: Mạch xén nối tiếp E(+ trái,- phải) & D hướng phải
      "5.77",           // Câu 17: Trạng thái LED mạch so sánh OA ui=5.2V (u_i vào +)
      "5.76 (1)",       // Câu 18: Mạch cộng đảo OA 2 tín hiệu sin 50sin1000t & 10sin3000t
      "5.17",           // Câu 19: Hình nào là mạch tích phân hiệu dùng OA
      "6.13",           // Câu 20: Xác định loại mạch hồi tiếp Hình 1, 2, 3 (đáp án sai)
      "5.36",           // Câu 21: OA R1=10k, RF=100k, R2=20k, R3=5.6k, uv1=10mV, uv2=0
      "4.2",            // Câu 22: Bộ khuếch đại nhiều tầng mắc xâu chuỗi (đáp án sai)
      "1.187",          // Câu 23: Phân bố điện thế 3 cực BJT (Hình 4: Khoá cắt dòng sai)
      "2.84",           // Câu 24: Ổn áp Zener R=220Ω, RL=1.2kΩ, UZ=20V -> Uimin=23.67V
      "6.7"             // Câu 25: Hồi tiếp âm điện áp nối tiếp tính Zvf=110kΩ
    ]
  }
];
