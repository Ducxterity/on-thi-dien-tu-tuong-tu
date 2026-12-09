// Auto-generated from verified Analog Electronics bank (201 questions)
export const CH5_10_QUESTIONS = [
  {
    "id": "5.1",
    "chapter": 5,
    "stem": "Mạch khuếch đại thuật toán thuộc loại vi mạch nào?",
    "correct": "Vi mạch tuyến tính",
    "distractors": [
      "Vi mạch lai",
      "Vi mạch số",
      "Tổ hợp vi mạch tranzito – điôt"
    ],
    "orderedOptions": [
      {
        "text": "Vi mạch lai",
        "isCorrect": false
      },
      {
        "text": "Vi mạch số",
        "isCorrect": false
      },
      {
        "text": "Vi mạch tuyến tính",
        "isCorrect": true
      },
      {
        "text": "Tổ hợp vi mạch tranzito – điôt",
        "isCorrect": false
      }
    ],
    "explanation": "Theo mục 1 trang `[114]`, khuếch đại thuật toán (KĐTT) còn gọi là **vi mạch tuyến tính (IC tuyến tính)** vì khi có hồi tiếp âm nó làm việc ở chế độ khuếch đại điện áp tuyến tính (tín hiệu tương tự liên tục), khác với vi mạch số (`b`), vi mạch lai (`a`) hay tổ hợp cổng logic DTL (`d`)."
  },
  {
    "id": "5.2",
    "chapter": 5,
    "stem": "Trong các hình dưới đây hình nào là ký hiệu của khuếch đại thuật toán. Đáp án nào đúng?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ có hình 1",
      "Chỉ có hình 2",
      "Chỉ có hình 3 và hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ có hình 1",
        "isCorrect": false
      },
      {
        "text": "Chỉ có hình 2",
        "isCorrect": false
      },
      {
        "text": "Chỉ có hình 3 và hình 4",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "Cả 4 hình đều là ký hiệu quy ước chuẩn của KĐTT (dạng tam giác theo tiêu chuẩn Mỹ/IEEE và dạng hình chữ nhật có ký hiệu khuếch đại $\\triangleright$ theo tiêu chuẩn IEC/Liên Xô cũ, ở dạng đầy đủ có chân nguồn hoặc dạng rút gọn bỏ qua chân nguồn). Ngay trong sách giáo trình này cũng sử dụng cả ký hiệu `Hình 4` (ở Câu `5.8`) và `Hình 2` (từ Câu `5.9` trở đi).",
    "image": "diagrams/fig_5_2.webp"
  },
  {
    "id": "5.3",
    "chapter": 5,
    "stem": "Tầng vào của IC khuếch đại thuật toán là bộ khuếch đại vi sai để có:",
    "correct": "Trở kháng vào lớn và hệ số khuếch đại lớn",
    "distractors": [
      "Trở kháng ra lớn",
      "Đảm bảo an toàn cho các tranzito trong IC",
      "Dải tần số làm việc rộng"
    ],
    "orderedOptions": [
      {
        "text": "Trở kháng vào lớn và hệ số khuếch đại lớn",
        "isCorrect": true
      },
      {
        "text": "Trở kháng ra lớn",
        "isCorrect": false
      },
      {
        "text": "Đảm bảo an toàn cho các tranzito trong IC",
        "isCorrect": false
      },
      {
        "text": "Dải tần số làm việc rộng",
        "isCorrect": false
      }
    ],
    "explanation": "Tầng vào của KĐTT dùng mạch khuếch đại vi sai nhằm đạt trở kháng vào rất lớn (ít gây sụt áp trên nguồn tín hiệu, tiến tới $R_v \\to \\infty$), hệ số khuếch đại điện áp vi sai lớn, đồng thời triệt tiêu trôi điểm công tác theo nhiệt độ và nhiễu đồng pha. Phương án `b` sai vì KĐTT cần trở kháng ra rất nhỏ ($R_{ra} \\to 0$); `c` và `d` không phải mục đích chính của tầng vi sai đầu vào."
  },
  {
    "id": "5.4",
    "chapter": 5,
    "stem": "Một bộ khuếch đại thuật toán tốt cần có:",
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
    "explanation": "Chất lượng KĐTT được đánh giá qua hệ số nén tín hiệu đồng pha $K_{CMRR} = \\left|\\frac{K_{vd}}{K_{đp}}\\right|$. Một KĐTT tốt cần $K_{CMRR}$ càng lớn càng tốt, tức hệ số khuếch đại vi sai $K_{vd}$ rất lớn (lý tưởng $K_{vd} \\to \\infty$) và hệ số khuếch đại đồng pha $K_{đp}$ rất nhỏ (lý tưởng $K_{đp} \\to 0$)."
  },
  {
    "id": "5.5",
    "chapter": 5,
    "stem": "Bộ khuếch đại thuật toán có thể khuếch đại:",
    "correct": "Cả tín hiệu xoay chiều và một chiều",
    "distractors": [
      "Chỉ tín hiệu xoay chiều",
      "Chỉ tín hiệu một chiều",
      "Không phải các đáp án trên"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ tín hiệu xoay chiều",
        "isCorrect": false
      },
      {
        "text": "Cả tín hiệu xoay chiều và một chiều",
        "isCorrect": true
      },
      {
        "text": "Chỉ tín hiệu một chiều",
        "isCorrect": false
      },
      {
        "text": "Không phải các đáp án trên",
        "isCorrect": false
      }
    ],
    "explanation": "Bên trong IC KĐTT, các tầng khuếch đại được ghép trực tiếp với nhau (không dùng tụ nối tầng), do đó tần số cắt dưới $f_d = 0\\text{ Hz}$. Vì vậy KĐTT khuếch đại được cả tín hiệu một chiều (DC) lẫn tín hiệu xoay chiều (AC)."
  },
  {
    "id": "5.6",
    "chapter": 5,
    "stem": "Tầng vào của bộ khuếch đại thuật toán thường là:",
    "correct": "Bộ khuếch đại vi sai",
    "distractors": [
      "Bộ khuếch đại cao tần",
      "Bộ khuếch đại kiểu EC",
      "Bộ khuếch đại công suất chế độ B"
    ],
    "orderedOptions": [
      {
        "text": "Bộ khuếch đại cao tần",
        "isCorrect": false
      },
      {
        "text": "Bộ khuếch đại kiểu EC",
        "isCorrect": false
      },
      {
        "text": "Bộ khuếch đại vi sai",
        "isCorrect": true
      },
      {
        "text": "Bộ khuếch đại công suất chế độ B",
        "isCorrect": false
      }
    ],
    "explanation": "Cấu trúc kinh điển của một KĐTT gồm 3 tầng: tầng vào là **bộ khuếch đại vi sai** (cho hai lối vào đảo/không đảo, $R_v$ lớn, chống trôi nhiệt); tầng giữa là tầng khuếch đại điện áp hệ số lớn (kiểu EC); tầng ra là tầng khuếch đại công suất (thường chế độ AB/B) để giảm $R_{ra}$."
  },
  {
    "id": "5.7",
    "chapter": 5,
    "stem": "IC khuếch đại thuật toán có:",
    "correct": "Hai lối vào và một lối ra",
    "distractors": [
      "Hai lối vào và hai lối ra",
      "Một lối vào và một lối ra",
      "Ba lối vào và một lối ra"
    ],
    "orderedOptions": [
      {
        "text": "Hai lối vào và hai lối ra",
        "isCorrect": false
      },
      {
        "text": "Một lối vào và một lối ra",
        "isCorrect": false
      },
      {
        "text": "Ba lối vào và một lối ra",
        "isCorrect": false
      },
      {
        "text": "Hai lối vào và một lối ra",
        "isCorrect": true
      }
    ],
    "explanation": "Theo mục 1 trang `[114]`, KĐTT chuẩn có **hai lối vào** (đầu vào đảo `-` và đầu vào không đảo `+`) và **một lối ra** đơn ($u_{ra}$)."
  },
  {
    "id": "5.8",
    "chapter": 5,
    "stem": "Cho mạch như hình vẽ, hãy tính hệ số khuếch đại điện áp. Đáp án nào đúng?",
    "correct": "$K_u = -10$",
    "distractors": [
      "$K_u = 10$",
      "$K_u = -100$",
      "$K_u = 11$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = 10$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -100$",
        "isCorrect": false
      },
      {
        "text": "$K_u = 11$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -10$",
        "isCorrect": true
      }
    ],
    "explanation": "Đây là mạch khuếch đại đảo. Với OA lý tưởng và hồi tiếp âm:\n  $$u^+ = 0 \\implies u^- = u^+ = 0$$\n  Áp dụng định luật Kirchhoff 1 tại nút đảo (`i_- = 0`):\n  $$\\frac{u_v - 0}{R_1} + \\frac{u_{ra} - 0}{R_F} = 0 \\implies K_u = \\frac{u_{ra}}{u_v} = -\\frac{R_F}{R_1} = -\\frac{100\\text{ k}\\Omega}{10\\text{ k}\\Omega} = -10$$",
    "image": "diagrams/fig_5_8.webp"
  },
  {
    "id": "5.9",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch khuếch đại đảo dùng OA?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch khuếch đại đảo cần hồi tiếp âm (từ đầu ra về cực `-`), cực `+` nối đất và tín hiệu vào đưa tới cực `-` qua điện trở $R_1$, cho $u_{ra} = -\\frac{R_F}{R_1}u_v$. Chỉ `Hình 1` thỏa mãn (`Hình 2` là khuếch đại không đảo; `Hình 3`, `Hình 4` mắc hồi tiếp dương vào cực `+` nên bị bão hòa/kích khởi, không phải mạch khuếch đại tuyến tính).",
    "image": "diagrams/fig_5_9_10.webp"
  },
  {
    "id": "5.10",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch khuếch đại không đảo dùng OA?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 2`, đầu ra hồi tiếp âm về cực `-`, cực `-` nối đất qua $R_1$, còn tín hiệu vào $u_v$ đưa vào cực `+`. Khi đó $u^- = u^+ = u_v$ và dòng vào $i_- = 0$ nên:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u_v$$\n  Đây là mạch khuếch đại không đảo.",
    "image": "diagrams/fig_5_9_10.webp"
  },
  {
    "id": "5.11",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch vi phân dùng OA?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `H. 1`, do $u^- = u^+ = 0$ và $i_- = 0$:\n  $$i_C = C\\frac{du_v}{dt}, \\quad i_F = -\\frac{u_{ra}}{R}, \\quad i_C = i_F \\implies u_{ra} = -RC\\frac{du_v}{dt}$$\n  Đây là mạch vi phân điện áp theo thời gian.",
    "image": "diagrams/fig_5_11_13.webp"
  },
  {
    "id": "5.12",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch tích phân dùng OA?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `H. 2`, điện trở $R$ ở nhánh vào và tụ $C$ ở nhánh hồi tiếp âm. Với $u^- = u^+ = 0$ và $i_- = 0$:\n  $$i_R = \\frac{u_v}{R} = -C\\frac{du_{ra}}{dt} \\implies u_{ra}(t) = -\\frac{1}{RC}\\int u_v(t)\\,dt + A$$\n  Đây là mạch tích phân.\n\n**Lưu ý giáo trình:** `H. 4` có vết mờ in nền",
    "image": "diagrams/fig_5_11_13.webp"
  },
  {
    "id": "5.13",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch tạo hàm logarit dùng OA. Đáp án nào đúng?",
    "correct": "Hình 3 và 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Chỉ hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3 và 4",
        "isCorrect": true
      },
      {
        "text": "Chỉ hình 3",
        "isCorrect": false
      }
    ],
    "explanation": "- `H. 3`: Nhánh vào có điện trở $R$, nhánh hồi tiếp có điôt (khi $u_v > 0$, $u_{ra} < 0$, điôt phân cực thuận):\n    $$i_D = \\frac{u_v}{R} \\approx I_S e^{\\frac{-u_{ra}}{n V_T}} \\implies u_{ra} \\approx -n V_T \\ln\\left(\\frac{u_v}{R I_S}\\right)$$\n  - `H. 4`: Nhánh hồi tiếp dùng tranzito NPN mắc kiểu điôt (B và C nối chung về nút đất ảo `-`, E nối $u_{ra}$). Với $u_v > 0$, dòng $i_C = i_R = \\frac{u_v}{R}$ và $u_{BE} = 0 - u_{ra} = -u_{ra}$, theo đặc tuyến hàm mũ của chuyển tiếp B-E:\n    $$i_C \\approx I_S e^{\\frac{u_{BE}}{V_T}} = I_S e^{\\frac{-u_{ra}}{V_T}} \\implies u_{ra} = -V_T \\ln\\left(\\frac{u_v}{R I_S}\\right)$$\n  Cả `Hình 3` và `Hình 4` đều là mạch tạo hàm logarit dùng OA (mạch `H. 4` dùng BJT cho dải động chính xác hơn vì tránh sai số hệ số lý tưởng $n$ của điôt).",
    "image": "diagrams/fig_5_11_13.webp"
  },
  {
    "id": "5.14",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch đối logarit dùng OA?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Ở `H. 4`, với $u^- = u^+ = 0$ và $u_v > 0$, điện áp thuận đặt lên điôt đúng bằng $u_v$, nên dòng qua điôt là:\n  $$i_D \\approx I_S e^{\\frac{u_v}{n V_T}}$$\n  Dòng này chạy qua điện trở hồi tiếp $R$ tạo điện áp ra:\n  $$u_{ra} = -R i_D = -R I_S e^{\\frac{u_v}{n V_T}}$$\n  Đây là hàm mũ (đối logarit / antilog) của điện áp vào $u_v$.",
    "image": "diagrams/fig_5_14.webp"
  },
  {
    "id": "5.15",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch tích phân tỷ lệ dùng OA?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 3`, tổng trở nhánh vào $Z_1(s) = R$ và tổng trở nhánh hồi tiếp $Z_F(s) = R_F + \\frac{1}{s C_F}$. Hàm truyền:\n  $$\\frac{U_{ra}(s)}{U_v(s)} = -\\frac{Z_F(s)}{Z_1(s)} = -\\left(\\frac{R_F}{R} + \\frac{1}{s R C_F}\\right) \\implies u_{ra}(t) = -\\frac{R_F}{R}u_v(t) - \\frac{1}{R C_F}\\int u_v(t)\\,dt$$\n  Đây chính là bộ tích phân tỷ lệ (PI). (Còn `Hình 1` là vi phân, `Hình 2` là vi phân tỷ lệ, `Hình 4` là tích phân thuần).",
    "image": "diagrams/fig_5_15.webp"
  },
  {
    "id": "5.16",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch vi phân tỷ lệ dùng OA?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 2`, tổng dẫn nhánh vào là $Y_1(s) = \\frac{1}{R} + sC$, tổng trở nhánh hồi tiếp là $Z_F(s) = R_F$. Vì $u^- = u^+ = 0$:\n  $$\\frac{U_{ra}(s)}{U_v(s)} = -Z_F(s) Y_1(s) = -\\left(\\frac{R_F}{R} + s R_F C\\right) \\implies u_{ra}(t) = -\\frac{R_F}{R}u_v(t) - R_F C\\frac{du_v(t)}{dt}$$\n  Đây là bộ vi phân tỷ lệ (PD).\n\n**Lưu ý giáo trình:** Câu hỏi tách qua hai trang (`116`–`117`). Lỗi in ký hiệu ở bản vẽ trang `116`: trong `Hình 1`, dấu `+` ở nhãn `u^+` bị mất nét; trong `Hình 4`, dây nối cực `+` xuống đất bị in nhầm thành `u^-`",
    "image": "diagrams/fig_5_16_17.webp"
  },
  {
    "id": "5.17",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch tích phân hiệu dùng OA?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Xét `Hình 1` trong miền Laplace ($u^- = u^+$):\n  - Tại cực không đảo `+`: $U^+(s) = \\frac{\\frac{1}{sC}}{R + \\frac{1}{sC}} U_{v2}(s) = \\frac{U_{v2}(s)}{1 + sRC}$.\n  - Phương trình KCL tại nút `-`: $\\frac{U_{v1}(s) - U^-(s)}{R} + sC\\bigl(U_{ra}(s) - U^-(s)\\bigr) = 0 \\implies U_{v1}(s) + sRC\\,U_{ra}(s) = (1 + sRC)U^-(s)$.\n  Thay $U^-(s) = U^+(s)$:\n  $$U_{v1}(s) + sRC\\,U_{ra}(s) = U_{v2}(s) \\implies U_{ra}(s) = \\frac{1}{sRC}\\bigl(U_{v2}(s) - U_{v1}(s)\\bigr)$$\n  Suy ra $u_{ra}(t) = \\frac{1}{RC}\\int \\bigl(u_{v2}(t) - u_{v1}(t)\\bigr)\\,dt$, là mạch tích phân hiệu.\n\n**Lưu ý giáo trình:** Lỗi in nhỏ: ở `Hình 1`, nhãn `u^+` dưới cực `+` bị mờ giống `u^-` và nhãn `u_{v2}` hơi nhòe; ở `Hình 4`, dây cực `+` bị in nhầm thành `u^-`",
    "image": "diagrams/fig_5_16_17.webp"
  },
  {
    "id": "5.18",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch cộng đảo dùng OA?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 1`, do $u^+ = 0 \\implies u^- = 0$, áp dụng KCL tại nút `-` ($i_- = 0$):\n  $$i_\\Sigma = \\sum_{k=1}^{n} \\frac{u_{vk}}{R_{1k}} = -\\frac{u_{ra}}{R_F} \\implies u_{ra} = -\\left(\\frac{R_F}{R_{11}}u_{v1} + \\frac{R_F}{R_{12}}u_{v2} + \\dots + \\frac{R_F}{R_{1n}}u_{vn}\\right)$$\n  Đây đúng là mạch cộng đảo.",
    "image": "diagrams/fig_5_18_21.webp"
  },
  {
    "id": "5.19",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch cộng không đảo dùng OA?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Xét `Hình 2` theo đúng ký hiệu chân `+` (trên) và `-` (dưới) bên trong tam giác OA (mạch có hồi tiếp âm $R_F$ về chân `-` và $R_2$ nối chân `-` xuống đất):\n  - Điện áp tại cực không đảo `+` được tạo từ các nguồn $u_{v1}, \\dots, u_{vn}$ qua mạng điện trở $R_{11}, \\dots, R_{1n}$ (vì $i_+ = 0$):\n    $$\\sum_{k=1}^{n} \\frac{u_{vk} - u^+}{R_{1k}} = 0 \\implies u^+ = \\frac{\\sum_{k=1}^n \\frac{u_{vk}}{R_{1k}}}{\\sum_{k=1}^n \\frac{1}{R_{1k}}}$$\n  - Nhánh hồi tiếp âm tại `-` cho:\n    $$u_{ra} = \\left(1 + \\frac{R_F}{R_2}\\right)u^- = \\left(1 + \\frac{R_F}{R_2}\\right)u^+$$\n  Đây là mạch cộng không đảo.\n\n**Lưu ý giáo trình:** **Lỗi in nhãn nghiêm trọng ở `Hình 2`:** bên trong tam giác OA, chân trên là `+` và chân dưới là `-` (nối hồi tiếp âm $R_F$ và $R_2$ xuống đất), nhưng hai nhãn chữ bên ngoài lại in tráo thành `u^-` (ở trên) và `u^+` (ở dưới). Khi giải theo chân `+`/`-` bên trong OA và đường hồi tiếp âm thực tế thì `Hình 2` là đáp án đúng duy nhất",
    "image": "diagrams/fig_5_18_21.webp"
  },
  {
    "id": "5.20",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch trừ dùng OA?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 3`:\n  - Phân áp tại cực không đảo (`i_+ = 0`): $u^+ = \\frac{R_3}{R_2 + R_3}u_{v2}$.\n  - Vì $u^- = u^+$, áp dụng KCL tại nút `-`: $\\frac{u_{v1} - u^-}{R_1} + \\frac{u_{ra} - u^-}{R_F} = 0$, suy ra:\n    $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)\\frac{R_3}{R_2 + R_3}u_{v2} - \\frac{R_F}{R_1}u_{v1}$$\n  Đây là công thức của bộ trừ (mạch khuếch đại vi sai).\n\n**Lưu ý giáo trình:** `Hình 2` (phương án nhiễu) có cùng lỗi in tráo nhãn `u^-`/`u^+` như Câu `5.18`–`5.19`",
    "image": "diagrams/fig_5_18_21.webp"
  },
  {
    "id": "5.21",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là mạch lọc thông thấp dùng OA?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Ở `Hình 4`, khâu RC mắc ở đầu vào không đảo `+` ($u_v$ qua điện trở $R$ nối tiếp tới `+`, tụ $C$ từ `+` xuống đất), nên:\n  $$U^+(j\\omega) = \\frac{1}{1 + j\\omega RC}U_v(j\\omega)$$\n  Tầng OA mắc khuếch đại không đảo với hệ số $K_{u0} = 1 + \\frac{R_F}{R_1}$, suy ra hàm truyền tần số:\n  $$T(j\\omega) = \\frac{U_{ra}(j\\omega)}{U_v(j\\omega)} = \\frac{1 + \\frac{R_F}{R_1}}{1 + j\\omega RC}$$\n  Khi $\\omega \\to 0$, $|T| \\to K_{u0}$ (cho tần số thấp đi qua); khi $\\omega \\to \\infty$, $|T| \\to 0$ (chặn tần số cao). Đây là mạch lọc thông thấp tích cực bậc 1.\n\n**Lưu ý giáo trình:** `Hình 2` (phương án nhiễu) có cùng lỗi in tráo nhãn `u^-`/`u^+` như Câu `5.18`–`5.20`",
    "image": "diagrams/fig_5_18_21.webp"
  },
  {
    "id": "5.22",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là đặc tính tần của mạch lọc thông thấp?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Đề hỏi **đặc tính tần** (đồ thị $T(\\omega)$), không hỏi sơ đồ mạch (loại `Hình 1`, `Hình 4`). Với mạch lọc thông thấp bậc 1, môđun hàm truyền là:\n  $$T(\\omega) = |T(j\\omega)| = \\frac{|K_{u0}|}{\\sqrt{1 + (\\omega/\\omega_0)^2}}$$\n  Tại $\\omega = 0$: $T(0) = |K_{u0}|$; tại $\\omega = \\omega_0$: $T(\\omega_0) = \\frac{|K_{u0}|}{\\sqrt{2}}$; khi $\\omega \\to \\infty$: $T(\\omega) \\to 0$. Đồ thị `Hình 2` biểu diễn chính xác đặc tính này.",
    "image": "diagrams/fig_5_22.webp"
  },
  {
    "id": "5.23",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là bộ lọc thông thấp $-40\\,\\text{dB/dec}$?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Độ dốc suy giảm $-40\\text{ dB/dec}$ ở dải chắn thuộc về mạch lọc thông thấp **bậc 2** (chứa 2 tụ điện độc lập). `Hình 1` và `Hình 3` chỉ là mạch lọc thông thấp bậc 1 (độ dốc $-20\\text{ dB/dec}$); `Hình 2` là lọc thông cao bậc 2. Xét `Hình 4` (tầng OA là bộ lặp điện áp $U_{ra} = U^- = U^+$ vì $i_- = 0$):\n  - Tại nút `+`: $\\frac{U_A - U^+}{R} = sC U^+ \\implies U_A = (1 + sRC)U_{ra}$.\n  - Tại nút $A$: $\\frac{U_v - U_A}{R} + \\frac{U^+ - U_A}{R} + s(2C)(U_{ra} - U_A) = 0$.\n  Thay $U_A = (1+sRC)U_{ra}$ và $U^+ = U_{ra}$:\n  $$U_v = (2 + 2sRC)U_A - (1 + 2sRC)U_{ra} = \\bigl(2R^2C^2s^2 + 2RCs + 1\\bigr)U_{ra}$$\n  Suy ra hàm truyền $H(s) = \\frac{1}{2R^2C^2s^2 + 2RCs + 1}$, có dạng thông thấp bậc 2 chuẩn Butterworth ($Q = \\frac{\\sqrt{2}}{2}$), suy giảm $-40\\text{ dB/dec}$ khi $\\omega \\gg \\omega_0$.\n\n**Lưu ý giáo trình:** Ở `Hình 2`, sách in thừa một chữ `R` ở đoạn dây trước tụ `C` đầu tiên (lỗi còn sót khi chỉnh sửa từ hình mạch thông thấp), nhãn `u^+` hơi mờ",
    "image": "diagrams/fig_5_23.webp"
  },
  {
    "id": "5.24",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là bộ lọc thông cao $40\\,\\text{dB/dec}$?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Độ dốc $+40\\text{ dB/dec}$ ở dải chắn tần số thấp đòi hỏi mạch lọc thông cao **bậc 2**. `Hình 1` là thông cao bậc 1 ($+20\\text{ dB/dec}$), `Hình 2` và `Hình 4` là thông thấp. Xét `Hình 3` ($U_{ra} = U^- = U^+$):\n  - Tại nút `+`: $sC(U_A - U^+) = \\frac{U^+}{R} \\implies U_A = \\left(1 + \\frac{1}{sRC}\\right)U_{ra}$.\n  - Tại nút $A$: $sC(U_v - U_A) + sC(U^+ - U_A) + \\frac{U_{ra} - U_A}{\\frac{1}{2}R} = 0$.\n  Thay $U_A = \\left(1 + \\frac{1}{sRC}\\right)U_{ra}$ và $U^+ = U_{ra}$:\n  $$H(s) = \\frac{U_{ra}(s)}{U_v(s)} = \\frac{s^2}{s^2 + \\frac{2}{RC}s + \\frac{2}{R^2C^2}}$$\n  Khi $\\omega \\ll \\omega_0$, $|H(j\\omega)| \\propto \\omega^2$, tức độ dốc tăng $+40\\text{ dB/dec}$.\n\n**Lưu ý giáo trình:** Ở `Hình 1`, dây vào cực `+` bị in nhầm nhãn `u^-`; ở `Hình 2`, nhãn `u^+` mất nét dấu `+` trông giống `u^-`; ở `Hình 3`, sách in thừa chữ `R` trước tụ `C` đầu tiên",
    "image": "diagrams/fig_5_24.webp"
  },
  {
    "id": "5.25",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là bộ lọc thông thấp?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "`Hình 4` cho hàm truyền $T(j\\omega) = \\frac{1 + R_F/R_1}{1 + j\\omega RC}$, truyền qua các tần số thấp ($\\omega < \\omega_0 = \\frac{1}{RC}$) và suy giảm tần số cao. Các hình còn lại là thông cao (`Hình 1`, `Hình 3`) và bộ trừ thuần trở (`Hình 2`).\n\n**Lưu ý giáo trình:** Ở `Hình 1`, dây vào cực `+` bị in nhầm nhãn `u^-`; ở `Hình 3`, thừa chữ `R` trước tụ `C` đầu tiên",
    "image": "diagrams/fig_5_25.webp"
  },
  {
    "id": "5.26",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là bộ lọc thông cao?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Ở `Hình 1`, tụ $C$ mắc nối tiếp ở lối vào `+` (chặn thành phần một chiều, cho thành phần tần số cao đi qua) cùng điện trở $R$ nối đất tạo khâu vi phân/thông cao:\n  $$U^+(j\\omega) = \\frac{j\\omega RC}{1 + j\\omega RC}U_v(j\\omega) \\implies T(j\\omega) = \\left(1 + \\frac{R_F}{R_1}\\right)\\frac{j\\omega RC}{1 + j\\omega RC}$$\n  Khi $\\omega \\to 0$, $T \\to 0$; khi $\\omega \\to \\infty$, $T \\to 1 + \\frac{R_F}{R_1}$. Vậy `Hình 1` là bộ lọc thông cao.",
    "image": "diagrams/fig_5_26.webp"
  },
  {
    "id": "5.27",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là đặc tính tần của bộ lọc thông cao?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Đề hỏi **đặc tính tần** (đồ thị $T(\\omega)$), nên loại `Hình 1`, `Hình 3`. Với bộ lọc thông cao bậc 1:\n  $$T(\\omega) = \\frac{|K_{u0}|\\,(\\omega/\\omega_0)}{\\sqrt{1 + (\\omega/\\omega_0)^2}}$$\n  Tại $\\omega = 0$: $T(0) = 0$; tại $\\omega = \\omega_0$: $T(\\omega_0) = \\frac{|K_{u0}|}{\\sqrt{2}}$; khi $\\omega \\to \\infty$: $T(\\omega) \\to |K_{u0}|$. Đồ thị `Hình 2` là đáp án đúng.",
    "image": "diagrams/fig_5_27_28.webp"
  },
  {
    "id": "5.28",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là đặc tính tần của bộ lọc thông thấp?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Đặc tính tần của bộ lọc thông thấp là đồ thị $T(\\omega) = \\frac{|K_{u0}|}{\\sqrt{1 + (\\omega/\\omega_0)^2}}$: đạt cực đại $|K_{u0}|$ tại dải tần thấp ($\\omega < \\omega_0$), giảm còn $\\frac{|K_{u0}|}{\\sqrt{2}}$ tại tần số cắt $\\omega_0$ và tiến về $0$ ở dải tần cao. Đó là đồ thị `Hình 4`.",
    "image": "diagrams/fig_5_27_28.webp"
  },
  {
    "id": "5.29",
    "chapter": 5,
    "stem": "Trong các hình dưới đây, hình nào là bộ lọc thông cao?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Chỉ `Hình 1` là mạch lọc thông cao ($T(j\\omega) = \\left(1 + \\frac{R_F}{R_1}\\right)\\frac{j\\omega RC}{1 + j\\omega RC}$). Cả ba hình còn lại đều là mạch lọc thông thấp (`Hình 2` và `Hình 4` là LPF bậc 2; `Hình 3` là LPF bậc 1).\n\n**Lưu ý giáo trình:** **Lỗi in trùng hình:** `Hình 2` và `Hình 4` in giống hệt nhau (cùng là mạch LPF Sallen-Key bậc 2), tuy nhiên cả hai đều là phương án nhiễu nên không ảnh hưởng đến đáp án đúng `a. Hình 1`. Nhãn `u^+` ở `Hình 1`, `Hình 2`, `Hình 4` hơi mờ nét",
    "image": "diagrams/fig_5_29.webp"
  },
  {
    "id": "5.30",
    "chapter": 5,
    "stem": "Tính hệ số khuếch đại điện áp của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 270\\,\\text{k}\\Omega$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-27$",
    "distractors": [
      "$27$",
      "$28$",
      "$-28$"
    ],
    "orderedOptions": [
      {
        "text": "$27$",
        "isCorrect": false
      },
      {
        "text": "$-27$",
        "isCorrect": true
      },
      {
        "text": "$28$",
        "isCorrect": false
      },
      {
        "text": "$-28$",
        "isCorrect": false
      }
    ],
    "explanation": "Do $u^+ = 0 \\implies u^- = 0$ và $i_- = 0 \\implies i_1 = i_F$:\n  $$\\frac{u_v}{R_1} = -\\frac{u_{ra}}{R_F} \\implies K_u = \\frac{u_{ra}}{u_v} = -\\frac{R_F}{R_1} = -\\frac{270\\text{ k}\\Omega}{10\\text{ k}\\Omega} = -27$$",
    "image": "diagrams/fig_5_30.webp"
  },
  {
    "id": "5.31",
    "chapter": 5,
    "stem": "Tính hệ số khuếch đại điện áp của sơ đồ sau biết $R = 10\\,\\text{k}\\Omega$, $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 270\\,\\text{k}\\Omega$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$28$",
    "distractors": [
      "$27$",
      "$-27$",
      "$-28$"
    ],
    "orderedOptions": [
      {
        "text": "$27$",
        "isCorrect": false
      },
      {
        "text": "$-27$",
        "isCorrect": false
      },
      {
        "text": "$28$",
        "isCorrect": true
      },
      {
        "text": "$-28$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì OA lý tưởng nên $i_+ = 0 \\implies$ sụt áp trên $R$ bằng $0 \\implies u^+ = u_v$. Do nối tắt ảo $u^- = u^+ = u_v$ và $i_- = 0$:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u_v \\implies K_u = 1 + \\frac{R_F}{R_1} = 1 + \\frac{270\\text{ k}\\Omega}{10\\text{ k}\\Omega} = 1 + 27 = 28$$",
    "image": "diagrams/fig_5_31.webp"
  },
  {
    "id": "5.32",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R = 10\\,\\text{k}\\Omega$, $u_v = 1{,}4\\,\\text{V}$ và giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$1{,}4\\,\\text{V}$",
    "distractors": [
      "$-1{,}4\\,\\text{V}$",
      "$2{,}3\\,\\text{V}$",
      "$-2{,}3\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$-1{,}4\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$1{,}4\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$2{,}3\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-2{,}3\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $i_+ = 0$, không có dòng qua $R$ nên $u^+ = u_v = 1{,}4\\text{ V}$. Nhờ hồi tiếp âm trực tiếp từ đầu ra về `-` ($u^- = u_{ra}$) và tính chất nối tắt ảo ($u^- = u^+$):\n  $$u_{ra} = u^- = u^+ = u_v = 1{,}4\\text{ V}$$",
    "image": "diagrams/fig_5_32.webp"
  },
  {
    "id": "5.33",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 470\\,\\text{k}\\Omega$, $R_2 = R_3 = 27\\,\\text{k}\\Omega$, $u_{v1} = 30\\,\\text{mV}$, $u_{v2} = 0$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-1{,}41\\,\\text{V}$",
    "distractors": [
      "$1{,}41\\,\\text{V}$",
      "$810\\,\\text{mV}$",
      "$-810\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$1{,}41\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$-1{,}41\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$810\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-810\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Do $u_{v2} = 0$ và $i_+ = 0$, nút `+` có điện thế $u^+ = 0$. Nối tắt ảo suy ra $u^- = 0$, mạch trở thành khuếch đại đảo đối với $u_{v1}$:\n  $$u_{ra} = -\\frac{R_F}{R_1}u_{v1} = -\\frac{470\\text{ k}\\Omega}{10\\text{ k}\\Omega} \\times 30\\text{ mV} = -47 \\times 30\\text{ mV} = -1410\\text{ mV} = -1{,}41\\text{ V}$$",
    "image": "diagrams/fig_5_33_34.webp"
  },
  {
    "id": "5.34",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 330\\,\\text{k}\\Omega$, $R_2 = R_3 = 27\\,\\text{k}\\Omega$, $u_{v1} = 0$, $u_{v2} = 30\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$510\\,\\text{mV}$",
    "distractors": [
      "$-510\\,\\text{mV}$",
      "$495\\,\\text{mV}$",
      "$-495\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$510\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$-510\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$495\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-495\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng biểu thức bộ trừ với $u_{v1} = 0$:\n  $$u^+ = \\frac{R_3}{R_2 + R_3}u_{v2} = \\frac{27}{27 + 27} \\times 30\\text{ mV} = 15\\text{ mV}$$\n  Vì $u_{v1} = 0$, cực `-` nhận hồi tiếp như mạch khuếch đại không đảo đối với $u^+$:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u^+ = \\left(1 + \\frac{330}{10}\\right) \\times 15\\text{ mV} = 34 \\times 15\\text{ mV} = 510\\text{ mV}$$",
    "image": "diagrams/fig_5_33_34.webp"
  },
  {
    "id": "5.35",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 100\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$, $R_3 = 5{,}6\\,\\text{k}\\Omega$, $u_{v1} = 10\\,\\text{mV}$, $u_{v2} = 5\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-125\\,\\text{mV}$",
    "distractors": [
      "$125\\,\\text{mV}$",
      "$620\\,\\text{mV}$",
      "$-620\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$125\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-125\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$620\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-620\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Do OA lý tưởng ($i_+ = 0$), không có dòng chạy qua $R_3$ nên $u^+ = 0 \\implies u^- = 0$ (giá trị $R_3 = 5{,}6\\text{ k}\\Omega$ chỉ dùng để cân bằng dòng thiên áp thực tế, không ảnh hưởng công thức lý tưởng). KCL tại nút `-`:\n  $$u_{ra} = -\\left(\\frac{R_F}{R_1}u_{v1} + \\frac{R_F}{R_2}u_{v2}\\right) = -\\left(\\frac{100}{10}\\times 10\\text{ mV} + \\frac{100}{20}\\times 5\\text{ mV}\\right) = -(100 + 25)\\text{ mV} = -125\\text{ mV}$$",
    "image": "diagrams/fig_5_35_37.webp"
  },
  {
    "id": "5.36",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 100\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$, $R_3 = 5{,}6\\,\\text{k}\\Omega$, $u_{v1} = 10\\,\\text{mV}$, $u_{v2} = 0$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-100\\,\\text{mV}$",
    "distractors": [
      "$100\\,\\text{mV}$",
      "$320\\,\\text{mV}$",
      "$-320\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$100\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-100\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$320\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-320\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tương tự Câu `5.35`, $u^+ = u^- = 0$:\n  $$u_{ra} = -\\left(\\frac{100}{10}\\times 10\\text{ mV} + \\frac{100}{20}\\times 0\\right) = -100\\text{ mV}$$",
    "image": "diagrams/fig_5_35_37.webp"
  },
  {
    "id": "5.37",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = 10\\,\\text{k}\\Omega$, $R_F = 100\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$, $R_3 = 5{,}6\\,\\text{k}\\Omega$, $u_{v1} = 0$, $u_{v2} = 5\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-25\\,\\text{mV}$",
    "distractors": [
      "$25\\,\\text{mV}$",
      "$45\\,\\text{mV}$",
      "$-45\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$25\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-25\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$45\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-45\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tương tự Câu `5.35`, $u^+ = u^- = 0$:\n  $$u_{ra} = -\\left(\\frac{100}{10}\\times 0 + \\frac{100}{20}\\times 5\\text{ mV}\\right) = -25\\text{ mV}$$",
    "image": "diagrams/fig_5_35_37.webp"
  },
  {
    "id": "5.38",
    "chapter": 5,
    "stem": "Tìm biểu thức tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = R_F = 10\\,\\text{k}\\Omega$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$u_{ra} = 2u_{v2} - u_{v1}$",
    "distractors": [
      "$u_{ra} = 3u_{v2} - u_{v1}$",
      "$u_{ra} = u_{v2} - 2u_{v1}$",
      "$u_{ra} = u_{v2} - 3u_{v1}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_{ra} = 2u_{v2} - u_{v1}$",
        "isCorrect": true
      },
      {
        "text": "$u_{ra} = 3u_{v2} - u_{v1}$",
        "isCorrect": false
      },
      {
        "text": "$u_{ra} = u_{v2} - 2u_{v1}$",
        "isCorrect": false
      },
      {
        "text": "$u_{ra} = u_{v2} - 3u_{v1}$",
        "isCorrect": false
      }
    ],
    "explanation": "Do $R_3 = \\infty$ (hở mạch xuống đất) và $i_+ = 0$, không có dòng qua $R_2$ nên $u^+ = u_{v2}$ (hoặc lấy giới hạn $\\lim_{R_3\\to\\infty}\\frac{R_3}{R_2+R_3} = 1$). Thay vào phương trình bộ trừ:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u_{v2} - \\frac{R_F}{R_1}u_{v1} = \\left(1 + \\frac{10}{10}\\right)u_{v2} - \\frac{10}{10}u_{v1} = 2u_{v2} - u_{v1}$$",
    "image": "diagrams/fig_5_38_41.webp"
  },
  {
    "id": "5.39",
    "chapter": 5,
    "stem": "Tìm biểu thức tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = 10\\,\\text{k}\\Omega$, $R_F = 47\\,\\text{k}\\Omega$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$u_{ra} = 5{,}7u_{v2} - 4{,}7u_{v1}$",
    "distractors": [
      "$u_{ra} = 4{,}7u_{v2} - 5{,}7u_{v1}$",
      "$u_{ra} = 5{,}7u_{v2} - 2u_{v1}$",
      "$u_{ra} = u_{v2} - 4{,}7u_{v1}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_{ra} = 4{,}7u_{v2} - 5{,}7u_{v1}$",
        "isCorrect": false
      },
      {
        "text": "$u_{ra} = 5{,}7u_{v2} - 4{,}7u_{v1}$",
        "isCorrect": true
      },
      {
        "text": "$u_{ra} = 5{,}7u_{v2} - 2u_{v1}$",
        "isCorrect": false
      },
      {
        "text": "$u_{ra} = u_{v2} - 4{,}7u_{v1}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tương tự Câu `5.38`, vì $R_3 = \\infty$ và $i_+ = 0 \\implies u^+ = u_{v2}$, nên:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u_{v2} - \\frac{R_F}{R_1}u_{v1} = \\left(1 + \\frac{47}{10}\\right)u_{v2} - \\frac{47}{10}u_{v1} = 5{,}7u_{v2} - 4{,}7u_{v1}$$",
    "image": "diagrams/fig_5_38_41.webp"
  },
  {
    "id": "5.40",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = R_F = 10\\,\\text{k}\\Omega$, $u_{v1} = 30\\,\\text{mV}$, $u_{v2} = 55\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$80\\,\\text{mV}$",
    "distractors": [
      "$-80\\,\\text{mV}$",
      "$110\\,\\text{mV}$",
      "$140\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$80\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$-80\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$110\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$140\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức đã chứng minh ở Câu `5.38` ($R_3 = \\infty$ và $R_1 = R_F = 10\\text{ k}\\Omega$):\n  $$u_{ra} = 2u_{v2} - u_{v1} = 2 \\times 55\\text{ mV} - 30\\text{ mV} = 110\\text{ mV} - 30\\text{ mV} = 80\\text{ mV}$$",
    "image": "diagrams/fig_5_38_41.webp"
  },
  {
    "id": "5.41",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = R_F = 10\\,\\text{k}\\Omega$, $u_{v1} = 100\\,\\text{mV}$, $u_{v2} = 25\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$-50\\,\\text{mV}$",
    "distractors": [
      "$50\\,\\text{mV}$",
      "$125\\,\\text{mV}$",
      "$75\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$50\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-50\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$125\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$75\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Tương tự Câu `5.40`:\n  $$u_{ra} = 2u_{v2} - u_{v1} = 2 \\times 25\\text{ mV} - 100\\text{ mV} = 50\\text{ mV} - 100\\text{ mV} = -50\\text{ mV}$$",
    "image": "diagrams/fig_5_38_41.webp"
  },
  {
    "id": "5.42",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = R_3 = R_F = 10\\,\\text{k}\\Omega$, $u_{v1} = 25\\,\\text{mV}$, $u_{v2} = 100\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$75\\,\\text{mV}$",
    "distractors": [
      "$-75\\,\\text{mV}$",
      "$125\\,\\text{mV}$",
      "$-125\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$75\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$-75\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$125\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-125\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $R_3$ nối đất hữu hạn ($10\\text{ k}\\Omega$), ta có:\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)\\frac{R_3}{R_2 + R_3}u_{v2} - \\frac{R_F}{R_1}u_{v1} = \\left(1 + \\frac{10}{10}\\right)\\frac{10}{10 + 10}(100\\text{ mV}) - \\frac{10}{10}(25\\text{ mV}) = 100\\text{ mV} - 25\\text{ mV} = 75\\text{ mV}$$",
    "image": "diagrams/fig_5_42_43.webp"
  },
  {
    "id": "5.43",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ sau biết $R_1 = R_2 = R_3 = 10\\,\\text{k}\\Omega$, $R_F = 20\\,\\text{k}\\Omega$, $u_{v1} = 25\\,\\text{mV}$, $u_{v2} = 140\\,\\text{mV}$. Giả thiết OA là lý tưởng. Đáp án nào đúng?",
    "correct": "$160\\,\\text{mV}$",
    "distractors": [
      "$-160\\,\\text{mV}$",
      "$115\\,\\text{mV}$",
      "$165\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$-160\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$160\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$115\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$165\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Thay số vào công thức bộ trừ:\n  $$u_{ra} = \\left(1 + \\frac{20}{10}\\right)\\frac{10}{10 + 10}(140\\text{ mV}) - \\frac{20}{10}(25\\text{ mV}) = 3 \\times 0{,}5 \\times 140\\text{ mV} - 2 \\times 25\\text{ mV} = 210\\text{ mV} - 50\\text{ mV} = 160\\text{ mV}$$",
    "image": "diagrams/fig_5_42_43.webp"
  },
  {
    "id": "5.44",
    "chapter": 5,
    "stem": "Cho mạch khuếch đại dùng OA như hình vẽ biết $R_1 = 2\\,\\text{k}\\Omega$, $R_2 = 2\\,\\text{k}\\Omega$, $R_F = 10\\,\\text{k}\\Omega$, $R_3 = 18\\,\\text{k}\\Omega$ và $u_v = 100\\,\\text{mV}$. Hãy tính điện áp ra $u_{ra}$. Đáp án nào đúng?",
    "correct": "$540\\,\\text{mV}$",
    "distractors": [
      "$-540\\,\\text{mV}$",
      "$640\\,\\text{mV}$",
      "$-640\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$-540\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$540\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$640\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$-640\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì $i_+ = 0$, mạch phân áp $R_2, R_3$ cho điện thế nút `+`:\n  $$u^+ = \\frac{R_3}{R_2 + R_3}u_v = \\frac{18}{2 + 18} \\times 100\\text{ mV} = 0{,}9 \\times 100\\text{ mV} = 90\\text{ mV}$$\n  Tầng OA mắc khuếch đại không đảo (tương đương bộ trừ với $u_{v1} = 0, u_{v2} = u_v$):\n  $$u_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right)u^+ = \\left(1 + \\frac{10}{2}\\right) \\times 90\\text{ mV} = 6 \\times 90\\text{ mV} = 540\\text{ mV}$$",
    "image": "diagrams/fig_5_44.webp"
  },
  {
    "id": "5.45",
    "chapter": 5,
    "stem": "Tính giá trị điện trở $R_{11}$ ở thang đo $50\\,\\text{V}$ trong sơ đồ mạch dưới đây nếu biết $R_F = 1\\,\\text{M}\\Omega$ và Vônmét có thang đo $(0 \\div 5)\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "$10\\,\\text{M}\\Omega$",
    "distractors": [
      "$100\\,\\text{k}\\Omega$",
      "$20\\,\\text{M}\\Omega$",
      "$5\\,\\text{M}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$100\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$20\\,\\text{M}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$5\\,\\text{M}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$10\\,\\text{M}\\Omega$",
        "isCorrect": true
      }
    ],
    "explanation": "Mạch là bộ khuếch đại đảo nên độ lớn điện áp ra đo được trên vônmét là:\n  $$|u_{ra}| = \\frac{R_F}{R_{11}}|u_v|$$\n  Ở thang đo $50\\text{ V}$, khi điện áp vào đạt giá trị toàn thang $|u_v| = 50\\text{ V}$ thì vônmét chỉ thị tối đa $|u_{ra}| = 5\\text{ V}$ (lệch hết thang $(0\\div 5)\\text{ V}$). Do đó:\n  $$R_{11} = R_F \\cdot \\frac{|u_v|}{|u_{ra}|} = 1\\text{ M}\\Omega \\times \\frac{50\\text{ V}}{5\\text{ V}} = 10\\text{ M}\\Omega$$",
    "image": "diagrams/fig_5_45_47.webp"
  },
  {
    "id": "5.46",
    "chapter": 5,
    "stem": "Tính giá trị điện trở $R_{15}$ ở thang đo $0{,}5\\,\\text{V}$ trong sơ đồ mạch dưới đây nếu biết $R_F = 1\\,\\text{M}\\Omega$ và Vônmét có thang đo $(0 \\div 5)\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "$100\\,\\text{k}\\Omega$",
    "distractors": [
      "$200\\,\\text{k}\\Omega$",
      "$75\\,\\text{k}\\Omega$",
      "$1\\,\\text{M}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$100\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$200\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$75\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1\\,\\text{M}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Mạch làm việc ở cấu hình khuếch đại đảo nên điện áp ra liên hệ với điện áp vào theo công thức:\n  $$u_{ra} = -\\frac{R_F}{R_{\\text{thang}}} u_v \\implies |u_{ra}| = \\frac{R_F}{R_{15}} |u_v|$$\n  Ở thang đo $0,5\\text{V}$, khi điện áp đầu vào đạt cực đại toàn thang $|u_v| = 0,5\\text{V}$ thì vônmét đầu ra chỉ toàn thang $|u_{ra}| = 5\\text{V}$. Do đó:\n  $$R_{15} = R_F \\cdot \\frac{|u_v|}{|u_{ra}|} = 1\\,\\text{M}\\Omega \\cdot \\frac{0,5\\,\\text{V}}{5\\,\\text{V}} = 1000\\,\\text{k}\\Omega \\cdot 0,1 = 100\\,\\text{k}\\Omega$$\n  Chọn đáp án `a` (`100kΩ`).",
    "image": "diagrams/fig_5_45_47.webp"
  },
  {
    "id": "5.47",
    "chapter": 5,
    "stem": "Tính giá trị điện trở $R_{12}$ ở thang đo $10\\,\\text{V}$ trong sơ đồ mạch dưới đây nếu biết $R_F = 1\\,\\text{M}\\Omega$ và Vônmét có thang đo $(0 \\div 5)\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "$2\\,\\text{M}\\Omega$",
    "distractors": [
      "$100\\,\\text{k}\\Omega$",
      "$5\\,\\text{M}\\Omega$",
      "$10\\,\\text{M}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$100\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$2\\,\\text{M}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$5\\,\\text{M}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$10\\,\\text{M}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức khuếch đại đảo ở thang đo $10\\text{V}$ (khi $|u_v| = 10\\text{V}$ thì vônmét đạt toàn thang $|u_{ra}| = 5\\text{V}$):\n  $$|u_{ra}| = \\frac{R_F}{R_{12}} |u_v| \\implies R_{12} = R_F \\cdot \\frac{|u_v|}{|u_{ra}|} = 1\\,\\text{M}\\Omega \\cdot \\frac{10\\,\\text{V}}{5\\,\\text{V}} = 2\\,\\text{M}\\Omega$$\n  Chọn đáp án `b` (`2MΩ`).",
    "image": "diagrams/fig_5_45_47.webp"
  },
  {
    "id": "5.48",
    "chapter": 5,
    "stem": "Tìm dải thay đổi của điện áp ra trong sơ đồ sau (cho $R_1 = 2{,}4\\,\\text{k}\\Omega$; $R_2 = R_3 = 240\\,\\Omega$; $R = 1\\,\\text{k}\\Omega$; $U_Z = 6\\,\\text{V}$; $U_{CC} = 30\\,\\text{V}$). Đáp án nào đúng?",
    "correct": "$U_{ra} = (0{,}973 \\div 5{,}027)\\,\\text{V}$",
    "distractors": [
      "$U_{ra} = (0{,}973 \\div 6{,}258)\\,\\text{V}$",
      "$U_{ra} = (0{,}735 \\div 5{,}027)\\,\\text{V}$",
      "$U_{ra} = (0{,}735 \\div 6{,}258)\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$U_{ra} = (0{,}973 \\div 5{,}027)\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$U_{ra} = (0{,}973 \\div 6{,}258)\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{ra} = (0{,}735 \\div 5{,}027)\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$U_{ra} = (0{,}735 \\div 6{,}258)\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "1. Kiểm tra điều kiện ổn áp của diode Zener $D_Z$:\n     Tổng trở nhánh phân áp là $R_{\\text{pa}} = R_2 + R + R_3 = 240 + 1000 + 240 = 1480\\,\\Omega$.\n     Điện áp hở mạch nếu chưa có $D_Z$:\n     $$U_{\\text{hm}} = U_{CC} \\cdot \\frac{R_{\\text{pa}}}{R_1 + R_{\\text{pa}}} = 30 \\cdot \\frac{1480}{2400 + 1480} \\approx 11,443\\,\\text{V} > U_Z = 6\\text{V}$$\n     Tương đương qua dòng điện: $I_1 = \\frac{U_{CC}-U_Z}{R_1} = \\frac{30-6}{2,4\\text{k}\\Omega} = 10\\,\\text{mA}$, dòng phân áp $I_{\\text{pa}} = \\frac{6}{1480} \\approx 4,054\\,\\text{mA}$, nên dòng qua Zener $I_Z = 10 - 4,054 = 5,946\\,\\text{mA} > 0$. Vậy $D_Z$ ghim ổn định điện áp nút trên $R_{\\text{pa}}$ bằng $U_Z = 6\\text{V}$.\n  2. Vì `OA` mắc hồi tiếp âm toàn phần (mạch lặp điện áp lý tưởng, $i^+ = 0$):\n     $$U_{ra} = u^- = u^+ = u_v$$\n     Khi con trượt ở vị trí thấp nhất (sát đầu nối giữa $R$ và $R_3$):\n     $$U_{ra,\\min} = U_Z \\cdot \\frac{R_3}{R_2 + R + R_3} = 6 \\cdot \\frac{240}{1480} = \\frac{1440}{1480} \\approx 0,97297\\,\\text{V} \\approx 0,973\\,\\text{V}$$\n     Khi con trượt ở vị trí cao nhất (sát đầu nối giữa $R_2$ và $R$):\n     $$U_{ra,\\max} = U_Z \\cdot \\frac{R + R_3}{R_2 + R + R_3} = 6 \\cdot \\frac{1000 + 240}{1480} = \\frac{7440}{1480} \\approx 5,02703\\,\\text{V} \\approx 5,027\\,\\text{V}$$\n  Vậy $U_{ra} = (0,973 \\div 5,027)\\text{V}$. Chọn đáp án `a`.",
    "image": "diagrams/fig_5_48.webp"
  },
  {
    "id": "5.49",
    "chapter": 5,
    "stem": "Giả thiết khuếch đại thuật toán là lý tưởng. Phát biểu nào dưới đây là **sai**?",
    "correct": "Ở chế độ khóa có $i^- = i^+ = 0$, $u^- = u^+$",
    "distractors": [
      "Ở chế độ khuếch đại có $i^- = i^+ = 0$, $u^- = u^+$",
      "Ở chế độ khóa có $i^- = i^+ = 0$, $u^- \\neq u^+$",
      "Khi bão hòa dương có $u_{ra} = U_{sat}^+ \\approx +E_C$, khi bảo hòa âm có $u_{ra} = U_{sat}^- \\approx -E_C$"
    ],
    "orderedOptions": [
      {
        "text": "Ở chế độ khuếch đại có $i^- = i^+ = 0$, $u^- = u^+$",
        "isCorrect": false
      },
      {
        "text": "Ở chế độ khóa có $i^- = i^+ = 0$, $u^- \\neq u^+$",
        "isCorrect": false
      },
      {
        "text": "Ở chế độ khóa có $i^- = i^+ = 0$, $u^- = u^+$",
        "isCorrect": true
      },
      {
        "text": "Khi bão hòa dương có $u_{ra} = U_{sat}^+ \\approx +E_C$, khi bảo hòa âm có $u_{ra} = U_{sat}^- \\approx -E_C$",
        "isCorrect": false
      }
    ],
    "explanation": "Với KĐTT lý tưởng ($R_{v} = \\infty$, $K_0 = \\infty$):\n  - Dòng điện vào các cực luôn bằng không: $i^- = i^+ = 0$ ở mọi chế độ.\n  - Ở chế độ khuếch đại (có hồi tiếp âm tuyến tính ổn định): $u^- = u^+$ (ngắn mạch ảo). Phát biểu `a` đúng.\n  - Ở chế độ khóa (vòng hở hoặc hồi tiếp dương): đầu ra bão hòa ở $U_{sat}^+ \\approx +E_C$ hoặc $U_{sat}^- \\approx -E_C$, không có hồi tiếp âm giữ hai cực bằng nhau nên nói chung $u^- \\neq u^+$. Do đó `b` và `d` đúng, còn phát biểu `c` khẳng định ở chế độ khóa có $u^- = u^+$ là **sai**.\n  Chọn đáp án `c`.\n\n**Lưu ý giáo trình:** Lỗi chính tả nhỏ ở phương án `d.`: sách in `\"khi bảo hòa âm\"` thay vì `\"khi bão hòa âm\"`"
  },
  {
    "id": "5.50",
    "chapter": 5,
    "stem": "Xét một khuếch đại thuật toán làm việc ở chế độ khóa. Phát biểu nào dưới đây là **sai**?",
    "correct": "Khi $u^+ < u^-$, khuếch đại thuật toán bão hòa dương, $u_{ra} = U_{sat}^+ \\approx +E_C$",
    "distractors": [
      "Khi $u^- = u^+$, khuếch đại thuật toán lật trạng thái",
      "Khi $u^- > u^+$, khuếch đại thuật toán bão hòa âm, $u_{ra} = U_{sat}^- \\approx -E_C$",
      "Khi $u^+ > u^-$, khuếch đại thuật toán bão hòa dương, $u_{ra} = U_{sat}^+ \\approx +E_C$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $u^- = u^+$, khuếch đại thuật toán lật trạng thái",
        "isCorrect": false
      },
      {
        "text": "Khi $u^- > u^+$, khuếch đại thuật toán bão hòa âm, $u_{ra} = U_{sat}^- \\approx -E_C$",
        "isCorrect": false
      },
      {
        "text": "Khi $u^+ > u^-$, khuếch đại thuật toán bão hòa dương, $u_{ra} = U_{sat}^+ \\approx +E_C$",
        "isCorrect": false
      },
      {
        "text": "Khi $u^+ < u^-$, khuếch đại thuật toán bão hòa dương, $u_{ra} = U_{sat}^+ \\approx +E_C$",
        "isCorrect": true
      }
    ],
    "explanation": "Trong chế độ khóa (so sánh):\n  - Khi $u^+ > u^-$ ($u_d = u^+ - u^- > 0$): đầu ra bão hòa dương $u_{ra} = U_{sat}^+ \\approx +E_C$ (`c` đúng).\n  - Khi $u^- > u^+$, tức $u^+ < u^-$ ($u_d < 0$): đầu ra bão hòa âm $u_{ra} = U_{sat}^- \\approx -E_C$ (`b` đúng).\n  - Tại ngưỡng $u^- = u^+$: đầu ra chuyển trạng thái giữa $+E_C$ và $-E_C$ (`a` đúng).\n  - Phát biểu `d` nói khi $u^+ < u^-$ thì bão hòa dương là **sai**.\n  Chọn đáp án `d`."
  },
  {
    "id": "5.51",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khóa?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` (mạch vi phân), `Hình 2` (mạch trừ/khuếch đại vi sai), và `Hình 4` (mạch lọc/hồi tiếp âm) đều có đường hồi tiếp từ đầu ra về cực đảo `-` $\\implies$ làm việc ở **chế độ khuếch đại**.\n  - `Hình 3` có phân áp $R_F, R_1$ hồi tiếp từ đầu ra về cực không đảo `+` (hồi tiếp dương — mạch trigger Schmitt đảo) và không có hồi tiếp âm $\\implies$ làm việc ở **chế độ khóa**.\n  Chọn đáp án `c` (`Hình 3`).",
    "image": "diagrams/fig_5_51.webp"
  },
  {
    "id": "5.52",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khóa?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` (khuếch đại không đảo), `Hình 3` (bộ lọc thông thấp bậc 1 không đảo có $R_F$ về `-`), và `Hình 4` (mạch khuếch đại vi sai/cộng-trừ có $R_F$ về `-`) đều có hồi tiếp từ đầu ra về cực `-` $\\implies$ hồi tiếp âm, chế độ khuếch đại.\n  - `Hình 2` có điện trở $R_F$ nối từ đầu ra $u_{ra}$ về cực **`+`** (cực `-` nối đất) $\\implies$ **hồi tiếp dương** (trigger Schmitt không đảo) $\\implies$ làm việc ở **chế độ khóa**.\n  Chọn đáp án `b` (`Hình 2`).",
    "image": "diagrams/fig_5_52.webp"
  },
  {
    "id": "5.53",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khuếch đại?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "- `Hình 1` và `Hình 3` không có hồi tiếp (bộ so sánh vòng hở) $\\implies$ chế độ khóa.\n  - `Hình 2` hồi tiếp dương $R_F$ về cực `+` $\\implies$ chế độ khóa.\n  - `Hình 4` có $R_F$ hồi tiếp âm từ $u_{ra}$ về cực `-` (mạch khuếch đại không đảo) $\\implies$ làm việc ở **chế độ khuếch đại**.\n  Chọn đáp án `d` (`Hình 4`).",
    "image": "diagrams/fig_5_53.webp"
  },
  {
    "id": "5.54",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khóa?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ trong hình 2 và 3",
      "Chỉ trong hình 3",
      "Chỉ trong hình 2 và 4"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ trong hình 2 và 3",
        "isCorrect": false
      },
      {
        "text": "Chỉ trong hình 3",
        "isCorrect": false
      },
      {
        "text": "Chỉ trong hình 2 và 4",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "- `Hình 1` có hồi tiếp dương ($R_F$ về `+`) $\\implies$ chế độ khóa.\n  - `Hình 2`, `Hình 3`, `Hình 4` đều không có mạch hồi tiếp (là các bộ so sánh một cửa hoặc hai cửa vòng hở) $\\implies$ đều làm việc ở **chế độ khóa**.\n  Vậy cả 4 hình đều làm việc ở chế độ khóa. Chọn đáp án `d` (`Tất cả`).",
    "image": "diagrams/fig_5_54.webp"
  },
  {
    "id": "5.55",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khóa?",
    "correct": "Không có",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3 và 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3 và 4",
        "isCorrect": false
      },
      {
        "text": "Không có",
        "isCorrect": true
      }
    ],
    "explanation": "Cả 4 mạch (`Hình 1`, `Hình 2`, `Hình 3`, `Hình 4`) đều có nhánh hồi tiếp nối từ đầu ra về đầu vào đảo `-` bên trong ký hiệu KĐTT (hồi tiếp âm). Riêng trong `Hình 2`, dù nhãn `u^-` và `u^+` bên ngoài tam giác bị in nhầm vị trí so với dấu `+`/`-` bên trong, nhánh hồi tiếp $R_F$ vẫn nối đúng vào cực `-` bên trong và tín hiệu vào nối vào cực `+` bên trong nên đây vẫn là bộ cộng không đảo (chế độ khuếch đại).\n  Vì tất cả đều làm việc ở chế độ khuếch đại nên không có hình nào ở chế độ khóa. Chọn đáp án `d` (`Không có`).\n\n**Lưu ý giáo trình:** Trong `Hình 2`, hai nhãn `u^-` và `u^+` vẽ bên ngoài tam giác OA bị in đảo ngược so với ký hiệu `+` (trên) và `-` (dưới) bên trong tam giác OA",
    "image": "diagrams/fig_5_55.webp"
  },
  {
    "id": "5.56",
    "chapter": 5,
    "stem": "Trong các sơ đồ mạch dưới đây, khuếch đại thuật toán trong hình nào được thiết kế để làm việc ở chế độ khuếch đại?",
    "correct": "Không có",
    "distractors": [
      "Hình 2",
      "Hình 2 và 3",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Không có",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 2 và 3",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` và `Hình 4` là các bộ so sánh vòng hở (không hồi tiếp) $\\implies$ chế độ khóa.\n  - `Hình 2` và `Hình 3` đều có hồi tiếp dương về cực `+` $\\implies$ chế độ khóa.\n  Không có mạch nào có hồi tiếp âm để làm việc ở chế độ khuếch đại. Chọn đáp án `a` (`Không có`).\n\n**Lưu ý giáo trình:** Phương án thứ hai bị in nhầm thành `2. Hình 2` thay vì `b. Hình 2`; `Hình 3` bỏ trống nhãn điện trở ở ngõ vào `-`",
    "image": "diagrams/fig_5_56.webp"
  },
  {
    "id": "5.57",
    "chapter": 5,
    "stem": "Trong sơ đồ sau những khuếch đại thuật toán nào được thiết kế để làm việc ở chế độ khuếch đại. Đáp án nào đúng?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ OA1",
      "Chỉ OA2",
      "Chỉ OA3"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ OA1",
        "isCorrect": false
      },
      {
        "text": "Chỉ OA2",
        "isCorrect": false
      },
      {
        "text": "Chỉ OA3",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "Cả ba khuếch đại thuật toán `OA1`, `OA2`, `OA3` đều có điện trở hồi tiếp âm nối trực tiếp từ đầu ra về cực đảo `-` ($R_2$, $R_3$, $R_6$). Do đó cả ba đều được thiết kế để làm việc ở chế độ khuếch đại tuyến tính. Chọn đáp án `d` (`Tất cả`).",
    "image": "diagrams/fig_5_57.webp"
  },
  {
    "id": "5.58",
    "chapter": 5,
    "stem": "Hình 1 là sơ đồ mạch tạo xung răng cưa đồng bộ và hình 2 là đồ thị thời gian dạng sóng các tín hiệu ra sau. Trong các chú thích dưới đây chú thích nào **sai**?",
    "correct": "Cả hai khuếch đại thuật toán đều làm việc ở chế độ khóa",
    "distractors": [
      "OA1 là bộ so sánh đảo",
      "OA2 là bộ tích phân",
      "OA1 làm việc ở chế độ khóa, OA2 làm việc ở chế độ khuếch đại"
    ],
    "orderedOptions": [
      {
        "text": "OA1 là bộ so sánh đảo",
        "isCorrect": false
      },
      {
        "text": "OA2 là bộ tích phân",
        "isCorrect": false
      },
      {
        "text": "OA1 làm việc ở chế độ khóa, OA2 làm việc ở chế độ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "Cả hai khuếch đại thuật toán đều làm việc ở chế độ khóa",
        "isCorrect": true
      }
    ],
    "explanation": "- `OA1` không có hồi tiếp và tín hiệu vào $u_{cl}$ đưa vào cực `-` $\\implies$ là **bộ so sánh đảo**, làm việc ở **chế độ khóa** (`a` đúng).\n  - `OA2` có tụ $C$ hồi tiếp âm từ đầu ra về cực `-` (cùng $D_Z$ ghim mức) $\\implies$ là **bộ tích phân**, làm việc ở **chế độ khuếch đại** (`b` và `c` đều đúng).\n  - Phát biểu `d` nói cả hai KĐTT đều làm việc ở chế độ khóa là **sai**.\n  Chọn đáp án `d`.",
    "image": "diagrams/fig_5_58.webp"
  },
  {
    "id": "5.59",
    "chapter": 5,
    "stem": "Hình 1 là sơ đồ mạch tạo xung răng cưa đồng bộ và hình 2 là đồ thị thời gian dạng sóng các tín hiệu ra sau. Trong các chú thích dưới đây chú thích nào **sai**?",
    "correct": "Cả hai khuếch đại thuật toán đều làm việc ở chế độ khóa",
    "distractors": [
      "OA1 là bộ so sánh đảo",
      "OA2 là bộ tích phân",
      "OA1 làm việc ở chế độ khóa, OA2 làm việc ở chế độ khuếch đại"
    ],
    "orderedOptions": [
      {
        "text": "OA1 là bộ so sánh đảo",
        "isCorrect": false
      },
      {
        "text": "OA2 là bộ tích phân",
        "isCorrect": false
      },
      {
        "text": "OA1 làm việc ở chế độ khóa, OA2 làm việc ở chế độ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "Cả hai khuếch đại thuật toán đều làm việc ở chế độ khóa",
        "isCorrect": true
      }
    ],
    "explanation": "- `OA1` là bộ so sánh đảo vòng hở $\\implies$ làm việc ở **chế độ khóa** (`a` đúng).\n  - `OA2` có tụ $C$ nối hồi tiếp âm từ đầu ra về cực `-` (khi `BJT` khóa thì tụ $C$ tích phân dòng qua $R_3$ từ $u_{đb}$, khi có xung đồng bộ làm `BJT` dẫn qua $R_4$ thì `BJT` xả nhanh tụ $C$) $\\implies$ là bộ tích phân, làm việc ở **chế độ khuếch đại** (`b` và `c` đều đúng).\n  - Phát biểu `d` nói cả hai KĐTT đều làm việc ở chế độ khóa là **sai**.\n  Chọn đáp án `d`.",
    "image": "diagrams/fig_5_59.webp"
  },
  {
    "id": "5.60",
    "chapter": 5,
    "stem": "Các hình sau là các bộ so sánh dùng khuếch đại thuật toán và đồ thị thời gian dạng sóng các tín hiệu. Chú giải nào dưới đây là **sai**?",
    "correct": "Cả hai đồ thị đều không vẽ cho bộ so sánh nào",
    "distractors": [
      "Đây đều là bộ so sánh hai cửa",
      "Đồ thị thời gian hình 3 vẽ cho bộ so sánh hình 2",
      "Đồ thị thời gian hình 4 vẽ cho bộ so sánh hình 1"
    ],
    "orderedOptions": [
      {
        "text": "Đây đều là bộ so sánh hai cửa",
        "isCorrect": false
      },
      {
        "text": "Đồ thị thời gian hình 3 vẽ cho bộ so sánh hình 2",
        "isCorrect": false
      },
      {
        "text": "Đồ thị thời gian hình 4 vẽ cho bộ so sánh hình 1",
        "isCorrect": false
      },
      {
        "text": "Cả hai đồ thị đều không vẽ cho bộ so sánh nào",
        "isCorrect": true
      }
    ],
    "explanation": "- Cả `Hình 1` và `Hình 2` đều đưa hai tín hiệu vào hai cực riêng biệt (`+` và `-`) nên đều là **bộ so sánh hai cửa** (`a` đúng).\n  - Với `Hình 2`: $u^+ = u_{tựa}$, $u^- = u_{dk}$. Khi $u_{tựa} > u_{dk} \\implies u_{ra} = +U_{bh}$, và khi $u_{tựa} < u_{dk} \\implies u_{ra} = -U_{bh}$ $\\implies$ khớp đồ thị `Hình 3` (`b` đúng).\n  - Với `Hình 1`: $u^+ = u_{dk}$, $u^- = u_{tựa}$. Khi $u_{tựa} < u_{dk} \\implies u_{ra} = +U_{bh}$, và khi $u_{tựa} > u_{dk} \\implies u_{ra} = -U_{bh}$ $\\implies$ khớp đồ thị `Hình 4` (`c` đúng).\n  - Vậy chú giải `d` nói cả hai đồ thị đều không vẽ cho bộ so sánh nào là **sai**.\n  Chọn đáp án `d`.",
    "image": "diagrams/fig_5_60.webp"
  },
  {
    "id": "5.61",
    "chapter": 5,
    "stem": "Các hình sau là các bộ so sánh dùng khuếch đại thuật toán và đồ thị thời gian dạng sóng các tín hiệu. Chú giải nào dưới đây là **sai**?",
    "correct": "Cả hai đồ thị đều không vẽ cho bộ so sánh nào",
    "distractors": [
      "Đây đều là bộ so sánh một cửa",
      "Đồ thị thời gian hình 3 vẽ cho bộ so sánh hình 1",
      "Đồ thị thời gian hình 4 vẽ cho bộ so sánh hình 2"
    ],
    "orderedOptions": [
      {
        "text": "Đây đều là bộ so sánh một cửa",
        "isCorrect": false
      },
      {
        "text": "Đồ thị thời gian hình 3 vẽ cho bộ so sánh hình 1",
        "isCorrect": false
      },
      {
        "text": "Đồ thị thời gian hình 4 vẽ cho bộ so sánh hình 2",
        "isCorrect": false
      },
      {
        "text": "Cả hai đồ thị đều không vẽ cho bộ so sánh nào",
        "isCorrect": true
      }
    ],
    "explanation": "- Cả `Hình 1` và `Hình 2` đều đưa cả hai điện áp vào cùng một đầu vào (một cửa so sánh, ngầm định $R_1 = R_2$ nên ngưỡng đảo pha là $-u_{dk}$) $\\implies$ đều là **bộ so sánh một cửa** (`a` đúng).\n  - Với `Hình 1`: $u^+ = \\frac{u_{tựa}+u_{dk}}{2}$, $u^- = 0$. Khi $u_{tựa} > -u_{dk} \\implies u^+ > u^- \\implies u_{ra} = +U_{bh}$; khi $u_{tựa} < -u_{dk} \\implies u_{ra} = -U_{bh}$ $\\implies$ khớp đồ thị `Hình 3` (`b` đúng).\n  - Với `Hình 2`: $u^- = \\frac{u_{tựa}+u_{dk}}{2}$, $u^+ = 0$. Khi $u_{tựa} > -u_{dk} \\implies u^- > u^+ \\implies u_{ra} = -U_{bh}$; khi $u_{tựa} < -u_{dk} \\implies u_{ra} = +U_{bh}$ $\\implies$ khớp đồ thị `Hình 4` (`c` đúng).\n  - Vậy chú giải `d` nói cả hai đồ thị đều không vẽ cho bộ so sánh nào là **sai**.\n  Chọn đáp án `d`.",
    "image": "diagrams/fig_5_61.webp"
  },
  {
    "id": "5.62",
    "chapter": 5,
    "stem": "Xác định chế độ làm việc của khuếch đại thuật toán trong sơ đồ sau. Đáp án nào **sai**?",
    "correct": "OA2: chế độ khóa",
    "distractors": [
      "OA1: chế độ khóa",
      "OA2: chế độ khuếch đại",
      "OA3: chế độ khóa"
    ],
    "orderedOptions": [
      {
        "text": "OA1: chế độ khóa",
        "isCorrect": false
      },
      {
        "text": "OA2: chế độ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "OA3: chế độ khóa",
        "isCorrect": false
      },
      {
        "text": "OA2: chế độ khóa",
        "isCorrect": true
      }
    ],
    "explanation": "- `OA1` và `OA3` đều không có hồi tiếp (bộ so sánh) $\\implies$ làm việc ở **chế độ khóa** (`a` và `c` đúng).\n  - `OA2` là bộ tích phân có tụ $C_1$ mắc hồi tiếp âm về cực `-` $\\implies$ làm việc ở **chế độ khuếch đại** (`b` đúng).\n  - Phát biểu `d. OA2: chế độ khóa` là **sai**.\n  Chọn đáp án `d`.\n\n**Lưu ý giáo trình:** ` — **ĐÚNG**. Lỗi ký hiệu nhỏ trên sơ đồ: nhãn $R_1$ bị đặt trùng cho cả điện trở tải mạch chỉnh lưu và điện trở kéo lên $+E$",
    "image": "diagrams/fig_5_62.webp"
  },
  {
    "id": "5.63",
    "chapter": 5,
    "stem": "Xác định chế độ làm việc của khuếch đại thuật toán trong sơ đồ sau. Đáp án nào **sai**?",
    "correct": "IC2: chế độ khuếch đại",
    "distractors": [
      "IC1: chế độ khóa",
      "IC4: chế độ khóa",
      "IC2: chế độ khóa"
    ],
    "orderedOptions": [
      {
        "text": "IC1: chế độ khóa",
        "isCorrect": false
      },
      {
        "text": "IC2: chế độ khuếch đại",
        "isCorrect": true
      },
      {
        "text": "IC4: chế độ khóa",
        "isCorrect": false
      },
      {
        "text": "IC2: chế độ khóa",
        "isCorrect": false
      }
    ],
    "explanation": "Kiểm tra từng KĐTT trên sơ đồ:\n  - `IC1`: tín hiệu `~3u_0` qua phân áp $R_3, R_4, C_4, D_{1,2}$ vào `+`; phân áp $R_7, R_8$ vào `-`; đầu ra qua $R_{11}$ tới chân `D` của `IC3`, hoàn toàn không có hồi tiếp $\\implies$ **chế độ khóa** (`a` đúng).\n  - `IC2`: tín hiệu `~3i_0` qua $R_6, D_{3,4}, C_5, C_6$ vào `+`; phân áp $R_9, R_{10}, C_7$ vào `-`; đầu ra qua $C_8$ tới chân `CP` của `IC3`, không có hồi tiếp $\\implies$ **chế độ khóa**.\n  - `IC4`: ngõ ra `Q` của `IC3` qua $R_{14}/D_7, C_{10}$ vào `+`; phân áp $R_{16}, R_{17}$ vào `-`; đầu ra qua $R_{19}$ điều khiển `BJT` đóng rơ-le `K`, không có hồi tiếp $\\implies$ **chế độ khóa** (`c` đúng).\n  - Do đó `IC2` làm việc ở chế độ khóa, nên phương án `b. IC2: chế độ khuếch đại` là **sai**.\n  Chọn đáp án `b`.\n\n**Lưu ý giáo trình:** Lỗi in ấn ở phương án thứ tư: in trùng ký hiệu **`c. IC2: chế độ khóa`** thay vì **`d. IC2: chế độ khóa`**.` — **ĐÚNG**",
    "image": "diagrams/fig_5_63.webp"
  },
  {
    "id": "5.64",
    "chapter": 5,
    "stem": "Những khuếch đại thuật toán nào trong sơ đồ sau được thiết kế để làm việc ở chế độ khóa. Đáp án nào đúng?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ IC1",
      "Chỉ IC1 và IC2",
      "Chỉ IC2 và IC3"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ IC1",
        "isCorrect": false
      },
      {
        "text": "Chỉ IC1 và IC2",
        "isCorrect": false
      },
      {
        "text": "Chỉ IC2 và IC3",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "Kiểm tra đường nối chân và hồi tiếp của từng KĐTT:\n  - `IC1`: cực `-` nối cầu phân áp $R_8, R_9$; cực `+` nối nhánh chỉnh định $R_6, R_7, C_2, D_7$; đầu ra tại nút `D` cấp cho `Led1`, `Led2`, $D_8$, không có hồi tiếp âm $\\implies$ bộ so sánh (**chế độ khóa**).\n  - `IC2`: cực `+` (nút `E`) nhận tín hiệu từ con trượt $R_1$, $D_8$, nút thử $T/R_{19}$ và có nhánh $R_{20}/DZ_3$ nối từ điểm giữa $R_{15}$ và $D_{10}$ (anốt $D_{10}$ / tụ $C_3$) quay về chính cực **`+`** (hồi tiếp dương tạo trễ/chốt, không có hồi tiếp âm; riêng nhánh $R_{16}/DZ_2$ nối từ nút `F` về khối $D_5/D_6/C_1/R_5$ cắt ngang dây `E`–`T` không có chấm nối); cực `-` nhận áp chuẩn từ chiết áp $R_{13}, R_{14}$ được cấp từ $+12\\text{V}$ qua $R_{12}$ (cắt ngang dây `D_8`–`E` không có chấm nối) và ổn áp bởi $DZ_1$ ($DZ$) $\\implies$ trigger/so sánh (**chế độ khóa**).\n  - `IC3`: cực `+` nhận tín hiệu trực tiếp từ nút `F` (catốt $D_{10}$); cực `-` nhận áp chuẩn từ cầu phân áp $R_{22}, R_{21}$; đầu ra qua $R_{25}$ điều khiển `BJT2`, không có hồi tiếp $\\implies$ bộ so sánh (**chế độ khóa**).\n  Cả ba KĐTT (`IC1`, `IC2`, `IC3`) đều làm việc ở chế độ khóa. Chọn đáp án `d` (`Tất cả`).",
    "image": "diagrams/fig_5_64.webp"
  },
  {
    "id": "5.65",
    "chapter": 5,
    "stem": "Hình sau là sơ đồ nguyên lý một bộ nguồn ổn áp một chiều. Hãy xác định chế độ làm việc của các khuếch đại thuật toán trong sơ đồ. Đáp án nào **sai**?",
    "correct": "IC3: chế độ khóa",
    "distractors": [
      "IC1: chế độ khuếch đại",
      "IC2: chế độ khuếch đại",
      "IC3: chế độ khuếch đại"
    ],
    "orderedOptions": [
      {
        "text": "IC1: chế độ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "IC2: chế độ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "IC3: chế độ khóa",
        "isCorrect": true
      },
      {
        "text": "IC3: chế độ khuếch đại",
        "isCorrect": false
      }
    ],
    "explanation": "Cả ba KĐTT `IC1`, `IC2`, `IC3` đều có mạch hồi tiếp âm nối từ đầu ra về cực đảo `-` ($R_5$, $C_1 \\parallel R_7$, và $R_{11}$), điều khiển tuyến tính tầng công suất `BJT1`–`BJT3`. Do đó cả ba đều làm việc ở **chế độ khuếch đại**. Phát biểu `c. IC3: chế độ khóa` là **sai**. Chọn đáp án `c`.\n\n**Lưu ý giáo trình:** Lỗi in nhỏ trên sơ đồ: nhãn `R1` bị in thừa thêm một lần ngay phía trên nguồn `+12V` (bên cạnh nhãn đúng `R1 10kΩ` ở dưới `+12V`)",
    "image": "diagrams/fig_5_65.webp"
  },
  {
    "id": "5.66",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 2",
    "distractors": [
      "Hình 1",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": true
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Trên `Hình 5`, đầu ra ở mức $+U_{bh}$ khi $u_{tựa} > u_{dk}$ và ở mức $-U_{bh}$ khi $u_{tựa} < u_{dk}$, tức là so sánh hai cửa với $u^+ = u_{tựa}$ và $u^- = u_{dk}$ ($u^+ - u^- = u_{tựa} - u_{dk}$). Đối chiếu `Hình 1`–`Hình 4`, sơ đồ có $u_{tựa}$ nối vào `+` và $u_{dk}$ nối vào `-` là `Hình 2`. Chọn đáp án `b` (`Hình 2`).",
    "image": "diagrams/fig_5_66.webp"
  },
  {
    "id": "5.67",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Trên `Hình 5`, đầu ra đạt $+U_{bh}$ khi $u_{dk} > u_{tựa}$ và đạt $-U_{bh}$ khi $u_{dk} < u_{tựa}$. Đây là đặc tính của bộ so sánh hai cửa có $u^+ = u_{dk}$ và $u^- = u_{tựa}$ ($u^+ - u^- = u_{dk} - u_{tựa}$). Sơ đồ đúng là `Hình 1`. Chọn đáp án `a` (`Hình 1`).",
    "image": "diagrams/fig_5_67.webp"
  },
  {
    "id": "5.68",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 3",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": true
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Đồ thị so sánh $u_{tựa}$ với $-u_{dk}$, tức là xét dấu của tổng $u_{tựa} + u_{dk}$ (ngầm định $R_1 = R_2$ ở bộ cộng một cửa). Khi $u_{tựa} + u_{dk} > 0$ ($u_{tựa} > -u_{dk}$) thì $u_{ra} = +U_{bh}$, và khi $u_{tựa} + u_{dk} < 0$ thì $u_{ra} = -U_{bh}$. Điều này ứng với bộ so sánh một cửa không đảo có cả $u_{tựa}$ và $u_{dk}$ cùng đưa vào cực **`+`** (`-` nối đất qua $R_3$), chính là `Hình 3`. Chọn đáp án `c` (`Hình 3`).",
    "image": "diagrams/fig_5_68.webp"
  },
  {
    "id": "5.69",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Khi $u_{tựa} > -u_{dk} \\iff u_{tựa} + u_{dk} > 0$ thì đầu ra đảo xuống $-U_{bh}$, còn khi $u_{tựa} + u_{dk} < 0$ thì đầu ra lên $+U_{bh}$. Đây là bộ so sánh một cửa đảo: cả $u_{tựa}$ và $u_{dk}$ cùng đưa vào cực **`-`** (với $R_1 = R_2 \\implies u^- = \\frac{u_{tựa}+u_{dk}}{2}$), cực `+` nối đất qua $R_3$ ($u^+ = 0$). Sơ đồ đúng là `Hình 4`. Chọn đáp án `d` (`Hình 4`).",
    "image": "diagrams/fig_5_69.webp"
  },
  {
    "id": "5.70",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 4",
    "distractors": [
      "Hình 1",
      "Hình 2",
      "Hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": false
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": true
      }
    ],
    "explanation": "Trên `Hình 5`, đầu ra bằng $+U_{bh}$ khi $u_{tựa} > u_{dk}$ và bằng $-U_{bh}$ khi $u_{tựa} < u_{dk}$ $\\implies$ cần bộ so sánh hai cửa với $u^+ = u_{tựa}$ và $u^- = u_{dk}$. Theo thứ tự hình ở câu `5.70`, sơ đồ đó là `Hình 4`. Chọn đáp án `d` (`Hình 4`).",
    "image": "diagrams/fig_5_70.webp"
  },
  {
    "id": "5.71",
    "chapter": 5,
    "stem": "Đồ thị thời gian dạng sóng các tín hiệu vẽ trên hình 5 là đúng với bộ so sánh vẽ ở hình vẽ nào? Chọn đáp án đúng?",
    "correct": "Hình 1",
    "distractors": [
      "Hình 2",
      "Hình 3",
      "Hình 4"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1",
        "isCorrect": true
      },
      {
        "text": "Hình 2",
        "isCorrect": false
      },
      {
        "text": "Hình 3",
        "isCorrect": false
      },
      {
        "text": "Hình 4",
        "isCorrect": false
      }
    ],
    "explanation": "Từ đồ thị `Hình 5` quan sát trực tiếp theo từng vạch gióng thẳng đứng:\n  - Khi $u_{tựa} > -u_{dk}$ (đoạn đầu mỗi chu kỳ răng cưa sườn xuống) $\\implies u_{ra} = +U_{bh}$ (xung lên mức dương).\n  - Khi $u_{tựa} < -u_{dk}$ (đoạn cuối mỗi chu kỳ) $\\implies u_{ra} = -U_{bh}$ (xung xuống mức âm).\n  Với bộ so sánh một cửa có $R_1 = R_2$:\n  - Ở `Hình 1`, hai tín hiệu cùng đưa vào cực `+` ($u^+ = \\frac{u_{tựa}+u_{dk}}{2}$, $u^- = 0$). Khi $u_{tựa} > -u_{dk} \\iff u_{tựa} + u_{dk} > 0 \\implies u^+ > u^- \\implies u_{ra} = +U_{bh}$; khi $u_{tựa} < -u_{dk} \\implies u^+ < u^- \\implies u_{ra} = -U_{bh}$. Hoàn toàn khớp với `Hình 5`.\n  - Ở `Hình 4`, hai tín hiệu cùng đưa vào cực `-` ($u^- = \\frac{u_{tựa}+u_{dk}}{2}$, $u^+ = 0$), sẽ cho $u_{ra} = -U_{bh}$ khi $u_{tựa} > -u_{dk}$ (ngược pha với `Hình 5`).\n  Do đó sơ đồ đúng là `Hình 1`. Chọn đáp án `a` (`Hình 1`).",
    "image": "diagrams/fig_5_71.webp"
  },
  {
    "id": "5.72",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ mạch sau. Đáp án nào đúng?",
    "correct": "$u_0 = -250\\,\\text{mV}$",
    "distractors": [
      "$u_0 = 250\\,\\text{mV}$",
      "$u_0 = -350\\,\\text{mV}$",
      "$u_0 = 350\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_0 = -250\\,\\text{mV}$",
        "isCorrect": true
      },
      {
        "text": "$u_0 = 250\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = -350\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = 350\\,\\text{mV}$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức mạch khuếch đại đảo lý tưởng:\n  $$u_0 = -\\frac{R_F}{R} \\cdot u_i = -\\frac{200\\,\\text{k}\\Omega}{2\\,\\text{k}\\Omega} \\cdot 2,5\\,\\text{mV} = -100 \\cdot 2,5\\,\\text{mV} = -250\\,\\text{mV}$$\n  Chọn đáp án `a` (`u_0=-250mV`).",
    "image": "diagrams/fig_5_72.webp"
  },
  {
    "id": "5.73",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ mạch sau. Đáp án nào đúng?",
    "correct": "$u_0 = 12{,}12\\,\\text{mV}$",
    "distractors": [
      "$u_0 = -16{,}25\\,\\text{mV}$",
      "$u_0 = 16{,}25\\,\\text{mV}$",
      "$u_0 = -12{,}12\\,\\text{mV}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_0 = -16{,}25\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = 16{,}25\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = -12{,}12\\,\\text{mV}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = 12{,}12\\,\\text{mV}$",
        "isCorrect": true
      }
    ],
    "explanation": "Áp dụng công thức mạch khuếch đại không đảo lý tưởng:\n  $$u_0 = \\left(1 + \\frac{R_F}{R}\\right) u_i = \\left(1 + \\frac{240\\,\\text{k}\\Omega}{2,4\\,\\text{k}\\Omega}\\right) \\cdot 120\\,\\mu\\text{V} = (1 + 100) \\cdot 120\\,\\mu\\text{V} = 101 \\cdot 120\\,\\mu\\text{V} = 12120\\,\\mu\\text{V} = 12,12\\,\\text{mV}$$\n  Chọn đáp án `d` (`u_0=12,12mV`).",
    "image": "diagrams/fig_5_73.webp"
  },
  {
    "id": "5.74",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ mạch sau. Đáp án nào đúng?",
    "correct": "$u_0 = 0{,}729\\,\\text{V}$",
    "distractors": [
      "$u_0 = -0{,}729\\,\\text{V}$",
      "$u_0 = 0{,}825\\,\\text{V}$",
      "$u_0 = -0{,}825\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_0 = 0{,}729\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$u_0 = -0{,}729\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = 0{,}825\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = -0{,}825\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Vì mỗi tầng dùng KĐTT lý tưởng (tổng trở vào $\\infty$, tổng trở ra $0$) nên các tầng không gây tải lên nhau:\n  - $K_{u1} = 1 + \\frac{R_{f1}}{R_1} = 1 + \\frac{270}{30} = 1 + 9 = 10$\n  - $K_{u2} = -\\frac{R_{f2}}{R_2} = -\\frac{270}{15} = -18$\n  - $K_{u3} = -\\frac{R_{f3}}{R_3} = -\\frac{270}{10} = -27$\n  Hệ số khuếch đại toàn mạch:\n  $$K_u = K_{u1} \\cdot K_{u2} \\cdot K_{u3} = 10 \\cdot (-18) \\cdot (-27) = 4860$$\n  Điện áp ra:\n  $$u_0 = K_u \\cdot u_i = 4860 \\cdot 150\\,\\mu\\text{V} = 729000\\,\\mu\\text{V} = 0,729\\,\\text{V}$$\n  Chọn đáp án `a` (`u_0=0,729V`).",
    "image": "diagrams/fig_5_74_75.webp"
  },
  {
    "id": "5.75",
    "chapter": 5,
    "stem": "Tính hệ số khuếch đại điện áp của sơ đồ mạch sau. Đáp án nào đúng?",
    "correct": "$K_u = 4860$",
    "distractors": [
      "$K_u = -4860$",
      "$K_u = 8520$",
      "$K_u = -8520$"
    ],
    "orderedOptions": [
      {
        "text": "$K_u = -4860$",
        "isCorrect": false
      },
      {
        "text": "$K_u = 4860$",
        "isCorrect": true
      },
      {
        "text": "$K_u = 8520$",
        "isCorrect": false
      },
      {
        "text": "$K_u = -8520$",
        "isCorrect": false
      }
    ],
    "explanation": "$$K_u = \\left(1 + \\frac{270}{30}\\right)\\left(-\\frac{270}{15}\\right)\\left(-\\frac{270}{10}\\right) = 10 \\cdot (-18) \\cdot (-27) = +4860$$\n  Chọn đáp án `b` (`K_u=4860`).",
    "image": "diagrams/fig_5_74_75.webp"
  },
  {
    "id": "5.76 (1)",
    "chapter": 5,
    "stem": "Tính điện áp ra của sơ đồ mạch sau biết $u_1 = 50\\sin 1000t\\,\\text{mV}$; $u_2 = 10\\sin 3000t\\,\\text{mV}$. Đáp án nào đúng?",
    "correct": "$u_0 = -[0{,}5\\sin 1000t + 0{,}33\\sin 3000t]\\,\\text{V}$",
    "distractors": [
      "$u_0 = [0{,}5\\sin 1000t + 0{,}33\\sin 3000t]\\,\\text{V}$",
      "$u_0 = [0{,}7\\sin 1000t + 0{,}44\\sin 3000t]\\,\\text{V}$",
      "$u_0 = -[0{,}7\\sin 1000t + 0{,}44\\sin 3000t]\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$u_0 = -[0{,}5\\sin 1000t + 0{,}33\\sin 3000t]\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$u_0 = [0{,}5\\sin 1000t + 0{,}33\\sin 3000t]\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = [0{,}7\\sin 1000t + 0{,}44\\sin 3000t]\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$u_0 = -[0{,}7\\sin 1000t + 0{,}44\\sin 3000t]\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "Áp dụng công thức bộ cộng đảo lý tưởng:\n  $$u_0 = -\\left(\\frac{R_F}{R_1} u_1 + \\frac{R_F}{R_2} u_2\\right)$$\n  Thay số:\n  $$u_0 = -\\left(\\frac{330\\,\\text{k}\\Omega}{33\\,\\text{k}\\Omega} \\cdot 50\\sin 1000t\\,\\text{mV} + \\frac{330\\,\\text{k}\\Omega}{10\\,\\text{k}\\Omega} \\cdot 10\\sin 3000t\\,\\text{mV}\\right)$$\n  $$u_0 = -(10 \\cdot 50\\sin 1000t + 33 \\cdot 10\\sin 3000t)\\,\\text{mV} = -(500\\sin 1000t + 330\\sin 3000t)\\,\\text{mV}$$\n  Đổi sang đơn vị Vôn ($1\\text{V} = 1000\\text{mV}$):\n  $$u_0 = -[0,5\\sin 1000t + 0,33\\sin 3000t]\\,\\text{V}$$\n  Chọn đáp án `a`.\n\n**Lưu ý giáo trình:** Lỗi đánh số trùng: trên trang `[128]` có hai câu khác nhau đều đánh số `5.76` (câu này là `5.76 (1)`)",
    "image": "diagrams/fig_5_76_1.webp"
  },
  {
    "id": "5.76 (2)",
    "chapter": 5,
    "stem": "Tìm dải thông của mạch lọc sau biết $R_1 = R_2 = 10\\,\\text{k}\\Omega$; $C_1 = 0{,}1\\,\\mu\\text{F}$; $C_2 = 0{,}002\\,\\mu\\text{F}$. Đáp án nào đúng?",
    "correct": "$f_{0L} = 159{,}15\\,\\text{Hz}$; $f_{0H} = 7{,}96\\,\\text{kHz}$",
    "distractors": [
      "$f_{0L} = 169{,}15\\,\\text{Hz}$; $f_{0H} = 8{,}96\\,\\text{kHz}$",
      "$f_{0L} = 159{,}15\\,\\text{Hz}$; $f_{0H} = 8{,}96\\,\\text{kHz}$",
      "$f_{0L} = 169{,}15\\,\\text{Hz}$; $f_{0H} = 7{,}96\\,\\text{kHz}$"
    ],
    "orderedOptions": [
      {
        "text": "$f_{0L} = 169{,}15\\,\\text{Hz}$; $f_{0H} = 8{,}96\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$f_{0L} = 159{,}15\\,\\text{Hz}$; $f_{0H} = 8{,}96\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$f_{0L} = 159{,}15\\,\\text{Hz}$; $f_{0H} = 7{,}96\\,\\text{kHz}$",
        "isCorrect": true
      },
      {
        "text": "$f_{0L} = 169{,}15\\,\\text{Hz}$; $f_{0H} = 7{,}96\\,\\text{kHz}$",
        "isCorrect": false
      }
    ],
    "explanation": "Hai tầng mắc nối tiếp qua bộ đệm KĐTT không ảnh hưởng lẫn nhau:\n  - Tần số cắt dưới (mạch lọc thông cao $C_1, R_1$ ở `OA1`):\n    $$f_{0L} = \\frac{1}{2\\pi R_1 C_1} = \\frac{1}{2\\pi \\cdot 10\\cdot 10^3\\,\\Omega \\cdot 0,1\\cdot 10^{-6}\\,\\text{F}} = \\frac{10^3}{2\\pi} \\approx 159,15\\,\\text{Hz}$$\n  - Tần số cắt trên (mạch lọc thông thấp $R_2, C_2$ ở `OA2`):\n    $$f_{0H} = \\frac{1}{2\\pi R_2 C_2} = \\frac{1}{2\\pi \\cdot 10\\cdot 10^3\\,\\Omega \\cdot 0,002\\cdot 10^{-6}\\,\\text{F}} = \\frac{50000}{2\\pi} \\approx 7957,75\\,\\text{Hz} \\approx 7,96\\,\\text{kHz}$$\n  Chọn đáp án `c` (`f_0L=159,15Hz; f_0H=7,96kHz`).\n\n**Lưu ý giáo trình:** Lỗi đánh số trùng: câu này cùng mang số `5.76` với câu ngay phía trên (`5.76 (2)`); nhãn `f_{0L}` dưới trục hoành của đồ thị hơi nhòe",
    "images": [
      "diagrams/fig_5_76_2_graph.webp",
      "diagrams/fig_5_76_2_circuit.webp"
    ]
  },
  {
    "id": "5.77",
    "chapter": 5,
    "stem": "Xác định trạng thái của LED trong sơ đồ sau khi điện áp vào $u_i = 5{,}2\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "LED không sáng (tối)",
    "distractors": [
      "LED sáng",
      "Không xác định được",
      "Sáng, tối luân phiên"
    ],
    "orderedOptions": [
      {
        "text": "LED sáng",
        "isCorrect": false
      },
      {
        "text": "LED không sáng (tối)",
        "isCorrect": true
      },
      {
        "text": "Không xác định được",
        "isCorrect": false
      },
      {
        "text": "Sáng, tối luân phiên",
        "isCorrect": false
      }
    ],
    "explanation": "Do $i^- = 0$, điện thế tại cực đảo `-` là:\n  $$u^- = 12\\text{V} \\cdot \\frac{10\\text{k}\\Omega}{10\\text{k}\\Omega + 10\\text{k}\\Omega} = 6\\,\\text{V}$$\n  Điện thế tại cực không đảo `+` là $u^+ = u_i = 5,2\\,\\text{V}$.\n  Vì $u^+ = 5,2\\,\\text{V} < u^- = 6\\,\\text{V}$ nên `OA` bão hòa âm: $u_{ra} = U_{sat}^- \\approx -12\\,\\text{V} < 0$.\n  Khi $u_{ra} < 0$, anốt của `LED` có điện thế âm hơn catốt (đang nối đất $0\\text{V}$), `LED` bị phân cực ngược nên không có dòng thuận chạy qua $\\implies$ **LED không sáng (tối)**.\n  Chọn đáp án `b`.",
    "image": "diagrams/fig_5_77_78.webp"
  },
  {
    "id": "5.78",
    "chapter": 5,
    "stem": "Xác định trạng thái của LED trong sơ đồ sau khi điện áp vào $u_i = 6{,}2\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "LED sáng",
    "distractors": [
      "LED không sáng (tối)",
      "Không xác định được",
      "Sáng, tối luân phiên"
    ],
    "orderedOptions": [
      {
        "text": "LED sáng",
        "isCorrect": true
      },
      {
        "text": "LED không sáng (tối)",
        "isCorrect": false
      },
      {
        "text": "Không xác định được",
        "isCorrect": false
      },
      {
        "text": "Sáng, tối luân phiên",
        "isCorrect": false
      }
    ],
    "explanation": "Ta có $u^- = 6\\,\\text{V}$ và $u^+ = u_i = 6,2\\,\\text{V}$.\n  Vì $u^+ = 6,2\\,\\text{V} > u^- = 6\\,\\text{V}$ nên `OA` bão hòa dương: $u_{ra} = U_{sat}^+ \\approx +12\\,\\text{V}$.\n  Điện áp dương $+12\\,\\text{V}$ qua điện trở hạn dòng $470\\Omega$ phân cực thuận cho `LED` (dòng $I_{\\text{LED}} \\approx \\frac{12 - U_{\\text{LED}}}{470} \\approx 21\\,\\text{mA}$) nên **LED sáng**.\n  Chọn đáp án `a`.",
    "image": "diagrams/fig_5_77_78.webp"
  },
  {
    "id": "5.79",
    "chapter": 5,
    "stem": "Xác định trạng thái của LED trong sơ đồ sau khi điện áp vào $u_i = 5{,}2\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "LED sáng",
    "distractors": [
      "LED không sáng (tối)",
      "Không xác định được",
      "Sáng, tối luân phiên"
    ],
    "orderedOptions": [
      {
        "text": "LED sáng",
        "isCorrect": true
      },
      {
        "text": "LED không sáng (tối)",
        "isCorrect": false
      },
      {
        "text": "Không xác định được",
        "isCorrect": false
      },
      {
        "text": "Sáng, tối luân phiên",
        "isCorrect": false
      }
    ],
    "explanation": "Ta có $u^+ = 12\\text{V} \\cdot \\frac{10}{10+10} = 6\\,\\text{V}$ và $u^- = u_i = 5,2\\,\\text{V}$.\n  Vì $u^+ = 6\\,\\text{V} > u^- = 5,2\\,\\text{V}$ nên `OA` bão hòa dương: $u_{ra} = U_{sat}^+ \\approx +12\\,\\text{V} > 0$.\n  `LED` được phân cực thuận qua điện trở $470\\Omega$ nên **LED sáng**.\n  Chọn đáp án `a`.",
    "image": "diagrams/fig_5_79_80.webp"
  },
  {
    "id": "5.80",
    "chapter": 5,
    "stem": "Xác định trạng thái của LED trong sơ đồ sau khi điện áp vào $u_i = 6{,}2\\,\\text{V}$. Đáp án nào đúng?",
    "correct": "LED không sáng (tối)",
    "distractors": [
      "LED sáng",
      "Không xác định được",
      "Sáng, tối luân phiên"
    ],
    "orderedOptions": [
      {
        "text": "LED sáng",
        "isCorrect": false
      },
      {
        "text": "LED không sáng (tối)",
        "isCorrect": true
      },
      {
        "text": "Không xác định được",
        "isCorrect": false
      },
      {
        "text": "Sáng, tối luân phiên",
        "isCorrect": false
      }
    ],
    "explanation": "Ta có $u^+ = 6\\,\\text{V}$ và $u^- = u_i = 6,2\\,\\text{V}$ (điện áp một chiều không đổi).\n  Vì $u^+ = 6\\,\\text{V} < u^- = 6,2\\,\\text{V}$ nên `OA` bão hòa âm ổn định ở $u_{ra} = U_{sat}^- \\approx -12\\,\\text{V} < 0$.\n  `LED` luôn bị phân cực ngược nên **LED không sáng (tối)**.\n  Chọn đáp án `b`.",
    "image": "diagrams/fig_5_79_80.webp"
  },
  {
    "id": "6.1",
    "chapter": 6,
    "stem": "Hồi tiếp là lấy một phần tín hiệu đầu ra đưa trở lại đầu vào làm thay đổi đầu vào. Dựa vào cách lấy tín hiệu đầu ra đưa hồi tiếp trở lại đầu vào và cách ghép tín hiệu hồi tiếp về đầu vào sẽ có 4 loại mạch hồi tiếp sau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Hồi tiếp dòng điện mắc nối tiếp - song song",
    "distractors": [
      "Hồi tiếp điện áp mắc nối tiếp",
      "Hồi tiếp điện áp mắc song song",
      "Hồi tiếp dòng điện mắc nối tiếp"
    ],
    "orderedOptions": [
      {
        "text": "Hồi tiếp điện áp mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp điện áp mắc song song",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp dòng điện mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp dòng điện mắc nối tiếp - song song",
        "isCorrect": true
      }
    ],
    "explanation": "Phân loại mạch hồi tiếp gồm 2 tiêu chí độc lập:\n  1. Cách lấy mẫu tín hiệu đầu ra: **hồi tiếp điện áp** hoặc **hồi tiếp dòng điện**.\n  2. Cách cộng/ghép tín hiệu hồi tiếp ở đầu vào: **mắc nối tiếp** hoặc **mắc song song**.\n  Tổ hợp hai tiêu chí cho đúng 4 loại mạch hồi tiếp cơ bản:\n  - Hồi tiếp điện áp mắc nối tiếp (`a` — đúng)\n  - Hồi tiếp điện áp mắc song song (`b` — đúng)\n  - Hồi tiếp dòng điện mắc nối tiếp (`c` — đúng)\n  - Hồi tiếp dòng điện mắc song song\n  Phát biểu `d` viết `\"Hồi tiếp dòng điện mắc nối tiếp - song song\"` là sai vì không tồn tại kiểu ghép hỗn hợp \"nối tiếp - song song\" trong 4 cấu hình chuẩn."
  },
  {
    "id": "6.2",
    "chapter": 6,
    "stem": "Nói về tác dụng của hồi tiếp âm trong kỹ thuật khuếch đại, phát biểu nào dưới đây là **sai**?",
    "correct": "Hồi tiếp nối tiếp làm giảm trở kháng vào $(1+\\beta K)$ lần",
    "distractors": [
      "Cả bốn loại mạch hồi tiếp đều làm thay đổi $1/(1+\\beta K)$ hệ số khuếch đại",
      "Trở kháng vào của mạch chỉ phụ thuộc vào hồi tiếp nối tiếp hay song song mà không phụ thuộc vào hồi tiếp điện áp hay dòng điện",
      "Trở kháng ra chỉ phụ thuộc vào hồi tiếp điện áp hoặc dòng điện mà không phụ thuộc vào hồi tiếp nối tiếp hay song song"
    ],
    "orderedOptions": [
      {
        "text": "Cả bốn loại mạch hồi tiếp đều làm thay đổi $1/(1+\\beta K)$ hệ số khuếch đại",
        "isCorrect": false
      },
      {
        "text": "Trở kháng vào của mạch chỉ phụ thuộc vào hồi tiếp nối tiếp hay song song mà không phụ thuộc vào hồi tiếp điện áp hay dòng điện",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp nối tiếp làm giảm trở kháng vào $(1+\\beta K)$ lần",
        "isCorrect": true
      },
      {
        "text": "Trở kháng ra chỉ phụ thuộc vào hồi tiếp điện áp hoặc dòng điện mà không phụ thuộc vào hồi tiếp nối tiếp hay song song",
        "isCorrect": false
      }
    ],
    "explanation": "Xét các tính chất của hồi tiếp âm với hệ số vòng hồi tiếp $1 + \\beta K > 1$:\n  - Hệ số khuếch đại khi có hồi tiếp của cả 4 cấu hình đều thỏa $K_f = \\frac{K}{1+\\beta K}$, tức giảm đi $(1+\\beta K)$ lần hay thay đổi theo hệ số $\\frac{1}{1+\\beta K}$ $\\Rightarrow$ `a` đúng.\n  - Trở kháng vào $Z_{vf}$ chỉ phụ thuộc vào cách ghép ở đầu vào (nối tiếp hay song song), không phụ thuộc vào cách lấy mẫu ở đầu ra (điện áp hay dòng điện) $\\Rightarrow$ `b` đúng.\n  - Cụ thể, khi ghép **nối tiếp** ở đầu vào: $u_s = u_v + u_f = u_v(1+\\beta K) \\Rightarrow Z_{vf} = \\frac{u_s}{i_v} = Z_v(1+\\beta K)$, tức là hồi tiếp nối tiếp làm **tăng** trở kháng vào $(1+\\beta K)$ lần (chỉ hồi tiếp song song mới làm giảm trở kháng vào). Do đó `c` nói \"làm giảm trở kháng vào\" là **sai**.\n  - Trở kháng ra $Z_{raf}$ chỉ phụ thuộc vào cách lấy mẫu ở đầu ra (điện áp hay dòng điện), không phụ thuộc vào cách ghép ở đầu vào $\\Rightarrow$ `d` đúng."
  },
  {
    "id": "6.3",
    "chapter": 6,
    "stem": "Nói về tác dụng của hồi tiếp âm trong kỹ thuật khuếch đại, phát biểu nào dưới đây là **sai**?",
    "correct": "Hồi tiếp điện áp làm tăng tổng trở ra $(1+\\beta K)$ lần",
    "distractors": [
      "Hồi tiếp mắc song song làm giảm trở kháng vào $(1+\\beta K)$ lần",
      "Hồi tiếp mắc nối tiếp làm tăng trở kháng vào $(1+\\beta K)$ lần",
      "Hồi tiếp dòng điện làm tăng tổng trở ra $(1+\\beta K)$ lần"
    ],
    "orderedOptions": [
      {
        "text": "Hồi tiếp mắc song song làm giảm trở kháng vào $(1+\\beta K)$ lần",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp mắc nối tiếp làm tăng trở kháng vào $(1+\\beta K)$ lần",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp dòng điện làm tăng tổng trở ra $(1+\\beta K)$ lần",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp điện áp làm tăng tổng trở ra $(1+\\beta K)$ lần",
        "isCorrect": true
      }
    ],
    "explanation": "Ta có các công thức biến đổi trở kháng do hồi tiếp âm:\n  - Ghép song song đầu vào: $Z_{vf} = \\frac{Z_v}{1+\\beta K}$ (giảm $(1+\\beta K)$ lần) $\\Rightarrow$ `a` đúng.\n  - Ghép nối tiếp đầu vào: $Z_{vf} = Z_v(1+\\beta K)$ (tăng $(1+\\beta K)$ lần) $\\Rightarrow$ `b` đúng.\n  - Lấy mẫu dòng điện đầu ra (ổn định dòng ra): $Z_{raf} = Z_{ra}(1+\\beta K)$ (tăng $(1+\\beta K)$ lần) $\\Rightarrow$ `c` đúng.\n  - Lấy mẫu điện áp đầu ra (ổn định áp ra): $Z_{raf} = \\frac{Z_{ra}}{1+\\beta K}$ (**giảm** $(1+\\beta K)$ lần). Phát biểu `d` nói hồi tiếp điện áp làm *tăng* tổng trở ra $(1+\\beta K)$ lần là **sai**."
  },
  {
    "id": "6.4",
    "chapter": 6,
    "stem": "Nói về tác dụng của hồi tiếp âm trong kỹ thuật khuếch đại, phát biểu nào dưới đây là **sai**?",
    "correct": "Cải thiện đặc tính tần số của tầng khuếch đại (mở rộng dải thông tần) vì khi hồi tiếp điện áp mắc nối tiếp, hồi tiếp âm ở các tần số biên mạnh hơn so với dải tần số ở giữa",
    "distractors": [
      "Làm tăng sự ổn định của chế độ khuếch đại, đặc biệt là hồi tiếp âm sâu",
      "Có khả năng biến đổi tùy ý trở kháng vào và trở kháng ra của tầng",
      "Cải thiện đặc tính tần số của tầng khuếch đại (mở rộng dải thông tần) vì khi hồi tiếp điện áp mắc nối tiếp, hồi tiếp âm ở các tần số biên yếu hơn so với dải tần số ở giữa"
    ],
    "orderedOptions": [
      {
        "text": "Làm tăng sự ổn định của chế độ khuếch đại, đặc biệt là hồi tiếp âm sâu",
        "isCorrect": false
      },
      {
        "text": "Cải thiện đặc tính tần số của tầng khuếch đại (mở rộng dải thông tần) vì khi hồi tiếp điện áp mắc nối tiếp, hồi tiếp âm ở các tần số biên mạnh hơn so với dải tần số ở giữa",
        "isCorrect": true
      },
      {
        "text": "Có khả năng biến đổi tùy ý trở kháng vào và trở kháng ra của tầng",
        "isCorrect": false
      },
      {
        "text": "Cải thiện đặc tính tần số của tầng khuếch đại (mở rộng dải thông tần) vì khi hồi tiếp điện áp mắc nối tiếp, hồi tiếp âm ở các tần số biên yếu hơn so với dải tần số ở giữa",
        "isCorrect": false
      }
    ],
    "explanation": "- Hồi tiếp âm làm tăng độ ổn định của chế độ làm việc và hệ số khuếch đại, nhất là khi hồi tiếp âm sâu ($\\beta K \\gg 1 \\Rightarrow K_f \\approx 1/\\beta$) $\\Rightarrow$ `a` đúng.\n  - Hồi tiếp âm cho phép biến đổi trở kháng vào và trở kháng ra theo ý muốn bằng cách chọn kiểu ghép đầu vào và kiểu lấy mẫu đầu ra $\\Rightarrow$ `c` đúng.\n  - Về cơ chế mở rộng dải thông tần: hệ số khuếch đại vòng hở $|K(\\omega)|$ đạt cực đại ở dải tần giữa và suy giảm ở các tần số biên (tần số thấp và tần số cao). Vì vậy, lượng hồi tiếp âm $|\\beta K(\\omega)|$ ở các tần số biên **yếu hơn** so với ở dải tần giữa $\\Rightarrow$ hệ số khuếch đại vòng kín $|K_f(\\omega)| = \\frac{|K(\\omega)|}{|1+\\beta K(\\omega)|}$ bị giảm mạnh ở dải giữa nhưng giảm ít ở hai biên, làm đường đặc tuyến biên độ - tần số phẳng hơn và mở rộng dải thông $(1+\\beta K)$ lần. Như vậy `d` đúng và `b` (nói hồi tiếp ở tần số biên *mạnh hơn*) là **sai**."
  },
  {
    "id": "6.5",
    "chapter": 6,
    "stem": "Nói về tác dụng của hồi tiếp âm trong kỹ thuật khuếch đại, phát biểu nào dưới đây là **sai**?",
    "correct": "Làm giảm méo không đường thẳng, giảm tạp âm vì sau khi khuếch đại, các tín hiệu càng nhỏ điện áp hồi tiếp ngược pha sẽ làm giảm độ méo và tạp âm",
    "distractors": [
      "Làm tăng sự ổn định của chế độ khuếch đại, đặc biệt là hồi tiếp âm sâu",
      "Có khả năng biến đổi tùy ý trở kháng vào và trở kháng ra của tầng",
      "Làm giảm méo không đường thẳng, giảm tạp âm vì sau khi khuếch đại, các tín hiệu càng lớn điện áp hồi tiếp ngược pha sẽ làm giảm độ méo và tạp âm"
    ],
    "orderedOptions": [
      {
        "text": "Làm tăng sự ổn định của chế độ khuếch đại, đặc biệt là hồi tiếp âm sâu",
        "isCorrect": false
      },
      {
        "text": "Có khả năng biến đổi tùy ý trở kháng vào và trở kháng ra của tầng",
        "isCorrect": false
      },
      {
        "text": "Làm giảm méo không đường thẳng, giảm tạp âm vì sau khi khuếch đại, các tín hiệu càng lớn điện áp hồi tiếp ngược pha sẽ làm giảm độ méo và tạp âm",
        "isCorrect": false
      },
      {
        "text": "Làm giảm méo không đường thẳng, giảm tạp âm vì sau khi khuếch đại, các tín hiệu càng nhỏ điện áp hồi tiếp ngược pha sẽ làm giảm độ méo và tạp âm",
        "isCorrect": true
      }
    ],
    "explanation": "- `a` và `b` là hai tác dụng đúng của hồi tiếp âm (tăng độ ổn định và biến đổi trở kháng vào/ra).\n  - Méo không đường thẳng (méo phi tuyến) xảy ra mạnh khi biên độ tín hiệu lớn khiến điểm làm việc đi vào vùng phi tuyến của đặc tuyến linh kiện. Khi biên độ tín hiệu (hoặc thành phần méo/tạp âm ở ngõ ra) càng lớn, điện áp hồi tiếp ngược pha $u_f = \\beta u_{ra}$ đưa về đầu vào càng lớn, triệt tiêu bớt sai lệch phi tuyến và tạp âm (giảm đi $1+\\beta K$ lần) $\\Rightarrow$ `c` đúng.\n  - Phát biểu `d` đổi thành `\"các tín hiệu càng nhỏ\"` là sai về bản chất vật lý và ngược với `c`."
  },
  {
    "id": "6.6",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}1$. Tính hệ số khuếch đại điện áp $K_f$ của mạch. Đáp án nào **đúng**?",
    "correct": "$-9{,}09$",
    "distractors": [
      "$9{,}09$",
      "$16{,}2$",
      "$-16{,}2$"
    ],
    "orderedOptions": [
      {
        "text": "$-9{,}09$",
        "isCorrect": true
      },
      {
        "text": "$9{,}09$",
        "isCorrect": false
      },
      {
        "text": "$16{,}2$",
        "isCorrect": false
      },
      {
        "text": "$-16{,}2$",
        "isCorrect": false
      }
    ],
    "explanation": "Tính lượng hồi tiếp:\n  $$\\beta K = (-0{,}1) \\times (-100) = 10 \\implies 1 + \\beta K = 1 + 10 = 11.$$\n  Hệ số khuếch đại điện áp khi có hồi tiếp âm:\n  $$K_f = \\frac{K}{1 + \\beta K} = \\frac{-100}{11} \\approx -9{,}0909 \\approx -9{,}09.$$\n  Đối chiếu với các phương án, chọn `a`."
  },
  {
    "id": "6.7",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}1$. Tính trở kháng vào $Z_{vf}$ của mạch. Đáp án nào **đúng**?",
    "correct": "$110\\,\\text{k}\\Omega$",
    "distractors": [
      "$90\\,\\text{k}\\Omega$",
      "$125\\,\\text{k}\\Omega$",
      "$150\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$90\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$110\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$125\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$150\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Với $1 + \\beta K = 1 + (-0{,}1)(-100) = 11$ và ghép **nối tiếp** ở đầu vào, trở kháng vào tăng lên $(1 + \\beta K)$ lần:\n  $$Z_{vf} = R_v (1 + \\beta K) = 10\\text{ k}\\Omega \\times 11 = 110\\text{ k}\\Omega.$$\n  Đối chiếu với các phương án, chọn `b`."
  },
  {
    "id": "6.8",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}1$. Tính trở kháng ra $Z_{raf}$ của mạch. Đáp án nào **đúng**?",
    "correct": "$1{,}82\\,\\text{k}\\Omega$",
    "distractors": [
      "$24\\,\\text{k}\\Omega$",
      "$4{,}2\\,\\text{k}\\Omega$",
      "$2{,}6\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$1{,}82\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$24\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$4{,}2\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$2{,}6\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Với $1 + \\beta K = 11$ và lấy mẫu **điện áp** ở đầu ra, trở kháng ra giảm đi $(1 + \\beta K)$ lần:\n  $$Z_{raf} = \\frac{R_{ra}}{1 + \\beta K} = \\frac{20\\text{ k}\\Omega}{11} \\approx 1{,}8182\\text{ k}\\Omega \\approx 1{,}82\\text{ k}\\Omega.$$\n  Đối chiếu với các phương án, chọn `a`."
  },
  {
    "id": "6.9",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}5$. Tính hệ số khuếch đại điện áp $K_f$ của mạch. Đáp án nào **đúng**?",
    "correct": "$-1{,}96$",
    "distractors": [
      "$1{,}96$",
      "$4{,}25$",
      "$-4{,}25$"
    ],
    "orderedOptions": [
      {
        "text": "$1{,}96$",
        "isCorrect": false
      },
      {
        "text": "$-1{,}96$",
        "isCorrect": true
      },
      {
        "text": "$4{,}25$",
        "isCorrect": false
      },
      {
        "text": "$-4{,}25$",
        "isCorrect": false
      }
    ],
    "explanation": "Tính lượng hồi tiếp mới:\n  $$\\beta K = (-0{,}5) \\times (-100) = 50 \\implies 1 + \\beta K = 1 + 50 = 51.$$\n  Hệ số khuếch đại điện áp khi có hồi tiếp:\n  $$K_f = \\frac{K}{1 + \\beta K} = \\frac{-100}{51} \\approx -1{,}9608 \\approx -1{,}96.$$\n  Đối chiếu với các phương án, chọn `b`."
  },
  {
    "id": "6.10",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}5$. Tính trở kháng vào $Z_{vf}$ của mạch. Đáp án nào **đúng**?",
    "correct": "$510\\,\\text{k}\\Omega$",
    "distractors": [
      "$390\\,\\text{k}\\Omega$",
      "$625\\,\\text{k}\\Omega$",
      "$450\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$390\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$510\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$625\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$450\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Với $1 + \\beta K = 51$ và ghép **nối tiếp** ở đầu vào:\n  $$Z_{vf} = R_v (1 + \\beta K) = 10\\text{ k}\\Omega \\times 51 = 510\\text{ k}\\Omega.$$\n  Đối chiếu với các phương án, chọn `b`."
  },
  {
    "id": "6.11",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp biết $K = -100$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = -0{,}5$. Tính trở kháng ra $Z_{raf}$ của mạch. Đáp án nào **đúng**?",
    "correct": "$392\\,\\Omega$",
    "distractors": [
      "$0{,}64\\,\\text{k}\\Omega$",
      "$1{,}03\\,\\text{k}\\Omega$",
      "$492\\,\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$0{,}64\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$1{,}03\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$392\\,\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$492\\,\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Với $1 + \\beta K = 51$ và lấy mẫu **điện áp** ở đầu ra:\n  $$Z_{raf} = \\frac{R_{ra}}{1 + \\beta K} = \\frac{20\\text{ k}\\Omega}{51} = \\frac{20{,}000\\ \\Omega}{51} \\approx 392{,}16\\ \\Omega \\approx 392\\ \\Omega.$$\n  Đối chiếu với các phương án, chọn `c`."
  },
  {
    "id": "6.12",
    "chapter": 6,
    "stem": "Xác định loại mạch hồi tiếp trong các sơ đồ khuếch đại sau. Đáp án nào **sai**?",
    "correct": "Hình 2. Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
    "distractors": [
      "Hình 1: Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
      "Hình 2: Mạch khuếch đại có hồi tiếp âm dòng điện mắc nối tiếp",
      "Hình 3: Mạch khuếch đại có hồi tiếp âm điện áp mắc song song"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 2. Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
        "isCorrect": true
      },
      {
        "text": "Hình 2: Mạch khuếch đại có hồi tiếp âm dòng điện mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch khuếch đại có hồi tiếp âm điện áp mắc song song",
        "isCorrect": false
      }
    ],
    "explanation": "Phân tích từng sơ đồ:\n  1. `Hình 1` (tầng lặp emitter — CC): tín hiệu ra $u_{ra}$ lấy tại cực E, nên $u_f = u_{ra}$ (tỷ lệ trực tiếp với điện áp ra, khi ngắn mạch $u_{ra} = 0$ thì $u_f = 0$). Ở đầu vào, $u_s = u_v + u_f$ nên ghép **nối tiếp**. Vậy `Hình 1` là **hồi tiếp âm điện áp mắc nối tiếp** (`a` đúng).\n  2. `Hình 2` (tầng CE với $R_E$): ngõ ra lấy tại cực C, còn tín hiệu hồi tiếp $u_f = i_E R_E \\approx i_C R_E$ lấy trên $R_E$ tỷ lệ với dòng ra (khi ngắn mạch tải $u_{ra} = 0$, dòng $i_C \\approx i_E$ vẫn chạy qua $R_E$ nên $u_f \\ne 0$). Ở đầu vào, $u_s = u_v + u_f$ nên ghép **nối tiếp**. Vậy `Hình 2` là **hồi tiếp âm dòng điện mắc nối tiếp** (`c` đúng). Do đó, phát biểu `b` gán `Hình 2` là \"hồi tiếp âm điện áp mắc nối tiếp\" là **sai** (mâu thuẫn trực tiếp với `c`).\n  3. `Hình 3` (tầng CE với $R_F$ nối từ C về B): tín hiệu hồi tiếp qua $R_F$ phụ thuộc vào điện áp ngõ ra tại cực C (khi ngắn mạch ngõ ra, $u_C = 0$ làm mất thành phần hồi tiếp tỷ lệ với $u_{ra}$) và cộng dòng tại nút cực B ($i_f$ ghép **song song** với nguồn tín hiệu vào). Vậy `Hình 3` là **hồi tiếp âm điện áp mắc song song** (`d` đúng).\n\n**Lưu ý giáo trình:** **Lỗi in sơ đồ `Hình 1`:** Dây nối cực C lên $+U_{CC}$  biểu tượng điện trở nhưng vẫn ghi thừa chữ $R_C$ bên cạnh (sót từ mẫu vẽ tầng CE).\n  - **Lỗi dấu câu:** Chỉ phương án `b.` dùng dấu chấm (`Hình 2.`), còn phương án `c.` vẫn dùng dấu hai chấm (`Hình 2:`) như `a.` và `d.`",
    "image": "diagrams/fig_6_12.webp"
  },
  {
    "id": "6.13",
    "chapter": 6,
    "stem": "Xác định loại mạch hồi tiếp trong các sơ đồ khuếch đại sau. Đáp án nào **sai**?",
    "correct": "Hình 3: Mạch khuếch đại có hồi tiếp âm dòng điện mắc song song",
    "distractors": [
      "Hình 1: Mạch khuếch đại có hồi tiếp âm điện áp mắc song song",
      "Hình 2: Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
      "Hình 3: Mạch khuếch đại có hồi tiếp âm dòng điện mắc nối tiếp"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch khuếch đại có hồi tiếp âm điện áp mắc song song",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch khuếch đại có hồi tiếp âm dòng điện mắc nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch khuếch đại có hồi tiếp âm dòng điện mắc song song",
        "isCorrect": true
      }
    ],
    "explanation": "- `Hình 1`: $R_F$ lấy mẫu điện áp cực C đưa dòng hồi tiếp về nút B $\\Rightarrow$ **hồi tiếp âm điện áp mắc song song** (`a` đúng).\n  - `Hình 2`: Tầng lặp emitter CC, lấy điện áp $u_f = u_{ra}$ nối tiếp vào vòng B–E $\\Rightarrow$ **hồi tiếp âm điện áp mắc nối tiếp** (`b` đúng).\n  - `Hình 3`: Tầng CE có $R_E$ mang dòng $i_{ra}$, tạo điện áp hồi tiếp $u_f$ mắc nối tiếp với $u_v$ trong vòng đầu vào $\\Rightarrow$ **hồi tiếp âm dòng điện mắc nối tiếp** (`c` đúng).\n  - Phát biểu `d` gọi `Hình 3` là \"mắc song song\" là **sai** (vòng B–E ghép nối tiếp điện áp $u_s = u_v + u_f$, không phải ghép song song dòng điện).\n\n**Lưu ý giáo trình:** `Hình 2` lặp lại lỗi vẽ thừa chữ $R_C$ bên dây cực C ( điện trở) như `6.12 Hình 1`",
    "image": "diagrams/fig_6_13.webp"
  },
  {
    "id": "6.14",
    "chapter": 6,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Hồi tiếp điện áp có tín hiệu hồi tiếp tỷ lệ với dòng điện ra",
    "distractors": [
      "Nếu nối ngắn mạch cửa ra làm mất tín hiệu hồi tiếp thì đó là hồi tiếp âm điện áp",
      "Nếu nối ngắn mạch cửa ra không làm mất tín hiệu hồi tiếp thì đó là hồi tiếp âm dòng điện",
      "Hồi tiếp dòng điện có tín hiệu hồi tiếp tỷ lệ với dòng điện ra"
    ],
    "orderedOptions": [
      {
        "text": "Nếu nối ngắn mạch cửa ra làm mất tín hiệu hồi tiếp thì đó là hồi tiếp âm điện áp",
        "isCorrect": false
      },
      {
        "text": "Nếu nối ngắn mạch cửa ra không làm mất tín hiệu hồi tiếp thì đó là hồi tiếp âm dòng điện",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp điện áp có tín hiệu hồi tiếp tỷ lệ với dòng điện ra",
        "isCorrect": true
      },
      {
        "text": "Hồi tiếp dòng điện có tín hiệu hồi tiếp tỷ lệ với dòng điện ra",
        "isCorrect": false
      }
    ],
    "explanation": "- Theo định nghĩa:\n    - **Hồi tiếp điện áp:** tín hiệu hồi tiếp tỷ lệ với **điện áp ra** $u_{ra}$ ($u_f = \\beta u_{ra}$ hoặc $i_f = \\beta_u u_{ra}$). Khi nối ngắn mạch cửa ra ($u_{ra} = 0$), tín hiệu hồi tiếp bị triệt tiêu bằng 0 $\\Rightarrow$ `a` đúng.\n    - **Hồi tiếp dòng điện:** tín hiệu hồi tiếp tỷ lệ với **dòng điện ra** $i_{ra}$ (`d` đúng). Khi nối ngắn mạch cửa ra ($u_{ra} = 0$), dòng điện ra $i_{ra}$ vẫn tồn tại (chỉ phụ thuộc nguồn tín hiệu vào và độ dẫn truyền), nên tín hiệu hồi tiếp không bị mất $\\Rightarrow$ `b` đúng.\n  - Phát biểu `c` nói hồi tiếp điện áp có tín hiệu hồi tiếp tỷ lệ với *dòng điện ra* là **sai**."
  },
  {
    "id": "6.15",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại sau biết với $R_{E1} = 0$ BJT có $r_e = 27{,}7\\,\\Omega$; với $R_{E1} = 200\\,\\Omega$ BJT có $r_e = 30{,}6\\,\\Omega$. Hãy tính hệ số khuếch đại điện áp của tầng trong hai trường hợp không có hồi tiếp ($R_{E1} = 0$) và có hồi tiếp âm dòng điện mắc nối tiếp ($R_{E1} = 200\\,\\Omega$). Đáp án nào **đúng**?",
    "correct": "Khi $R_{E1} = 0$ có $K_u = -63{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$",
    "distractors": [
      "Khi $R_{E1} = 0$ có $K_u = -63{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -5{,}28$",
      "Khi $R_{E1} = 0$ có $K_u = -56{,}3$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$",
      "Khi $R_{E1} = 0$ có $K_u = -83{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $R_{E1} = 0$ có $K_u = -63{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$",
        "isCorrect": true
      },
      {
        "text": "Khi $R_{E1} = 0$ có $K_u = -63{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -5{,}28$",
        "isCorrect": false
      },
      {
        "text": "Khi $R_{E1} = 0$ có $K_u = -56{,}3$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$",
        "isCorrect": false
      },
      {
        "text": "Khi $R_{E1} = 0$ có $K_u = -83{,}2$; khi $R_{E1} = 200\\,\\Omega$ có $K_u = -7{,}59$",
        "isCorrect": false
      }
    ],
    "explanation": "1. **Kiểm tra điểm làm việc DC (xác nhận giá trị $r_e$ cho trước):**\n     Với BJT Silic ($U_{BE} = 0{,}7\\text{ V}$, $U_T = 25\\text{ mV}$):\n     $E_{th} = E_C \\frac{R_2}{R_1+R_2} = 12 \\times \\frac{10}{50} = 2{,}4\\text{ V}$, $R_B = R_1 \\parallel R_2 = 40 \\parallel 10 = 8\\text{ k}\\Omega$.\n     - Khi $R_{E1} = 0$ ($R_{E,\\text{DC}} = 1{,}8\\text{ k}\\Omega$): $I_E = \\frac{2{,}4 - 0{,}7}{1{,}8 + 8/101} \\approx 0{,}9046\\text{ mA} \\Rightarrow r_e = \\frac{25\\text{ mV}}{0{,}9046\\text{ mA}} \\approx 27{,}64\\ \\Omega \\approx 27{,}7\\ \\Omega$.\n     - Khi $R_{E1} = 200\\ \\Omega$ ($R_{E,\\text{DC}} = 2{,}0\\text{ k}\\Omega$): $I_E = \\frac{2{,}4 - 0{,}7}{2{,}0 + 8/101} \\approx 0{,}8176\\text{ mA} \\Rightarrow r_e = \\frac{25\\text{ mV}}{0{,}8176\\text{ mA}} \\approx 30{,}58\\ \\Omega \\approx 30{,}6\\ \\Omega$.\n  2. **Điện trở tải xoay chiều tương đương ở cực C:**\n     Tụ $C_2$ nối tắt ở dải tần giữa và $r_o = \\infty$, nên:\n     $$R_t' = R_C \\parallel R_t = \\frac{5 \\times 2{,}7}{5 + 2{,}7} = \\frac{13{,}5}{7{,}7} \\approx 1{,}75325\\text{ k}\\Omega \\approx 1{,}75\\text{ k}\\Omega = 1750\\ \\Omega.$$\n  3. **Hệ số khuếch đại điện áp $K_u = \\frac{u_{ra}}{u_v}$ (mô hình $r_e$ với $i_c \\approx i_e$, tức $\\alpha \\approx 1$):**\n     Tụ $C_E$ nối tắt $R_{E2}$ về đất xoay chiều, còn $R_{E1}$ không bị nối tắt gây hồi tiếp âm dòng điện mắc nối tiếp:\n     $$K_u = -\\frac{R_t'}{r_e + R_{E1}}.$$\n     - **Trường hợp 1 ($R_{E1} = 0$, $r_e = 27{,}7\\ \\Omega$):**\n       $$K_u = -\\frac{1750}{27{,}7} \\approx -63{,}177 \\approx -63{,}2$$\n       *(Nếu giữ $R_t' = 1753{,}25\\ \\Omega$ không làm tròn: $K_u = -63{,}29$).*\n     - **Trường hợp 2 ($R_{E1} = 200\\ \\Omega$, $r_e = 30{,}6\\ \\Omega$):**\n       $$K_u = -\\frac{1750}{30{,}6 + 200} = -\\frac{1750}{230{,}6} \\approx -7{,}5889 \\approx -7{,}59$$\n       *(Nếu giữ $R_t' = 1753{,}25\\ \\Omega$ không làm tròn: $K_u = -7{,}603$).*\n  Các giá trị tính theo quy ước làm tròn trung gian $R_t' = 1{,}75\\text{ k}\\Omega$ của giáo trình trùng khớp chính xác với phương án `a` (`-63,2` và `-7,59`).\n\n**Lưu ý giáo trình:** Đề bài bị tách qua hai trang (`[132]` và `133`).\n  - Trong phần thông số in `β = 100 / S_i` (chữ `S_i` có chỉ số dưới `i` là lỗi in của `Si` — BJT loại Silic) và ký hiệu `r_0` cho $r_o$.\n  - Trên sơ đồ mạch điện, điện trở emitter phía trên bị ghi là $R_E$ (thiếu chỉ số `1` của $R_{E1}$), và ghi `R_s` thay vì `R_S` trong danh sách thông số",
    "image": "diagrams/fig_6_15_16.webp"
  },
  {
    "id": "6.16",
    "chapter": 6,
    "stem": "Cho mạch khuếch đại sau biết với $R_{E1} = 0$ BJT có $r_e = 27{,}7\\,\\Omega$; với $R_{E1} = 200\\,\\Omega$ BJT có $r_e = 30{,}6\\,\\Omega$. Hãy tính điện trở vào của tầng trong hai trường hợp không có hồi tiếp ($R_{E1} = 0$) và có hồi tiếp âm dòng điện mắc nối tiếp ($R_{E1} = 200\\,\\Omega$). Đáp án nào **đúng**?",
    "correct": "Khi $R_{E1} = 0$ có $R_v = 2{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 5{,}96\\,\\text{k}\\Omega$",
    "distractors": [
      "Khi $R_{E1} = 0$ có $R_v = 1{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 5{,}96\\,\\text{k}\\Omega$",
      "Khi $R_{E1} = 0$ có $R_v = 2{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 6{,}96\\,\\text{k}\\Omega$",
      "Khi $R_{E1} = 0$ có $R_v = 2{,}35\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 7{,}16\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "Khi $R_{E1} = 0$ có $R_v = 1{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 5{,}96\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "Khi $R_{E1} = 0$ có $R_v = 2{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 6{,}96\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "Khi $R_{E1} = 0$ có $R_v = 2{,}05\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 5{,}96\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "Khi $R_{E1} = 0$ có $R_v = 2{,}35\\,\\text{k}\\Omega$; khi $R_{E1} = 200\\,\\Omega$ có $R_v = 7{,}16\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "Điện trở cầu phân áp ở cực B (mắc song song về mặt xoay chiều):\n  $$R_B = R_1 \\parallel R_2 = \\frac{40 \\times 10}{40 + 10} = 8\\text{ k}\\Omega.$$\n  Điện trở vào của tầng khuếch đại nhìn từ sau tụ ghép $C_1$ (cực B xuống đất):\n  $$R_v = R_B \\parallel Z_{ib},$$\n  trong đó $Z_{ib}$ là trở kháng vào nhìn vào cực B của BJT:\n  - **Trường hợp 1 ($R_{E1} = 0$, $r_e = 27{,}7\\ \\Omega$):**\n    Theo công thức gần đúng $Z_{ib} = \\beta r_e$ (do $i_b = i_c/\\beta \\approx i_e/\\beta$):\n    $$Z_{ib} = 100 \\times 27{,}7\\ \\Omega = 2770\\ \\Omega = 2{,}77\\text{ k}\\Omega,$$\n    $$R_v = R_B \\parallel Z_{ib} = \\frac{8 \\times 2{,}77}{8 + 2{,}77} = \\frac{22{,}16}{10{,}77} \\approx 2{,}0576\\text{ k}\\Omega \\approx 2{,}05\\text{ k}\\Omega \\text{ (cắt/làm tròn)}.$$\n    *(Nếu dùng $Z_{ib} = (\\beta+1)r_e = 101 \\times 27{,}7 = 2{,}7977\\text{ k}\\Omega$ thì $R_v = 2{,}073\\text{ k}\\Omega$).*\n  - **Trường hợp 2 ($R_{E1} = 200\\ \\Omega$, $r_e = 30{,}6\\ \\Omega$):**\n    Khi có hồi tiếp âm dòng điện nối tiếp qua $R_{E1}$:\n    $$Z_{ib} = (\\beta + 1)(r_e + R_{E1}) = 101 \\times (30{,}6 + 200) = 101 \\times 230{,}6\\ \\Omega = 23{,}2906\\text{ k}\\Omega \\approx 23{,}3\\text{ k}\\Omega,$$\n    $$R_v = R_B \\parallel Z_{ib} = \\frac{8 \\times 23{,}3}{8 + 23{,}3} = \\frac{186{,}4}{31{,}3} \\approx 5{,}9553\\text{ k}\\Omega \\approx 5{,}96\\text{ k}\\Omega.$$\n    *(Nếu giữ $Z_{ib} = 23{,}2906\\text{ k}\\Omega$ không làm tròn thì $R_v = 5{,}9547\\text{ k}\\Omega \\approx 5{,}95\\text{ k}\\Omega$; nếu dùng $\\beta(r_e + R_{E1}) = 23{,}06\\text{ k}\\Omega$ thì $R_v = 5{,}939\\text{ k}\\Omega$).*\n  Trong 4 đáp án, chỉ có `c` (`2,05 kΩ` và `5,96 kΩ`) khớp chặt chẽ với cả hai trường hợp (các phương án khác là `1,05 kΩ`, `6,96 kΩ`, `2,35 kΩ`, `7,16 kΩ`).\n\n**Lưu ý giáo trình:** Lặp lại lỗi ký hiệu như `6.15` (`R_E` thay vì `R_{E1}` trên hình vẽ, `R_s` vs `R_S`, `β = 100 / S_i`, `r_0`)",
    "image": "diagrams/fig_6_15_16.webp"
  },
  {
    "id": "6.17",
    "chapter": 6,
    "stem": "Hình dưới đây là mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp dùng FET. Biết $R_1 = 80\\,\\text{k}\\Omega$, $R_2 = 20\\,\\text{k}\\Omega$ và hệ số khuếch đại điện áp của mạch khi chưa kể hồi tiếp là $K_u = \\dfrac{u_{ra}}{u_v} = -g_m R_t' = -19$. Hãy tính hệ số khuếch đại điện áp khi có hồi tiếp. Đáp án nào **đúng**?",
    "correct": "$K_{uf} \\cong -4$",
    "distractors": [
      "$K_{uf} \\cong -6{,}5$",
      "$K_{uf} \\cong -3$",
      "$K_{uf} \\cong 6$"
    ],
    "orderedOptions": [
      {
        "text": "$K_{uf} \\cong -4$",
        "isCorrect": true
      },
      {
        "text": "$K_{uf} \\cong -6{,}5$",
        "isCorrect": false
      },
      {
        "text": "$K_{uf} \\cong -3$",
        "isCorrect": false
      },
      {
        "text": "$K_{uf} \\cong 6$",
        "isCorrect": false
      }
    ],
    "explanation": "1. **Phương trình vòng KVL đầu vào và điện áp hồi tiếp $u_f$ (theo đúng chiều mũi tên trên hình):**\n     - Mũi tên $u_s$ hướng từ cực G xuống nút giữa $R_1$–$R_2$ $\\Rightarrow u_s = V_G - V_{\\text{nút}}$.\n     - Mũi tên $u_f$ hướng từ nút giữa $R_1$–$R_2$ xuống đất $\\Rightarrow u_f = V_{\\text{nút}}$.\n     - Cực S nối trực tiếp xuống đất và $u_v = u_{GS}$ đo từ G đến S $\\Rightarrow u_v = V_G - V_S = V_G$.\n     - Viết KVL cho vòng vào (`G` $\\to$ $u_s$ $\\to$ nút $R_1$–$R_2$ $\\to$ $u_f$ $\\to$ `GND`/`S` $\\to$ $u_v$ $\\to$ `G`):\n       $$u_v = u_{GS} = u_s + u_f.$$\n     - Vì cực G của JFET hở mạch ($I_G \\approx 0$), cầu phân áp $R_1$–$R_2$ đặt ngang điện áp ra $u_{ra}$ (mũi tên $u_{ra}$ hướng từ nút ra xuống đất, cùng cực tính dương phía trên với $u_f$), nên:\n       $$u_f = \\frac{R_2}{R_1 + R_2}\\,u_{ra} = \\frac{20}{80 + 20}\\,u_{ra} = +0{,}2\\,u_{ra}.$$\n  2. **Thế $u_{ra} = K_u u_v = -19\\,u_v$ vào phương trình KVL:**\n     $$u_v = u_s + 0{,}2\\,u_{ra} = u_s + 0{,}2(-19\\,u_v) = u_s - 3{,}8\\,u_v$$\n     $$\\implies 4{,}8\\,u_v = u_s \\implies u_v = \\frac{u_s}{4{,}8}.$$\n     (Điện áp hồi tiếp $u_f = -3{,}8\\,u_v$ ngược dấu với $u_s$, làm giảm $|u_v| = |u_s + u_f|$ xuống $|u_s|/4{,}8$ nên đây chính là **hồi tiếp âm**.)\n  3. **Hệ số khuếch đại điện áp khi có hồi tiếp $K_{uf}$:**\n     $$K_{uf} = \\frac{u_{ra}}{u_s} = \\frac{-19\\,u_v}{4{,}8\\,u_v} = \\frac{-19}{4{,}8} = -3{,}9583\\dots \\cong -4.$$\n     *(Ghi chú quy đổi sang công thức giáo trình: nếu viết theo quy ước cộng $u_v = u_s + \\beta u_{ra}$ với $\\beta = +0{,}2$ thì $K_{uf} = \\frac{K_u}{1 - \\beta K_u} = \\frac{-19}{1 - (0{,}2)(-19)} = \\frac{-19}{4{,}8}$; tương đương với công thức chuẩn hồi tiếp âm $K_{uf} = \\frac{K_u}{1 + |\\beta K_u|} = \\frac{K_u}{1 + \\beta_{\\text{HT}} K_u}$ khi quy ước $u_v = u_s - \\beta_{\\text{HT}} u_{ra}$ với $\\beta_{\\text{HT}} = -0{,}2$, $|\\beta| = 0{,}2$, cho $1 + |\\beta K_u| = 4{,}8$.)*\n  Đối chiếu với các phương án, chọn `a`.",
    "image": "diagrams/fig_6_17.webp"
  },
  {
    "id": "6.18",
    "chapter": 6,
    "stem": "Hình dưới đây là mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp dùng khuếch đại thuật toán (bộ khuếch đại đảo). Biết $R_1 = 200\\,\\Omega$, $R_F = 1{,}8\\,\\text{k}\\Omega$, khuếch đại thuật toán có $A_u = 100.000$. Tính hệ số hồi tiếp và hệ số khuếch đại điện áp của mạch khi có hồi tiếp. Đáp án nào **đúng**?",
    "correct": "$\\beta = 0{,}1$; $K_{uf} \\approx 9{,}999$",
    "distractors": [
      "$\\beta = -0{,}1$; $K_{uf} \\approx -9{,}999$",
      "$\\beta = 0{,}2$; $K_{uf} \\approx 9{,}999$",
      "$\\beta = 0{,}1$; $K_{uf} \\approx 8{,}999$"
    ],
    "orderedOptions": [
      {
        "text": "$\\beta = -0{,}1$; $K_{uf} \\approx -9{,}999$",
        "isCorrect": false
      },
      {
        "text": "$\\beta = 0{,}1$; $K_{uf} \\approx 9{,}999$",
        "isCorrect": true
      },
      {
        "text": "$\\beta = 0{,}2$; $K_{uf} \\approx 9{,}999$",
        "isCorrect": false
      },
      {
        "text": "$\\beta = 0{,}1$; $K_{uf} \\approx 8{,}999$",
        "isCorrect": false
      }
    ],
    "explanation": "1. Theo sơ đồ mạch (`u_s` đưa vào ngõ `+`, mạng hồi tiếp `R_F`–`R_1` nối về ngõ `-`), đây là **bộ khuếch đại không đảo** (hồi tiếp âm điện áp mắc nối tiếp).\n  2. Hệ số hồi tiếp $\\beta$:\n     $$\\beta = \\frac{u_f}{u_{ra}} = \\frac{R_1}{R_1 + R_F} = \\frac{200}{200 + 1800} = \\frac{200}{2000} = 0{,}1.$$\n  3. Lượng hồi tiếp vòng kín với $A_u = 100{,}000$:\n     $$\\beta A_u = 0{,}1 \\times 100{,}000 = 10{,}000 \\implies 1 + \\beta A_u = 10{,}001.$$\n  4. Hệ số khuếch đại điện áp khi có hồi tiếp:\n     $$K_{uf} = \\frac{A_u}{1 + \\beta A_u} = \\frac{100{,}000}{10{,}001} \\approx 9{,}9990001 \\approx 9{,}999.$$\n  Đối chiếu với các phương án, chọn `b` ($\\beta = 0{,}1;\\ K_{uf} \\approx 9{,}999$).\n\n**Lưu ý giáo trình:** **Lỗi in đề bài rõ rệt:** đề bài mở ngoặc ghi `(bộ khuếch đại đảo)`, mâu thuẫn hoàn toàn với cụm `\"hồi tiếp âm điện áp mắc nối tiếp\"` trong chính câu dẫn, mâu thuẫn với hình vẽ ($u_s$ vào cực `+`), và mâu thuẫn với đáp án dương $K_{uf} \\approx 9{,}999$. Cần đọc đúng là `(bộ khuếch đại không đảo)`",
    "image": "diagrams/fig_6_18.webp"
  },
  {
    "id": "7.1",
    "chapter": 7,
    "stem": "Đối với các mạch dao động, phát biểu nào dưới đây là **sai**?",
    "correct": "Muốn có dao động, mạch chỉ cần có hồi tiếp dương",
    "distractors": [
      "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
      "Năng lượng tự dao động lấy từ nguồn cung cấp một chiều",
      "Muốn có dao động, mạch phải có kết cấu thỏa mãn điều kiện cân bằng biên độ và cân bằng pha"
    ],
    "orderedOptions": [
      {
        "text": "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
        "isCorrect": false
      },
      {
        "text": "Năng lượng tự dao động lấy từ nguồn cung cấp một chiều",
        "isCorrect": false
      },
      {
        "text": "Muốn có dao động, mạch phải có kết cấu thỏa mãn điều kiện cân bằng biên độ và cân bằng pha",
        "isCorrect": false
      },
      {
        "text": "Muốn có dao động, mạch chỉ cần có hồi tiếp dương",
        "isCorrect": true
      }
    ],
    "explanation": "- Theo Tóm tắt lý thuyết (mục 1–2, tr. 134) và tiêu chuẩn Barkhausen:\n    - Mạch tạo dao động là bộ khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào → `a` **đúng**.\n    - Phần tử tích cực lấy năng lượng từ nguồn cung cấp một chiều (DC) để chuyển thành năng lượng dao động xoay chiều (AC) → `b` **đúng**.\n    - Để tự kích và duy trì dao động, hệ kín phải thỏa mãn **đồng thời hai điều kiện**: cân bằng biên độ ($|\\beta K| \\ge 1$) và cân bằng pha ($\\varphi_K + \\varphi_\\beta = 2k\\pi$, tức hồi tiếp dương) → `c` **đúng**.\n    - Nếu chỉ có hồi tiếp dương (đạt cân bằng pha) mà $|\\beta K| < 1$ thì dao động tắt dần, không thể tự kích → khẳng định *\"chỉ cần có hồi tiếp dương\"* ở `d` là **sai**."
  },
  {
    "id": "7.2",
    "chapter": 7,
    "stem": "Đối với các mạch dao động, phát biểu nào dưới đây là **sai**?",
    "correct": "Để tự dao động, mạch phải chứa hai phần tử tích cực làm nhiệm vụ biến đổi năng lượng một chiều thành xoay chiều",
    "distractors": [
      "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
      "Mạch phải chứa ít nhất một phần tử tích cực làm nhiệm vụ biến đổi năng lượng một chiều thành xoay chiều",
      "Mạch phải chứa một phần tử phi tuyến hay khâu điều chỉnh để đảm bảo cho biên độ dao động không đổi ở trạng thái xác lập ($\\beta K = 1$)"
    ],
    "orderedOptions": [
      {
        "text": "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
        "isCorrect": false
      },
      {
        "text": "Mạch phải chứa ít nhất một phần tử tích cực làm nhiệm vụ biến đổi năng lượng một chiều thành xoay chiều",
        "isCorrect": false
      },
      {
        "text": "Mạch phải chứa một phần tử phi tuyến hay khâu điều chỉnh để đảm bảo cho biên độ dao động không đổi ở trạng thái xác lập ($\\beta K = 1$)",
        "isCorrect": false
      },
      {
        "text": "Để tự dao động, mạch phải chứa hai phần tử tích cực làm nhiệm vụ biến đổi năng lượng một chiều thành xoay chiều",
        "isCorrect": true
      }
    ],
    "explanation": "- `a` đúng (bộ khuếch đại tự điều khiển bằng hồi tiếp dương).\n  - Một mạch dao động chỉ cần **ít nhất một** phần tử tích cực (1 BJT, 1 JFET hoặc 1 OA, như các mạch dịch pha, cầu Viên, Hartley, Colpitts, Meissner ở các câu `7.4`–`7.19`) để biến đổi năng lượng DC thành AC → `b` **đúng**.\n  - Cần phần tử phi tuyến hoặc khâu tự động điều chỉnh khuếch đại để kéo $|\\beta K| \\to 1$ ở trạng thái xác lập, giữ biên độ ổn định → `c` **đúng**.\n  - Khẳng định bắt buộc phải chứa **hai** phần tử tích cực (`d`) là **sai**."
  },
  {
    "id": "7.3",
    "chapter": 7,
    "stem": "Đối với các mạch dao động RC, phát biểu nào dưới đây là **sai**?",
    "correct": "Các bộ tạo dao động RC thường được dùng ở phạm vi tần số cao thay cho các bộ tạo dao động LC để giảm kích thước",
    "distractors": [
      "Các bộ tạo dao động RC thường được dùng ở phạm vi tần số thấp thay cho các bộ tạo dao động LC vì kích thước của bộ dao động LC ở tần số thấp quá lớn",
      "Khâu hồi tiếp của các bộ dao động RC chỉ gồm các các phần tử RC, nghĩa là nó không có tính chất cộng hưởng tại tần số cơ bản như trong bộ tạo dao động LC. Vì vậy để giảm méo, yêu cầu bộ khuếch đại làm việc ở chế độ A",
      "Với cùng một điện dung biến đổi, có thể điều chỉnh tần số dao động của bộ dao động RC trong phạm vi rộng hơn so với bộ dao động LC"
    ],
    "orderedOptions": [
      {
        "text": "Các bộ tạo dao động RC thường được dùng ở phạm vi tần số thấp thay cho các bộ tạo dao động LC vì kích thước của bộ dao động LC ở tần số thấp quá lớn",
        "isCorrect": false
      },
      {
        "text": "Các bộ tạo dao động RC thường được dùng ở phạm vi tần số cao thay cho các bộ tạo dao động LC để giảm kích thước",
        "isCorrect": true
      },
      {
        "text": "Khâu hồi tiếp của các bộ dao động RC chỉ gồm các các phần tử RC, nghĩa là nó không có tính chất cộng hưởng tại tần số cơ bản như trong bộ tạo dao động LC. Vì vậy để giảm méo, yêu cầu bộ khuếch đại làm việc ở chế độ A",
        "isCorrect": false
      },
      {
        "text": "Với cùng một điện dung biến đổi, có thể điều chỉnh tần số dao động của bộ dao động RC trong phạm vi rộng hơn so với bộ dao động LC",
        "isCorrect": false
      }
    ],
    "explanation": "- Theo Tóm tắt lý thuyết (mục 5 & 7, tr. 134):\n    - Ở tần số thấp ($< 10^4\\text{ Hz}$), cuộn cảm và tụ điện của khung $LC$ có trị số lớn, kích thước cồng kềnh, nên người ta dùng dao động RC thay cho LC → `a` **đúng**, còn `b` (nói RC dùng ở tần số **cao**) là **sai** (ở tần số cao mới dùng LC; ở tần số cao tụ ký sinh làm sai lệch mạch RC).\n    - Khâu hồi tiếp RC không có tính chọn lọc cộng hưởng phẩm chất $Q$ cao tại tần số cơ bản như khung $LC$, nên muốn giảm méo hài phải cho tầng khuếch đại làm việc ở chế độ A → `c` **đúng**.\n    - Với dao động RC, $f_0 \\propto \\dfrac{1}{C}$, còn với LC thì $f_0 \\propto \\dfrac{1}{\\sqrt{C}}$. Khi cùng thay đổi điện dung theo tỉ số $C_{\\max}/C_{\\min}$, tỉ số dải tần của RC lớn hơn (bằng bình phương tỉ số dải tần của LC) → `d` **đúng**.\n\n**Lưu ý giáo trình:** Phương án `c` có lỗi in lặp từ `\"các các phần tử RC\"`"
  },
  {
    "id": "7.4",
    "chapter": 7,
    "stem": "Hình dưới đây là các mạch dao động RC kiểu dịch pha. Cho biết chú giải nào dưới đây là **sai**?",
    "correct": "Hình 3: Có BJT2 làm tải sẽ ảnh hưởng đến tần số dao động",
    "distractors": [
      "Hình 1: Dao động dịch pha dùng khuếch đại thuật toán (OA)",
      "Hình 2: Dao động dịch pha dùng tranzito trường (FET)",
      "Hình 3: Dao động dịch pha dùng tranzito lưỡng cực (BJT)"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Dao động dịch pha dùng khuếch đại thuật toán (OA)",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Dao động dịch pha dùng tranzito trường (FET)",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Dao động dịch pha dùng tranzito lưỡng cực (BJT)",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Có BJT2 làm tải sẽ ảnh hưởng đến tần số dao động",
        "isCorrect": true
      }
    ],
    "explanation": "- `a`, `b`, `c` nhận diện đúng loại linh kiện tích cực trong `Hình 1` (OA), `Hình 2` (FET) và `Hình 3` (BJT) → đều **đúng**.\n  - Ở `Hình 3`, `BJT2` mắc theo sơ đồ **cực góp chung (CC — tầng lặp emitơ)** làm tầng đệm ra. Trở kháng vào của tầng CC rất lớn ($Z_{vào} \\approx R_{B1}\\parallel R_{B2}\\parallel \\beta R_{E2}$), cách ly tải ngoài khỏi cực góp của `BJT1` và khâu dịch pha RC, nhờ đó tải **không** làm thay đổi tần số dao động $f_0$. Phát biểu `d` nói `BJT2` làm ảnh hưởng đến tần số dao động là **sai**.",
    "images": [
      "diagrams/fig_7_4_1.webp",
      "diagrams/fig_7_4_23.webp"
    ]
  },
  {
    "id": "7.5",
    "chapter": 7,
    "stem": "Hình dưới đây là các mạch dao động RC kiểu dịch pha. Cho biết chú giải nào dưới đây là **sai**?",
    "correct": "Điều kiện dao động của mạch hình 1 là $|K_u| = \\frac{R_F}{R_1} < 29$",
    "distractors": [
      "Hình 1: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{6}RC}$",
      "Hình 2: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{6}RC}$",
      "Hình 3: Tần số dao động $f_0 = \\frac{1}{2\\pi RC}\\frac{1}{\\sqrt{6 + 4\\frac{R_C}{R}}}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{6}RC}$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{6}RC}$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Tần số dao động $f_0 = \\frac{1}{2\\pi RC}\\frac{1}{\\sqrt{6 + 4\\frac{R_C}{R}}}$",
        "isCorrect": false
      },
      {
        "text": "Điều kiện dao động của mạch hình 1 là $|K_u| = \\frac{R_F}{R_1} < 29$",
        "isCorrect": true
      }
    ],
    "explanation": "- Xét mạng hồi tiếp 3 mắt $C\\text{–}R$ thông cao không tải (`Hình 1`, `Hình 2` với $Z_v \\gg R$): viết phương trình nút cho 3 mắt $CR$ với biến $x = \\dfrac{1}{\\omega R C}$ cho hàm truyền đạt:\n    $$\\beta(j\\omega) = \\frac{1}{(1 - 5x^2) - j(6x - x^3)}$$\n  - Điều kiện cân bằng pha (đảo pha $180^\\circ$ vì tầng khuếch đại đảo $180^\\circ$): phần ảo bằng $0$ và phần thực âm:\n    $$6x - x^3 = 0 \\Rightarrow x = \\sqrt{6} \\Rightarrow \\omega_0 = \\frac{1}{\\sqrt{6}\\,RC} \\Rightarrow f_0 = \\frac{1}{2\\pi\\sqrt{6}\\,RC}$$\n    Thay $x^2 = 6$ vào phần thực: $\\beta(\\omega_0) = \\dfrac{1}{1 - 5\\cdot 6} = -\\dfrac{1}{29}$. Vậy `a` và `b` **đúng**.\n  - Ở `Hình 3`, do điện trở ra $R_C$ của tầng EC mắc nối tiếp với mắt $CR$ đầu tiên (trong khi trở kháng vào nhỏ của BJT được gộp vào $R'$), phương trình phần ảo cho $\\omega_0 = \\dfrac{1}{RC\\sqrt{6 + 4\\frac{R_C}{R}}} \\Rightarrow f_0 = \\dfrac{1}{2\\pi RC\\sqrt{6 + 4\\frac{R_C}{R}}}$ → `c` **đúng**.\n  - Điều kiện cân bằng biên độ của `Hình 1`: $|\\beta K_u| \\ge 1 \\Rightarrow |K_u| = \\dfrac{R_F}{R_1} \\ge 29$ (hoặc $> 29$ khi tự kích). Phương án `d` viết `< 29` là **sai**.",
    "images": [
      "diagrams/fig_7_5_1.webp",
      "diagrams/fig_7_5_23.webp"
    ]
  },
  {
    "id": "7.6",
    "chapter": 7,
    "stem": "Hình 1 là mạch cơ bản của dao động cầu Viên dùng OA và hình 2 là mạch dao động cầu Viên dùng điôt hoạt động trong vùng phi tuyến để tự động thay đổi hệ số khuếch đại. Chú giải nào dưới đây là **sai**?",
    "correct": "Dao động cầu Viên không phải là mạch dao động kiểu dịch pha",
    "distractors": [
      "Tần số dao động của mạch $f_0 = \\frac{1}{2\\pi\\sqrt{R_1 R_2 C_1 C_2}}$",
      "Bộ khuếch đại không đảo OA2 mắc song song với $R_1 C_1$ hầu như không ảnh hưởng đến mạch hồi tiếp vì có trở kháng vào lớn",
      "Cách mắc OA2 song song với $R_1 C_1$ để lấy tín hiệu ra của mạch dao động có ưu điểm làm giảm méo do tác dụng lọc của $R_1 C_1$"
    ],
    "orderedOptions": [
      {
        "text": "Tần số dao động của mạch $f_0 = \\frac{1}{2\\pi\\sqrt{R_1 R_2 C_1 C_2}}$",
        "isCorrect": false
      },
      {
        "text": "Dao động cầu Viên không phải là mạch dao động kiểu dịch pha",
        "isCorrect": true
      },
      {
        "text": "Bộ khuếch đại không đảo OA2 mắc song song với $R_1 C_1$ hầu như không ảnh hưởng đến mạch hồi tiếp vì có trở kháng vào lớn",
        "isCorrect": false
      },
      {
        "text": "Cách mắc OA2 song song với $R_1 C_1$ để lấy tín hiệu ra của mạch dao động có ưu điểm làm giảm méo do tác dụng lọc của $R_1 C_1$",
        "isCorrect": false
      }
    ],
    "explanation": "- Tần số cân bằng pha $0^\\circ$ của cầu Viên:\n    $$f_0 = \\frac{1}{2\\pi\\sqrt{R_1 R_2 C_1 C_2}} \\quad (\\text{`a` đúng})$$\n  - Tầng khuếch đại không đảo `OA2` có trở kháng vào rất lớn, nối qua $R_4$ song song với $R_1 \\parallel C_1$ nên hầu như không làm lệch tần số và độ suy giảm của cầu hồi tiếp → `c` **đúng**.\n  - Lấy tín hiệu ra tại nút $R_1 \\parallel C_1$ qua `OA2` thay vì trực tiếp tại đầu ra `OA1` (nơi bị cặp điôt $D_1, D_2$ xén phi tuyến) giúp tận dụng tác dụng lọc thông dải / thông thấp của nhánh $R_1 \\parallel C_1$ ($C_1$ thoát các hài bậc cao xuống đất), giảm đáng kể độ méo sóng sin → `d` **đúng**.\n  - Theo Tóm tắt lý thuyết mục 7 (tr. 134), sách giáo khoa xếp cầu Viên vào nhóm cải tiến các sơ đồ tạo dao động hình sin dùng các khâu dịch pha RC (nhánh sớm pha $R_1 \\parallel C_1$ kết hợp nhánh trễ pha $R_2\\text{–}C_2$ tạo dịch pha tổng bằng $0^\\circ$ tại $f_0$). Do đó, phủ định `\"không phải là mạch dao động kiểu dịch pha\"` ở `b` là phát biểu **sai** theo quan điểm của sách.",
    "image": "diagrams/fig_7_6.webp"
  },
  {
    "id": "7.7",
    "chapter": 7,
    "stem": "Hình 1 là mạch cơ bản của dao động cầu Viên dùng OA và hình 2 là mạch dao động cầu Viên dùng JFET trong mạch hồi tiếp âm như một điện trở thay đổi để tự động thay đổi hệ số khuếch đại. Chú giải nào dưới đây là **sai**?",
    "correct": "Khi mới dao động JFET chưa được phân cực nên hệ số khuếch đại của mạch nhỏ nhất",
    "distractors": [
      "Chiết áp $R_3$ trong sơ đồ hình 2 dùng để điều chỉnh độ biến dạng của tín hiệu ra",
      "Mạch $D_2$, $D_1$ và $C_3$ là mạch chỉnh lưu nửa chu kỳ âm làm nhiệm vụ phân cực cho FET",
      "Khi mới dao động JFET chưa được phân cực nên hệ số khuếch đại của mạch lớn nhất"
    ],
    "orderedOptions": [
      {
        "text": "Chiết áp $R_3$ trong sơ đồ hình 2 dùng để điều chỉnh độ biến dạng của tín hiệu ra",
        "isCorrect": false
      },
      {
        "text": "Mạch $D_2$, $D_1$ và $C_3$ là mạch chỉnh lưu nửa chu kỳ âm làm nhiệm vụ phân cực cho FET",
        "isCorrect": false
      },
      {
        "text": "Khi mới dao động JFET chưa được phân cực nên hệ số khuếch đại của mạch nhỏ nhất",
        "isCorrect": true
      },
      {
        "text": "Khi mới dao động JFET chưa được phân cực nên hệ số khuếch đại của mạch lớn nhất",
        "isCorrect": false
      }
    ],
    "explanation": "- `a` đúng: điều chỉnh chiết áp $R_3$ đặt điểm làm việc ban đầu cho độ khuếch đại vòng kín, từ đó kiểm soát mức quá độ/độ méo của tín hiệu ra.\n  - `b` đúng theo chức năng thiết kế: $D_2, D_1, C_3$ chỉnh lưu nửa chu kỳ âm để tạo điện áp âm $V_{GS} < 0$ phân cực khóa dần cho JFET kênh N khi biên độ tăng.\n  - Khi mới bắt đầu dao động ($u_0$ rất nhỏ), $C_3$ chưa tích điện nên $V_{GS} \\approx 0\\text{ V}$. JFET kênh N chưa bị thắt kênh nên điện trở kênh $R_{DS}$ đạt giá trị **nhỏ nhất** ($R_{DS(\\text{on})}$). Vì JFET mắc rẽ phần dưới chiết áp $R_3$ xuống đất trong mạch hồi tiếp âm, tổng trở nhánh hồi tiếp âm xuống đất nhỏ nhất làm hệ số khuếch đại không đảo $K_u = 1 + \\dfrac{R_F}{R_{\\text{dưới}}}$ đạt giá trị **lớn nhất** ($K_u > 3$) để đảm bảo tự kích dao động → `d` **đúng**, suy ra `c` (nói hệ số khuếch đại *nhỏ nhất*) là **sai**.\n\n**Lưu ý giáo trình:** Trên hình vẽ `Hình 2`, điôt $D_1$ được vẽ mũi tên quay xuống (anôt nối với anôt của Zener $D_2$, catôt $D_2$ hướng về $u_0$), nếu đấu đúng như hình thì hai điôt đấu ngược chiều nhau và không thể dẫn nửa chu kỳ âm; về mặt nguyên lý đúng phải quay ngược chiều $D_1$ (hướng lên) hoặc $D_2$ để chỉnh lưu nửa chu kỳ âm đúng như mô tả ở phương án `b`",
    "images": [
      "diagrams/fig_7_wien_h1.webp",
      "diagrams/fig_7_7_h2.webp"
    ]
  },
  {
    "id": "7.8",
    "chapter": 7,
    "stem": "Hình 1 là mạch cơ bản của dao động cầu Viên dùng OA và hình 2 là một mạch dao động cầu Viên thực tế. Chú giải nào dưới đây cho mạch dao động hình 2 là **sai**?",
    "correct": "Chiết áp $R_3$ chủ yếu dùng để điều chỉnh biên độ của tín hiệu ra",
    "distractors": [
      "Mạch thay đổi tần số dao động dùng biến trở đôi",
      "Chiết áp $R_3$ dùng để điều chỉnh độ biến dạng của tín hiệu ra",
      "Nhược điểm của phương pháp điều chỉnh tần số bằng biến trở đôi là khó đồng nhất"
    ],
    "orderedOptions": [
      {
        "text": "Mạch thay đổi tần số dao động dùng biến trở đôi",
        "isCorrect": false
      },
      {
        "text": "Chiết áp $R_3$ dùng để điều chỉnh độ biến dạng của tín hiệu ra",
        "isCorrect": false
      },
      {
        "text": "Nhược điểm của phương pháp điều chỉnh tần số bằng biến trở đôi là khó đồng nhất",
        "isCorrect": false
      },
      {
        "text": "Chiết áp $R_3$ chủ yếu dùng để điều chỉnh biên độ của tín hiệu ra",
        "isCorrect": true
      }
    ],
    "explanation": "- Hai biến trở $R_p$ ghép đôi dùng để chỉnh đồng thời điện trở hai nhánh cầu nhằm thay đổi tần số dao động $f_0$ → `a` **đúng**.\n  - Nhược điểm kinh điển của biến trở đôi là sai số đồng bộ giữa hai tầng trượt (khó đồng nhất hoàn toàn $R_{p1} = R_{p2}$ trên toàn dải chỉnh), làm lệch hệ số truyền đạt cầu $\\beta \\ne 1/3$ → `c` **đúng**.\n  - Biên độ ra $u_0$ chủ yếu bị ghim bởi điện áp thông của cặp điôt song song ngược chiều $D_1, D_2$ mắc song song với $R_{F1}$ ($\\approx \\pm 0{,}6\\text{–}0{,}7\\text{ V}$ trên $R_{F1}$). Việc chỉnh chiết áp $R_3$ làm thay đổi độ khuếch đại tín hiệu nhỏ $1 + \\dfrac{R_{F1}+R_{F2}}{R_3}$ gần ngưỡng $3$, qua đó quyết định mức độ điôt dẫn cắt ngọn (tức điều chỉnh **độ biến dạng/méo** tín hiệu ra) → `b` **đúng**, và `d` (nói $R_3$ chủ yếu chỉnh biên độ) là **sai**.",
    "images": [
      "diagrams/fig_7_wien_h1.webp",
      "diagrams/fig_7_8_h2.webp"
    ]
  },
  {
    "id": "7.9",
    "chapter": 7,
    "stem": "Hình 1 là mạch cơ bản của dao động cầu Viên dùng OA và hình 2 là một mạch dao động cầu Viên thực tế. Chú giải nào dưới đây cho mạch dao động hình 2 là **sai**?",
    "correct": "Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{R_1 R_2 C_1 C_2}}$",
    "distractors": [
      "Chiết áp $VR1$ điều chỉnh tần số dao động, $VR2$ điều chỉnh biến dạng",
      "Chiết áp $VR3$ điều chỉnh biên độ tín hiệu ra",
      "Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{(R_1 + VR1) R_2 C_1 C_2}}$"
    ],
    "orderedOptions": [
      {
        "text": "Chiết áp $VR1$ điều chỉnh tần số dao động, $VR2$ điều chỉnh biến dạng",
        "isCorrect": false
      },
      {
        "text": "Chiết áp $VR3$ điều chỉnh biên độ tín hiệu ra",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{R_1 R_2 C_1 C_2}}$",
        "isCorrect": true
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{(R_1 + VR1) R_2 C_1 C_2}}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Đầu vào đảo `-` của `OA2` là đất ảo ($u_- = u_+ = 0$), nên tổng trở nối giữa nút `+` của `OA1` và đất gồm $C_1$ song song với $(R_1 + VR1)$. Do đó tần số dao động là:\n    $$f_0 = \\frac{1}{2\\pi\\sqrt{(R_1 + VR1)\\,R_2\\,C_1 C_2}}$$\n    Vậy `d` **đúng**, còn `c` (bỏ quên $VR1$) là **sai**.\n  - `VR1` chỉnh tần số dao động và `VR2` chỉnh độ sâu ghim điôt (chỉnh biến dạng) → `a` **đúng**; `VR3` chỉnh biên độ tín hiệu đưa vào `OA3` → `b` **đúng**.",
    "images": [
      "diagrams/fig_7_wien_h1.webp",
      "diagrams/fig_7_9_h2.webp"
    ]
  },
  {
    "id": "7.10",
    "chapter": 7,
    "stem": "Cho sơ đồ mạch dao động cầu Viên hình dưới đây, biết tần số dao động bằng $f_0 = \\frac{1}{2\\pi C\\sqrt{R_1 R_2}} \\rightarrow \\sqrt{R_1 R_2} = \\frac{1}{2\\pi f_0 C} \\rightarrow R_{2i} = \\frac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$. Cho $R_{F1} = 1\\,\\text{k}\\Omega$; $R_{F2} = 1\\,\\text{k}\\Omega$; $R_1 = 1\\,\\text{k}\\Omega$; $R_3 = (0 \\div 3{,}3)\\,\\text{k}\\Omega$; $C_1 = C_2 = 0{,}1\\,\\mu\\text{F}$. Hãy tính giá trị các điện trở $R_{24}$ ứng với tần số tương ứng ở vị trí chuyển mạch số 4 ($f_0 = 352\\,\\text{Hz}$). Đáp án nào **đúng**?",
    "correct": "$20{,}5\\,\\text{k}\\Omega$",
    "distractors": [
      "$28{,}8\\,\\text{k}\\Omega$",
      "$10{,}4\\,\\text{k}\\Omega$",
      "$36{,}4\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$28{,}8\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$20{,}5\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$10{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$36{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng công thức đề bài cho:\n    $$R_{24} = \\frac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$$\n  - Với $f_0 = 352\\text{ Hz}$, $C = 0{,}1\\times 10^{-6}\\text{ F}$, $R_1 = 1000\\text{ }\\Omega$:\n    - Dùng $\\pi = 3{,}14159265\\dots$:\n      $$2\\pi f_0 C = 2\\pi \\cdot 352 \\cdot 0{,}1\\times 10^{-6} = 2{,}21168\\times 10^{-4}\\text{ S}$$\n      $$R_{24} = \\frac{1}{(2{,}21168\\times 10^{-4})^2 \\cdot 1000} = 20\\,443{,}5\\text{ }\\Omega \\approx 20{,}44\\text{ k}\\Omega$$\n    - Dùng $\\pi = 3{,}14$:\n      $$R_{24} = \\frac{1}{(2 \\cdot 3{,}14 \\cdot 352 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 20\\,464{,}3\\text{ }\\Omega \\approx 20{,}46\\text{ k}\\Omega$$\n  - Làm tròn theo quy ước đáp án của sách cho **`20,5 kΩ`** → chọn **`b`**.\n\n**Lưu ý giáo trình:** Đáp án sách làm tròn lên thành `20,5 kΩ` (từ `20,44 kΩ` hay `20,46 kΩ`)",
    "image": "diagrams/fig_7_10_13.webp"
  },
  {
    "id": "7.11",
    "chapter": 7,
    "stem": "Cho sơ đồ mạch dao động cầu Viên hình dưới đây, biết tần số dao động bằng $f_0 = \\frac{1}{2\\pi C\\sqrt{R_1 R_2}} \\rightarrow \\sqrt{R_1 R_2} = \\frac{1}{2\\pi f_0 C} \\rightarrow R_{2i} = \\frac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$. Cho $R_{F1} = 1\\,\\text{k}\\Omega$; $R_{F2} = 1\\,\\text{k}\\Omega$; $R_1 = 1\\,\\text{k}\\Omega$; $R_3 = (0 \\div 3{,}3)\\,\\text{k}\\Omega$; $C_1 = C_2 = 0{,}1\\,\\mu\\text{F}$. Hãy tính giá trị các điện trở $R_{27}$ ứng với tần số tương ứng ở vị trí chuyển mạch số 7 ($f_0 = 495\\,\\text{Hz}$). Đáp án nào **đúng**?",
    "correct": "$10{,}4\\,\\text{k}\\Omega$",
    "distractors": [
      "$28{,}8\\,\\text{k}\\Omega$",
      "$20{,}5\\,\\text{k}\\Omega$",
      "$36{,}4\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$28{,}8\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$20{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$10{,}4\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$36{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng $R_{27} = \\dfrac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$ với $f_0 = 495\\text{ Hz}$:\n    - Với $\\pi = 3{,}14159265\\dots$:\n      $$R_{27} = \\frac{1}{(2\\pi \\cdot 495 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 10\\,337{,}8\\text{ }\\Omega \\approx 10{,}34\\text{ k}\\Omega$$\n    - Với $\\pi = 3{,}14$:\n      $$R_{27} = \\frac{1}{(2 \\cdot 3{,}14 \\cdot 495 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 10\\,348{,}3\\text{ }\\Omega \\approx 10{,}35\\text{ k}\\Omega$$\n  - Làm tròn lên theo quy ước của sách cho **`10,4 kΩ`** → chọn **`c`**.\n\n**Lưu ý giáo trình:** Đáp án sách làm tròn lên thành `10,4 kΩ` (từ `10,34 kΩ` hay `10,35 kΩ`)",
    "image": "diagrams/fig_7_10_13.webp"
  },
  {
    "id": "7.12",
    "chapter": 7,
    "stem": "Cho sơ đồ mạch dao động cầu Viên hình dưới đây, biết tần số dao động bằng $f_0 = \\frac{1}{2\\pi C\\sqrt{R_1 R_2}} \\rightarrow \\sqrt{R_1 R_2} = \\frac{1}{2\\pi f_0 C} \\rightarrow R_{2i} = \\frac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$. Cho $R_{F1} = 1\\,\\text{k}\\Omega$; $R_{F2} = 1\\,\\text{k}\\Omega$; $R_1 = 1\\,\\text{k}\\Omega$; $R_3 = (0 \\div 3{,}3)\\,\\text{k}\\Omega$; $C_1 = C_2 = 0{,}1\\,\\mu\\text{F}$. Hãy tính giá trị các điện trở $R_{21}$ ứng với tần số tương ứng ở vị trí chuyển mạch số 1 ($f_0 = 264\\,\\text{Hz}$). Đáp án nào **đúng**?",
    "correct": "$36{,}4\\,\\text{k}\\Omega$",
    "distractors": [
      "$28{,}8\\,\\text{k}\\Omega$",
      "$20{,}5\\,\\text{k}\\Omega$",
      "$10{,}4\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$28{,}8\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$20{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$10{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$36{,}4\\,\\text{k}\\Omega$",
        "isCorrect": true
      }
    ],
    "explanation": "- Áp dụng $R_{21} = \\dfrac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$ với $f_0 = 264\\text{ Hz}$:\n    - Với $\\pi = 3{,}14159265\\dots$:\n      $$R_{21} = \\frac{1}{(2\\pi \\cdot 264 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 36\\,344{,}0\\text{ }\\Omega \\approx 36{,}34\\text{ k}\\Omega$$\n    - Với $\\pi = 3{,}14$:\n      $$R_{21} = \\frac{1}{(2 \\cdot 3{,}14 \\cdot 264 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 36\\,380{,}9\\text{ }\\Omega \\approx 36{,}38\\text{ k}\\Omega$$\n  - Làm tròn theo quy ước đáp án của sách cho **`36,4 kΩ`** → chọn **`d`**.\n\n**Lưu ý giáo trình:** Đáp án sách làm tròn lên thành `36,4 kΩ` (từ `36,34 kΩ` hay `36,38 kΩ`)",
    "image": "diagrams/fig_7_10_13.webp"
  },
  {
    "id": "7.13",
    "chapter": 7,
    "stem": "Cho sơ đồ mạch dao động cầu Viên hình dưới đây, biết tần số dao động bằng $f_0 = \\frac{1}{2\\pi C\\sqrt{R_1 R_2}} \\rightarrow \\sqrt{R_1 R_2} = \\frac{1}{2\\pi f_0 C} \\rightarrow R_{2i} = \\frac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$. Cho $R_{F1} = 1\\,\\text{k}\\Omega$; $R_{F2} = 1\\,\\text{k}\\Omega$; $R_1 = 1\\,\\text{k}\\Omega$; $R_3 = (0 \\div 3{,}3)\\,\\text{k}\\Omega$; $C_1 = C_2 = 0{,}1\\,\\mu\\text{F}$. Hãy tính giá trị các điện trở $R_{22}$ ứng với tần số tương ứng ở vị trí chuyển mạch số 2 ($f_0 = 297\\,\\text{Hz}$). Đáp án nào **đúng**?",
    "correct": "$28{,}8\\,\\text{k}\\Omega$",
    "distractors": [
      "$20{,}5\\,\\text{k}\\Omega$",
      "$10{,}4\\,\\text{k}\\Omega$",
      "$36{,}4\\,\\text{k}\\Omega$"
    ],
    "orderedOptions": [
      {
        "text": "$28{,}8\\,\\text{k}\\Omega$",
        "isCorrect": true
      },
      {
        "text": "$20{,}5\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$10{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      },
      {
        "text": "$36{,}4\\,\\text{k}\\Omega$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng $R_{22} = \\dfrac{1}{(2\\pi f_0 C)^2 \\cdot R_1}$ với $f_0 = 297\\text{ Hz}$:\n    - Với $\\pi = 3{,}14159265\\dots$:\n      $$R_{22} = \\frac{1}{(2\\pi \\cdot 297 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 28\\,716{,}2\\text{ }\\Omega \\approx 28{,}72\\text{ k}\\Omega$$\n    - Với $\\pi = 3{,}14$:\n      $$R_{22} = \\frac{1}{(2 \\cdot 3{,}14 \\cdot 297 \\cdot 0{,}1\\times 10^{-6})^2 \\cdot 1000} = 28\\,745{,}4\\text{ }\\Omega \\approx 28{,}75\\text{ k}\\Omega$$\n  - Làm tròn lên theo quy ước của sách cho **`28,8 kΩ`** → chọn **`a`**.\n\n**Lưu ý giáo trình:** Đáp án sách làm tròn lên thành `28,8 kΩ` (từ `28,72 kΩ` hay `28,75 kΩ`)",
    "image": "diagrams/fig_7_10_13.webp"
  },
  {
    "id": "7.14",
    "chapter": 7,
    "stem": "Tính tần số dao động lớn nhất và nhỏ nhất của mạch dao động sau. Cho $R_{F1} = 1\\,\\text{k}\\Omega$; $R_{F2} = 2\\,\\text{k}\\Omega$; $R_1 = R_2 = 1{,}6\\,\\text{k}\\Omega$; $R_3 = (0 \\div 3{,}3)\\,\\text{k}\\Omega$; $C_1 = C_2 = 0{,}1\\,\\mu\\text{F}$; $R_P = (0 \\div 14{,}4)\\,\\text{k}\\Omega$. Đáp án nào **đúng**?",
    "correct": "$f_{o\\max} = 995{,}2\\,\\text{Hz}$; $f_{o\\min} = 99{,}52\\,\\text{Hz}$.",
    "distractors": [
      "$f_{o\\max} = 995{,}2\\,\\text{Hz}$; $f_{o\\min} = 9{,}952\\,\\text{Hz}$.",
      "$f_{o\\max} = 99{,}52\\,\\text{Hz}$; $f_{o\\min} = 9{,}952\\,\\text{Hz}$.",
      "$f_{o\\max} = 795{,}2\\,\\text{Hz}$; $f_{o\\min} = 99{,}52\\,\\text{Hz}$."
    ],
    "orderedOptions": [
      {
        "text": "$f_{o\\max} = 995{,}2\\,\\text{Hz}$; $f_{o\\min} = 9{,}952\\,\\text{Hz}$.",
        "isCorrect": false
      },
      {
        "text": "$f_{o\\max} = 99{,}52\\,\\text{Hz}$; $f_{o\\min} = 9{,}952\\,\\text{Hz}$.",
        "isCorrect": false
      },
      {
        "text": "$f_{o\\max} = 795{,}2\\,\\text{Hz}$; $f_{o\\min} = 99{,}52\\,\\text{Hz}$.",
        "isCorrect": false
      },
      {
        "text": "$f_{o\\max} = 995{,}2\\,\\text{Hz}$; $f_{o\\min} = 99{,}52\\,\\text{Hz}$.",
        "isCorrect": true
      }
    ],
    "explanation": "- Hai nhánh RC có điện trở tương đương bằng nhau: $R_{\\text{tđ}} = R_1 + R_P = R_2 + R_P$, điện dung $C = 0{,}1\\text{ }\\mu\\text{F}$, nên:\n    $$f_0 = \\frac{1}{2\\pi (R_1 + R_P) C}$$\n  - Khi $R_P = 0$: $R_{\\text{tđ},\\min} = 1{,}6\\text{ k}\\Omega$:\n    - Với $\\pi = 3{,}14$: $f_{o\\max} = \\dfrac{1}{2 \\cdot 3{,}14 \\cdot 1600 \\cdot 0{,}1\\times 10^{-6}} = 995{,}22\\text{ Hz} \\approx \\mathbf{995{,}2\\text{ Hz}}$.\n    - Với $\\pi$ chính xác: $f_{o\\max} = 994{,}72\\text{ Hz}$.\n  - Khi $R_P = 14{,}4\\text{ k}\\Omega$: $R_{\\text{tđ},\\max} = 1{,}6 + 14{,}4 = 16\\text{ k}\\Omega$:\n    - Với $\\pi = 3{,}14$: $f_{o\\min} = \\dfrac{1}{2 \\cdot 3{,}14 \\cdot 16000 \\cdot 0{,}1\\times 10^{-6}} = 99{,}522\\text{ Hz} \\approx \\mathbf{99{,}52\\text{ Hz}}$.\n    - Với $\\pi$ chính xác: $f_{o\\min} = 99{,}472\\text{ Hz}$.\n  - Đối chiếu các phương án, **`d`** trùng khớp hoàn toàn với kết quả dùng $\\pi = 3{,}14$.",
    "image": "diagrams/fig_7_14.webp"
  },
  {
    "id": "7.15",
    "chapter": 7,
    "stem": "Tính tần số dao động lớn nhất và nhỏ nhất của mạch dao động sau. Cho $R_1 = 4{,}7\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R_3 = 22\\,\\text{k}\\Omega$; $R_4 = 10\\,\\text{k}\\Omega$; $R_5 = 10\\,\\text{k}\\Omega$; $R_6 = 10\\,\\text{k}\\Omega$; $R_7 = 5{,}6\\,\\text{k}\\Omega$; $R_8 = 470\\,\\Omega$; $R_9 = 47\\,\\text{k}\\Omega$; $R_{10} = 68\\,\\text{k}\\Omega$; $R_{11} = 33\\,\\text{k}\\Omega$; $C_1 = 0{,}05\\,\\mu\\text{F}$; $C_2 = 0{,}05\\,\\mu\\text{F}$; $VR1 = (0 \\div 20)\\,\\text{k}\\Omega$; $f_0 = \\frac{1}{2\\pi C\\sqrt{(R_1 + VR1)R_2}}$. Đáp án nào **đúng**?",
    "correct": "$f_{o\\max} = 464{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$.",
    "distractors": [
      "$f_{o\\max} = 564{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$.",
      "$f_{o\\max} = 464{,}5\\,\\text{Hz}$; $f_{o\\min} = 222{,}64\\,\\text{Hz}$.",
      "$f_{o\\max} = 264{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$."
    ],
    "orderedOptions": [
      {
        "text": "$f_{o\\max} = 464{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$.",
        "isCorrect": true
      },
      {
        "text": "$f_{o\\max} = 564{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$.",
        "isCorrect": false
      },
      {
        "text": "$f_{o\\max} = 464{,}5\\,\\text{Hz}$; $f_{o\\min} = 222{,}64\\,\\text{Hz}$.",
        "isCorrect": false
      },
      {
        "text": "$f_{o\\max} = 264{,}5\\,\\text{Hz}$; $f_{o\\min} = 202{,}64\\,\\text{Hz}$.",
        "isCorrect": false
      }
    ],
    "explanation": "- Khi $VR1 = 0\\text{ k}\\Omega$ ($R_1 + VR1 = 4{,}7\\text{ k}\\Omega$):\n    - Với $\\pi = 3{,}14$:\n      $$f_{o\\max} = \\frac{1}{2 \\cdot 3{,}14 \\cdot 0{,}05\\times 10^{-6} \\sqrt{4700 \\cdot 10000}} = 464{,}535\\text{ Hz} \\approx \\mathbf{464{,}5\\text{ Hz}}$$\n    - Với $\\pi$ chính xác: $f_{o\\max} = 464{,}300\\text{ Hz}$.\n  - Khi $VR1 = 20\\text{ k}\\Omega$ ($R_1 + VR1 = 24{,}7\\text{ k}\\Omega$):\n    - Với $\\pi = 3{,}14$:\n      $$f_{o\\min} = \\frac{1}{2 \\cdot 3{,}14 \\cdot 0{,}05\\times 10^{-6} \\sqrt{24700 \\cdot 10000}} = 202{,}638\\text{ Hz} \\approx \\mathbf{202{,}64\\text{ Hz}}$$\n    - Với $\\pi$ chính xác: $f_{o\\min} = 202{,}535\\text{ Hz}$.\n  - Chọn **`a`**.",
    "image": "diagrams/fig_7_15.webp"
  },
  {
    "id": "7.16",
    "chapter": 7,
    "stem": "Các hình sau là sơ đồ nguyên lý một số mạch dao động tạo sóng sin tần số cao. Chú thích nào dưới đây là **sai**?",
    "correct": "Hình 4: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
    "distractors": [
      "Hình 1: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
      "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại BC",
      "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại BC",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 4: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
        "isCorrect": true
      }
    ],
    "explanation": "- `Hình 1`: Cuộn cảm trích điểm + tầng EC $\\Rightarrow$ Hartley EC → `a` **đúng**.\n  - `Hình 2`: Cuộn cảm trích điểm + tầng BC $\\Rightarrow$ Hartley BC → `b` **đúng**.\n  - `Hình 3`: Cặp tụ phân áp + tầng EC $\\Rightarrow$ Colpitts EC → `c` **đúng**.\n  - `Hình 4`: Cặp tụ phân áp + bazơ nối đất xoay chiều qua $C_3$, hồi tiếp vào emitơ ($0^\\circ$) $\\Rightarrow$ **Colpitts BC**, không phải tầng EC → `d` **sai**.",
    "images": [
      "diagrams/fig_7_lc_hartley_ec_h1.webp",
      "diagrams/fig_7_lc_hartley_bc_h2.webp",
      "diagrams/fig_7_lc_colpitts_ec_h3.webp",
      "diagrams/fig_7_lc_colpitts_bc_h4.webp"
    ]
  },
  {
    "id": "7.17",
    "chapter": 7,
    "stem": "Các hình sau là sơ đồ nguyên lý một số mạch dao động tạo sóng sin tần số cao. Chú thích nào dưới đây là **sai**?",
    "correct": "Hình 2: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC",
    "distractors": [
      "Hình 1: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
      "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
      "Hình 4: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC",
        "isCorrect": true
      },
      {
        "text": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 4: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` là Hartley EC (`a` đúng); `Hình 3` là Colpitts EC (`c` đúng); `Hình 4` là Meissner BC (`d` đúng).\n  - `Hình 2` có emitơ nối tụ thoát $C_2$ xuống đất xoay chiều (tầng **EC**) và hồi tiếp biến áp về bazơ $\\Rightarrow$ **Meissner EC**, không phải BC → `b` **sai**.",
    "images": [
      "diagrams/fig_7_lc_hartley_ec_h1.webp",
      "diagrams/fig_7_lc_meissner_ec_h2.webp",
      "diagrams/fig_7_lc_colpitts_ec_h3.webp",
      "diagrams/fig_7_lc_meissner_bc_h4.webp"
    ]
  },
  {
    "id": "7.18",
    "chapter": 7,
    "stem": "Các hình sau là sơ đồ nguyên lý một số mạch dao động tạo sóng sin tần số cao. Chú thích nào dưới đây là **sai**?",
    "correct": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại BC",
    "distractors": [
      "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại EC",
      "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
      "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại EC",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại BC",
        "isCorrect": true
      }
    ],
    "explanation": "- `Hình 1` là Meissner EC (`a` đúng); `Hình 2` là Hartley EC (`b` đúng).\n  - `Hình 3` dùng tầng khuếch đại **EC** (có $C_E$ thoát xoay chiều ở emitơ, góc pha $180^\\circ$ trên $T$) → `c` **đúng**, suy ra `d` (nói tầng **BC**) là **sai**.",
    "images": [
      "diagrams/fig_7_lc_meissner_ec_h1.webp",
      "diagrams/fig_7_lc_hartley_ec_h2.webp",
      "diagrams/fig_7_lc_colpitts_ec_h3.webp"
    ]
  },
  {
    "id": "7.19",
    "chapter": 7,
    "stem": "Các hình sau là sơ đồ nguyên lý một số mạch dao động tạo sóng sin tần số cao. Chú thích nào dưới đây là **sai**?",
    "correct": "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại EC",
    "distractors": [
      "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC",
      "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại BC",
      "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại BC"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại BC",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch dao động ba điểm điện cảm (dao động Hartley) dùng tầng khuếch đại BC",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch dao động ba điểm điện dung (dao động Colpitts) dùng tầng khuếch đại BC",
        "isCorrect": false
      },
      {
        "text": "Hình 1: Mạch dao động ghép hồi tiếp bằng biến áp (dao động Meisner) dùng khuếch đại EC",
        "isCorrect": true
      }
    ],
    "explanation": "- Trong `Hình 1`, cực bazơ được thoát xoay chiều xuống `0V` qua $C_3$, tín hiệu vào/hồi tiếp đưa tới emitơ và lấy ra ở cực góp (dịch pha $0^\\circ$ qua BJT) $\\Rightarrow$ tầng khuếch đại **BC** (Meissner BC). Vì vậy `a`, `b`, `c` đều **đúng**, còn `d` (ghi dùng khuếch đại **EC**) là **sai**.",
    "images": [
      "diagrams/fig_7_lc_meissner_bc_h1.webp",
      "diagrams/fig_7_lc_hartley_bc_h2.webp",
      "diagrams/fig_7_lc_colpitts_bc_h3.webp"
    ]
  },
  {
    "id": "7.20",
    "chapter": 7,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Hồi tiếp thực hiện trong mạch tạo dao động là hồi tiếp âm, tín hiệu xuất hiện ở lối vào và tín hiệu hồi tiếp đưa về phải ngược pha",
    "distractors": [
      "Mỗi bộ tạo dao động luôn bao gồm một bộ khuếch đại và một mạch hồi tiếp giữa lối ra và lối vào của bộ khuếch đại",
      "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
      "Hồi tiếp thực hiện trong mạch tạo dao động là hồi tiếp dương, tín hiệu xuất hiện ở lối vào và tín hiệu hồi tiếp đưa về phải cùng pha"
    ],
    "orderedOptions": [
      {
        "text": "Mỗi bộ tạo dao động luôn bao gồm một bộ khuếch đại và một mạch hồi tiếp giữa lối ra và lối vào của bộ khuếch đại",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp thực hiện trong mạch tạo dao động là hồi tiếp âm, tín hiệu xuất hiện ở lối vào và tín hiệu hồi tiếp đưa về phải ngược pha",
        "isCorrect": true
      },
      {
        "text": "Mạch tạo dao động cũng là một mạch khuếch đại, nhưng là mạch khuếch đại tự điều khiển bằng hồi tiếp dương từ đầu ra về đầu vào.",
        "isCorrect": false
      },
      {
        "text": "Hồi tiếp thực hiện trong mạch tạo dao động là hồi tiếp dương, tín hiệu xuất hiện ở lối vào và tín hiệu hồi tiếp đưa về phải cùng pha",
        "isCorrect": false
      }
    ],
    "explanation": "- Mạch dao động luôn gồm bộ khuếch đại và mạch hồi tiếp từ lối ra về lối vào (`a` **đúng**), là bộ khuếch đại tự điều khiển bằng hồi tiếp dương (`c` **đúng**).\n  - Để tự kích dao động, hồi tiếp bắt buộc phải là **hồi tiếp dương** (tín hiệu hồi tiếp đưa về **cùng pha** với tín hiệu tại lối vào, tổng dịch pha vòng bằng $2k\\pi$) → `d` **đúng**, còn `b` (nói *hồi tiếp âm, ngược pha*) là **sai**."
  },
  {
    "id": "7.21",
    "chapter": 7,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Điều kiện cân bằng về pha khi có mạch hồi tiếp âm",
    "distractors": [
      "Để dao động được thì mạch phải đạt được hai điều kiện cân bằng về biên độ và về pha",
      "Điều kiện cân bằng về pha khi có mạch hồi tiếp cùng dấu (hồi tiếp dương)",
      "Điều kiện cân bằng về biên độ khi lượng khuếch đại làm lớn lên luôn đủ vượt trội lượng bị suy giảm của tín hiệu khi qua mạch hồi tiếp để nuôi dưỡng dao động lúc biên độ còn bé và đủ cân bằng để duy trì dao động lúc biên độ đã đủ lớn"
    ],
    "orderedOptions": [
      {
        "text": "Để dao động được thì mạch phải đạt được hai điều kiện cân bằng về biên độ và về pha",
        "isCorrect": false
      },
      {
        "text": "Điều kiện cân bằng về pha khi có mạch hồi tiếp cùng dấu (hồi tiếp dương)",
        "isCorrect": false
      },
      {
        "text": "Điều kiện cân bằng về biên độ khi lượng khuếch đại làm lớn lên luôn đủ vượt trội lượng bị suy giảm của tín hiệu khi qua mạch hồi tiếp để nuôi dưỡng dao động lúc biên độ còn bé và đủ cân bằng để duy trì dao động lúc biên độ đã đủ lớn",
        "isCorrect": false
      },
      {
        "text": "Điều kiện cân bằng về pha khi có mạch hồi tiếp âm",
        "isCorrect": true
      }
    ],
    "explanation": "- Điều kiện tự kích gồm hai điều kiện: cân bằng biên độ và cân bằng pha (`a` **đúng**).\n  - Cân bằng biên độ đòi hỏi $|\\beta K| > 1$ lúc mới khởi động và $|\\beta K| = 1$ ở trạng thái xác lập (`c` **đúng**).\n  - Cân bằng pha chỉ đạt được khi mạch có **hồi tiếp cùng dấu (hồi tiếp dương)** ($\\sum \\varphi = 2k\\pi$) → `b` **đúng**, còn `d` (nói *hồi tiếp âm*) là **sai**."
  },
  {
    "id": "7.22",
    "chapter": 7,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Đặc tính của lát thạch anh không phụ thuộc vào mặt cắt của nó",
    "distractors": [
      "Tinh thể thạch anh (quartz crystal) là một loại đá trong thiên nhiên ($\\text{SiO}_2$). Tinh thể thạch anh dùng trong mạch dao động là một lát mỏng được cắt từ tinh thể",
      "Đặc tính của thạch anh là tính áp điện: Khi áp một lực vào hai mặt của lát thạch anh (nén hoặc kéo dãn) sẽ xuất hiện một điện áp xoay chiều giữa hai mặt. Ngược lại, dưới tác dụng của một điện áp xoay chiều, lát thạch anh sẽ rung ở một tần số không đổi và như vậy tạo ra một điện áp xoay chiều có tần số không đổi",
      "Tùy theo mặt cắt mà lát thạch anh có đặc tính khác nhau"
    ],
    "orderedOptions": [
      {
        "text": "Tinh thể thạch anh (quartz crystal) là một loại đá trong thiên nhiên ($\\text{SiO}_2$). Tinh thể thạch anh dùng trong mạch dao động là một lát mỏng được cắt từ tinh thể",
        "isCorrect": false
      },
      {
        "text": "Đặc tính của lát thạch anh không phụ thuộc vào mặt cắt của nó",
        "isCorrect": true
      },
      {
        "text": "Đặc tính của thạch anh là tính áp điện: Khi áp một lực vào hai mặt của lát thạch anh (nén hoặc kéo dãn) sẽ xuất hiện một điện áp xoay chiều giữa hai mặt. Ngược lại, dưới tác dụng của một điện áp xoay chiều, lát thạch anh sẽ rung ở một tần số không đổi và như vậy tạo ra một điện áp xoay chiều có tần số không đổi",
        "isCorrect": false
      },
      {
        "text": "Tùy theo mặt cắt mà lát thạch anh có đặc tính khác nhau",
        "isCorrect": false
      }
    ],
    "explanation": "- Thạch anh dùng trong điện tử là lát mỏng cắt từ tinh thể $\\text{SiO}_2$ thiên nhiên (`a` **đúng**), hoạt động dựa trên hiệu ứng áp điện thuận và nghịch ở tần số cơ học/điện riêng rất ổn định (`c` **đúng**).\n  - Tùy theo góc và mặt phẳng cắt tinh thể (như lát cắt AT, BT, X, Y...), đặc tính cơ–điện, dải tần số và hệ số nhiệt của thạch anh khác nhau rõ rệt (`d` **đúng**). Do đó `b` (*không phụ thuộc vào mặt cắt*) là **sai**."
  },
  {
    "id": "7.23",
    "chapter": 7,
    "stem": "Hình a và b sau là ký hiệu và sơ đồ tương đương của thạch anh, trong đó ký hiệu: $R_S$ là điện trở biểu thị mức độ tiêu hao năng lượng có giá trị từ vài Ôm đến vài trăm Ôm; $L_S$ là điện cảm; $C_S$ là điện dung của thạch anh; $C_P$ là điện dung hình thành do hai lớp kim loại mạ ở hai mặt thạch anh. Phát biểu nào dưới đây là **sai**?",
    "correct": "Tần số dao động $f_P < f_S$ vì $C_S > (C_S + C_P) = \\frac{C_S C_P}{C_S + C_P}$",
    "distractors": [
      "Tinh thể thạch anh có thể cộng hưởng ở hai tần số khác nhau",
      "Cộng hưởng nối tiếp ở tần số $f_S$ do $L_S$ và $C_S$ với $f_S = \\frac{1}{2\\pi\\sqrt{L_S C_S}}$; cộng hưởng song song ở tần số $f_P$ do $L_S$, $C_S$ và $C_P$ với $f_P = \\frac{1}{2\\pi\\sqrt{L_S \\frac{C_S C_P}{C_S + C_P}}}$",
      "Tần số dao động $f_P > f_S$ vì $C_S > (C_S + C_P) = \\frac{C_S C_P}{C_S + C_P}$"
    ],
    "orderedOptions": [
      {
        "text": "Tinh thể thạch anh có thể cộng hưởng ở hai tần số khác nhau",
        "isCorrect": false
      },
      {
        "text": "Cộng hưởng nối tiếp ở tần số $f_S$ do $L_S$ và $C_S$ với $f_S = \\frac{1}{2\\pi\\sqrt{L_S C_S}}$; cộng hưởng song song ở tần số $f_P$ do $L_S$, $C_S$ và $C_P$ với $f_P = \\frac{1}{2\\pi\\sqrt{L_S \\frac{C_S C_P}{C_S + C_P}}}$",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_P > f_S$ vì $C_S > (C_S + C_P) = \\frac{C_S C_P}{C_S + C_P}$",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_P < f_S$ vì $C_S > (C_S + C_P) = \\frac{C_S C_P}{C_S + C_P}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Tinh thể thạch anh có 2 tần số cộng hưởng (`a` **đúng**):\n    - Cộng hưởng nối tiếp (nhánh $L_S, C_S$):\n      $$f_S = \\frac{1}{2\\pi\\sqrt{L_S C_S}}$$\n    - Cộng hưởng song song ($L_S$ cộng hưởng với $C_S$ nối tiếp $C_P$, khi bỏ qua $R_S$):\n      $$f_P = \\frac{1}{2\\pi\\sqrt{L_S C_{\\text{tđ}}}}, \\quad C_{\\text{tđ}} = \\frac{C_S C_P}{C_S + C_P}$$\n    Nên `b` **đúng**.\n  - Vì điện dung mắc nối tiếp luôn nhỏ hơn từng điện dung thành phần:\n    $$C_{\\text{tđ}} = \\frac{C_S C_P}{C_S + C_P} < C_S \\implies \\sqrt{L_S C_{\\text{tđ}}} < \\sqrt{L_S C_S} \\implies f_P > f_S$$\n    Do đó `c` đúng về chiều bất đẳng thức $f_P > f_S$, còn `d` viết $f_P < f_S$ là **sai**.\n\n**Lưu ý giáo trình:** Cả hai phương án `c` và `d` đều in nhầm ký hiệu `(C_S + C_P) = \\frac{C_S C_P}{C_S + C_P}` (đáng lẽ là điện dung tương đương nối tiếp $C_{tđ} = \\frac{C_S C_P}{C_S + C_P}$). Lỗi in này không ảnh hưởng đến việc phân biệt `c` ($f_P > f_S$) với `d` ($f_P < f_S$)",
    "image": "diagrams/fig_7_23.webp"
  },
  {
    "id": "7.24",
    "chapter": 7,
    "stem": "Phát biểu nào dưới đây là **sai**?",
    "correct": "Có thể dùng thạch anh để thay thế mạch song song $LC$, mạch sẽ dao động ở tần số $f_S$.",
    "distractors": [
      "Có thể dùng thạch anh để thay thế mạch nối tiếp $LC$, mạch sẽ dao động ở tần số $f_S$.",
      "Có thể dùng thạch anh để thay thế mạch song song $LC$, mạch sẽ dao động ở tần số $f_P$.",
      "Do thạch anh có điện cảm $L_S$ lớn, điện dung nối tiếp $C_S$ rất nhỏ nên thạch anh sẽ quyết định tần số dao động của mạch, linh kiện bên ngoài không làm thay đổi nhiều tần số dao động (dưới $1/1000$). Thường người ta chế tạo các thạch anh có tần số dao động từ $100\\,\\text{kHz}$ trở lên. Tần số càng thấp càng khó chế tạo"
    ],
    "orderedOptions": [
      {
        "text": "Có thể dùng thạch anh để thay thế mạch nối tiếp $LC$, mạch sẽ dao động ở tần số $f_S$.",
        "isCorrect": false
      },
      {
        "text": "Có thể dùng thạch anh để thay thế mạch song song $LC$, mạch sẽ dao động ở tần số $f_P$.",
        "isCorrect": false
      },
      {
        "text": "Do thạch anh có điện cảm $L_S$ lớn, điện dung nối tiếp $C_S$ rất nhỏ nên thạch anh sẽ quyết định tần số dao động của mạch, linh kiện bên ngoài không làm thay đổi nhiều tần số dao động (dưới $1/1000$). Thường người ta chế tạo các thạch anh có tần số dao động từ $100\\,\\text{kHz}$ trở lên. Tần số càng thấp càng khó chế tạo",
        "isCorrect": false
      },
      {
        "text": "Có thể dùng thạch anh để thay thế mạch song song $LC$, mạch sẽ dao động ở tần số $f_S$.",
        "isCorrect": true
      }
    ],
    "explanation": "- Tại $f_S$, trở kháng thạch anh nhỏ nhất ($Z \\approx R_S$) nên có thể thay thế khung cộng hưởng nối tiếp $LC$ và dao động ở $f_S$ → `a` **đúng**.\n  - Tại $f_P$, trở kháng thạch anh đạt cực đại (như khung cộng hưởng song song $LC$) nên thay thế khung song song $LC$ và dao động ở lân cận $f_P$ → `b` **đúng**, suy ra `d` (nói thay khung song song mà dao động ở $f_S$) là **sai**.\n  - Do $L_S$ rất lớn và $C_S$ rất nhỏ, hệ số phẩm chất $Q$ cực cao nên tần số chủ yếu do thạch anh quyết định (linh kiện ngoài làm lệch $< 1/1000$); thạch anh thường chế tạo từ $100\\text{ kHz}$ trở lên vì tần số càng thấp lát cắt càng dày/dài, khó chế tạo → `c` **đúng**."
  },
  {
    "id": "7.25",
    "chapter": 7,
    "stem": "Cho các sơ đồ mạch dao động thạch anh sau. Hình 1 là sơ đồ mạch dao động Pierec dùng rất ít linh kiện do sử dụng các tụ điện ký sinh của FET. Hình 2 là mạch dao động Pierec với $C_1$, $C_2$ là các tụ điện mắc bên ngoài. Chú thích nào dưới đây là **sai**?",
    "correct": "Hình 1: Thạch anh được dùng như một mạch cộng hưởng nối tiếp",
    "distractors": [
      "Hình 2: Thạch anh được dùng như một mạch cộng hưởng nối tiếp",
      "Hình 2: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{L_S C_S}}$",
      "Hình 1: Thạch anh được dùng như một mạch cộng hưởng song song"
    ],
    "orderedOptions": [
      {
        "text": "Hình 2: Thạch anh được dùng như một mạch cộng hưởng nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Tần số dao động $f_0 = \\frac{1}{2\\pi\\sqrt{L_S C_S}}$",
        "isCorrect": false
      },
      {
        "text": "Hình 1: Thạch anh được dùng như một mạch cộng hưởng nối tiếp",
        "isCorrect": true
      },
      {
        "text": "Hình 1: Thạch anh được dùng như một mạch cộng hưởng song song",
        "isCorrect": false
      }
    ],
    "explanation": "- Trong `Hình 1` (sơ đồ Pierce cổ điển mắc thạch anh giữa D và G), tầng JFET mắc nguồn chung đảo pha $180^\\circ$. Mạng hồi tiếp kiểu $\\pi$ gồm $C_{ds}$ – `XTAL` – $(C_{gs} \\parallel C_M)$ phải dịch pha thêm $180^\\circ$, đòi hỏi thạch anh đóng vai trò một **điện cảm** trong vùng giữa $f_S$ và $f_P$ (cụ thể theo phân loại của sách là chế độ **cộng hưởng song song** đối với hai đầu tinh thể trong mạch $\\pi$, phản ánh trực tiếp qua cặp đối lập `c` vs `d`).\n  - Do đó `d` (*cộng hưởng song song*) **đúng**, và `c` (*cộng hưởng nối tiếp*) là **sai**.\n\n**Lưu ý giáo trình:** 1. Đề bài in sai chính tả tên mạch `Pierce` thành `Pierec` (2 lần).\n  2. Theo đúng lý thuyết mạch điện chặt chẽ, `Hình 2` cũng là mạch Pierce (cấu trúc Colpitts 3 điểm điện dung với thạch anh thay thế cuộn cảm), nên thực chất thạch anh làm việc ở vùng cảm kháng ngay trên $f_S$ (gần $f_S$, chứ không phải cộng hưởng nối tiếp thuần túy). Tuy nhiên, hai phương án `a` và `b` tạo thành một cặp nhất quán theo quy ước của tác giả sách cho `Hình 2`, còn `c` và `d` đối lập trực tiếp cho `Hình 1`, nên `c` là phương án sai rõ ràng theo thiết kế đề",
    "images": [
      "diagrams/fig_7_25_1.webp",
      "diagrams/fig_7_25_2.webp"
    ]
  },
  {
    "id": "7.26",
    "chapter": 7,
    "stem": "Hình sau là các mạch dao động đa hài dùng khuếch đại thuật toán. Chú giải nào dưới đây là **sai**?",
    "correct": "Hình 1: Mạch dao động đa hài đợi, tần số dao động $f_0 = \\frac{1}{2 R_F C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
    "distractors": [
      "Hình 1: Mạch dao động đa hài tự dao động, tần số dao động $f_0 = \\frac{1}{2 R_F C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
      "Hình 2: Mạch dao động đa hài đối xứng với điện áp ra hạn chế ở mức $u_0 = \\pm\\left[|U_Z| + 0{,}7\\,\\text{V}\\right]$",
      "Hình 3: Mạch dao động đa hài không đối xứng với điện áp ra hạn chế ở mức $u_0 = \\pm\\left[|U_Z| + 0{,}7\\,\\text{V}\\right]$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch dao động đa hài tự dao động, tần số dao động $f_0 = \\frac{1}{2 R_F C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
        "isCorrect": false
      },
      {
        "text": "Hình 1: Mạch dao động đa hài đợi, tần số dao động $f_0 = \\frac{1}{2 R_F C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
        "isCorrect": true
      },
      {
        "text": "Hình 2: Mạch dao động đa hài đối xứng với điện áp ra hạn chế ở mức $u_0 = \\pm\\left[|U_Z| + 0{,}7\\,\\text{V}\\right]$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch dao động đa hài không đối xứng với điện áp ra hạn chế ở mức $u_0 = \\pm\\left[|U_Z| + 0{,}7\\,\\text{V}\\right]$",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` không có đầu vào kích thích ngoài, tụ $C$ tự nạp/phóng giữa hai ngưỡng chuyển mạch $\\pm U_T = \\pm \\beta U_{\\text{bh}}$ với $\\beta = \\dfrac{R_1}{R_1 + R_2}$. Thời gian mỗi nửa chu kỳ là:\n    $$T/2 = R_F C \\ln\\left(\\frac{1 + \\beta}{1 - \\beta}\\right) = R_F C \\ln\\left(1 + \\frac{2R_1}{R_2}\\right) \\implies f_0 = \\frac{1}{2 R_F C \\ln\\left(1 + \\frac{2R_1}{R_2}\\right)}$$\n    Đây là **đa hài tự dao động** (astable) → `a` **đúng**, còn `b` gọi nhầm là **đa hài đợi** (monostable) là **sai**.\n  - `Hình 2` tạo xung vuông đối xứng với biên độ bị ghim bởi một điôt Zener đánh thủng ngược và một điôt dẫn thuận: $u_0 = \\pm(|U_Z| + 0{,}7\\text{ V})$ → `c` **đúng**.\n  - `Hình 3` có hằng số thời gian nạp/phóng khác nhau ($R_F C$ và $R_F' C$) nên tạo đa hài không đối xứng với mức ghim tương tự → `d` **đúng**.",
    "images": [
      "diagrams/fig_7_26_1.webp",
      "diagrams/fig_7_26_2.webp",
      "diagrams/fig_7_26_3.webp"
    ]
  },
  {
    "id": "7.27",
    "chapter": 7,
    "stem": "Hình sau là các mạch dao động đa hài dùng BJT, khuếch đại thuật toán và IC555. Hãy nêu các công thức tính tần số dao động của mạch. Đáp án nào là **sai**?",
    "correct": "Hình 2: $f_0 = \\frac{1}{2 R C \\ln\\left(1 + \\frac{2 R_2}{R_1}\\right)}$",
    "distractors": [
      "Hình 1: $f_0 = \\frac{1}{1{,}4 R_B C}$",
      "Hình 2: $f_0 = \\frac{1}{2 R C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
      "Hình 3: $f_0 = \\frac{1}{0{,}7 C (R_1 + R_2)}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $f_0 = \\frac{1}{1{,}4 R_B C}$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $f_0 = \\frac{1}{2 R C \\ln\\left(1 + \\frac{2 R_1}{R_2}\\right)}$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $f_0 = \\frac{1}{2 R C \\ln\\left(1 + \\frac{2 R_2}{R_1}\\right)}$",
        "isCorrect": true
      },
      {
        "text": "Hình 3: $f_0 = \\frac{1}{0{,}7 C (R_1 + R_2)}$",
        "isCorrect": false
      }
    ],
    "explanation": "- `Hình 1` (theo Tóm tắt lý thuyết mục 11b, tr. [135]): mỗi tụ phóng từ $+E$ qua $R_B$ hướng về $+E$ với thời gian mở/khóa $t_1 = t_2 \\approx R_B C \\ln 2 \\approx 0{,}7 R_B C \\implies T \\approx 1{,}4 R_B C \\implies f_0 = \\dfrac{1}{1{,}4 R_B C}$ → `a` **đúng**.\n  - `Hình 2`: như chứng minh ở `7.26`, với $R_1$ nối đất và $R_2$ nối đầu ra thì $\\beta = \\dfrac{R_1}{R_1 + R_2} \\implies f_0 = \\dfrac{1}{2RC\\ln\\left(1 + \\dfrac{2R_1}{R_2}\\right)}$ → `b` **đúng**, suy ra `c` (đảo ngược $\\dfrac{2R_2}{R_1}$) là **sai**.\n  - `Hình 3`: khi nạp tụ ($u_3$ mức cao), điôt $D$ dẫn thuận nối tắt $R_2$, tụ nạp qua $R_1$ từ $\\frac{1}{3}E$ đến $\\frac{2}{3}E$ trong $T_1 = R_1 C \\ln 2 \\approx 0{,}7 R_1 C$; khi xả tụ (chân 7 nối đất), điôt $D$ khóa, tụ xả qua $R_2$ trong $T_2 = R_2 C \\ln 2 \\approx 0{,}7 R_2 C$. Vậy $T = 0{,}7 C(R_1 + R_2) \\implies f_0 = \\dfrac{1}{0{,}7 C (R_1 + R_2)}$ → `d` **đúng**.",
    "images": [
      "diagrams/fig_7_27_1.webp",
      "diagrams/fig_7_27_2.webp",
      "diagrams/fig_7_27_3.webp"
    ]
  },
  {
    "id": "7.28",
    "chapter": 7,
    "stem": "Hình sau là các mạch dao động đa hài dùng BJT. Cho $R_C = 1\\,\\text{k}\\Omega$; $R_B = 9{,}1\\,\\text{k}\\Omega$; $C = 10\\,\\text{nF}$. Hãy tính tần số dao động của mạch. Đáp án nào là **đúng**?",
    "correct": "$8\\,\\text{kHz}$",
    "distractors": [
      "$10\\,\\text{kHz}$",
      "$5\\,\\text{kHz}$",
      "$12\\,\\text{kHz}$"
    ],
    "orderedOptions": [
      {
        "text": "$8\\,\\text{kHz}$",
        "isCorrect": true
      },
      {
        "text": "$10\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$5\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$12\\,\\text{kHz}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Theo công thức sách giáo khoa (mục 11b, tr. [135]):\n    $$f_0 = \\frac{1}{1{,}4 R_B C} = \\frac{1}{1{,}4 \\times 9{,}1\\times 10^3 \\times 10\\times 10^{-9}} = \\frac{1}{1{,}274\\times 10^{-4}} = 7849{,}29\\text{ Hz} \\approx 8\\text{ kHz}$$\n  - *(Nếu tính chính xác với $2\\ln 2 = 1{,}38629\\dots$: $f_0 = 7926{,}90\\text{ Hz} \\approx 8\\text{ kHz}$.)*\n  - Chọn **`a` (`8kHz`)**.",
    "image": "diagrams/fig_7_28.webp"
  },
  {
    "id": "7.29",
    "chapter": 7,
    "stem": "Hình sau là các mạch dao động đa hài dùng khuếch đại thuật toán. Cho $R_1 = 5{,}1\\,\\text{k}\\Omega$; $R_2 = 10\\,\\text{k}\\Omega$; $R = 9{,}1\\,\\text{k}\\Omega$; $C = 10\\,\\text{nF}$. Hãy tính tần số dao động của mạch. Đáp án nào là **đúng**?",
    "correct": "$8\\,\\text{kHz}$",
    "distractors": [
      "$10\\,\\text{kHz}$",
      "$4\\,\\text{kHz}$",
      "$16\\,\\text{kHz}$"
    ],
    "orderedOptions": [
      {
        "text": "$10\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$8\\,\\text{kHz}$",
        "isCorrect": true
      },
      {
        "text": "$4\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$16\\,\\text{kHz}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng công thức (mục 11b, tr. [135]):\n    $$f_0 = \\frac{1}{2 R C \\ln\\left(1 + \\dfrac{2R_1}{R_2}\\right)} = \\frac{1}{2 \\times 9{,}1\\times 10^3 \\times 10\\times 10^{-9} \\times \\ln\\left(1 + \\dfrac{2\\times 5{,}1}{10}\\right)}$$\n    $$= \\frac{1}{1{,}82\\times 10^{-4} \\times \\ln(2{,}02)} = \\frac{1}{1{,}82\\times 10^{-4} \\times 0{,}7030975} = 7814{,}71\\text{ Hz} \\approx 8\\text{ kHz}$$\n  - Chọn **`b` (`8kHz`)**.",
    "image": "diagrams/fig_7_29.webp"
  },
  {
    "id": "7.30",
    "chapter": 7,
    "stem": "Hình sau là các mạch dao động đa hài dùng IC555. Cho $R_1 = 9{,}1\\,\\text{k}\\Omega$; $R_2 = 9{,}1\\,\\text{k}\\Omega$; $C = 10\\,\\text{nF}$. Hãy tính tần số dao động của mạch. Đáp án nào là **đúng**?",
    "correct": "$8\\,\\text{kHz}$",
    "distractors": [
      "$10\\,\\text{kHz}$",
      "$13\\,\\text{kHz}$",
      "$4\\,\\text{kHz}$"
    ],
    "orderedOptions": [
      {
        "text": "$10\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$13\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$4\\,\\text{kHz}$",
        "isCorrect": false
      },
      {
        "text": "$8\\,\\text{kHz}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Áp dụng công thức của mạch `7.27` Hình 3:\n    $$f_0 = \\frac{1}{0{,}7 C (R_1 + R_2)} = \\frac{1}{0{,}7 \\times 10\\times 10^{-9} \\times (9{,}1 + 9{,}1)\\times 10^3} = \\frac{1}{1{,}274\\times 10^{-4}} = 7849{,}29\\text{ Hz} \\approx 8\\text{ kHz}$$\n  - *(Nếu tính chính xác với $\\ln 2 = 0{,}693147\\dots$: $f_0 = 7926{,}90\\text{ Hz} \\approx 8\\text{ kHz}$.)*\n  - Chọn **`d` (`8kHz`)**.",
    "image": "diagrams/fig_7_30.webp"
  },
  {
    "id": "7.31",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra $u_{02}$. Chú giải nào dưới đây là **sai**?",
    "correct": "Điện áp đỉnh-đỉnh của sóng tam giác phụ thuộc vào $u_R$ và bằng $U_{\\max} - U_{\\min} = 2\\frac{R_{F2}}{R_{F1}} u_R$",
    "distractors": [
      "Điện áp $U_{\\max} = \\frac{R_{F1} + R_{F2}}{R_{F1}} u_R + \\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
      "Điện áp $U_{\\min} = \\frac{R_{F1} + R_{F2}}{R_{F1}} u_R - \\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
      "Điện áp đỉnh-đỉnh của sóng tam giác không phụ thuộc vào $u_R$ và bằng $U_{\\max} - U_{\\min} = 2\\frac{R_{F2}}{R_{F1}} U_0$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp $U_{\\max} = \\frac{R_{F1} + R_{F2}}{R_{F1}} u_R + \\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp $U_{\\min} = \\frac{R_{F1} + R_{F2}}{R_{F1}} u_R - \\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đỉnh-đỉnh của sóng tam giác không phụ thuộc vào $u_R$ và bằng $U_{\\max} - U_{\\min} = 2\\frac{R_{F2}}{R_{F1}} U_0$",
        "isCorrect": false
      },
      {
        "text": "Điện áp đỉnh-đỉnh của sóng tam giác phụ thuộc vào $u_R$ và bằng $U_{\\max} - U_{\\min} = 2\\frac{R_{F2}}{R_{F1}} u_R$",
        "isCorrect": true
      }
    ],
    "explanation": "- `OA1` lật trạng thái khi điện áp tại nút `+` bằng $u_R$:\n    $$u_+ = \\frac{R_{F2}}{R_{F1} + R_{F2}}\\,u_{01} + \\frac{R_{F1}}{R_{F1} + R_{F2}}\\,u_{02} = u_R$$\n    Suy ra giá trị ngưỡng $u_{02}$ tại thời điểm chuyển mạch:\n    $$u_{02} = \\frac{R_{F1} + R_{F2}}{R_{F1}}\\,u_R - \\frac{R_{F2}}{R_{F1}}\\,u_{01}$$\n  - Khi $u_{01} = -U_0$, $u_{02}$ tăng đến ngưỡng trên:\n    $$U_{\\max} = \\frac{R_{F1} + R_{F2}}{R_{F1}}\\,u_R + \\frac{R_{F2}}{R_{F1}}\\,U_0 \\quad (\\text{`a` đúng})$$\n  - Khi $u_{01} = +U_0$, $u_{02}$ giảm đến ngưỡng dưới:\n    $$U_{\\min} = \\frac{R_{F1} + R_{F2}}{R_{F1}}\\,u_R - \\frac{R_{F2}}{R_{F1}}\\,U_0 \\quad (\\text{`b` đúng})$$\n  - Biên độ đỉnh–đỉnh của sóng tam giác:\n    $$U_{\\max} - U_{\\min} = 2\\frac{R_{F2}}{R_{F1}}\\,U_0$$\n    Giá trị này phụ thuộc vào $U_0$, **không** phụ thuộc vào $u_R$ → `c` **đúng**, còn `d` (*phụ thuộc vào $u_R$ và bằng $2\\frac{R_{F2}}{R_{F1}}u_R$*) là **sai**.",
    "image": "diagrams/fig_7_31_35.webp"
  },
  {
    "id": "7.32",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra. Khi thay đổi điện áp $u_R$, tín hiệu ra $u_{02}$ thay đổi như thế nào? Đáp án nào **đúng**?",
    "correct": "Dịch lên hoặc dịch xuống",
    "distractors": [
      "Không thay đổi",
      "Dịch sang phải",
      "Dịch sang trái"
    ],
    "orderedOptions": [
      {
        "text": "Không thay đổi",
        "isCorrect": false
      },
      {
        "text": "Dịch sang phải",
        "isCorrect": false
      },
      {
        "text": "Dịch sang trái",
        "isCorrect": false
      },
      {
        "text": "Dịch lên hoặc dịch xuống",
        "isCorrect": true
      }
    ],
    "explanation": "- Từ biểu thức ở `7.31`:\n    $$U_{\\max} = \\frac{R_{F1}+R_{F2}}{R_{F1}}u_R + \\frac{R_{F2}}{R_{F1}}U_0,\\qquad U_{\\min} = \\frac{R_{F1}+R_{F2}}{R_{F1}}u_R - \\frac{R_{F2}}{R_{F1}}U_0$$\n  - Khi thay đổi $u_R$, cả $U_{\\max}$ và $U_{\\min}$ cùng tăng hoặc cùng giảm một lượng $\\Delta U = \\dfrac{R_{F1}+R_{F2}}{R_{F1}}\\Delta u_R$, trong khi độ rộng đỉnh–đỉnh $U_{\\max}-U_{\\min}$ và độ dốc tích phân $\\dfrac{du_{02}}{dt} = \\dfrac{u_S - u_{01}}{RC}$ không đổi (nên $T_1, T_2, f_0$ không đổi). Do đó đồ thị $u_{02}(t)$ chỉ **dịch lên hoặc dịch xuống** theo phương thẳng đứng → chọn **`d`**.\n\n**Lưu ý giáo trình:** Trong hình a) của Câu `7.32`, điện trở hồi tiếp trên cùng nối từ $u_{02}$ về `+` của `OA1` bị in nhầm nhãn thành `R_{F3}` thay vì `R_{F2}`",
    "image": "diagrams/fig_7_31_35.webp"
  },
  {
    "id": "7.33",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra. Phát biểu nào dưới đây là **sai**?",
    "correct": "Tần số dao động phụ thuộc vào hai điện áp $u_R$ và $u_S$",
    "distractors": [
      "Tần số dao động của mạch $f_0 = \\frac{R_{F1}}{4 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right]$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
      "Khi $u_S = 0$, $f_0 = \\frac{R_{F1}}{4 R_{F2} R C}$",
      "Khi $u_S = 0$ và $R_{F1} = R_{F2}$ có $f_0 = \\frac{1}{4 R C}$"
    ],
    "orderedOptions": [
      {
        "text": "Tần số dao động phụ thuộc vào hai điện áp $u_R$ và $u_S$",
        "isCorrect": true
      },
      {
        "text": "Tần số dao động của mạch $f_0 = \\frac{R_{F1}}{4 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right]$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Khi $u_S = 0$, $f_0 = \\frac{R_{F1}}{4 R_{F2} R C}$",
        "isCorrect": false
      },
      {
        "text": "Khi $u_S = 0$ và $R_{F1} = R_{F2}$ có $f_0 = \\frac{1}{4 R C}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Trên mạch tích phân `OA2`, $u_- = u_+ = u_S$, dòng điện qua $R$ là $i_R = \\dfrac{u_{01} - u_S}{R}$, nên tốc độ biến thiên điện áp ra là:\n    $$\\frac{du_{02}}{dt} = -\\frac{i_R}{C} = \\frac{u_S - u_{01}}{RC}$$\n  - Thời gian $T_1$ ($u_{01} = -U_0$, $u_{02}$ tăng một lượng $\\Delta U = 2\\frac{R_{F2}}{R_{F1}}U_0$) và $T_2$ ($u_{01} = +U_0$, $u_{02}$ giảm $\\Delta U$):\n    $$T_1 = \\frac{2\\frac{R_{F2}}{R_{F1}}U_0\\,RC}{U_0 + u_S},\\qquad T_2 = \\frac{2\\frac{R_{F2}}{R_{F1}}U_0\\,RC}{U_0 - u_S}$$\n  - Chu kỳ và tần số dao động:\n    $$T = T_1 + T_2 = \\frac{4\\frac{R_{F2}}{R_{F1}}RC}{1 - \\left(\\frac{u_S}{U_0}\\right)^2} \\implies f_0 = \\frac{1}{T} = \\frac{R_{F1}}{4 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right]$$\n  - Với $u_S = 0$: $f_0 = \\dfrac{R_{F1}}{4 R_{F2} R C}$; nếu thêm $R_{F1} = R_{F2}$ thì $f_0 = \\dfrac{1}{4RC}$. Do đó ba phương án `b`, (phương án thứ 3 in nhầm `d.`), `d` đều **đúng**.\n  - Rõ ràng $f_0$ **chỉ phụ thuộc vào $u_S$**, hoàn toàn **không phụ thuộc vào $u_R$** → phát biểu `a` là **sai**.\n\n**Lưu ý giáo trình:** Lỗi in ký hiệu đáp án: phương án thứ ba bị in nhãn thành **`d.`** thay vì **`c.`** (trang `144` hiển thị `a., b., d., d.`). Việc này không gây nhầm lẫn vì đáp án sai là **`a`**",
    "image": "diagrams/fig_7_31_35.webp"
  },
  {
    "id": "7.34",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra. Khi thay đổi điện áp $u_S$, tín hiệu ra $u_{02}$ thay đổi như thế nào? Đáp án nào **đúng**?",
    "correct": "$T_1$, $T_2$ và tần số thay đổi",
    "distractors": [
      "$U_{\\max}$ thay đổi, $U_{\\min}$ không thay đổi",
      "$U_{\\max}$ không thay đổi, $U_{\\min}$ thay đổi",
      "Cả $U_{\\max}$ và $U_{\\min}$ thay đổi, điện áp đỉnh-đỉnh $U_{\\max} - U_{\\min}$ không đổi"
    ],
    "orderedOptions": [
      {
        "text": "$U_{\\max}$ thay đổi, $U_{\\min}$ không thay đổi",
        "isCorrect": false
      },
      {
        "text": "$U_{\\max}$ không thay đổi, $U_{\\min}$ thay đổi",
        "isCorrect": false
      },
      {
        "text": "Cả $U_{\\max}$ và $U_{\\min}$ thay đổi, điện áp đỉnh-đỉnh $U_{\\max} - U_{\\min}$ không đổi",
        "isCorrect": false
      },
      {
        "text": "$T_1$, $T_2$ và tần số thay đổi",
        "isCorrect": true
      }
    ],
    "explanation": "- Các mức ngưỡng $U_{\\max}$ và $U_{\\min}$ chỉ phụ thuộc $u_R, U_0, R_{F1}, R_{F2}$, hoàn toàn **không** phụ thuộc $u_S$ → các phương án `a`, `b` **sai**; phương án `c` sai vì cả $U_{\\max}$ và $U_{\\min}$ đều không đổi.\n  - Từ công thức $T_1 = \\dfrac{2\\frac{R_{F2}}{R_{F1}}U_0 RC}{U_0 + u_S}$, $T_2 = \\dfrac{2\\frac{R_{F2}}{R_{F1}}U_0 RC}{U_0 - u_S}$ và $f_0 = \\dfrac{R_{F1}}{4 R_{F2} R C}\\left[1 - \\left(\\dfrac{u_S}{U_0}\\right)^2\\right]$, khi thay đổi $u_S$ thì $T_1$, $T_2$ và tần số $f_0$ đều thay đổi → chọn **`d`**.",
    "image": "diagrams/fig_7_31_35.webp"
  },
  {
    "id": "7.35",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra $u_{02}$. Tín hiệu ra thay đổi như thế nào khi điều chỉnh điện áp $u_R$ và $u_S$. Đáp án nào **sai**?",
    "correct": "Nếu đồng thời điều chỉnh $u_R$ và $u_S$ thì tín hiệu ra không thay đổi",
    "distractors": [
      "Điều chỉnh $u_R$: tín hiệu ra dịch lên hay dịch xuống",
      "Điều chỉnh $u_S$: $T_1$, $T_2$ và tần số tín hiệu ra thay đổi",
      "Trường hợp $R_1 = R_2$, nếu $u_S = u_R = 0$ tín hiệu ra có $|U_{\\max}| = |U_{\\min}| = U_0 = U_Z + 0{,}7\\,\\text{V}$, $f_0 = \\frac{1}{4 R C}$"
    ],
    "orderedOptions": [
      {
        "text": "Điều chỉnh $u_R$: tín hiệu ra dịch lên hay dịch xuống",
        "isCorrect": false
      },
      {
        "text": "Điều chỉnh $u_S$: $T_1$, $T_2$ và tần số tín hiệu ra thay đổi",
        "isCorrect": false
      },
      {
        "text": "Trường hợp $R_1 = R_2$, nếu $u_S = u_R = 0$ tín hiệu ra có $|U_{\\max}| = |U_{\\min}| = U_0 = U_Z + 0{,}7\\,\\text{V}$, $f_0 = \\frac{1}{4 R C}$",
        "isCorrect": false
      },
      {
        "text": "Nếu đồng thời điều chỉnh $u_R$ và $u_S$ thì tín hiệu ra không thay đổi",
        "isCorrect": true
      }
    ],
    "explanation": "- Điều chỉnh $u_R$ làm dịch mức DC của $u_{02}$ lên hoặc xuống (`a` **đúng**).\n  - Điều chỉnh $u_S$ làm $T_1, T_2$ và tần số $f_0$ thay đổi (`b` **đúng**).\n  - Khi $R_{F1} = R_{F2}$ và $u_S = u_R = 0$: $|U_{\\max}| = |U_{\\min}| = \\dfrac{R_{F2}}{R_{F1}}U_0 = U_0 = U_Z + 0{,}7\\text{ V}$ và $f_0 = \\dfrac{1}{4RC}$ (`c` **đúng** về nội dung).\n  - Nếu điều chỉnh đồng thời cả $u_R$ và $u_S$, sóng tam giác vừa bị dịch mức một chiều lên/xuống vừa thay đổi chu kỳ/tần số ($T_1, T_2, f_0$), không thể *\"không thay đổi\"* → `d` **sai**.\n\n**Lưu ý giáo trình:** Phương án `c` in thiếu chữ `F`: ghi `R_1 = R_2` thay vì `R_{F1} = R_{F2}` (trên sơ đồ a  `R_2`, chỉ có `R_{F1}, R_{F2}` và `R_1`)",
    "image": "diagrams/fig_7_31_35.webp"
  },
  {
    "id": "7.36",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác (sóng răng cưa đối xứng hai cực tính) từ mạch so sánh và mạch tích phân, hình b là dạng sóng điện áp ra $u_{02}$. Chú giải nào dưới đây là **sai**?",
    "correct": "Điện áp $U_{\\max} = -\\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
    "distractors": [
      "Điện áp $U_{\\min} = -\\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
      "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{4 R C}\\frac{R_{F1}}{R_{F2}}$",
      "$T_1 = T_2 = 2 R C \\frac{R_{F2}}{R_{F1}}$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp $U_{\\max} = -\\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "Điện áp $U_{\\min} = -\\frac{R_{F2}}{R_{F1}} U_0$; $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{4 R C}\\frac{R_{F1}}{R_{F2}}$",
        "isCorrect": false
      },
      {
        "text": "$T_1 = T_2 = 2 R C \\frac{R_{F2}}{R_{F1}}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Thay $u_R = 0$ và $u_S = 0$ vào các phương trình tổng quát từ `7.31` và `7.33`:\n    - $U_{\\max} = +\\dfrac{R_{F2}}{R_{F1}}\\,U_0$ (dương) và $U_{\\min} = -\\dfrac{R_{F2}}{R_{F1}}\\,U_0$ (âm), với $U_0 = U_Z + 0{,}7\\text{ V}$.\n    - $T_1 = T_2 = 2RC\\dfrac{R_{F2}}{R_{F1}}$ (`d` **đúng**).\n    - $f_0 = \\dfrac{1}{T_1 + T_2} = \\dfrac{1}{4RC}\\dfrac{R_{F1}}{R_{F2}}$ (`c` **đúng**).\n  - Phương án `b` ($U_{\\min} = -\\frac{R_{F2}}{R_{F1}}U_0$) **đúng**, còn phương án `a` viết dấu trừ ở $U_{\\max} = -\\frac{R_{F2}}{R_{F1}}U_0$ là **sai**.",
    "image": "diagrams/fig_7_36.webp"
  },
  {
    "id": "7.37",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác đơn cực dương, hình b là dạng sóng điện áp ra $u_{02}$. Chú giải nào dưới đây là **sai**?",
    "correct": "Điện áp $U_{\\min} \\neq 0$",
    "distractors": [
      "Điện áp $U_{\\max} = U_{UTP} = \\frac{R_{F2}}{R_{F1}} U_0$",
      "Tần số dao động $f_0 = \\frac{R_{F1}}{2 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right]$",
      "$T_1 = \\frac{\\frac{R_{F2}}{R_{F1}} R C}{U_0 + u_S} U_0$ và $T_2 = \\frac{\\frac{R_{F2}}{R_{F1}} R C}{U_0 - u_S} U_0$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp $U_{\\max} = U_{UTP} = \\frac{R_{F2}}{R_{F1}} U_0$",
        "isCorrect": false
      },
      {
        "text": "Điện áp $U_{\\min} \\neq 0$",
        "isCorrect": true
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{R_{F1}}{2 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right]$",
        "isCorrect": false
      },
      {
        "text": "$T_1 = \\frac{\\frac{R_{F2}}{R_{F1}} R C}{U_0 + u_S} U_0$ và $T_2 = \\frac{\\frac{R_{F2}}{R_{F1}} R C}{U_0 - u_S} U_0$",
        "isCorrect": false
      }
    ],
    "explanation": "- Khi $u_{01} = -U_0$: điôt `D` dẫn thuận (coi lý tưởng), điện áp ngưỡng lật lên đạt tại $u_+ = 0$:\n    $$\\frac{u_{02}}{R_{F2}} + \\frac{-U_0}{R_{F1}} = 0 \\implies U_{\\max} = U_{UTP} = \\frac{R_{F2}}{R_{F1}}\\,U_0 \\quad (\\text{`a` đúng})$$\n  - Khi $u_{01} = +U_0$: điôt `D` phân cực ngược (hở mạch), nhánh $R_{F1}$ bị ngắt nên $u_+ = u_{02}$ (qua $R_{F2}$), `OA1` lật trạng thái tại $u_+ = 0 \\implies U_{\\min} = U_{LTP} = 0\\text{ V}$. Vì vậy phát biểu `b` ($U_{\\min} \\ne 0$) là **sai**.\n  - Biên độ đỉnh–đỉnh bằng $\\Delta U = U_{\\max} - 0 = \\dfrac{R_{F2}}{R_{F1}}\\,U_0$ (bằng một nửa so với mạch hai cực tính). Tích phân hai nửa chu kỳ với $\\dfrac{du_{02}}{dt} = \\dfrac{u_S - u_{01}}{RC}$:\n    $$T_1 = \\frac{\\frac{R_{F2}}{R_{F1}}RC}{U_0 + u_S}\\,U_0,\\qquad T_2 = \\frac{\\frac{R_{F2}}{R_{F1}}RC}{U_0 - u_S}\\,U_0 \\quad (\\text{`d` đúng})$$\n    $$T = T_1 + T_2 = \\frac{2\\frac{R_{F2}}{R_{F1}}RC}{1 - \\left(\\frac{u_S}{U_0}\\right)^2} \\implies f_0 = \\frac{R_{F1}}{2 R_{F2} R C}\\left[1 - \\left(\\frac{u_S}{U_0}\\right)^2\\right] \\quad (\\text{`c` đúng})$$",
    "image": "diagrams/fig_7_37_38.webp"
  },
  {
    "id": "7.38",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác đơn cực dương, hình b là dạng sóng điện áp ra $u_{02}$. Chú giải nào dưới đây là **sai**? Khi điện áp $u_S = 0$ có:",
    "correct": "$T_1 \\neq T_2$",
    "distractors": [
      "Điện áp $U_{\\max} = U_{UTP} = \\frac{R_{F2}}{R_{F1}} U_0$",
      "Tần số dao động $f = \\frac{R_{F1}}{2 R_{F2} R C}$",
      "$T_1 = T_2 = \\frac{R_{F2}}{R_{F1}} R C$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp $U_{\\max} = U_{UTP} = \\frac{R_{F2}}{R_{F1}} U_0$",
        "isCorrect": false
      },
      {
        "text": "$T_1 \\neq T_2$",
        "isCorrect": true
      },
      {
        "text": "Tần số dao động $f = \\frac{R_{F1}}{2 R_{F2} R C}$",
        "isCorrect": false
      },
      {
        "text": "$T_1 = T_2 = \\frac{R_{F2}}{R_{F1}} R C$",
        "isCorrect": false
      }
    ],
    "explanation": "- Thay $u_S = 0$ vào các biểu thức của `7.37`:\n    - $U_{\\max} = U_{UTP} = \\dfrac{R_{F2}}{R_{F1}}\\,U_0$ (`a` **đúng**).\n    - $T_1 = T_2 = \\dfrac{R_{F2}}{R_{F1}}\\,RC$ (`d` **đúng**).\n    - $f = \\dfrac{1}{T_1 + T_2} = \\dfrac{R_{F1}}{2 R_{F2} R C}$ (`c` **đúng**).\n  - Vì $T_1 = T_2$ nên khẳng định $T_1 \\ne T_2$ ở `b` là **sai**.",
    "image": "diagrams/fig_7_37_38.webp"
  },
  {
    "id": "7.39",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác hai cực tính, hình b là dạng sóng các điện áp ra của OA1 và OA2. Chú giải nào dưới đây là **sai**?",
    "correct": "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{2 R C}\\frac{R_{F1}}{R_{F2}}$",
    "distractors": [
      "Điện áp $U_0 = U_Z + 0{,}7\\,\\text{V}$",
      "Điện áp $U_{\\max} = \\frac{R_{F2}}{R_{F1}} U_0$",
      "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{4 R C}\\frac{R_{F1}}{R_{F2}}$"
    ],
    "orderedOptions": [
      {
        "text": "Điện áp $U_0 = U_Z + 0{,}7\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp $U_{\\max} = \\frac{R_{F2}}{R_{F1}} U_0$",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{4 R C}\\frac{R_{F1}}{R_{F2}}$",
        "isCorrect": false
      },
      {
        "text": "Tần số dao động $f_0 = \\frac{1}{T} = \\frac{1}{2 R C}\\frac{R_{F1}}{R_{F2}}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Theo dạng mạch tạo sóng tam giác đối xứng hai cực tính (tương đương `7.36` với điện áp ghim $U_0 = U_Z + 0{,}7\\text{ V}$):\n    - `a` đúng: $U_0 = U_Z + 0{,}7\\text{ V}$.\n    - `b` đúng: $U_{\\max} = \\dfrac{R_{F2}}{R_{F1}}\\,U_0$ (và $U_{\\min} = -U_{\\max}$).\n    - Thời gian mỗi nửa chu kỳ nạp/xả $\\Delta U = 2 U_{\\max} = 2\\dfrac{R_{F2}}{R_{F1}}U_0$ với tốc độ $\\dfrac{U_0}{RC}$ là $T_1 = T_2 = 2RC\\dfrac{R_{F2}}{R_{F1}}$, chu kỳ $T = 4RC\\dfrac{R_{F2}}{R_{F1}}$, suy ra:\n      $$f_0 = \\frac{1}{T} = \\frac{1}{4RC}\\frac{R_{F1}}{R_{F2}} \\quad (\\text{`c` đúng})$$\n  - Phương án `d` ghi hệ số $\\dfrac{1}{2RC}$ thay vì $\\dfrac{1}{4RC}$ là **sai**.",
    "images": [
      "diagrams/fig_7_39_40_a.webp",
      "diagrams/fig_7_39_40_b.webp"
    ]
  },
  {
    "id": "7.40",
    "chapter": 7,
    "stem": "Hình a là sơ đồ bộ dao động tạo sóng tam giác hai cực tính, hình b là dạng sóng các điện áp ra của OA1 và OA2. Biết $C = 22\\,\\text{nF}$; $R = 20\\,\\text{k}\\Omega$; $R_{F1} = R_{F2} = 10\\,\\text{k}\\Omega$; $R_1 = 20\\,\\text{k}\\Omega$; $R_2 = R_3 = 10\\,\\text{k}\\Omega$. Tính tần số dao động. Đáp án nào **đúng**?",
    "correct": "$568\\,\\text{Hz}$",
    "distractors": [
      "$768\\,\\text{Hz}$",
      "$1000\\,\\text{Hz}$",
      "$256\\,\\text{Hz}$"
    ],
    "orderedOptions": [
      {
        "text": "$568\\,\\text{Hz}$",
        "isCorrect": true
      },
      {
        "text": "$768\\,\\text{Hz}$",
        "isCorrect": false
      },
      {
        "text": "$1000\\,\\text{Hz}$",
        "isCorrect": false
      },
      {
        "text": "$256\\,\\text{Hz}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng công thức tần số của mạch tạo sóng tam giác hai cực tính (`7.39c`):\n    $$f_0 = \\frac{1}{4RC}\\cdot\\frac{R_{F1}}{R_{F2}} = \\frac{1}{4 \\times 20\\times 10^3 \\times 22\\times 10^{-9}} \\times \\frac{10\\text{ k}\\Omega}{10\\text{ k}\\Omega} = \\frac{1}{1{,}76\\times 10^{-3}} = 568{,}18\\text{ Hz} \\approx 568\\text{ Hz}$$\n  - Chọn **`a` (`568Hz`)**.\n\n**Lưu ý giáo trình:** 1. Giữ nguyên lỗi vẽ vị trí $D_{z2}, D_{z1}$ song song $R_{F1}$ như Câu `7.39`.\n  2. Đề bài liệt kê thừa các tham số $R_1 = 20\\text{ k}\\Omega; R_2 = R_3 = 10\\text{ k}\\Omega$ (không xuất hiện trên Hình a, sót lại từ biến thể mạch khác)",
    "images": [
      "diagrams/fig_7_39_40_a.webp",
      "diagrams/fig_7_39_40_b.webp"
    ]
  },
  {
    "id": "8.1",
    "chapter": 8,
    "stem": "Nói về các mạch khuếch đại công suất, phát biểu nào dưới đây là **sai**?",
    "correct": "Có thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất",
    "distractors": [
      "Khuếch đại công suất là tầng khuếch đại cuối cùng của một bộ khuếch đại nhiều tầng",
      "Nhiệm vụ của tầng khuếch đại công suất là cho ra tải một công suất lớn nhất có thể được, với độ méo cho phép và đảm bảo hiệu suất cao",
      "Mạch khuếch đại công suất thuộc loại mạch khuếch đại tín hiệu biến thiên lớn"
    ],
    "orderedOptions": [
      {
        "text": "Khuếch đại công suất là tầng khuếch đại cuối cùng của một bộ khuếch đại nhiều tầng",
        "isCorrect": false
      },
      {
        "text": "Nhiệm vụ của tầng khuếch đại công suất là cho ra tải một công suất lớn nhất có thể được, với độ méo cho phép và đảm bảo hiệu suất cao",
        "isCorrect": false
      },
      {
        "text": "Mạch khuếch đại công suất thuộc loại mạch khuếch đại tín hiệu biến thiên lớn",
        "isCorrect": false
      },
      {
        "text": "Có thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất",
        "isCorrect": true
      }
    ],
    "explanation": "- Theo Tóm tắt lý thuyết (trang `[147]`, mục 1 và 2):\n    - Khuếch đại công suất là tầng khuếch đại cuối cùng của bộ khuếch đại nhiều tầng → `a` **đúng**.\n    - Nhiệm vụ là cho ra tải công suất lớn nhất có thể với độ méo cho phép và hiệu suất cao → `b` **đúng**.\n    - Tầng làm việc với tín hiệu vào có biên độ lớn (tín hiệu biến thiên lớn) → `c` **đúng**.\n    - Vì tín hiệu quét trên vùng đặc tuyến phi tuyến rộng nên phải phân tích bằng **phương pháp đồ thị**, **không** dùng được sơ đồ tương đương tín hiệu nhỏ → `d` **sai**."
  },
  {
    "id": "8.2",
    "chapter": 8,
    "stem": "Tuỳ theo chế độ làm việc của tranzito, người ta thường phân mạch khuếch đại công suất ra thành các loại chính sau. Phát biểu nào là **sai**?",
    "correct": "Khuếch đại công suất loại AB: Tín hiệu ra thay đổi trong thời gian một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
    "distractors": [
      "Khuếch đại công suất loại A: Tín hiệu được khuếch đại gần như tuyến tính, nghĩa là tín hiệu cửa ra thay đổi tuyến tính trong cả chu kỳ của tín hiệu vào (tranzito hoạt động trong cả hai nửa chu kỳ của tín hiệu vào)",
      "Khuếch đại công suất loại B: Tín hiệu ra thay đổi trong thời gian một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
      "Khuếch đại công suất loại C: Chỉ một phần nhỏ hơn nửa chu kỳ của tín hiệu vào được khuếch đại. Mạch loại này thường được dùng khuếch đại công suất ở tần số cao với tải cộng hưởng và trong các ứng dụng đặc biệt"
    ],
    "orderedOptions": [
      {
        "text": "Khuếch đại công suất loại A: Tín hiệu được khuếch đại gần như tuyến tính, nghĩa là tín hiệu cửa ra thay đổi tuyến tính trong cả chu kỳ của tín hiệu vào (tranzito hoạt động trong cả hai nửa chu kỳ của tín hiệu vào)",
        "isCorrect": false
      },
      {
        "text": "Khuếch đại công suất loại AB: Tín hiệu ra thay đổi trong thời gian một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
        "isCorrect": true
      },
      {
        "text": "Khuếch đại công suất loại B: Tín hiệu ra thay đổi trong thời gian một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
        "isCorrect": false
      },
      {
        "text": "Khuếch đại công suất loại C: Chỉ một phần nhỏ hơn nửa chu kỳ của tín hiệu vào được khuếch đại. Mạch loại này thường được dùng khuếch đại công suất ở tần số cao với tải cộng hưởng và trong các ứng dụng đặc biệt",
        "isCorrect": false
      }
    ],
    "explanation": "- Chế độ **A**: Tranzito dẫn trong cả chu kỳ ($360^\\circ$), tín hiệu ra biến thiên tuyến tính trong cả hai nửa chu kỳ → `a` **đúng**.\n  - Chế độ **B**: Tranzito dẫn trong một nửa chu kỳ ($180^\\circ$) → `c` **đúng**.\n  - Chế độ **C**: Tranzito dẫn nhỏ hơn một nửa chu kỳ ($< 180^\\circ$), dùng ở tần số cao với tải cộng hưởng → `d` **đúng**.\n  - Chế độ **AB**: Tranzito được phân cực mở nhẹ nên dẫn **lớn hơn một nửa chu kỳ** ($180^\\circ < \\theta < 360^\\circ$), không phải chỉ một nửa chu kỳ → `b` **sai**.\n\n**Lưu ý giáo trình:** Lỗi giãn cách nhẹ `- dương hoặc âm-` trong hai phương án `b` và `c`"
  },
  {
    "id": "8.3",
    "chapter": 8,
    "stem": "Tuỳ theo chế độ làm việc của tranzito, người ta thường phân mạch khuếch đại công suất ra thành các loại chính sau. Phát biểu nào là **sai**?",
    "correct": "Khuếch đại công suất loại B: Tín hiệu ra thay đổi trong thời gian lớn hơn một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong hơn một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
    "distractors": [
      "Khuếch đại công suất loại A: Tín hiệu được khuếch đại gần như tuyến tính, nghĩa là tín hiệu cửa ra thay đổi tuyến tính trong cả chu kỳ của tín hiệu vào (tranzito hoạt động trong cả hai nửa chu kỳ của tín hiệu vào)",
      "Khuếch đại công suất loại AB: Tín hiệu ra thay đổi trong thời gian lớn hơn một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong hơn một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
      "Khuếch đại công suất loại C: Chỉ một phần nhỏ hơn nửa chu kỳ của tín hiệu vào được khuếch đại. Mạch loại này thường được dùng khuếch đại công suất ở tần số cao với tải cộng hưởng và trong các ứng dụng đặc biệt"
    ],
    "orderedOptions": [
      {
        "text": "Khuếch đại công suất loại A: Tín hiệu được khuếch đại gần như tuyến tính, nghĩa là tín hiệu cửa ra thay đổi tuyến tính trong cả chu kỳ của tín hiệu vào (tranzito hoạt động trong cả hai nửa chu kỳ của tín hiệu vào)",
        "isCorrect": false
      },
      {
        "text": "Khuếch đại công suất loại AB: Tín hiệu ra thay đổi trong thời gian lớn hơn một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong hơn một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
        "isCorrect": false
      },
      {
        "text": "Khuếch đại công suất loại B: Tín hiệu ra thay đổi trong thời gian lớn hơn một nửa chu kỳ của tín hiệu vào (tranzito hoạt động trong hơn một nửa chu kỳ - dương hoặc âm- của tín hiệu vào)",
        "isCorrect": true
      },
      {
        "text": "Khuếch đại công suất loại C: Chỉ một phần nhỏ hơn nửa chu kỳ của tín hiệu vào được khuếch đại. Mạch loại này thường được dùng khuếch đại công suất ở tần số cao với tải cộng hưởng và trong các ứng dụng đặc biệt",
        "isCorrect": false
      }
    ],
    "explanation": "- Chế độ **A** dẫn cả chu kỳ (`a` **đúng**), chế độ **AB** dẫn hơn một nửa chu kỳ (`b` **đúng**), chế độ **C** dẫn nhỏ hơn nửa chu kỳ (`d` **đúng**).\n  - Chế độ **B** phân cực tại ngưỡng cắt ($U_B = 0$), tranzito chỉ dẫn đúng **một nửa chu kỳ** ($180^\\circ$), không phải lớn hơn một nửa chu kỳ → `c` **sai**.\n\n**Lưu ý giáo trình:** Lỗi giãn cách nhẹ `- dương hoặc âm-` trong hai phương án `b` và `c`"
  },
  {
    "id": "8.4",
    "chapter": 8,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về mạch khuếch đại công suất chế độ A?",
    "correct": "Có thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất chế độ A",
    "distractors": [
      "Điểm khác nhau giữa mạch khuếch đại công suất chế độ A với mạch khuếch đại tín hiệu nhỏ là tín hiệu vào có biên độ lớn (hàng trăm mV)",
      "Không thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất chế độ A",
      "Mạch khuếch đại công suất chế độ A ít được sử dụng do có hiệu suất thấp"
    ],
    "orderedOptions": [
      {
        "text": "Điểm khác nhau giữa mạch khuếch đại công suất chế độ A với mạch khuếch đại tín hiệu nhỏ là tín hiệu vào có biên độ lớn (hàng trăm mV)",
        "isCorrect": false
      },
      {
        "text": "Có thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất chế độ A",
        "isCorrect": true
      },
      {
        "text": "Không thể dùng sơ đồ tương đương tín hiệu nhỏ để phân tích các mạch khuếch đại công suất chế độ A",
        "isCorrect": false
      },
      {
        "text": "Mạch khuếch đại công suất chế độ A ít được sử dụng do có hiệu suất thấp",
        "isCorrect": false
      }
    ],
    "explanation": "- Khác với tầng tín hiệu nhỏ (vài mV), tầng công suất chế độ A có tín hiệu vào lớn (hàng trăm mV) → `a` **đúng**.\n  - Vì tín hiệu lớn quét gần hết đường tải, không thể dùng mô hình tuyến tính tín hiệu nhỏ mà phải phân tích đồ thị (xem Lý thuyết trang `[147]` và Câu `8.1`) → `c` **đúng**, `b` **sai**.\n  - Chế độ A có dòng tĩnh $I_{CQ}$ lớn ngay cả khi không có tín hiệu nên hiệu suất thấp ($\\eta_{\\max} = 25\\%$ hoặc $50\\%$), ít dùng ở công suất lớn → `d` **đúng**."
  },
  {
    "id": "8.5",
    "chapter": 8,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về mạch khuếch đại công suất chế độ B?",
    "correct": "Đối với mạch khuếch đại công suất đẩy kéo phải dùng nguồn nuôi kiểu lưỡng cực",
    "distractors": [
      "Ở chế độ B người ta phân cực $U_B = 0$ nên bình thường tranzito không dẫn điện và chỉ dẫn khi có tín hiệu đủ lớn đưa vào",
      "Do tranzito chỉ dẫn điện ở một nửa chu kỳ tín hiệu nờn muốn nhận được cả chu kỳ ở cửa ra phải dùng hai tranzito (mạch khuếch đại công suất kiểu đẩy kéo)",
      "Đối với mạch khuếch đại công suất đẩy kéo có thể dùng nguồn nuôi đôi (nguồn lưỡng cực) hoặc dùng nguồn đơn"
    ],
    "orderedOptions": [
      {
        "text": "Ở chế độ B người ta phân cực $U_B = 0$ nên bình thường tranzito không dẫn điện và chỉ dẫn khi có tín hiệu đủ lớn đưa vào",
        "isCorrect": false
      },
      {
        "text": "Do tranzito chỉ dẫn điện ở một nửa chu kỳ tín hiệu nờn muốn nhận được cả chu kỳ ở cửa ra phải dùng hai tranzito (mạch khuếch đại công suất kiểu đẩy kéo)",
        "isCorrect": false
      },
      {
        "text": "Đối với mạch khuếch đại công suất đẩy kéo có thể dùng nguồn nuôi đôi (nguồn lưỡng cực) hoặc dùng nguồn đơn",
        "isCorrect": false
      },
      {
        "text": "Đối với mạch khuếch đại công suất đẩy kéo phải dùng nguồn nuôi kiểu lưỡng cực",
        "isCorrect": true
      }
    ],
    "explanation": "- Ở chế độ B, phân cực $U_B = 0$ nên bình thường tranzito tắt, chỉ dẫn khi tín hiệu vào vượt ngưỡng mở $U_{BE(\\text{on})}$ → `a` **đúng**.\n  - Mỗi tranzito chỉ dẫn một nửa chu kỳ nên để tái tạo đủ cả chu kỳ trên tải cần hai tranzito mắc đẩy kéo → `b` **đúng**.\n  - Hai phương án `c` và `d` đối lập nhau: thực tế mạch đẩy kéo có thể dùng nguồn đôi đối xứng $\\pm E_C$ (mạch OCL) **hoặc** nguồn đơn $+E_C$ (mạch OTL có tụ nối tải hoặc mạch dùng biến áp ra điểm giữa) → `c` **đúng**, `d` **sai**.\n\n**Lưu ý giáo trình:** Lỗi chính tả ở phương án `b`: in `\"tín hiệu nờn\"` thay vì `\"tín hiệu nên\"`"
  },
  {
    "id": "8.6",
    "chapter": 8,
    "stem": "Phát biểu nào dưới đây là **sai** khi nói về hiệu suất của mạch khuếch đại công suất?",
    "correct": "Hiệu suất cực đại của mạch khuếch đại công suất đẩy kéo chế độ B là $87{,}5\\%$",
    "distractors": [
      "Hiệu suất cực đại của mạch khuếch đại công suất chế độ A không dùng biến áp là $25\\%$",
      "Hiệu suất cực đại của mạch khuếch đại công suất chế độ A dùng biến áp là $50\\%$",
      "Hiệu suất cực đại của mạch khuếch đại công suất đẩy kéo chế độ B là $78{,}5\\%$"
    ],
    "orderedOptions": [
      {
        "text": "Hiệu suất cực đại của mạch khuếch đại công suất chế độ A không dùng biến áp là $25\\%$",
        "isCorrect": false
      },
      {
        "text": "Hiệu suất cực đại của mạch khuếch đại công suất chế độ A dùng biến áp là $50\\%$",
        "isCorrect": false
      },
      {
        "text": "Hiệu suất cực đại của mạch khuếch đại công suất đẩy kéo chế độ B là $87{,}5\\%$",
        "isCorrect": true
      },
      {
        "text": "Hiệu suất cực đại của mạch khuếch đại công suất đẩy kéo chế độ B là $78{,}5\\%$",
        "isCorrect": false
      }
    ],
    "explanation": "- **Chế độ A không biến áp (tải trực tiếp):** Điểm làm việc tĩnh giữa đường tải $I_{CQ} = \\dfrac{U_{CC}}{2R_L} \\Rightarrow P_{v(DC)} = \\dfrac{U_{CC}^2}{2R_L}$; biên độ áp ra cực đại $U_{CE(p)\\max} = \\dfrac{U_{CC}}{2} \\Rightarrow P_{ra(AC)\\max} = \\dfrac{(U_{CC}/2)^2}{2R_L} = \\dfrac{U_{CC}^2}{8R_L} \\Rightarrow \\eta_{\\max} = \\dfrac{1/8}{1/2} = 25\\%$ → `a` **đúng**.\n  - **Chế độ A dùng biến áp:** Điện áp tĩnh $U_{CEQ} = U_{CC}$, biên độ áp ra cực đại $U_{CE(p)\\max} = U_{CC}$ và biên độ dòng cực đại $I_{C(p)\\max} = I_{CQ} \\Rightarrow P_{ra(AC)\\max} = \\dfrac{U_{CC} I_{CQ}}{2}$, trong khi $P_{v(DC)} = U_{CC} I_{CQ} \\Rightarrow \\eta_{\\max} = 50\\%$ → `b` **đúng**.\n  - **Đẩy kéo chế độ B:** Với $U_{L(p)\\max} = E_C$, từ trang `[147]`:\n    $$P_{ra(AC)\\max} = \\frac{E_C^2}{2 R_t},\\quad P_{v(DC)} = E_C \\cdot \\frac{2}{\\pi}\\frac{E_C}{R_t} = \\frac{2 E_C^2}{\\pi R_t} \\implies \\eta_{\\max} = \\frac{\\pi}{4} \\cdot 100\\% \\approx 78{,}54\\% \\approx 78{,}5\\%$$\n    Do đó `d` **đúng** và `c` (`87,5%`, đảo hai chữ số) là **sai**.\n\n**Lưu ý giáo trình:** Câu hỏi bị tách qua hai trang `[148]`–`149`;  lỗi in ấn"
  },
  {
    "id": "8.7",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Sơ đồ mạch khuếch đại công suất đẩy kéo như hình 1 được sử dụng nhiều trong thực tế vì có kết cấu đơn giản",
    "distractors": [
      "Hình 1 là mạch khuếch đại công suất đẩy kéo chế độ B, hình 2 là mạch khuếch đại công suất đẩy kéo chế độ AB",
      "Sơ đồ mạch khuếch đại đẩy kéo chế độ B như hình 1 có nhược điểm là gây méo lớn do lúc đầu $i_b = 0$, khi có tín hiệu vào, điện áp $u_{be}$ tăng đến mức nào đó mới có dòng $i_b \\to$ dòng $i_C$ và do đó dũng tải $i_t$ bị méo (gọi là méo xuyên tâm).",
      "Để đường cong dòng điện tải không bị méo, thực tế người ta dùng sơ đồ như hình 2. Các điện trở $R_1$, $R_2$ và $R_E$ để tạo một điện áp phân cực nhỏ trên cực gốc của các tranzito"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1 là mạch khuếch đại công suất đẩy kéo chế độ B, hình 2 là mạch khuếch đại công suất đẩy kéo chế độ AB",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ mạch khuếch đại công suất đẩy kéo như hình 1 được sử dụng nhiều trong thực tế vì có kết cấu đơn giản",
        "isCorrect": true
      },
      {
        "text": "Sơ đồ mạch khuếch đại đẩy kéo chế độ B như hình 1 có nhược điểm là gây méo lớn do lúc đầu $i_b = 0$, khi có tín hiệu vào, điện áp $u_{be}$ tăng đến mức nào đó mới có dòng $i_b \\to$ dòng $i_C$ và do đó dũng tải $i_t$ bị méo (gọi là méo xuyên tâm).",
        "isCorrect": false
      },
      {
        "text": "Để đường cong dòng điện tải không bị méo, thực tế người ta dùng sơ đồ như hình 2. Các điện trở $R_1$, $R_2$ và $R_E$ để tạo một điện áp phân cực nhỏ trên cực gốc của các tranzito",
        "isCorrect": false
      }
    ],
    "explanation": "- Hình 1 có $U_B = 0$ nên làm việc ở chế độ B; Hình 2 có phân áp $R_1, R_2, R_E$ tạo thiên áp nhỏ nên làm việc ở chế độ AB → `a`, `d` **đúng**.\n  - Ở Hình 1 (chế độ B), lúc đầu $i_b = 0$; tín hiệu vào phải vượt ngưỡng $u_{be} \\approx 0{,}6\\text{--}0{,}7\\text{ V}$ mới có $i_b \\to i_C$, làm dòng tải $i_t$ bị méo vùng giao cắt (méo xuyên tâm) → `c` **đúng**.\n  - Chính vì méo xuyên tâm lớn nên mạch chế độ B thuần túy như Hình 1 **không** được dùng nhiều trong thực tế (thực tế phải dùng mạch chế độ AB như Hình 2) → `b` **sai**.\n\n**Lưu ý giáo trình:** Lỗi chính tả ở phương án `c`: in `\"dũng tải i_t\"` thay vì `\"dòng tải i_t\"`",
    "images": [
      "diagrams/fig_8_7_8_h1.webp",
      "diagrams/fig_8_7_8_h2.webp"
    ]
  },
  {
    "id": "8.8",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Để tạo ra mạch khuếch đại công suất đẩy kéo bắt buộc phải sử dụng biến áp",
    "distractors": [
      "Biến áp BA1 là biến áp đảo pha có nhiệm vụ tạo ra hai điện áp bằng nhau về biên độ và tần số nhưng ngược pha nhau",
      "Biến áp BA2 là biến áp ra có nhiệm vụ ghép giữa cửa ra của các BJT với tải",
      "Nhược điểm của mạch khuếch đại công suất đẩy kéo trên là biến áp gây gây méo ở tần số thấp, cồng kềnh và đắt tiền"
    ],
    "orderedOptions": [
      {
        "text": "Biến áp BA1 là biến áp đảo pha có nhiệm vụ tạo ra hai điện áp bằng nhau về biên độ và tần số nhưng ngược pha nhau",
        "isCorrect": false
      },
      {
        "text": "Biến áp BA2 là biến áp ra có nhiệm vụ ghép giữa cửa ra của các BJT với tải",
        "isCorrect": false
      },
      {
        "text": "Nhược điểm của mạch khuếch đại công suất đẩy kéo trên là biến áp gây gây méo ở tần số thấp, cồng kềnh và đắt tiền",
        "isCorrect": false
      },
      {
        "text": "Để tạo ra mạch khuếch đại công suất đẩy kéo bắt buộc phải sử dụng biến áp",
        "isCorrect": true
      }
    ],
    "explanation": "- `BA1` là biến áp đảo pha tạo hai điện áp cùng biên độ, cùng tần số, ngược pha $+u_2$ và $-u_2$ → `a` **đúng**.\n  - `BA2` là biến áp ra phối hợp/ghép tầng giữa cực góp các BJT với tải $R_t$ → `b` **đúng**.\n  - Nhược điểm cố hữu của biến áp là gây méo tần số thấp (do điện cảm từ hóa hạn chế), kích thước cồng kềnh, nặng và đắt tiền → `c` **đúng**.\n  - Thực tế có các mạch đẩy kéo không dùng biến áp (OTL, OCL dùng cặp tranzito khác loại hoặc tầng đảo pha bằng BJT — xem `8.9`–`8.13`), nên nói **bắt buộc** phải dùng biến áp là **sai** → `d`.\n\n**Lưu ý giáo trình:** Lỗi lặp từ ở phương án `c`: in `\"gây gây méo\"`",
    "images": [
      "diagrams/fig_8_7_8_h1.webp",
      "diagrams/fig_8_7_8_h2.webp"
    ]
  },
  {
    "id": "8.9",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo không dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Trong sơ đồ hình 1 BJT1 làm việc ở chế độ B",
    "distractors": [
      "Mạch hình 1 không dùng biến áp đảo pha",
      "Mạch hình 2 không dùng biến áp ra",
      "Trong sơ đồ hình 1 BJT2 và BJT3 làm việc ở chế độ AB"
    ],
    "orderedOptions": [
      {
        "text": "Mạch hình 1 không dùng biến áp đảo pha",
        "isCorrect": false
      },
      {
        "text": "Mạch hình 2 không dùng biến áp ra",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1 BJT2 và BJT3 làm việc ở chế độ AB",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1 BJT1 làm việc ở chế độ B",
        "isCorrect": true
      }
    ],
    "explanation": "- Hình 1 bỏ biến áp đảo pha (dùng `BJT1` đảo pha), giữ biến áp ra `BA` → `a` **đúng**.\n  - Hình 2 bỏ biến áp ra (ghép tụ $C$ kiểu OTL), giữ biến áp đảo pha `BA` → `b` **đúng**.\n  - Trong Hình 1, cặp công suất đầu ra `BJT2, BJT3` có mạch thiên áp $R_5, VR, R_3, R_4$ để chạy ở chế độ AB → `c` **đúng**.\n  - Tầng đảo pha `BJT1` trong Hình 1 phải khuếch đại trung thực cả hai nửa chu kỳ nên được phân cực ở chế độ **A** (không phải chế độ B) → `d` **sai**.",
    "images": [
      "diagrams/fig_8_9_10_h1.webp",
      "diagrams/fig_8_9_10_h2.webp"
    ]
  },
  {
    "id": "8.10",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo không dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Trong sơ đồ hình 1 BJT2 và BJT3 làm việc ở chế độ B",
    "distractors": [
      "Mạch hình 1 không dùng biến áp đảo pha, mạch hình 2 không dùng biến áp ra",
      "Trong sơ đồ hình 2 BJT1 và BJT2 làm việc ở chế độ AB",
      "Trong sơ đồ hình 1 BJT1 làm việc ở chế độ A"
    ],
    "orderedOptions": [
      {
        "text": "Mạch hình 1 không dùng biến áp đảo pha, mạch hình 2 không dùng biến áp ra",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 2 BJT1 và BJT2 làm việc ở chế độ AB",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1 BJT1 làm việc ở chế độ A",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1 BJT2 và BJT3 làm việc ở chế độ B",
        "isCorrect": true
      }
    ],
    "explanation": "- Hình 1 không dùng biến áp đảo pha, Hình 2 không dùng biến áp ra → `a` **đúng**.\n  - Trong Hình 2, `BJT1` và `BJT2` được phân cực nhẹ qua cầu điện trở $R_1\\text{--}R_4$ để khử méo xuyên tâm, tức làm việc ở chế độ **AB** → `b` **đúng**.\n  - Trong Hình 1, `BJT1` là tầng đảo pha làm việc ở chế độ **A** → `c` **đúng**.\n  - Cặp công suất `BJT2` và `BJT3` trong Hình 1 được phân cực thiên áp bởi $R_5, VR, R_3, R_4$ nên làm việc ở chế độ **AB**, **không** phải chế độ B → `d` **sai**.\n\n**Lưu ý giáo trình:** Cùng lỗi nhãn chồng lấn trên `Hình 1` như Câu `8.9`",
    "images": [
      "diagrams/fig_8_9_10_h1.webp",
      "diagrams/fig_8_9_10_h2.webp"
    ]
  },
  {
    "id": "8.11",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo không dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Sơ đồ hình 2 dùng nguồn nuôi lưỡng cực, sơ đồ hình 1 dùng nguồn nuôi đơn cực",
    "distractors": [
      "Đặc điểm của hai sơ đồ hình 1 và hình 2 là khuếch đại công suất dùng cặp BJT khác loại",
      "Cả hai sơ đồ đều không sử dụng cả biến áp ra và biến áp đảo pha",
      "Ưu điểm của mạch công suất đẩy kéo không có biến áp là giảm kích thước, trọng lượng, giá thành và nâng cao các chỉ tiêu chất lượng cũng như dễ dàng cho việc vi mạch hoá."
    ],
    "orderedOptions": [
      {
        "text": "Đặc điểm của hai sơ đồ hình 1 và hình 2 là khuếch đại công suất dùng cặp BJT khác loại",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 2 dùng nguồn nuôi lưỡng cực, sơ đồ hình 1 dùng nguồn nuôi đơn cực",
        "isCorrect": true
      },
      {
        "text": "Cả hai sơ đồ đều không sử dụng cả biến áp ra và biến áp đảo pha",
        "isCorrect": false
      },
      {
        "text": "Ưu điểm của mạch công suất đẩy kéo không có biến áp là giảm kích thước, trọng lượng, giá thành và nâng cao các chỉ tiêu chất lượng cũng như dễ dàng cho việc vi mạch hoá.",
        "isCorrect": false
      }
    ],
    "explanation": "- Cả hai sơ đồ đều dùng cặp tranzito công suất khác loại (`BJT2` NPN, `BJT3` PNP) → `a` **đúng**.\n  - Cả hai đều không có biến áp đảo pha và không có biến áp ra → `c` **đúng**.\n  - Bỏ biến áp giúp giảm kích thước, khối lượng, giá thành, nâng cao chất lượng tần số và dễ tích hợp vi mạch → `d` **đúng**.\n  - Quan sát nguồn cấp: **Hình 1** dùng nguồn đôi lưỡng cực ($+E_C$ và $-E_C$), còn **Hình 2** dùng nguồn đơn cực ($+E_C$ và đất). Phương án `b` nói ngược lại → `b` **sai**.",
    "images": [
      "diagrams/fig_8_11_13_h1.webp",
      "diagrams/fig_8_11_13_h2.webp"
    ]
  },
  {
    "id": "8.12",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo không dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Cặp điôt $D_1$ và $D_2$ trong sơ đồ hình 2 có tác dụng bù nhiệt và góp phần nâng cao hiệu suất của tầng công suất",
    "distractors": [
      "Đặc điểm của hai sơ đồ là là hai tranzito cụng suất BJT2 và BJT3 khác loại nhưng yêu cầu đặc tính phải đối xứng để đảm bảo tín hiệu ra không bị méo",
      "Để xác lập chế độ AB cho cặp tranzito công suất BJT2 và BJT3 trong sơ đồ hình 2, người ta sử dụng hai điện áp thuận rơi trên hai điôt $D_1$ và $D_2$ loại silic để có được tổng điện áp khoảng $1{,}4\\,\\text{V}$ và có hệ số nhiệt âm ($-1\\,\\text{mV}/^\\circ\\text{C}$)",
      "Cặp điôt $D_1$ và $D_2$ trong sơ đồ hình 2 có tác dụng bù nhiệt nhưng làm giảm hiệu suất của tầng công suất"
    ],
    "orderedOptions": [
      {
        "text": "Đặc điểm của hai sơ đồ là là hai tranzito cụng suất BJT2 và BJT3 khác loại nhưng yêu cầu đặc tính phải đối xứng để đảm bảo tín hiệu ra không bị méo",
        "isCorrect": false
      },
      {
        "text": "Để xác lập chế độ AB cho cặp tranzito công suất BJT2 và BJT3 trong sơ đồ hình 2, người ta sử dụng hai điện áp thuận rơi trên hai điôt $D_1$ và $D_2$ loại silic để có được tổng điện áp khoảng $1{,}4\\,\\text{V}$ và có hệ số nhiệt âm ($-1\\,\\text{mV}/^\\circ\\text{C}$)",
        "isCorrect": false
      },
      {
        "text": "Cặp điôt $D_1$ và $D_2$ trong sơ đồ hình 2 có tác dụng bù nhiệt nhưng làm giảm hiệu suất của tầng công suất",
        "isCorrect": false
      },
      {
        "text": "Cặp điôt $D_1$ và $D_2$ trong sơ đồ hình 2 có tác dụng bù nhiệt và góp phần nâng cao hiệu suất của tầng công suất",
        "isCorrect": true
      }
    ],
    "explanation": "- Hai tranzito công suất khác loại `BJT2, BJT3` cần có đặc tuyến đối xứng để hai nửa chu kỳ ra cân bằng, ít méo phi tuyến → `a` **đúng**.\n  - Hai điôt silic $D_1, D_2$ nối tiếp tạo điện áp phân cực $2 \\times 0{,}7\\text{ V} \\approx 1{,}4\\text{ V}$ đặt giữa hai cực gốc $B_2, B_3$ để xác lập chế độ AB và có hệ số nhiệt âm để bù trôi nhiệt cho hai tiếp giáp $B\\text{--}E$ → `b` **đúng** theo ý đồ giáo trình.\n  - Hai phương án `c` và `d` đối lập trực tiếp: việc phân cực chế độ AB (tạo dòng tĩnh $I_{CQ} > 0$) và sụt áp/tiêu tán trên nhánh thiên áp $D_1, D_2$ làm **giảm** hiệu suất so với chế độ B lý tưởng (`c` **đúng**), chứ **không** nâng cao hiệu suất tầng công suất → `d` **sai**.\n\n**Lưu ý giáo trình:** Lỗi đánh máy ở phương án `a`: lặp từ `\"là là\"` và gõ sai dấu thành `\"cụng suất\"`. Ngoài ra, phương án `b` ghi hệ số nhiệt `(-1mV/⁰C)` (với chữ số `0` mũ trên thay ký hiệu độ), trong khi hệ số nhiệt thực tế của 1 điôt Si là $\\approx -2\\text{ mV}/^\\circ\\text{C}$ (2 điôt là $\\approx -4\\text{ mV}/^\\circ\\text{C}$); tuy nhiên đáp án sai chủ đích của câu hỏi là `d` do mâu thuẫn trực tiếp với `c`",
    "images": [
      "diagrams/fig_8_11_13_h1.webp",
      "diagrams/fig_8_11_13_h2.webp"
    ]
  },
  {
    "id": "8.13",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ nguyên lý mạch khuếch đại công suất đẩy kéo không dùng biến áp. Phát biểu nào dưới đây là **sai**?",
    "correct": "Với cùng biên độ của tín hiệu ra, cả hai sơ đồ đều cần nguồn nuôi có mức điện áp như nhau",
    "distractors": [
      "Sơ đồ hình 1 dùng nguồn nuôi lưỡng cực, sơ đồ hình 2 dùng nguồn nuôi đơn cực",
      "Với cùng biên độ của tín hiệu ra, sơ đồ dùng nguồn đơn cực cần nguồn nuôi cao gấp hai lần sơ đồ dùng nguồn nuôi lưỡng cực",
      "Tụ điện $C_2$ trong sơ đồ hình 2 cần có giá trị điện dung lớn nên thường là tụ hóa"
    ],
    "orderedOptions": [
      {
        "text": "Sơ đồ hình 1 dùng nguồn nuôi lưỡng cực, sơ đồ hình 2 dùng nguồn nuôi đơn cực",
        "isCorrect": false
      },
      {
        "text": "Với cùng biên độ của tín hiệu ra, sơ đồ dùng nguồn đơn cực cần nguồn nuôi cao gấp hai lần sơ đồ dùng nguồn nuôi lưỡng cực",
        "isCorrect": false
      },
      {
        "text": "Với cùng biên độ của tín hiệu ra, cả hai sơ đồ đều cần nguồn nuôi có mức điện áp như nhau",
        "isCorrect": true
      },
      {
        "text": "Tụ điện $C_2$ trong sơ đồ hình 2 cần có giá trị điện dung lớn nên thường là tụ hóa",
        "isCorrect": false
      }
    ],
    "explanation": "- Hình 1 dùng nguồn đôi (lưỡng cực), Hình 2 dùng nguồn đơn (đơn cực) → `a` **đúng**.\n  - Trong Hình 1 ($\\pm E_{C,\\text{đôi}}$), điểm giữa tải ở $0\\text{ V}$ nên biên độ áp ra tối đa là $U_{ra(p)} \\approx E_{C,\\text{đôi}}$ (tổng hiệu điện thế nguồn $2 E_{C,\\text{đôi}}$). Trong Hình 2 ($+E_{C,\\text{đơn}}$), tụ $C_2$ nạp ở mức tĩnh $E_{C,\\text{đơn}}/2$, nên biên độ áp ra tối đa chỉ đạt $U_{ra(p)} \\approx E_{C,\\text{đơn}}/2$. Do đó với cùng biên độ ra $U_{ra(p)}$, nguồn đơn cần điện áp nguồn $E_{C,\\text{đơn}} = 2 E_{C,\\text{đôi}}$ → `b` **đúng**, `c` **sai**.\n  - Tụ $C_2$ nối tiếp với tải nhỏ $R_t$ nên phải có điện dung lớn để không suy giảm tần số thấp, thường là tụ hóa → `d` **đúng**.",
    "images": [
      "diagrams/fig_8_11_13_h1.webp",
      "diagrams/fig_8_11_13_h2.webp"
    ]
  },
  {
    "id": "8.14",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ và dạng sóng các tín hiệu của một bộ khuếch đại công suất thực tế. Hãy tính giá trị dòng điện trên điện trở $R_E$ nối ở cực phát của BJT1 ở thời điểm điện áp trên tải là $u_{ra}$ đạt cực đại? Đáp án nào **đúng**?",
    "correct": "$125\\,\\text{mA}$",
    "distractors": [
      "$100\\,\\text{mA}$",
      "$85\\,\\text{mA}$",
      "$135\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$100\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$125\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$85\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$135\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Tại thời điểm điện áp trên tải đạt cực đại: $u_{ra\\max} = +1\\text{ V}$.\n  - Từ đồ thị dạng sóng cùng pha tại thời điểm đó: $u_{E1\\max} = +2{,}25\\text{ V}$ (phù hợp $u_{B1\\max} - U_{BE1} = 2{,}95 - 0{,}7 = 2{,}25\\text{ V}$).\n  - Dòng điện qua điện trở $R_E = 10\\,\\Omega$ ở cực phát của `BJT1` là:\n    $$I_{R_{E1}} = \\frac{u_{E1\\max} - u_{ra\\max}}{R_E} = \\frac{2{,}25 - 1}{10} = \\frac{1{,}25}{10} = 0{,}125\\text{ A} = 125\\text{ mA}$$\n  - Kiểm tra KCL tại nút ra: $I_t = \\dfrac{u_{ra\\max}}{R_t} = \\dfrac{1}{8} = 0{,}125\\text{ A} = 125\\text{ mA}$ (lúc này `BJT2` khóa, $I_{R_{E2}} = 0$). Vậy chọn `b`.\n\n**Lưu ý giáo trình:** 125mA` (trùng khớp với kết quả tính độc lập)",
    "image": "diagrams/fig_8_14_17.webp"
  },
  {
    "id": "8.15",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ và dạng sóng các tín hiệu của một bộ khuếch đại công suất thực tế. Hãy tính giá trị dòng điện trên điện trở $R_E$ nối ở cực phát của BJT2 ở thời điểm điện áp trên tải là $u_{ra}$ đạt cực đại? Đáp án nào **đúng**?",
    "correct": "$0$",
    "distractors": [
      "$10\\,\\text{mA}$",
      "$1{,}25\\,\\text{mA}$",
      "$1{,}35\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$10\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$1{,}25\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$0$",
        "isCorrect": true
      },
      {
        "text": "$1{,}35\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Tại thời điểm $u_{ra\\max} = +1\\text{ V}$, từ đồ thị dạng sóng ta có $u_{B2} = +1{,}55\\text{ V}$ và $u_{E2} = +1\\text{ V}$.\n  - Do `BJT2` là tranzito PNP, điện áp $u_{EB2} = u_{E2} - u_{B2} = 1 - 1{,}55 = -0{,}55\\text{ V} < 0$ nên `BJT2` bị khóa hoàn toàn.\n  - Điện áp rơi trên điện trở $R_E = 10\\,\\Omega$ ở cực phát `BJT2` bằng:\n    $$I_{R_{E2}} = \\frac{u_{ra\\max} - u_{E2}}{R_E} = \\frac{1 - 1}{10} = 0\\text{ A}$$\n  - Vậy chọn `c`.",
    "image": "diagrams/fig_8_14_17.webp"
  },
  {
    "id": "8.16",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ và dạng sóng các tín hiệu của một bộ khuếch đại công suất thực tế. Hãy tính giá trị dòng điện trên điện trở $R_B$ nối ở cực gốc của BJT1 ở thời điểm điện áp trên tải là $u_{ra}$ đạt cực đại? Đáp án nào **đúng**?",
    "correct": "$5{,}45\\,\\text{mA}$",
    "distractors": [
      "$10\\,\\text{mA}$",
      "$13{,}5\\,\\text{mA}$",
      "$8{,}35\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$10\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$5{,}45\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$13{,}5\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$8{,}35\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện trở $R_B = 560\\,\\Omega$ phía trên nối từ nguồn $+U_{CC} = +6\\text{ V}$ đến cực gốc $B_1$ của `BJT1`.\n  - Tại thời điểm $u_{ra}$ đạt cực đại ($+1\\text{ V}$), điện áp tại cực gốc `BJT1` đọc từ đồ thị là $u_{B1\\max} = +2{,}95\\text{ V}$.\n  - Dòng điện chảy qua điện trở $R_B$ nối ở cực gốc của `BJT1` là:\n    $$I_{R_{B1}} = \\frac{+U_{CC} - u_{B1\\max}}{R_B} = \\frac{6 - 2{,}95}{560} = \\frac{3{,}05}{560} \\approx 0{,}0054464\\text{ A} \\approx 5{,}45\\text{ mA}$$\n  - Vậy chọn `b`.\n\n**Lưu ý giáo trình:** Câu hỏi bị tách qua hai trang `151`–`[152]`",
    "image": "diagrams/fig_8_14_17.webp"
  },
  {
    "id": "8.17",
    "chapter": 8,
    "stem": "Hình sau là sơ đồ và dạng sóng các tín hiệu của một bộ khuếch đại công suất thực tế. Hãy tính giá trị dòng điện trên điện trở $R_B$ nối ở cực gốc của BJT2 ở thời điểm điện áp trên tải là $u_{ra}$ đạt cực đại? Đáp án nào **đúng**?",
    "correct": "$13{,}5\\,\\text{mA}$",
    "distractors": [
      "$5{,}45\\,\\text{mA}$",
      "$12{,}5\\,\\text{mA}$",
      "$6{,}35\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "$13{,}5\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "$5{,}45\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$12{,}5\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "$6{,}35\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Điện trở $R_B = 560\\,\\Omega$ phía dưới nối từ cực gốc $B_2$ của `BJT2` xuống nguồn âm $-U_{CC} = -6\\text{ V}$.\n  - Vì các đồ thị tín hiệu cùng pha, tại thời điểm $u_{ra}$ đạt cực đại dương ($+1\\text{ V}$), điện áp tại cực gốc `BJT2` đang ở cực đại dương $u_{B2\\max} = +1{,}55\\text{ V}$ (lưu ý không lấy $-2{,}95\\text{ V}$ vì giá trị đó ứng với $u_{ra\\min} = -1\\text{ V}$).\n  - Dòng điện chảy qua điện trở $R_B$ nối ở cực gốc của `BJT2` là:\n    $$I_{R_{B2}} = \\frac{u_{B2\\max} - (-U_{CC})}{R_B} = \\frac{1{,}55 - (-6)}{560} = \\frac{7{,}55}{560} \\approx 0{,}013482\\text{ A} \\approx 13{,}5\\text{ mA}$$\n  - Vậy chọn `a`.",
    "image": "diagrams/fig_8_14_17.webp"
  },
  {
    "id": "8.18",
    "chapter": 8,
    "stem": "Đối với mạch khuếch đại công suất đẩy kéo chế độ B, với ký hiệu $E_C$ là nguồn nuôi, $U_{t(p)}$ là biên độ điện áp trên tải. Phát biểu nào dưới đây là **sai**?",
    "correct": "Khi điện áp trên tải bằng $U_{t(p)} = \\dfrac{2}{\\pi}E_C \\approx 0{,}64 E_C$, công suất tổn hao trên tranzito bằng $P_{T\\max} = 0{,}4 \\cdot P_{ra(AC)\\max}$",
    "distractors": [
      "Hiệu suất của mạch $\\eta = \\dfrac{U_{t(p)}}{E_C} \\cdot \\dfrac{\\pi}{4} \\cdot 100\\%$ và tăng theo tỷ số $\\dfrac{U_{t(p)}}{E_C}$",
      "Với $U_{t(p)} = E_C$ công suất ra tải lớn nhất và bằng $P_{ra(AC)\\max} = \\dfrac{E_C^2}{2R_t}$, hiệu suất $\\eta_{\\max} = 78{,}54\\%$",
      "Công suất tổn hao lớn nhất trên tranzito khi điện áp trên tải $U_{t(p)} = \\dfrac{2}{\\pi}E_C \\approx 0{,}64 E_C$ và bằng $P_{T\\max} = 0{,}2 \\cdot P_{ra(AC)\\max}$"
    ],
    "orderedOptions": [
      {
        "text": "Hiệu suất của mạch $\\eta = \\dfrac{U_{t(p)}}{E_C} \\cdot \\dfrac{\\pi}{4} \\cdot 100\\%$ và tăng theo tỷ số $\\dfrac{U_{t(p)}}{E_C}$",
        "isCorrect": false
      },
      {
        "text": "Với $U_{t(p)} = E_C$ công suất ra tải lớn nhất và bằng $P_{ra(AC)\\max} = \\dfrac{E_C^2}{2R_t}$, hiệu suất $\\eta_{\\max} = 78{,}54\\%$",
        "isCorrect": false
      },
      {
        "text": "Công suất tổn hao lớn nhất trên tranzito khi điện áp trên tải $U_{t(p)} = \\dfrac{2}{\\pi}E_C \\approx 0{,}64 E_C$ và bằng $P_{T\\max} = 0{,}2 \\cdot P_{ra(AC)\\max}$",
        "isCorrect": false
      },
      {
        "text": "Khi điện áp trên tải bằng $U_{t(p)} = \\dfrac{2}{\\pi}E_C \\approx 0{,}64 E_C$, công suất tổn hao trên tranzito bằng $P_{T\\max} = 0{,}4 \\cdot P_{ra(AC)\\max}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Công suất ra tải $P_{ra(AC)} = \\dfrac{U_{t(p)}^2}{2 R_t}$ và công suất nguồn $P_{v(DC)} = E_C \\dfrac{2}{\\pi} \\dfrac{U_{t(p)}}{R_t}$, suy ra hiệu suất $\\eta = \\dfrac{U_{t(p)}}{E_C} \\cdot \\dfrac{\\pi}{4} \\cdot 100\\%$ tăng tuyến tính theo $\\dfrac{U_{t(p)}}{E_C}$ → `a` **đúng**.\n  - Khi $U_{t(p)} = E_C$: $P_{ra(AC)\\max} = \\dfrac{E_C^2}{2 R_t}$ và $\\eta_{\\max} = \\dfrac{\\pi}{4}\\cdot 100\\% \\approx 78{,}54\\%$ → `b` **đúng**.\n  - Tổng công suất tổn hao trên cả hai tranzito là $P_{2T} = P_{v(DC)} - P_{ra(AC)} = \\dfrac{2 E_C U_{t(p)}}{\\pi R_t} - \\dfrac{U_{t(p)}^2}{2 R_t}$. Lấy đạo hàm theo $U_{t(p)}$ cho bằng 0 được $U_{t(p)} = \\dfrac{2}{\\pi} E_C \\approx 0{,}6366 E_C \\approx 0{,}64 E_C$. Khi đó:\n    $$P_{2T\\max} = \\frac{2 E_C^2}{\\pi^2 R_t} \\approx 0{,}405\\, P_{ra(AC)\\max},\\qquad P_{T\\max} = \\frac{P_{2T\\max}}{2} = \\frac{E_C^2}{\\pi^2 R_t} = \\frac{2}{\\pi^2} P_{ra(AC)\\max} \\approx 0{,}203\\, P_{ra(AC)\\max} \\approx 0{,}2\\, P_{ra(AC)\\max}$$\n  - Do đó công suất tổn hao cực đại trên **mỗi** tranzito là $P_{T\\max} \\approx 0{,}2 \\cdot P_{ra(AC)\\max}$ (`c` **đúng**), không phải $0{,}4 \\cdot P_{ra(AC)\\max}$ (vốn là tổng tổn hao của cả hai tranzito) → `d` **sai**."
  },
  {
    "id": "8.19",
    "chapter": 8,
    "stem": "Đối với mạch khuếch đại công suất đẩy kéo chế độ B, với ký hiệu $E_C$ là nguồn nuôi, $U_{t(p)}$ và $I_{t(p)}$ là biên độ của điện áp và dòng điện trên tải. Phát biểu nào dưới đây là **sai**?",
    "correct": "Công suất tổn hao trên mỗi tranzito $P_T = P_{v(DC)} - P_{ra(AC)}$",
    "distractors": [
      "Dòng trung bình nguồn nuôi cung cấp bằng $I_{TB} = \\dfrac{2}{\\pi} \\cdot I_{t(p)}$",
      "Công suất nguồn nuôi cung cấp $P_{v(DC)} = E_C I_{TB}$",
      "Công suất ra tải $P_{ra(AC)} = \\dfrac{U_{t(p)}^2}{2R_t}$"
    ],
    "orderedOptions": [
      {
        "text": "Dòng trung bình nguồn nuôi cung cấp bằng $I_{TB} = \\dfrac{2}{\\pi} \\cdot I_{t(p)}$",
        "isCorrect": false
      },
      {
        "text": "Công suất nguồn nuôi cung cấp $P_{v(DC)} = E_C I_{TB}$",
        "isCorrect": false
      },
      {
        "text": "Công suất ra tải $P_{ra(AC)} = \\dfrac{U_{t(p)}^2}{2R_t}$",
        "isCorrect": false
      },
      {
        "text": "Công suất tổn hao trên mỗi tranzito $P_T = P_{v(DC)} - P_{ra(AC)}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Theo Tóm tắt lý thuyết trang `[147]`: $I_{TB} = \\dfrac{2}{\\pi} I_{t(p)}$ (`a` **đúng**), $P_{v(DC)} = E_C I_{TB}$ (`b` **đúng**), $P_{ra(AC)} = \\dfrac{U_{t(p)}^2}{2 R_t}$ (`c` **đúng**).\n  - Hiệu $P_{v(DC)} - P_{ra(AC)}$ là **tổng** công suất tiêu tán của **cả hai** tranzito ($2 P_T$). Công suất tổn hao trên **mỗi** tranzito phải là $P_T = 0{,}5\\left(P_{v(DC)} - P_{ra(AC)}\\right)$ → `d` **sai**."
  },
  {
    "id": "8.20",
    "chapter": 8,
    "stem": "Một mạch khuếch đại công suất chế độ B có $R_t = 16\\,\\Omega$, biên độ điện áp trên tải $U_{t(p)} = 20\\,\\text{V}$, $U_{CC} = E_C = 30\\,\\text{V}$. Tính biên độ dòng trên tải, dòng trung bình qua nguồn, công suất trên tải và công suất nguồn nuôi cung cấp. Đáp án nào **sai**?",
    "correct": "$P_{ra(AC)} = 22{,}5\\,\\text{W}$",
    "distractors": [
      "$I_{t(p)} = 1{,}25\\,\\text{A}$",
      "$I_{TB} = 0{,}796\\,\\text{A}$",
      "$P_{v(DC)} = 23{,}9\\,\\text{W}$"
    ],
    "orderedOptions": [
      {
        "text": "$I_{t(p)} = 1{,}25\\,\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "$I_{TB} = 0{,}796\\,\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "$P_{v(DC)} = 23{,}9\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$P_{ra(AC)} = 22{,}5\\,\\text{W}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Biên độ dòng trên tải: $I_{t(p)} = \\dfrac{U_{t(p)}}{R_t} = \\dfrac{20}{16} = 1{,}25\\text{ A}$ → `a` **đúng**.\n  - Dòng trung bình nguồn: $I_{TB} = \\dfrac{2}{\\pi} I_{t(p)} = \\dfrac{2}{\\pi}\\cdot 1{,}25 \\approx 0{,}7958\\text{ A} \\approx 0{,}796\\text{ A}$ → `b` **đúng**.\n  - Công suất nguồn cung cấp: $P_{v(DC)} = E_C I_{TB} = 30 \\cdot \\dfrac{2{,}5}{\\pi} \\approx 23{,}873\\text{ W} \\approx 23{,}9\\text{ W}$ → `c` **đúng**.\n  - Công suất ra tải:\n    $$P_{ra(AC)} = \\frac{U_{t(p)}^2}{2 R_t} = \\frac{20^2}{2 \\times 16} = \\frac{400}{32} = 12{,}5\\text{ W} \\neq 22{,}5\\text{ W}$$\n    Vậy `d` **sai**."
  },
  {
    "id": "8.21",
    "chapter": 8,
    "stem": "Một mạch khuếch đại công suất chế độ B có $R_t = 16\\,\\Omega$, biên độ điện áp trên tải $U_{t(p)} = U_{CC} = E_C = 30\\,\\text{V}$. Tính công suất trên tải, công suất nguồn nuôi cung cấp hiệu suất và tổn hao trên mỗi tranzito. Đáp án nào **sai**?",
    "correct": "$\\eta_{\\max} = 68{,}5\\%$",
    "distractors": [
      "$P_{ra(AC)\\max} = \\dfrac{E_C^2}{2R_t} = 28{,}125\\,\\text{W}$",
      "$P_{v(DC)\\max} = E_C \\cdot \\dfrac{2}{\\pi} \\cdot \\dfrac{E_C}{R_t} = 35{,}81\\,\\text{W}$",
      "$P_T = 0{,}5(P_{v(DC)} - P_{ra(AC)}) = 3{,}842\\,\\text{W}$"
    ],
    "orderedOptions": [
      {
        "text": "$P_{ra(AC)\\max} = \\dfrac{E_C^2}{2R_t} = 28{,}125\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$P_{v(DC)\\max} = E_C \\cdot \\dfrac{2}{\\pi} \\cdot \\dfrac{E_C}{R_t} = 35{,}81\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$\\eta_{\\max} = 68{,}5\\%$",
        "isCorrect": true
      },
      {
        "text": "$P_T = 0{,}5(P_{v(DC)} - P_{ra(AC)}) = 3{,}842\\,\\text{W}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Công suất ra tải cực đại: $P_{ra(AC)\\max} = \\dfrac{E_C^2}{2 R_t} = \\dfrac{30^2}{2 \\times 16} = \\dfrac{900}{32} = 28{,}125\\text{ W}$ → `a` **đúng**.\n  - Công suất nguồn cung cấp cực đại: $P_{v(DC)\\max} = E_C \\cdot \\dfrac{2}{\\pi}\\cdot \\dfrac{E_C}{R_t} = 30 \\cdot \\dfrac{2}{\\pi}\\cdot \\dfrac{30}{16} \\approx 35{,}8099\\text{ W} \\approx 35{,}81\\text{ W}$ → `b` **đúng**.\n  - Công suất tổn hao trên mỗi tranzito: $P_T = 0{,}5\\left(P_{v(DC)} - P_{ra(AC)}\\right) = 0{,}5(35{,}8099 - 28{,}125) \\approx 3{,}8424\\text{ W} \\approx 3{,}842\\text{ W}$ → `d` **đúng**.\n  - Hiệu suất cực đại của mạch chế độ B:\n    $$\\eta_{\\max} = \\frac{P_{ra(AC)\\max}}{P_{v(DC)\\max}} \\cdot 100\\% = \\frac{\\pi}{4}\\cdot 100\\% \\approx 78{,}54\\% \\neq 68{,}5\\%$$\n    Vậy `c` **sai**.\n\n**Lưu ý giáo trình:** Lỗi chính tả nhỏ trong đề bài: thiếu dấu phẩy sau `\"cung cấp\"` (`\"công suất nguồn nuôi cung cấp hiệu suất và tổn hao...\"`)"
  },
  {
    "id": "8.22",
    "chapter": 8,
    "stem": "Cho sơ đồ mạch khuếch đại công suất sau biết khi tín hiệu vào có trị hiệu dụng là $12\\,\\text{V}$ công suất nhận được trên tải $P_{ra(AC)} = 36{,}1\\,\\text{W}$, công suất nguồn cung cấp $P_{v(DC)} = 67{,}8\\,\\text{W}$. Tính công suất tiêu tán trên mỗi tranzito. Đáp án nào **đúng**?",
    "correct": "$15{,}8\\,\\text{W}$",
    "distractors": [
      "$31{,}6\\,\\text{W}$",
      "$12{,}5\\,\\text{W}$",
      "$20{,}8\\,\\text{W}$"
    ],
    "orderedOptions": [
      {
        "text": "$15{,}8\\,\\text{W}$",
        "isCorrect": true
      },
      {
        "text": "$31{,}6\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$12{,}5\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$20{,}8\\,\\text{W}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Công suất tiêu tán trên **mỗi** tranzito được tính theo công thức cân bằng công suất của tầng đẩy kéo 2 tranzito:\n    $$P_T = 0{,}5\\left(P_{v(DC)} - P_{ra(AC)}\\right) = \\frac{67{,}8 - 36{,}1}{2} = \\frac{31{,}7}{2} = 15{,}85\\text{ W}$$\n  - So sánh bốn phương án (`15,8W`, `31,6W`, `12,5W`, `20,8W`), giá trị gần nhất và duy nhất phù hợp là `15,8W` (còn `31,6W` là tổng công suất tiêu tán của **cả hai** tranzito). Vậy chọn `a`.\n\n**Lưu ý giáo trình:** Có sai lệch làm tròn nhỏ $0{,}05\\text{ W}$ giữa số liệu đề đã làm tròn ($(67{,}8 - 36{,}1)/2 = 15{,}85\\text{ W}$) và phương án in `15,8W` (bắt nguồn từ bài toán mẫu gốc với $U_{v(\\text{rms})} = 12\\text{ V} \\Rightarrow U_p \\approx 17\\text{ V}$, $R_t = 4\\,\\Omega$, $U_{cc} = 25\\text{ V}$ cho $P_{v(DC)} \\approx 67{,}75\\text{ W}, P_{ra(AC)} = 36{,}125\\text{ W} \\Rightarrow P_T = 15{,}81\\text{ W} \\approx 15{,}8\\text{ W}$)",
    "image": "diagrams/fig_8_22_26.webp"
  },
  {
    "id": "8.23",
    "chapter": 8,
    "stem": "Cho sơ đồ mạch khuếch đại công suất sau biết khi tín hiệu vào có trị hiệu dụng là $12\\,\\text{V}$ công suất nhận được trên tải $P_{ra(AC)} = 36{,}1\\,\\text{W}$, công suất nguồn cung cấp $P_{v(DC)} = 67{,}8\\,\\text{W}$. Tính hiệu suất của tầng. Đáp án nào **đúng**?",
    "correct": "$53{,}2\\%$",
    "distractors": [
      "$78{,}5\\%$",
      "$42{,}6\\%$",
      "$36{,}2\\%$"
    ],
    "orderedOptions": [
      {
        "text": "$53{,}2\\%$",
        "isCorrect": true
      },
      {
        "text": "$78{,}5\\%$",
        "isCorrect": false
      },
      {
        "text": "$42{,}6\\%$",
        "isCorrect": false
      },
      {
        "text": "$36{,}2\\%$",
        "isCorrect": false
      }
    ],
    "explanation": "- Áp dụng công thức hiệu suất từ trang `[147]`:\n    $$\\eta\\% = \\frac{P_{ra(AC)}}{P_{v(DC)}} \\cdot 100\\% = \\frac{36{,}1}{67{,}8} \\cdot 100\\% \\approx 53{,}245\\% \\approx 53{,}2\\%$$\n  - Vậy chọn `a`.",
    "image": "diagrams/fig_8_22_26.webp"
  },
  {
    "id": "8.24",
    "chapter": 8,
    "stem": "Cho sơ đồ mạch khuếch đại công suất sau biết khi tín hiệu vào cực đại công suất nhận được trên tải $P_{ra(AC)} = 78{,}1\\,\\text{W}$, công suất nguồn cung cấp $P_{v(DC)} = 99{,}5\\,\\text{W}$. Tính công suất tiêu tán trên mỗi tranzito. Đáp án nào **đúng**?",
    "correct": "$10{,}7\\,\\text{W}$",
    "distractors": [
      "$15{,}8\\,\\text{W}$",
      "$31{,}6\\,\\text{W}$",
      "$12{,}5\\,\\text{W}$"
    ],
    "orderedOptions": [
      {
        "text": "$15{,}8\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$31{,}6\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$12{,}5\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$10{,}7\\,\\text{W}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Công suất tiêu tán trên mỗi tranzito:\n    $$P_T = 0{,}5\\left(P_{v(DC)} - P_{ra(AC)}\\right) = \\frac{99{,}5 - 78{,}1}{2} = \\frac{21{,}4}{2} = 10{,}7\\text{ W}$$\n  - Vậy chọn `d`.",
    "image": "diagrams/fig_8_22_26.webp"
  },
  {
    "id": "8.25",
    "chapter": 8,
    "stem": "Cho sơ đồ mạch khuếch đại công suất sau biết khi tín hiệu vào cực đại công suất nhận được trên tải $P_{ra(AC)} = 78{,}1\\,\\text{W}$, công suất nguồn cung cấp $P_{v(DC)} = 99{,}5\\,\\text{W}$. Tính hiệu suất của tầng. Đáp án nào **đúng**?",
    "correct": "$78{,}5\\%$",
    "distractors": [
      "$53{,}2\\%$",
      "$42{,}6\\%$",
      "$36{,}2\\%$"
    ],
    "orderedOptions": [
      {
        "text": "$53{,}2\\%$",
        "isCorrect": false
      },
      {
        "text": "$78{,}5\\%$",
        "isCorrect": true
      },
      {
        "text": "$42{,}6\\%$",
        "isCorrect": false
      },
      {
        "text": "$36{,}2\\%$",
        "isCorrect": false
      }
    ],
    "explanation": "- Hiệu suất của tầng công suất:\n    $$\\eta\\% = \\frac{P_{ra(AC)}}{P_{v(DC)}} \\cdot 100\\% = \\frac{78{,}1}{99{,}5} \\cdot 100\\% \\approx 78{,}492\\% \\approx 78{,}5\\%$$\n  - Vậy chọn `b`.",
    "image": "diagrams/fig_8_22_26.webp"
  },
  {
    "id": "8.26",
    "chapter": 8,
    "stem": "Cho sơ đồ mạch khuếch đại công suất sau biết $R_t = 4\\,\\Omega$, $\\pm U_{CC} = \\pm E_C = \\pm 25\\,\\text{V}$. Tính công suất tiêu tán cực đại trên mỗi tranzito. Đáp án nào **đúng**?\n\n$P_{ra(AC)\\max} = \\dfrac{E_C^2}{2R_t}$; $P_{T\\max} = 0{,}2 \\cdot P_{ra(AC)\\max}$; $P_{v(DC)\\max} = E_C I_{TB\\max} = E_C \\dfrac{2}{\\pi} I_{t(p)\\max} = E_C \\dfrac{2}{\\pi} \\dfrac{E_C}{R_t}$",
    "correct": "$15{,}83\\,\\text{W}$",
    "distractors": [
      "$18\\,\\text{W}$",
      "$10{,}5\\,\\text{W}$",
      "$9{,}25\\,\\text{W}$"
    ],
    "orderedOptions": [
      {
        "text": "$15{,}83\\,\\text{W}$",
        "isCorrect": true
      },
      {
        "text": "$18\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$10{,}5\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$9{,}25\\,\\text{W}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Công suất ra tải cực đại của mạch:\n    $$P_{ra(AC)\\max} = \\frac{E_C^2}{2 R_t} = \\frac{25^2}{2 \\times 4} = \\frac{625}{8} = 78{,}125\\text{ W}$$\n  - Theo giải tích chính xác cho chế độ B (xem dẫn chứng tại Câu `8.18`), công suất tiêu tán cực đại trên **mỗi** tranzito đạt được khi $U_{t(p)} = \\dfrac{2}{\\pi}E_C$ là:\n    $$P_{T\\max} = \\frac{E_C^2}{\\pi^2 R_t} = \\frac{2}{\\pi^2} P_{ra(AC)\\max} = \\frac{25^2}{4\\pi^2} \\approx 15{,}8314\\text{ W} \\approx 15{,}83\\text{ W}$$\n  - Kết quả trùng khớp chính xác với phương án `a` (`15,83W`).\n\n**Lưu ý giáo trình:** Công thức gợi ý in trong đề làm tròn thô hệ số $\\dfrac{2}{\\pi^2} \\approx 0{,}20264$ thành `0,2` (nếu thế trực tiếp `0,2 * 78,125` sẽ ra `15,625W`), nhưng đáp án in `a. 15,83W` đã được tính bằng hệ số giải tích chính xác $\\dfrac{2}{\\pi^2}$ (tức $\\dfrac{E_C^2}{\\pi^2 R_t}$). Ngoài ra, biểu thức $P_{v(DC)\\max}$ được in thừa, không dùng đến khi tính $P_{T\\max}$",
    "image": "diagrams/fig_8_22_26.webp"
  },
  {
    "id": "8.27",
    "chapter": 8,
    "stem": "Một mạch khuếch đại công suất chế độ B có $U_{cc} = 25\\,\\text{V}$, $R_t = 8\\,\\Omega$. Tính công suất vào cực đại, công suất ra cực đại và hiệu suất cực đại của mạch. Đáp án nào **sai**?",
    "correct": "$\\eta_{\\max} = 68{,}5\\%$",
    "distractors": [
      "$P_{v(DC)\\max} = 49{,}8\\,\\text{W}$",
      "$P_{ra(AC)\\max} = 39{,}1\\,\\text{W}$",
      "$\\eta_{\\max} = 78{,}5\\%$"
    ],
    "orderedOptions": [
      {
        "text": "$P_{v(DC)\\max} = 49{,}8\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$P_{ra(AC)\\max} = 39{,}1\\,\\text{W}$",
        "isCorrect": false
      },
      {
        "text": "$\\eta_{\\max} = 78{,}5\\%$",
        "isCorrect": false
      },
      {
        "text": "$\\eta_{\\max} = 68{,}5\\%$",
        "isCorrect": true
      }
    ],
    "explanation": "- Công suất ra cực đại:\n    $$P_{ra(AC)\\max} = \\frac{U_{cc}^2}{2 R_t} = \\frac{25^2}{2 \\times 8} = \\frac{625}{16} = 39{,}0625\\text{ W} \\approx 39{,}1\\text{ W}$$\n    → `b` **đúng**.\n  - Công suất vào DC cực đại:\n    $$I_{TB\\max} = \\frac{2}{\\pi} \\frac{U_{cc}}{R_t} = \\frac{2}{\\pi}\\cdot \\frac{25}{8} \\approx 1{,}9894\\text{ A} \\implies P_{v(DC)\\max} = U_{cc} I_{TB\\max} = \\frac{2 \\times 25^2}{\\pi \\times 8} \\approx 49{,}736\\text{ W}$$\n    (Nếu làm tròn trung gian $I_{TB\\max} \\approx 1{,}99\\text{ A}$ thì $P_{v(DC)\\max} = 25 \\times 1{,}99 = 49{,}75\\text{ W} \\approx 49{,}8\\text{ W}$) → `a` **đúng** theo quy ước làm tròn của sách.\n  - Hiệu suất cực đại của mạch chế độ B:\n    $$\\eta_{\\max} = \\frac{P_{ra(AC)\\max}}{P_{v(DC)\\max}} \\cdot 100\\% = \\frac{\\pi}{4} \\cdot 100\\% \\approx 78{,}54\\% \\approx 78{,}5\\%$$\n    → `c` **đúng**, và `d` (`68,5%`) **sai**.\n\n**Lưu ý giáo trình:** Sai số làm tròn nhỏ ở `a` (`49,8W` thay vì `49,7W`) do làm tròn trung gian $I_{TB\\max} \\approx 1{,}99\\text{ A}$ (hoặc lấy $\\pi \\approx 3{,}14$); đề bài ký hiệu `U_{cc}` bằng chữ thường"
  },
  {
    "id": "10.1",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Nêu biểu thức tính điện áp ra, biết điôt Zener có điện áp ổn định là $U_Z$. Đáp án nào **sai**?",
    "correct": "Hình 3: $U_{ra} = -\\frac{R_F}{R_1} U_Z$",
    "distractors": [
      "Hình 1: $U_{ra} = U_Z$",
      "Hình 2: $U_{ra} = -\\frac{R_F}{R_1} U_Z$",
      "Hình 3: $U_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right) U_Z$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $U_{ra} = U_Z$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $U_{ra} = -\\frac{R_F}{R_1} U_Z$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: $U_{ra} = -\\frac{R_F}{R_1} U_Z$",
        "isCorrect": true
      },
      {
        "text": "Hình 3: $U_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right) U_Z$",
        "isCorrect": false
      }
    ],
    "explanation": "- **Hình 1:** Tải mắc song song trực tiếp với điôt Zener đang dẫn ổn áp nên $U_{ra} = U_Z$ $\\Rightarrow$ `a` đúng.\n  - **Hình 2:** `OA` mắc theo sơ đồ **khuếch đại đảo**: cửa `+` có $V_+ = 0 \\Rightarrow V_- = 0$ (đất ảo), dòng qua $R_1$ bằng dòng qua $R_F$:\n    $$\\frac{U_Z - 0}{R_1} = \\frac{0 - U_{ra}}{R_F} \\implies U_{ra} = -\\frac{R_F}{R_1} U_Z \\implies \\text{`b` đúng.}$$\n  - **Hình 3:** `OA` mắc theo sơ đồ **khuếch đại không đảo**: do dòng vào cửa `+` bằng $0$, ta có $V_+ = U_Z$ và $V_- = V_+ = U_Z$. Theo cầu phân áp hồi tiếp âm ở cửa đảo:\n    $$V_- = U_{ra} \\frac{R_1}{R_1 + R_F} = U_Z \\implies U_{ra} = \\left(1 + \\frac{R_F}{R_1}\\right) U_Z \\implies \\text{`d` đúng, `c` sai.}$$",
    "images": [
      "diagrams/fig_10_1_1.webp",
      "diagrams/fig_10_1_23.webp"
    ]
  },
  {
    "id": "10.2",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Chú giải dưới nào dưới đây là **sai**?",
    "correct": "Hình 3: Mạch ổn áp dùng tranzito ghép Đa-ling-tơn kiểu bù",
    "distractors": [
      "Hình 1: Mạch ổn áp nối tiếp",
      "Hình 2: Mạch ổn áp song song",
      "Hình 3: Mạch ổn áp dùng tranzito ghép Đa-ling-tơn"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: Mạch ổn áp nối tiếp",
        "isCorrect": false
      },
      {
        "text": "Hình 2: Mạch ổn áp song song",
        "isCorrect": false
      },
      {
        "text": "Hình 3: Mạch ổn áp dùng tranzito ghép Đa-ling-tơn kiểu bù",
        "isCorrect": true
      },
      {
        "text": "Hình 3: Mạch ổn áp dùng tranzito ghép Đa-ling-tơn",
        "isCorrect": false
      }
    ],
    "explanation": "- Hình 1 có phần tử điều khiển BJT mắc nối tiếp với tải $R_t$ $\\Rightarrow$ mạch ổn áp nối tiếp (`a` đúng).\n  - Hình 2 có phần tử điều khiển BJT mắc song song với tải $R_t$ $\\Rightarrow$ mạch ổn áp song song (`b` đúng).\n  - Hình 3 ghép hai tranzito **cùng loại NPN** (`BJT1`, `BJT2`) thành cặp **Darlington thông thường** (`d` đúng). Cặp Darlington kiểu bù (cặp Sziklai) phải gồm một NPN và một PNP, do đó `c` **sai**.\n\n**Lưu ý giáo trình:** Câu hỏi có lỗi lặp từ `\"Chú giải dưới nào dưới đây là sai?\"`",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.3",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Nêu biểu thức tính điện áp ra, biết điôt Zener có điện áp ổn định là $U_Z$. Đáp án nào **sai**?",
    "correct": "Hình 3: $U_{ra} = U_Z + 2 U_{BE}$",
    "distractors": [
      "Hình 1: $U_{ra} = U_Z - U_{BE}$",
      "Hình 2: $U_{ra} = U_Z + U_{BE}$",
      "Hình 3: $U_{ra} = U_Z - 2 U_{BE}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $U_{ra} = U_Z - U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $U_{ra} = U_Z + U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: $U_{ra} = U_Z - 2 U_{BE}$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: $U_{ra} = U_Z + 2 U_{BE}$",
        "isCorrect": true
      }
    ],
    "explanation": "- **Hình 1:** Theo vòng KVL từ cực B qua tiếp giáp B-E ra tải đến mass: $U_Z = U_{BE} + U_{ra} \\implies U_{ra} = U_Z - U_{BE}$ (`a` đúng).\n  - **Hình 2:** Nhánh song song gồm $D_Z$ nối tiếp tiếp giáp B-E mắc giữa đường dây `+` ra và mass: $U_{ra} = U_Z + U_{BE}$ (`b` đúng).\n  - **Hình 3:** Qua hai tiếp giáp B-E nối tiếp của cặp Darlington `BJT1`–`BJT2`:\n    $$U_Z = U_{BE1} + U_{BE2} + U_{ra} \\approx 2U_{BE} + U_{ra} \\implies U_{ra} = U_Z - 2U_{BE}$$\n    Do đó `c` đúng và `d` (`U_Z + 2U_BE`) **sai**.",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.4",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Cần chọn điôt Zenner có dòng $I_Z$ thỏa mãn điều kiện nào. Đáp án nào **sai**?",
    "correct": "Hình 3: $I_Z \\ge (1 \\div 2) I_B \\approx (1 \\div 2)\\frac{I_t}{\\beta}$",
    "distractors": [
      "Hình 1: $I_Z \\ge (1 \\div 2) I_B \\approx (1 \\div 2)\\frac{I_t}{\\beta}$",
      "Hình 2: $I_Z \\ge (5 \\div 10) I_B = (5 \\div 10)\\frac{I_C}{\\beta} = (5 \\div 10)\\frac{I_t}{\\beta}$",
      "Hình 3: $I_Z \\ge (1 \\div 2) I_{B1} \\approx (1 \\div 2)\\frac{I_t}{\\beta_1 \\beta_2}$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $I_Z \\ge (1 \\div 2) I_B \\approx (1 \\div 2)\\frac{I_t}{\\beta}$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $I_Z \\ge (5 \\div 10) I_B = (5 \\div 10)\\frac{I_C}{\\beta} = (5 \\div 10)\\frac{I_t}{\\beta}$",
        "isCorrect": false
      },
      {
        "text": "Hình 3: $I_Z \\ge (1 \\div 2) I_B \\approx (1 \\div 2)\\frac{I_t}{\\beta}$",
        "isCorrect": true
      },
      {
        "text": "Hình 3: $I_Z \\ge (1 \\div 2) I_{B1} \\approx (1 \\div 2)\\frac{I_t}{\\beta_1 \\beta_2}$",
        "isCorrect": false
      }
    ],
    "explanation": "- **Hình 1:** Với BJT đơn mắc nối tiếp, $I_B \\approx \\frac{I_E}{\\beta} = \\frac{I_t}{\\beta}$, chọn dòng $I_Z \\ge (1 \\div 2) I_B$ để Zener giữ chế độ ổn áp khi dòng tải biến thiên (`a` đúng).\n  - **Hình 2:** Do có $R_B$ mắc song song với tiếp giáp B-E, dòng qua Zener là $I_Z = I_B + I_{R_B}$ với $I_{R_B} \\gg I_B$; theo giáo trình chọn $I_Z \\ge (5 \\div 10) I_B = (5 \\div 10)\\frac{I_C}{\\beta} \\approx (5 \\div 10)\\frac{I_t}{\\beta}$ (`b` đúng).\n  - **Hình 3:** Cặp Darlington có hệ số khuếch đại dòng $\\beta_{\\text{tđ}} \\approx \\beta_1 \\beta_2$, nên dòng cực B1 là $I_{B1} \\approx \\frac{I_t}{\\beta_1 \\beta_2}$ và $I_Z \\ge (1 \\div 2) I_{B1} \\approx (1 \\div 2)\\frac{I_t}{\\beta_1 \\beta_2}$ (`d` đúng). Phương án `c` dùng biểu thức của 1 BJT đơn cho Hình 3 là **sai**.\n\n**Lưu ý giáo trình:** Câu bị tách qua 2 trang (`163` và `[164]`); đề viết sai chính tả `\"Zenner\"` (đúng là `\"Zener\"`)",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.5",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Để đảm bảo mạch làm việc ổn định, sơ đồ hình nào cần đảm bảo điều kiện điện áp vào $U_V = (1{,}5 \\div 2) U_{ra}$. Đáp án nào **đúng**?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ sơ đồ hình 1",
      "Chỉ sơ đồ hình 1 và hình 3",
      "Chỉ sơ đồ hình 2 và hình 3"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ sơ đồ hình 1",
        "isCorrect": false
      },
      {
        "text": "Chỉ sơ đồ hình 1 và hình 3",
        "isCorrect": false
      },
      {
        "text": "Chỉ sơ đồ hình 2 và hình 3",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      }
    ],
    "explanation": "- Cả 3 mạch đều là mạch **ổn áp tuyến tính**:\n    - Với mạch nối tiếp (Hình 1 và Hình 3): cần $U_v \\ge 1{,}5\\,U_{ra}$ để $U_{CE} = U_v - U_{ra}$ luôn lớn hơn $U_{CE,\\text{bh}}$ và $U_v > U_Z$ khi điện áp vào sụt giảm (dao động lưới $\\pm 15\\text{--}20\\%$); đồng thời giữ $U_v \\le 2\\,U_{ra}$ để tránh tổn hao công suất trên BJT quá lớn.\n    - Với mạch song song (Hình 2): $U_v - U_{ra} = I_R R$. Nếu $U_v < 1{,}5\\,U_{ra}$, khi $U_v$ giảm xuống mức thấp nhất sẽ không đủ sụt áp tạo dòng $I_R = I_t + I_C + I_Z$ giữ Zener và BJT làm việc ổn định; nếu $U_v > 2\\,U_{ra}$, tổn hao trên $R$ và BJT quá lớn (hiệu suất $< 50\\%$).\n  - Vì vậy cả 3 sơ đồ đều cần $U_v = (1{,}5 \\div 2)U_{ra}$ $\\Rightarrow$ chọn `d`.",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.6",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Hãy cho biết BJT trong những sơ đồ nào làm việc ở chế độ khóa. Đáp án nào **đúng**?",
    "correct": "Không có sơ đồ nào",
    "distractors": [
      "Sơ đồ hình 1 và 3",
      "Sơ đồ hình 2 và hình 3",
      "Chỉ sơ đồ hình 2"
    ],
    "orderedOptions": [
      {
        "text": "Sơ đồ hình 1 và 3",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 2 và hình 3",
        "isCorrect": false
      },
      {
        "text": "Chỉ sơ đồ hình 2",
        "isCorrect": false
      },
      {
        "text": "Không có sơ đồ nào",
        "isCorrect": true
      }
    ],
    "explanation": "- Cả 3 sơ đồ Hình 1 (nối tiếp 1 BJT), Hình 2 (song song 1 BJT) và Hình 3 (nối tiếp Darlington) đều là bộ ổn áp bù **tuyến tính**: BJT dẫn liên tục ở **chế độ khuếch đại (chế độ tích cực)** để điều chỉnh điện áp $U_{CE}$ hoặc dòng $I_C$, không đóng/ngắt ở chế độ khóa như bộ nguồn xung. Vì vậy không có sơ đồ nào làm việc ở chế độ khóa (`d` đúng).",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.7",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Hãy cho biết BJT trong những sơ đồ nào làm việc ở chế độ khuếch đại. Đáp án nào **đúng**?",
    "correct": "Tất cả",
    "distractors": [
      "Chỉ sơ đồ hình 1 và 2",
      "Chỉ sơ đồ hình 2 và hình 3",
      "Chỉ sơ đồ hình 1 và 3"
    ],
    "orderedOptions": [
      {
        "text": "Chỉ sơ đồ hình 1 và 2",
        "isCorrect": false
      },
      {
        "text": "Chỉ sơ đồ hình 2 và hình 3",
        "isCorrect": false
      },
      {
        "text": "Tất cả",
        "isCorrect": true
      },
      {
        "text": "Chỉ sơ đồ hình 1 và 3",
        "isCorrect": false
      }
    ],
    "explanation": "- Như đã phân tích ở `10.6`, trong cả 3 sơ đồ ổn áp tuyến tính Hình 1, Hình 2 và Hình 3, mọi BJT đều làm việc liên tục ở vùng tích cực (**chế độ khuếch đại**) để ổn định điện áp ra $\\Rightarrow$ chọn `c` (`Tất cả`).",
    "images": [
      "diagrams/fig_10_2_7_h1.webp",
      "diagrams/fig_10_2_7_h23.webp"
    ]
  },
  {
    "id": "10.8",
    "chapter": 10,
    "stem": "Hình sau là sơ đồ khối một bộ nguồn ổn áp có khâu hồi tiếp. Chú thích nào dưới đây là **sai**?",
    "correct": "Phần tử điều khiển thường là một điôt",
    "distractors": [
      "Mạch ổn áp có khâu hồi tiếp còn gọi là mạch ổn áp phao hay mạch ổn áp thả nổi",
      "Phần tử điều khiển thường là một tranzito công suất",
      "Tạo nguồn chuẩn thường dùng điôt Zener"
    ],
    "orderedOptions": [
      {
        "text": "Mạch ổn áp có khâu hồi tiếp còn gọi là mạch ổn áp phao hay mạch ổn áp thả nổi",
        "isCorrect": false
      },
      {
        "text": "Phần tử điều khiển thường là một tranzito công suất",
        "isCorrect": false
      },
      {
        "text": "Tạo nguồn chuẩn thường dùng điôt Zener",
        "isCorrect": false
      },
      {
        "text": "Phần tử điều khiển thường là một điôt",
        "isCorrect": true
      }
    ],
    "explanation": "- Trong bộ nguồn ổn áp tuyến tính có hồi tiếp, `Phần tử điều khiển` nhận tín hiệu từ `Bộ khuếch đại` để điều chỉnh liên tục điện áp rơi hoặc dòng rẽ nhằm giữ điện áp ra không đổi, nên thường là **tranzito công suất** (`b` đúng) chứ không thể là một điôt thường (`d` **sai**; điôt Zener chỉ dùng để tạo `Nguồn chuẩn` như `c`). Tên gọi ổn áp phao / thả nổi ở `a` đúng theo quy ước giáo trình.",
    "image": "diagrams/fig_10_8.webp"
  },
  {
    "id": "10.9",
    "chapter": 10,
    "stem": "Hình sau là sơ đồ một bộ nguồn ổn áp một chiều đơn giản. Chú thích nào dưới đây là **sai**?",
    "correct": "BJT1 làm việc ở chế độ khóa, BJT2 ở chế độ khuếch đại",
    "distractors": [
      "BJT1: phần tử điều khiển",
      "BJT2: so sánh và khuếch đại",
      "$D_Z$: tạo điện áp chuẩn"
    ],
    "orderedOptions": [
      {
        "text": "BJT1: phần tử điều khiển",
        "isCorrect": false
      },
      {
        "text": "BJT2: so sánh và khuếch đại",
        "isCorrect": false
      },
      {
        "text": "$D_Z$: tạo điện áp chuẩn",
        "isCorrect": false
      },
      {
        "text": "BJT1 làm việc ở chế độ khóa, BJT2 ở chế độ khuếch đại",
        "isCorrect": true
      }
    ],
    "explanation": "- `BJT1` mắc nối tiếp với tải làm phần tử điều khiển (`a` đúng); `BJT2` lấy mẫu điện áp qua $VR$ so sánh với $U_Z + U_{BE2}$ và khuếch đại sai lệch (`b` đúng); $D_Z$ tạo điện áp chuẩn $U_Z$ (`c` đúng).\n  - Đây là mạch ổn áp bù **tuyến tính**, cả `BJT1` và `BJT2` đều làm việc liên tục ở **chế độ khuếch đại**, không có tranzito nào chạy ở chế độ khóa $\\Rightarrow$ `d` **sai**.",
    "image": "diagrams/fig_10_9_10.webp"
  },
  {
    "id": "10.10",
    "chapter": 10,
    "stem": "Hình sau là sơ đồ một bộ nguồn ổn áp một chiều đơn giản. Chú thích nào dưới đây là **sai**?",
    "correct": "BJT2: chế độ khóa, mắc EC",
    "distractors": [
      "$(R_3 + VR + R_4)$ lấy mẫu điện áp ra (mạch hồi tiếp)",
      "BJT1: phần tử điều khiển, mắc CC",
      "BJT2: so sánh và khuếch đại, mắc EC"
    ],
    "orderedOptions": [
      {
        "text": "$(R_3 + VR + R_4)$ lấy mẫu điện áp ra (mạch hồi tiếp)",
        "isCorrect": false
      },
      {
        "text": "BJT1: phần tử điều khiển, mắc CC",
        "isCorrect": false
      },
      {
        "text": "BJT2: chế độ khóa, mắc EC",
        "isCorrect": true
      },
      {
        "text": "BJT2: so sánh và khuếch đại, mắc EC",
        "isCorrect": false
      }
    ],
    "explanation": "- Nhánh phân áp $(R_3 + VR + R_4)$ lấy mẫu $U_{ra}$ đưa về cực B của `BJT2` (`a` đúng).\n  - `BJT1` nhận tín hiệu điều khiển ở B, lấy ra ở E (C nối nguồn vào cố định) $\\Rightarrow$ mắc **CC** (lặp emitter), làm phần tử điều khiển (`b` đúng).\n  - `BJT2` nhận tín hiệu vào ở B, xuất tín hiệu ở C, cực E nối vào điện áp chuẩn không đổi $U_Z$ (nối đất xoay chiều) $\\Rightarrow$ mắc **EC**, làm nhiệm vụ so sánh và khuếch đại ở **chế độ khuếch đại** (`d` đúng), không chạy ở chế độ khóa (`c` **sai**).",
    "image": "diagrams/fig_10_9_10.webp"
  },
  {
    "id": "10.11",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều có khâu hồi tiếp. Nêu biểu thức tính điện áp ra và điện áp ra nhỏ nhất, biết điôt Zener có điện áp ổn định là $U_Z$. Đáp án nào **sai**?",
    "correct": "Hình 2: $U_{ra\\min} = \\frac{R_1 + R + R_2}{R_2} U_Z$",
    "distractors": [
      "Hình 1: $U_{ra} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{R'' + R_4}\\right)$",
      "Hình 1: $U_{ra\\min} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{VR + R_4}\\right)$",
      "Hình 2: $U_{ra} = \\frac{R_1 + R + R_2}{R_2 + R''} U_Z$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $U_{ra} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{R'' + R_4}\\right)$",
        "isCorrect": false
      },
      {
        "text": "Hình 1: $U_{ra\\min} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{VR + R_4}\\right)$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $U_{ra} = \\frac{R_1 + R + R_2}{R_2 + R''} U_Z$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $U_{ra\\min} = \\frac{R_1 + R + R_2}{R_2} U_Z$",
        "isCorrect": true
      }
    ],
    "explanation": "- **Hình 1:** Bỏ qua dòng $I_{B2}$, điện áp tại cực B của `BJT2` bằng $U_Z + U_{BE2}$, theo phân áp:\n    $$U_Z + U_{BE2} = U_{ra}\\frac{R'' + R_4}{R_3 + VR + R_4} \\implies U_{ra} = (U_Z + U_{BE2})\\frac{R_3 + VR + R_4}{R'' + R_4} \\quad (\\text{`a` đúng}).$$\n    Khi con chạy lên đầu trên cùng (`Min`, $R'' = VR$), mẫu số đạt cực đại nên $U_{ra\\,\\min} = (U_Z + U_{BE2})\\frac{R_3 + VR + R_4}{VR + R_4}$ (`b` đúng).\n  - **Hình 2:** Do hồi tiếp âm qua `BJT` (lặp emitter), $V_- = V_+ = U_Z$, nên:\n    $$U_{ra}\\frac{R_2 + R''}{R_1 + R + R_2} = U_Z \\implies U_{ra} = \\frac{R_1 + R + R_2}{R_2 + R''} U_Z \\quad (\\text{`c` đúng}).$$\n    Để $U_{ra}$ đạt **nhỏ nhất**, mẫu số $R_2 + R''$ phải lớn nhất, tức $R'' = R$:\n    $$U_{ra\\,\\min} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z.$$\n    Biểu thức $\\frac{R_1 + R + R_2}{R_2} U_Z$ ứng với $R'' = 0$, tức là **$U_{ra\\,\\max}$**, không phải $U_{ra\\,\\min}$. Vậy `d` **sai**.\n\n**Lưu ý giáo trình:** Trên Hình 2 của `10.11`, hai đoạn trên và dưới con chạy của biến trở $R$ đều in mờ là `R` (thiếu dấu phẩy `R'`, `R''`), trong khi phương án `c` dùng `R''`",
    "images": [
      "diagrams/fig_10_11_12_h1.webp",
      "diagrams/fig_10_11_12_h2.webp"
    ]
  },
  {
    "id": "10.12",
    "chapter": 10,
    "stem": "Hình sau là một số mạch ổn định điện áp một chiều. Nêu biểu thức tính điện áp ra lớn nhất và nhỏ nhất, biết điôt Zener có điện áp ổn định là $U_Z$. Đáp án nào **sai**?",
    "correct": "Hình 2: $U_{ra\\max} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z$",
    "distractors": [
      "Hình 1: $U_{ra\\max} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{R_4}\\right)$",
      "Hình 1: $U_{ra\\min} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{VR + R_4}\\right)$",
      "Hình 2: $U_{ra\\min} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z$"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1: $U_{ra\\max} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{R_4}\\right)$",
        "isCorrect": false
      },
      {
        "text": "Hình 1: $U_{ra\\min} = (U_Z + U_{BE2})\\left(\\frac{R_3 + VR + R_4}{VR + R_4}\\right)$",
        "isCorrect": false
      },
      {
        "text": "Hình 2: $U_{ra\\max} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z$",
        "isCorrect": true
      },
      {
        "text": "Hình 2: $U_{ra\\min} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z$",
        "isCorrect": false
      }
    ],
    "explanation": "- **Hình 1:** Từ $U_{ra} = (U_Z + U_{BE2})\\frac{R_3 + VR + R_4}{R'' + R_4}$, đặt $R'' = 0$ (`Max`) cho `a` đúng và đặt $R'' = VR$ (`Min`) cho `b` đúng.\n  - **Hình 2:** Từ $U_{ra} = \\frac{R_1 + R + R_2}{R_2 + R''} U_Z$:\n    - Khi $R'' = R$, $U_{ra}$ đạt cực tiểu: $U_{ra\\,\\min} = \\frac{R_1 + R + R_2}{R_2 + R} U_Z$ (`d` đúng).\n    - Khi $R'' = 0$, $U_{ra}$ đạt cực đại: $U_{ra\\,\\max} = \\frac{R_1 + R + R_2}{R_2} U_Z$.\n    - Phương án `c` có biểu thức trùng hệt `d` nhưng gán cho $U_{ra\\,\\max}$ nên `c` **sai**.\n\n**Lưu ý giáo trình:** Trên Hình 2 của `10.12`, đoạn biến trở phía dưới con chạy bị in nhầm thành `R'` (đoạn trên in `R`), thiếu ký hiệu `R''`",
    "images": [
      "diagrams/fig_10_11_12_h1.webp",
      "diagrams/fig_10_11_12_h2.webp"
    ]
  },
  {
    "id": "10.13",
    "chapter": 10,
    "stem": "Hình sau là sơ đồ nguyên lý một bộ nguồn ổn áp thực tế. Hãy nêu chức năng của các khuếch đại thuật toán trong sơ đồ. Đáp án nào **sai**?",
    "correct": "IC2: bộ tích phân tỷ lệ tạo điện áp điều khiển cho IC3 theo quan hệ PI",
    "distractors": [
      "IC1: so sánh và khuếch đại sai lệch",
      "IC3: so sánh và khuếch đại sai lệch điện áp điều khiển đưa từ IC2 và điện áp từ cảm biến dòng tạo điện áp điều khiển BJT1",
      "IC2: bộ tích phân tạo điện áp điều khiển cho IC3"
    ],
    "orderedOptions": [
      {
        "text": "IC1: so sánh và khuếch đại sai lệch",
        "isCorrect": false
      },
      {
        "text": "IC2: bộ tích phân tỷ lệ tạo điện áp điều khiển cho IC3 theo quan hệ PI",
        "isCorrect": true
      },
      {
        "text": "IC3: so sánh và khuếch đại sai lệch điện áp điều khiển đưa từ IC2 và điện áp từ cảm biến dòng tạo điện áp điều khiển BJT1",
        "isCorrect": false
      },
      {
        "text": "IC2: bộ tích phân tạo điện áp điều khiển cho IC3",
        "isCorrect": false
      }
    ],
    "explanation": "- `IC1` là mạch khuếch đại vi sai đối xứng ($R_2 = R_3 = R_4 = R_5 = 470\\text{ k}\\Omega$), so sánh điện áp hồi tiếp từ $U_{ra}$ với điện áp đặt từ $VR$ và khuếch đại sai lệch (`a` đúng).\n  - `IC3` so sánh điện áp điều khiển từ `IC2` với điện áp tỷ lệ dòng tải từ cảm biến dòng $0{,}1\\ \\Omega$ để điều khiển `BJT1` (`c` đúng).\n  - Xét `IC2`: đầu vào đảo qua $R_6 = 10\\text{ k}\\Omega$, hồi tiếp gồm $C_1 = 1\\ \\mu\\text{F}$ mắc **song song** với $R_7 = 1\\text{ M}\\Omega \\gg R_6$ ($R_7$ là điện trở hạn chế độ lợi DC chống bão hòa). Hàm truyền của `IC2` là:\n    $$H(s) = -\\frac{R_7 / R_6}{1 + s R_7 C_1}$$\n    Đây là **bộ tích phân thực tế** (`d` đúng), không có thành phần tỷ lệ nối tiếp $R_s$ với $C_1$ như bộ tích phân tỷ lệ PI ($H_{PI}(s) = -\\frac{R_s + \\frac{1}{sC_1}}{R_6}$). Vậy `b` **sai**.",
    "image": "diagrams/fig_10_13_14.webp"
  },
  {
    "id": "10.14",
    "chapter": 10,
    "stem": "Hình sau là sơ đồ nguyên lý một bộ nguồn ổn áp thực tế. Xác định loại và cách mắc của các BJT có trong sơ đồ. Đáp án nào **sai**?",
    "correct": "BJT3: loại NPN, mắc EC",
    "distractors": [
      "BJT1: loại NPN, mắc EC",
      "BJT2: loại PNP, mắc EC",
      "BJT3: loại NPN, mắc CC"
    ],
    "orderedOptions": [
      {
        "text": "BJT1: loại NPN, mắc EC",
        "isCorrect": false
      },
      {
        "text": "BJT2: loại PNP, mắc EC",
        "isCorrect": false
      },
      {
        "text": "BJT3: loại NPN, mắc EC",
        "isCorrect": true
      },
      {
        "text": "BJT3: loại NPN, mắc CC",
        "isCorrect": false
      }
    ],
    "explanation": "- `BJT1`: mũi tên Emitter hướng ra $\\Rightarrow$ **NPN**; tín hiệu điều khiển vào B, ra ở C, cực E nối điôt ổn áp $D_1$ (đẳng thế cố định / nối đất xoay chiều) $\\Rightarrow$ mắc **EC** (`a` đúng).\n  - `BJT2`: mũi tên Emitter hướng vào cực B $\\Rightarrow$ **PNP**; vào ở B, ra ở C, cực E nối nguồn $+30\\text{ V}$ qua $R_{15} = 10\\ \\Omega$ (phía nguồn cố định) $\\Rightarrow$ mắc **EC** (`b` đúng).\n  - `BJT3`: mũi tên Emitter hướng ra $\\Rightarrow$ **NPN**; vào ở B, lấy ra ở E cấp cho tải $R_t$, còn cực C nối trực tiếp nguồn $+30\\text{ V}$ (nối đất xoay chiều) $\\Rightarrow$ mắc **CC** (lặp emitter, `d` đúng), không phải mắc EC (`c` **sai**).",
    "image": "diagrams/fig_10_13_14.webp"
  },
  {
    "id": "10.15",
    "chapter": 10,
    "stem": "Hình sau là một mạch ổn định điện áp một chiều. Hãy tính điện áp ra lớn nhất. Cho: $U_V = 30\\,\\text{V}$; $R_1 = 500\\,\\Omega$; $R_2 = 2{,}5\\,\\text{k}\\Omega$; $R_3 = 2{,}5\\,\\text{k}\\Omega$; $R_4 = 2{,}5\\,\\text{k}\\Omega$; $R = 1{,}5\\,\\text{k}\\Omega$; $\\text{IC}: \\mu\\text{A}7805$. Biểu thức tính điện áp ra: $U_{ra} = \\left(1 + \\frac{R_2 + R''}{R_1 + R'}\\right)\\frac{R_3}{R_3 + R_4} U_{XX}$. Đáp án nào **đúng**?",
    "correct": "$22{,}5\\,\\text{V}$",
    "distractors": [
      "$25{,}4\\,\\text{V}$",
      "$18{,}3\\,\\text{V}$",
      "$26{,}8\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$25{,}4\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$22{,}5\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$18{,}3\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$26{,}8\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- IC $\\mu\\text{A}7805$ có điện áp ổn định chuẩn $U_{XX} = 5\\text{ V}$. Đổi $R_1 = 500\\ \\Omega = 0{,}5\\text{ k}\\Omega$, biến trở $R = R' + R'' = 1{,}5\\text{ k}\\Omega$.\n  - Tính thừa số phân áp:\n    $$\\frac{R_3}{R_3 + R_4} U_{XX} = \\frac{2{,}5}{2{,}5 + 2{,}5} \\times 5 = 0{,}5 \\times 5 = 2{,}5\\text{ V}.$$\n  - Để $U_{ra}$ đạt **giá trị lớn nhất**, tử số $R_2 + R''$ lớn nhất và mẫu số $R_1 + R'$ nhỏ nhất, tức đặt con chạy ở vị trí $R' = 0$ và $R'' = R = 1{,}5\\text{ k}\\Omega$:\n    $$U_{ra\\,\\max} = \\left(1 + \\frac{2{,}5 + 1{,}5}{0{,}5 + 0}\\right) \\times 2{,}5 = \\left(1 + \\frac{4}{0{,}5}\\right) \\times 2{,}5 = (1 + 8) \\times 2{,}5 = 22{,}5\\text{ V}.$$\n  - Kiểm tra điều kiện vào-ra: $U_v - U_{ra\\,\\max} = 30 - 22{,}5 = 7{,}5\\text{ V} > 2\\text{ V}$, IC làm việc bình thường $\\Rightarrow$ chọn `b`.\n\n**Lưu ý giáo trình:** 1. **Lỗi in đáp án:** Phương án thứ tư in `26,8V` bị **thiếu tiền tố `d.`**.\n  2. **Lỗi hình vẽ:** Sơ đồ trên trang `166` (cho `10.15` và `10.16`) thiếu nhãn `R4`, `R'`, `R''` (biến trở in nhiều chữ `R` trùng nhau, nhánh trái chỉ ghi `R1`, `R3`) và vẽ đơn giản hóa so với biểu thức đề bài cung cấp (tính trực tiếp theo biểu thức đề cho)",
    "image": "diagrams/fig_10_15_16.webp"
  },
  {
    "id": "10.16",
    "chapter": 10,
    "stem": "Hình sau là một mạch ổn định điện áp một chiều. Hãy tính điện áp ra nhỏ nhất. Cho: $U_V = 30\\,\\text{V}$; $R_1 = 500\\,\\Omega$; $R_2 = 2{,}5\\,\\text{k}\\Omega$; $R_3 = 2{,}5\\,\\text{k}\\Omega$; $R_4 = 2{,}5\\,\\text{k}\\Omega$; $R = 1{,}5\\,\\text{k}\\Omega$; $\\text{IC}: \\mu\\text{A}7805$. Biểu thức tính điện áp ra: $U_{ra} = \\left(1 + \\frac{R_2 + R''}{R_1 + R'}\\right)\\frac{R_3}{R_3 + R_4} U_{XX}$. Đáp án nào **đúng**?",
    "correct": "$5{,}62\\,\\text{V}$",
    "distractors": [
      "$8{,}25\\,\\text{V}$",
      "$4{,}56\\,\\text{V}$",
      "$7{,}24\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$8{,}25\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$4{,}56\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$5{,}62\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$7{,}24\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Để $U_{ra}$ đạt **giá trị nhỏ nhất**, tử số nhỏ nhất và mẫu số lớn nhất, tức đặt $R' = R = 1{,}5\\text{ k}\\Omega$ và $R'' = 0$:\n    $$U_{ra\\,\\min} = \\left(1 + \\frac{2{,}5 + 0}{0{,}5 + 1{,}5}\\right) \\times \\frac{2{,}5}{2{,}5 + 2{,}5} \\times 5 = \\left(1 + \\frac{2{,}5}{2{,}0}\\right) \\times 2{,}5 = \\frac{9}{4} \\times \\frac{5}{2} = \\frac{45}{8} = 5{,}625\\text{ V} \\approx 5{,}62\\text{ V}.$$\n  - Vậy chọn `c` (`5,62V`).\n\n**Lưu ý giáo trình:** Sơ đồ thiếu nhãn `R4`, `R'`, `R''` giống `10.15`; giá trị chính xác $5{,}625\\text{ V}$ được sách làm tròn/cắt bớt về 2 chữ số thập phân thành `5,62V`",
    "image": "diagrams/fig_10_15_16.webp"
  },
  {
    "id": "10.17",
    "chapter": 10,
    "stem": "Hình sau là một mạch ổn định điện áp một chiều. Hãy tính điện áp ra lớn nhất. Cho: $R_1 = 3{,}3\\,\\text{k}\\Omega$; $R_2 = 3{,}3\\,\\text{k}\\Omega$; $R = 5{,}1\\,\\text{k}\\Omega$. Biểu thức tính điện áp ra: $U_{ra} = \\left(1 + \\frac{R_2 + R''}{R_1 + R'}\\right) U_{XX}$. Đáp án nào **đúng**?",
    "correct": "$17{,}73\\,\\text{V}$",
    "distractors": [
      "$19{,}25\\,\\text{V}$",
      "$15{,}63\\,\\text{V}$",
      "$21{,}15\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$17{,}73\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$19{,}25\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$15{,}63\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$21{,}15\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- IC là `7805` nên $U_{XX} = 5\\text{ V}$, tổng biến trở $R = R' + R'' = 5{,}1\\text{ k}\\Omega$.\n  - Để $U_{ra}$ đạt **lớn nhất**, đặt $R' = 0$ và $R'' = R = 5{,}1\\text{ k}\\Omega$:\n    $$U_{ra\\,\\max} = \\left(1 + \\frac{3{,}3 + 5{,}1}{3{,}3 + 0}\\right) \\times 5 = \\left(1 + \\frac{8{,}4}{3{,}3}\\right) \\times 5 = \\frac{11{,}7}{3{,}3} \\times 5 = \\frac{39}{11} \\times 5 = \\frac{195}{11} \\approx 17{,}7273\\text{ V} \\approx 17{,}73\\text{ V}.$$\n  - Kiểm tra điện áp sau chỉnh lưu: $U_{v,\\text{đỉnh}} \\approx 20\\sqrt{2} - 1{,}4 \\approx 26{,}88\\text{ V} > 17{,}73 + 2 = 19{,}73\\text{ V}$, đủ sụt áp cho `7805`. Chọn `a`.",
    "image": "diagrams/fig_10_17_18.webp"
  },
  {
    "id": "10.18",
    "chapter": 10,
    "stem": "Hình sau là một mạch ổn định điện áp một chiều. Hãy tính điện áp ra nhỏ nhất. Cho: $R_1 = 3{,}3\\,\\text{k}\\Omega$; $R_2 = 3{,}3\\,\\text{k}\\Omega$; $R = 5{,}1\\,\\text{k}\\Omega$. Biểu thức tính điện áp ra: $U_{ra} = \\left(1 + \\frac{R_2 + R''}{R_1 + R'}\\right) U_{XX}$. Đáp án nào **đúng**?",
    "correct": "$6{,}96\\,\\text{V}$",
    "distractors": [
      "$7{,}52\\,\\text{V}$",
      "$4{,}52\\,\\text{V}$",
      "$8{,}26\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "$7{,}52\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$4{,}52\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "$6{,}96\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "$8{,}26\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Để $U_{ra}$ đạt **nhỏ nhất**, đặt $R' = R = 5{,}1\\text{ k}\\Omega$ và $R'' = 0$:\n    $$U_{ra\\,\\min} = \\left(1 + \\frac{3{,}3 + 0}{3{,}3 + 5{,}1}\\right) \\times 5 = \\left(1 + \\frac{3{,}3}{8{,}4}\\right) \\times 5 = \\frac{11{,}7}{8{,}4} \\times 5 = \\frac{39}{28} \\times 5 = \\frac{195}{28} \\approx 6{,}9643\\text{ V} \\approx 6{,}96\\text{ V}.$$\n  - Kiểm tra điều kiện vào-ra: $U_{v,\\text{đỉnh}} \\approx 26{,}88\\text{ V} > 6{,}96 + 2\\text{ V}$, đạt yêu cầu $\\Rightarrow$ chọn `c`.\n\n**Lưu ý giáo trình:** Trên hình vẽ câu `10.18`, nửa trên biến trở in `R` và nửa dưới in `R'` (thiếu `R''`)",
    "image": "diagrams/fig_10_17_18.webp"
  },
  {
    "id": "10.19",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,7812$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $500\\,\\text{mA}$",
    "distractors": [
      "Là IC ổn áp nguồn dương",
      "Điện áp ra ổn định là $12\\,\\text{V}$",
      "Dòng ra danh định là $1\\,\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn dương",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $12\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $1\\,\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $500\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 7812$: `78` là họ ổn áp tuyến tính 3 chân nguồn **dương** (`a` đúng); không có chữ cái giữa `78` và `12` ứng với dòng ra danh định chuẩn **$1\\text{ A}$** (`c` đúng; dòng $500\\text{ mA}$ thuộc họ `78MXX` nên `d` **sai**); hai chữ số cuối `12` chỉ điện áp ra $+12\\text{ V}$ (`b` đúng)."
  },
  {
    "id": "10.20",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,78\\text{L}12$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $500\\,\\text{mA}$",
    "distractors": [
      "Là IC ổn áp nguồn dương",
      "Điện áp ra ổn định là $12\\,\\text{V}$",
      "Dòng ra danh định là $100\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn dương",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $12\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $500\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "Dòng ra danh định là $100\\,\\text{mA}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 78\\text{L}12$: `78` chỉ nguồn **dương** (`a` đúng), `12` chỉ điện áp ra $+12\\text{ V}$ (`b` đúng), còn chữ `L` (Low power) ứng với dòng ra danh định **$100\\text{ mA}$** (`d` đúng; $500\\text{ mA}$ là chữ `M` nên `c` **sai**)."
  },
  {
    "id": "10.21",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,79\\text{M}05$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $100\\,\\text{mA}$",
    "distractors": [
      "Là IC ổn áp nguồn âm",
      "Điện áp ra ổn định là $-5\\,\\text{V}$",
      "Dòng ra danh định là $500\\,\\text{mA}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn âm",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $-5\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $500\\,\\text{mA}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $100\\,\\text{mA}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 79\\text{M}05$: `79` là họ ổn áp nguồn **âm** (`a` đúng), `05` chỉ điện áp ra $-5\\text{ V}$ (`b` đúng), chữ `M` (Medium power) ứng với dòng ra danh định **$500\\text{ mA}$** (`c` đúng; $100\\text{ mA}$ là chữ `L` nên `d` **sai**)."
  },
  {
    "id": "10.22",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,78\\text{T}09$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $1\\,\\text{A}$",
    "distractors": [
      "Là IC ổn áp nguồn dương",
      "Điện áp ra ổn định là $9\\,\\text{V}$",
      "Dòng ra danh định là $3\\,\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn dương",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $9\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $1\\,\\text{A}$",
        "isCorrect": true
      },
      {
        "text": "Dòng ra danh định là $3\\,\\text{A}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 78\\text{T}09$: `78` là ổn áp nguồn **dương** (`a` đúng), `09` là điện áp ra $+9\\text{ V}$ (`b` đúng), chữ `T` ($\\mu\\text{A}78\\text{T}XX$ / $\\text{LM}78\\text{T}XX$) chỉ dòng ra danh định **$3\\text{ A}$** (`d` đúng; `c` $1\\text{ A}$ là loại không có chữ `T`, **sai**)."
  },
  {
    "id": "10.23",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,78\\text{H}12$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $500\\,\\text{mA}$",
    "distractors": [
      "Là IC ổn áp nguồn dương",
      "Điện áp ra ổn định là $12\\,\\text{V}$",
      "Dòng ra danh định là $5\\,\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn dương",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $12\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $500\\,\\text{mA}$",
        "isCorrect": true
      },
      {
        "text": "Dòng ra danh định là $5\\,\\text{A}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 78\\text{H}12$: `78` là ổn áp nguồn **dương** (`a` đúng), `12` là điện áp ra $+12\\text{ V}$ (`b` đúng), chữ `H` (High current, như $\\mu\\text{A}78\\text{H}12$) ứng với dòng ra danh định **$5\\text{ A}$** (`d` đúng; `c` $500\\text{ mA}$ **sai**)."
  },
  {
    "id": "10.24",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\text{LM}34012$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Điện áp ra ổn định là $-12\\,\\text{V}$",
    "distractors": [
      "Là IC ổn áp nguồn dương",
      "Điện áp ra ổn định là $12\\,\\text{V}$",
      "Dòng ra danh định là $1\\,\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn dương",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $12\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $1\\,\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $-12\\,\\text{V}$",
        "isCorrect": true
      }
    ],
    "explanation": "- Dòng $\\text{LM}340\\text{-}XX$ (tương đương họ `78XX`) là IC ổn áp nguồn **dương** cố định, dòng danh định $1\\text{ A}$; đuôi `12` cho điện áp ra $+12\\text{ V}$. Vậy `a`, `b`, `c` đúng; `d` (`-12V`, thuộc dòng `LM320-12`) là **sai**.\n\n**Lưu ý giáo trình:** Ký hiệu `LM34012` trong đề in thiếu dấu gạch nối giữa `340` và `12` (chuẩn là `LM340-12` hoặc `LM340T-12`)"
  },
  {
    "id": "10.25",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\text{LM}32012$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Điện áp ra ổn định là $12\\,\\text{V}$",
    "distractors": [
      "Là IC ổn áp nguồn âm",
      "Dòng ra danh định là $1\\,\\text{A}$",
      "Điện án ra ổn định là $-12\\,\\text{V}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn âm",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $12\\,\\text{V}$",
        "isCorrect": true
      },
      {
        "text": "Dòng ra danh định là $1\\,\\text{A}$",
        "isCorrect": false
      },
      {
        "text": "Điện án ra ổn định là $-12\\,\\text{V}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Dòng $\\text{LM}320\\text{-}XX$ (tương đương họ `79XX`) là IC ổn áp nguồn **âm** cố định, dòng danh định $1\\text{ A}$; đuôi `12` cho điện áp ra $-12\\text{ V}$. Vì vậy `a`, `c`, `d` (sửa lỗi chính tả) đúng; `b` (`12V`) là **sai**.\n\n**Lưu ý giáo trình:** 1. Phương án `d` bị lỗi chính tả in **`\"Điện án\"`** thay cho **`\"Điện áp\"`**.\n  2. Ký hiệu `LM32012` in thiếu dấu gạch nối (chuẩn là `LM320-12`)"
  },
  {
    "id": "10.26",
    "chapter": 10,
    "stem": "Một IC ổn áp có ký hiệu $\\mu\\text{A}\\,79\\text{T}09$. Phát biểu nào dưới đây là **sai**?",
    "correct": "Dòng ra danh định là $1\\,\\text{A}$",
    "distractors": [
      "Là IC ổn áp nguồn âm",
      "Điện áp ra ổn định là $-9\\,\\text{V}$",
      "Dòng ra danh định là $3\\,\\text{A}$"
    ],
    "orderedOptions": [
      {
        "text": "Là IC ổn áp nguồn âm",
        "isCorrect": false
      },
      {
        "text": "Điện áp ra ổn định là $-9\\,\\text{V}$",
        "isCorrect": false
      },
      {
        "text": "Dòng ra danh định là $1\\,\\text{A}$",
        "isCorrect": true
      },
      {
        "text": "Dòng ra danh định là $3\\,\\text{A}$",
        "isCorrect": false
      }
    ],
    "explanation": "- Trong ký hiệu $\\mu\\text{A}\\ 79\\text{T}09$: `79` là ổn áp nguồn **âm** (`a` đúng), `09` là điện áp ra $-9\\text{ V}$ (`b` đúng), chữ `T` ứng với dòng ra danh định **$3\\text{ A}$** (`d` đúng; `c` $1\\text{ A}$ **sai**)."
  },
  {
    "id": "10.27",
    "chapter": 10,
    "stem": "Sơ đồ nối IC ổn áp thường như các hình sau. Phát biểu nào dưới đây là **sai**?",
    "correct": "Các khuếch đại thuật toán chỉ dùng nguồn nuôi đơn cực",
    "distractors": [
      "Hình 1 là bộ nguồn đơn cực dương",
      "Hình 2 là bộ nguồn lưỡng cực",
      "Các tụ điện $C_1 = (0{,}1 \\div 1)\\,\\mu\\text{F}$, $C_2 = 0{,}1\\,\\mu\\text{F}$ để cải thiện quá trình quá độ và lọc nhiễu tần số cao"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1 là bộ nguồn đơn cực dương",
        "isCorrect": false
      },
      {
        "text": "Hình 2 là bộ nguồn lưỡng cực",
        "isCorrect": false
      },
      {
        "text": "Các tụ điện $C_1 = (0{,}1 \\div 1)\\,\\mu\\text{F}$, $C_2 = 0{,}1\\,\\mu\\text{F}$ để cải thiện quá trình quá độ và lọc nhiễu tần số cao",
        "isCorrect": false
      },
      {
        "text": "Các khuếch đại thuật toán chỉ dùng nguồn nuôi đơn cực",
        "isCorrect": true
      }
    ],
    "explanation": "- Hình 1 chỉ tạo một mức điện áp dương $U_{ra} > 0$ so với mass $\\Rightarrow$ nguồn đơn cực dương (`a` đúng).\n  - Hình 2 tạo hai mức điện áp đối xứng $+15\\text{ V}$ và $-15\\text{ V}$ so với dây chung `0V` $\\Rightarrow$ nguồn lưỡng cực (`b` đúng).\n  - Tụ $C_1, C_2$ nối sát chân IC dùng để khử tự kích, lọc nhiễu cao tần và cải thiện đáp ứng quá độ (`c` đúng).\n  - Các khuếch đại thuật toán (OA) thông thường được cấp **nguồn nuôi lưỡng cực** đối xứng $\\pm U_{CC}$ (chính là công dụng phổ biến của Hình 2); chỉ một số IC/mạch chuyên dụng mới dùng nguồn đơn cực. Do đó khẳng định *\"chỉ dùng nguồn nuôi đơn cực\"* ở `d` là **sai**.\n\n**Lưu ý giáo trình:** 1. Ký hiệu IC in tiền tố `W` (`W78XX`, `W79XX` — quy ước cũ thay cho `\\mu A`/`LM`).\n  2. Trên `W79XX` ở Hình 2, sách ghi nhầm số chân `3` bên đầu vào và `2` bên đầu ra (chuẩn TO-220 của họ `79XX` là chân `1 = GND`, chân `2 = IN`, chân `3 = OUT`)",
    "images": [
      "diagrams/fig_10_27_1.webp",
      "diagrams/fig_10_27_2.webp"
    ]
  },
  {
    "id": "10.28",
    "chapter": 10,
    "stem": "Hình sau là một số nguồn ổn áp một chiều dùng IC ổn áp. Chú giải nào dưới đây là **sai**?",
    "correct": "Sơ đồ hình 2 điện áp ra lớn hơn điện áp ra của IC ổn áp",
    "distractors": [
      "Sơ đồ hình 1 tạo điện áp ra lớn hơn điện áp IC: $U_{ra} = U_{XX} + U_Z$",
      "Sơ đồ hình 2 tạo dòng ra lớn hơn dòng danh định của IC: $I_{ra} = I_C + I_2 = (1 + \\beta) I_2 - \\beta\\frac{U_{EB}}{R}$",
      "Sơ đồ hình 3 cho phép điều chỉnh được điện áp ra"
    ],
    "orderedOptions": [
      {
        "text": "Sơ đồ hình 1 tạo điện áp ra lớn hơn điện áp IC: $U_{ra} = U_{XX} + U_Z$",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 2 tạo dòng ra lớn hơn dòng danh định của IC: $I_{ra} = I_C + I_2 = (1 + \\beta) I_2 - \\beta\\frac{U_{EB}}{R}$",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 3 cho phép điều chỉnh được điện áp ra",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 2 điện áp ra lớn hơn điện áp ra của IC ổn áp",
        "isCorrect": true
      }
    ],
    "explanation": "- **Hình 1:** Chân chung `2` của IC được nâng lên điện thế $+U_Z$, nên $U_{ra} = U_{XX} + U_Z > U_{XX}$ (`a` đúng).\n  - **Hình 2:** Bỏ qua dòng tĩnh của IC ($I_1 \\approx I_2$), áp dụng KCL tại cực B của BJT PNP:\n    $$I_B = I_1 - I_R \\approx I_2 - \\frac{U_{EB}}{R} \\implies I_C = \\beta I_B = \\beta I_2 - \\beta\\frac{U_{EB}}{R}.$$\n    Tại nút đầu ra:\n    $$I_{ra} = I_C + I_2 = (1 + \\beta)I_2 - \\beta\\frac{U_{EB}}{R} \\quad (\\text{`b` đúng}).$$\n    Tuy nhiên, chân `2` của `W78XX` vẫn nối trực tiếp xuống mass `-` và chân `3` nối trực tiếp ra đầu ra `+` nên $U_{ra} = U_{XX}$ (bằng đúng điện áp ra của IC, chỉ mở rộng **dòng ra**, không nâng áp ra). Vì vậy `d` **sai**.\n  - **Hình 3:** `LM117` cho phép điều chỉnh $U_{ra} \\approx 1{,}25\\left(1 + \\frac{R_2}{R_1}\\right)$ bằng biến trở $R_2$ (`c` đúng).",
    "images": [
      "diagrams/fig_10_28_1.webp",
      "diagrams/fig_10_28_2.webp",
      "diagrams/fig_10_28_3.webp"
    ]
  },
  {
    "id": "10.29",
    "chapter": 10,
    "stem": "Nói về ưu nhược điểm của bộ nguồn ổn áp tuyến tính, phát biểu nào dưới đây là **sai**?",
    "correct": "Bộ nguồn tuyến tính luôn rẻ hơn bộ nguồn ổn áp xung (bộ nguồn đóng ngắt-Switching Power)",
    "distractors": [
      "Bộ nguồn ổn áp tuyến tính có ba ưu điểm chính sau: có cấu tạo đơn giản, vận hành êm và có khả năng chịu tải (không gây ra nhiễu ở đầu ra và tự động đáp ứng theo tải) và trong trường hợp công suất nhỏ hơn $10\\,\\text{W}$ thì nó rẻ hơn bộ nguồn đóng ngắt",
      "Nhược điểm của bộ nguồn ổn áp tuyến tính là nó chỉ có khả năng tạo điện áp ra thấp hơn điện áp đầu vào; điện áp ra luôn có dạng giống như điện áp vào, không có sự cách ly về mặt điện giữa đầu vào và đầu ra",
      "Do điện áp đầu vào thường nhận được từ bộ chỉnh lưu cuộn thứ cấp máy biến áp tần số $50 \\div 60\\,\\text{Hz}$ nên thiết bị có trọng lượng và kích thước lớn, đây là nhược điểm lớn nhất của bộ nguồn này. Dải làm việc của bộ nguồn tuyến tính cũng rất nhỏ. Ngoài ra, bộ nguồn ổn áp tuyến tính có hiệu suất vào khoảng $30 \\div 60\\%$. Phần công suất tổn hao là do chênh lệch điện áp, vì vậy cần thêm bộ tản nhiệt có kích thước lớn"
    ],
    "orderedOptions": [
      {
        "text": "Bộ nguồn ổn áp tuyến tính có ba ưu điểm chính sau: có cấu tạo đơn giản, vận hành êm và có khả năng chịu tải (không gây ra nhiễu ở đầu ra và tự động đáp ứng theo tải) và trong trường hợp công suất nhỏ hơn $10\\,\\text{W}$ thì nó rẻ hơn bộ nguồn đóng ngắt",
        "isCorrect": false
      },
      {
        "text": "Nhược điểm của bộ nguồn ổn áp tuyến tính là nó chỉ có khả năng tạo điện áp ra thấp hơn điện áp đầu vào; điện áp ra luôn có dạng giống như điện áp vào, không có sự cách ly về mặt điện giữa đầu vào và đầu ra",
        "isCorrect": false
      },
      {
        "text": "Do điện áp đầu vào thường nhận được từ bộ chỉnh lưu cuộn thứ cấp máy biến áp tần số $50 \\div 60\\,\\text{Hz}$ nên thiết bị có trọng lượng và kích thước lớn, đây là nhược điểm lớn nhất của bộ nguồn này. Dải làm việc của bộ nguồn tuyến tính cũng rất nhỏ. Ngoài ra, bộ nguồn ổn áp tuyến tính có hiệu suất vào khoảng $30 \\div 60\\%$. Phần công suất tổn hao là do chênh lệch điện áp, vì vậy cần thêm bộ tản nhiệt có kích thước lớn",
        "isCorrect": false
      },
      {
        "text": "Bộ nguồn tuyến tính luôn rẻ hơn bộ nguồn ổn áp xung (bộ nguồn đóng ngắt-Switching Power)",
        "isCorrect": true
      }
    ],
    "explanation": "- Các ý `a`, `b`, `c` phản ánh đúng đặc điểm của nguồn ổn áp tuyến tính: chỉ rẻ hơn nguồn xung ở dải công suất nhỏ ($< 10\\text{ W}$), hiệu suất thấp ($30\\text{--}60\\%$), chỉ hạ áp và không cách ly (bản thân mạch ổn áp tuyến tính), biến áp 50–60 Hz và tản nhiệt cồng kềnh.\n  - Ở công suất trung bình và lớn, biến áp tần số lưới, tụ lọc dung lượng lớn và khối tản nhiệt làm bộ nguồn tuyến tính **đắt hơn** nhiều so với bộ nguồn ổn áp xung (trái với `a` và `10.30c`). Do đó khẳng định *\"luôn rẻ hơn\"* ở `d` là **sai**."
  },
  {
    "id": "10.30",
    "chapter": 10,
    "stem": "Nói về ưu điểm của bộ nguồn ổn áp xung (ổn áp kiểu đóng ngắt), phát biểu nào dưới đây là **sai**?",
    "correct": "Đáp ứng với sự thay đổi của tải và điện áp vào nhanh hơn bộ nguồn tuyến tính",
    "distractors": [
      "Hiệu suất cao từ $68$ đến $90\\%$, giảm được kích thước bộ tản nhiệt",
      "Do điện áp ra được băm thành các xung áp nên điện áp dao động dẫn tới nếu sử dụng máy biến áp sẽ tạo ra được nhiều đầu ra có cấp điện áp ổn định khác nhau. Mặt khác, khi có máy biến áp cách ly thì điện áp ra độc lập với điện áp vào, có thể nâng hạ áp tùy ý",
      "Dải công suất ra cao hơn thì kích thước và giá thành của bộ nguồn đóng cắt là thấp hơn bộ nguồn tuyến tính"
    ],
    "orderedOptions": [
      {
        "text": "Hiệu suất cao từ $68$ đến $90\\%$, giảm được kích thước bộ tản nhiệt",
        "isCorrect": false
      },
      {
        "text": "Do điện áp ra được băm thành các xung áp nên điện áp dao động dẫn tới nếu sử dụng máy biến áp sẽ tạo ra được nhiều đầu ra có cấp điện áp ổn định khác nhau. Mặt khác, khi có máy biến áp cách ly thì điện áp ra độc lập với điện áp vào, có thể nâng hạ áp tùy ý",
        "isCorrect": false
      },
      {
        "text": "Dải công suất ra cao hơn thì kích thước và giá thành của bộ nguồn đóng cắt là thấp hơn bộ nguồn tuyến tính",
        "isCorrect": false
      },
      {
        "text": "Đáp ứng với sự thay đổi của tải và điện áp vào nhanh hơn bộ nguồn tuyến tính",
        "isCorrect": true
      }
    ],
    "explanation": "- Các ý `a`, `b`, `c` đều là ưu điểm đúng của nguồn ổn áp xung (hiệu suất $68\\text{--}90\\%$, biến áp xung nhỏ gọn tạo nhiều cấp áp cách ly và nâng/hạ áp, giá thành/kích thước nhỏ hơn ở công suất cao).\n  - Do nguyên lý điều chế xung gián đoạn theo chu kỳ và sự có mặt của bộ lọc LC đầu ra, đáp ứng quá độ của bộ nguồn xung **chậm hơn** bộ nguồn tuyến tính (điều chỉnh liên tục; khớp với `10.31c`). Vì vậy `d` **sai**."
  },
  {
    "id": "10.31",
    "chapter": 10,
    "stem": "Nói về nhược điểm của bộ nguồn ổn áp xung (ổn áp kiểu đóng ngắt), phát biểu nào dưới đây là **sai**?",
    "correct": "Những nhược điểm của bộ nguồn ổn áp xung không thể khắc phục bởi người thiết kế và tác động của chúng đến hệ thống không thể giảm được",
    "distractors": [
      "Cấu tạo phức tạp hơn bộ nguồn tuyến tính",
      "Tạo nhiễu ở đầu ra, đầu vào và phát tán ra môi trường nên cần có bộ lọc và bộ chống từ tính",
      "Do bộ nguồn gián đoạn nên đáp ứng với sự thay đổi của tải và điện áp vào chậm hơn bộ nguồn tuyến tính"
    ],
    "orderedOptions": [
      {
        "text": "Cấu tạo phức tạp hơn bộ nguồn tuyến tính",
        "isCorrect": false
      },
      {
        "text": "Tạo nhiễu ở đầu ra, đầu vào và phát tán ra môi trường nên cần có bộ lọc và bộ chống từ tính",
        "isCorrect": false
      },
      {
        "text": "Do bộ nguồn gián đoạn nên đáp ứng với sự thay đổi của tải và điện áp vào chậm hơn bộ nguồn tuyến tính",
        "isCorrect": false
      },
      {
        "text": "Những nhược điểm của bộ nguồn ổn áp xung không thể khắc phục bởi người thiết kế và tác động của chúng đến hệ thống không thể giảm được",
        "isCorrect": true
      }
    ],
    "explanation": "- `a`, `b`, `c` đều mô tả đúng các nhược điểm của nguồn xung (phức tạp, phát nhiễu EMI cần lọc/chống nhiễu, đáp ứng quá độ chậm hơn nguồn tuyến tính).\n  - Người thiết kế hoàn toàn có thể **khắc phục và giảm thiểu** tác động của các nhược điểm này (dùng mạch lọc EMI đầu vào/ra, bọc chắn từ tính, mạch dập xung snubber, tăng tần số đóng ngắt để cải thiện đáp ứng, thiết kế vòng bù hồi tiếp và bố trí PCB hợp lý). Do đó `d` **sai**."
  },
  {
    "id": "10.32",
    "chapter": 10,
    "stem": "Bộ nguồn đóng ngắt (Switching Power) dựa trên các sơ đồ băm xung áp một chiều (cũn gọi là bộ đổi điện). Nguyên lý hoạt động của bộ băm xung áp một chiều là điện áp một chiều đưa tới đầu vào được một khoá điện tử lúc đóng, lúc mở, chuyển thành chuỗi xung (tần số chuỗi xung này khá cao từ $10\\,\\text{kHz}$ đến $500\\,\\text{kHz}$). Xung điện áp ra có dạng hình chữ nhật, sau đó qua mạch chỉnh lưu và lọc thành điện áp một chiều đưa ra ngoài. Các sơ đồ đổi điện có biến áp cách ly có các loại nêu trong hình sau. Chú giải nào dưới đây là **sai**?",
    "correct": "Hình 1 là bộ đổi điện nạp hay đồng pha ngắt (flyback), hình 2 là bộ đổi điện trực tiếp hay đồng pha dẫn (forward)",
    "distractors": [
      "Hình 1 là bộ đổi điện trực tiếp hay đồng pha dẫn (forward), hình 2 là bộ đổi điện nạp hay đồng pha ngắt (flyback)",
      "Trong sơ đồ hình 1 năng lượng từ biến áp được truyền đến tải khi tranzito dẫn",
      "Trong sơ đồ hình 2 năng lượng từ biến áp được truyền đến tải khi tranzito ngắt"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1 là bộ đổi điện trực tiếp hay đồng pha dẫn (forward), hình 2 là bộ đổi điện nạp hay đồng pha ngắt (flyback)",
        "isCorrect": false
      },
      {
        "text": "Hình 1 là bộ đổi điện nạp hay đồng pha ngắt (flyback), hình 2 là bộ đổi điện trực tiếp hay đồng pha dẫn (forward)",
        "isCorrect": true
      },
      {
        "text": "Trong sơ đồ hình 1 năng lượng từ biến áp được truyền đến tải khi tranzito dẫn",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 2 năng lượng từ biến áp được truyền đến tải khi tranzito ngắt",
        "isCorrect": false
      }
    ],
    "explanation": "- **Hình 1:** $W_1$ và $W_2$ có chấm cực tính cùng ở đầu trên (cùng pha). Khi `BJT` dẫn, đầu trên $W_1$ dương $\\Rightarrow$ đầu trên $W_2$ dương $\\Rightarrow$ $D1$ dẫn, truyền năng lượng trực tiếp qua $L$ ra tải (`c` đúng) $\\Rightarrow$ đây là bộ đổi điện trực tiếp / đồng pha dẫn (**forward**).\n  - **Hình 2:** $W_1$ chấm ở đầu dưới còn $W_2$ chấm ở đầu trên (ngược pha). Khi `BJT` dẫn, đầu trên $W_2$ âm làm $D$ khóa, năng lượng tích vào lõi từ của `BA`; khi `BJT` ngắt, cực tính đảo chiều làm $D$ dẫn truyền năng lượng từ biến áp ra tải (`d` đúng) $\\Rightarrow$ đây là bộ đổi điện nạp / đồng pha ngắt (**flyback**).\n  - Do đó `a` đúng và `b` (tráo ngược tên gọi hai mạch) **sai**.\n\n**Lưu ý giáo trình:** Đề bài in sai chính tả **`\"cũn gọi\"`** thay cho **`\"cũng gọi\"`**",
    "image": "diagrams/fig_10_32_33.webp"
  },
  {
    "id": "10.33",
    "chapter": 10,
    "stem": "Xét sơ đồ hai bộ băm xung áp một chiều (bộ đổi điện) có biến áp cách ly hình sau. Chú giải nào dưới đây là **sai**?",
    "correct": "Chiều quấn các cuộn dây trong biến áp của hai sơ đồ hình 1 và hình 2 là giống nhau",
    "distractors": [
      "Trong sơ đồ hình 1, khi BJT dẫn năng lượng từ biến áp được truyền qua tải và cuộn $L$ được tích năng lượng. Khi BJT ngắt năng lượng tích lũy trong cuộn $L$ duy trì dòng điện tải",
      "Trong sơ đồ hình 2, khi BJT dẫn năng lượng tích lũy vào biến áp dưới dạng năng lượng từ trường. Khi BJT ngắt năng lượng đã tích lũy trong biến áp được truyền qua tải. Dòng qua tải khi BJT dẫn do tụ $C$ cung cấp",
      "Trong sơ đồ hình 1, sau khi tranzito ngắt, năng lượng còn dư trong mạch từ đưa trở lại mạch qua cuộn dây chống bão hòa từ $W_3$"
    ],
    "orderedOptions": [
      {
        "text": "Trong sơ đồ hình 1, khi BJT dẫn năng lượng từ biến áp được truyền qua tải và cuộn $L$ được tích năng lượng. Khi BJT ngắt năng lượng tích lũy trong cuộn $L$ duy trì dòng điện tải",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 2, khi BJT dẫn năng lượng tích lũy vào biến áp dưới dạng năng lượng từ trường. Khi BJT ngắt năng lượng đã tích lũy trong biến áp được truyền qua tải. Dòng qua tải khi BJT dẫn do tụ $C$ cung cấp",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1, sau khi tranzito ngắt, năng lượng còn dư trong mạch từ đưa trở lại mạch qua cuộn dây chống bão hòa từ $W_3$",
        "isCorrect": false
      },
      {
        "text": "Chiều quấn các cuộn dây trong biến áp của hai sơ đồ hình 1 và hình 2 là giống nhau",
        "isCorrect": true
      }
    ],
    "explanation": "- `a` mô tả đúng cơ chế mạch Forward (khi BJT dẫn, $D1$ dẫn cấp tải và nạp $L$; khi BJT ngắt, $L$ xả qua điôt đệm $D2$ nuôi tải).\n  - `b` mô tả đúng cơ chế mạch Flyback (nạp từ trường khi BJT dẫn và $C$ nuôi tải; phóng năng lượng qua $D$ khi BJT ngắt).\n  - `c` mô tả đúng vai trò cuộn hồi năng lượng/chống bão hòa từ $W_3$ và $D3$ trong mạch Forward.\n  - Xét dấu chấm cực tính: ở Hình 1, $W_1$ và $W_2$ có chấm cùng phía trên (cùng chiều quấn) kèm cuộn $W_3$ chấm ở dưới; ở Hình 2, $W_1$ chấm ở dưới còn $W_2$ chấm ở trên (ngược chiều quấn). Vậy chiều quấn biến áp ở hai hình **khác nhau** $\\Rightarrow$ `d` **sai**.",
    "image": "diagrams/fig_10_32_33.webp"
  },
  {
    "id": "10.34",
    "chapter": 10,
    "stem": "Xét sơ đồ hai bộ băm xung áp một chiều (bộ đổi điện) có biến áp cách ly hình sau. Chú giải nào dưới đây là **sai**?",
    "correct": "Sơ đồ hình 1 có ưu điểm là không có thành phần một chiều chảy qua biến áp",
    "distractors": [
      "Hình 1 và hình 2 đều là các bộ băm xung áp một chiều kiểu nửa cầu. Hình 2 là bộ băm xung áp một chiều kiểu nửa cầu dùng tụ điện",
      "Trong sơ đồ hình 1, hai tranzito được kích thích đồng pha, sơ đồ giống như hai mạch đồng pha dẫn mắc nối tiếp. Năng lượng từ hóa còn dư trong mạch từ được đưa trở lại nguồn qua các điôt $D3$ và $D4$. Bắt đầu từng chu kỳ, biến áp được khử từ nên không bị bão hòa",
      "Trong sơ đồ hình 2, hai tranzito được kích thích ngược pha. Hai tranzito BJT1 và BJT2 lần lượt được điều khiển dẫn ngắt và tạo ra điện áp xung trên cuộn sơ cấp của biến áp BA"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1 và hình 2 đều là các bộ băm xung áp một chiều kiểu nửa cầu. Hình 2 là bộ băm xung áp một chiều kiểu nửa cầu dùng tụ điện",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 1, hai tranzito được kích thích đồng pha, sơ đồ giống như hai mạch đồng pha dẫn mắc nối tiếp. Năng lượng từ hóa còn dư trong mạch từ được đưa trở lại nguồn qua các điôt $D3$ và $D4$. Bắt đầu từng chu kỳ, biến áp được khử từ nên không bị bão hòa",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ hình 2, hai tranzito được kích thích ngược pha. Hai tranzito BJT1 và BJT2 lần lượt được điều khiển dẫn ngắt và tạo ra điện áp xung trên cuộn sơ cấp của biến áp BA",
        "isCorrect": false
      },
      {
        "text": "Sơ đồ hình 1 có ưu điểm là không có thành phần một chiều chảy qua biến áp",
        "isCorrect": true
      }
    ],
    "explanation": "- `a` đúng theo phân loại của giáo trình (Hình 1 là nửa cầu bất đối xứng hai khóa đồng pha, Hình 2 là nửa cầu dùng tụ điện).\n  - `b` đúng: ở Hình 1, `BJT1` và `BJT2` dẫn đồng pha; khi cả hai ngắt, dòng từ hóa khép mạch qua `D4` và `D3` trả năng lượng về nguồn $U_{in}$, khử từ lõi mỗi chu kỳ.\n  - `c` đúng: ở Hình 2, `BJT1` và `BJT2` kích thích ngược pha luân phiên đóng ngắt, đặt điện áp xung đối xứng $\\pm \\frac{1}{2}U_{in}$ lên cuộn sơ cấp $W_1$.\n  - Ở **Hình 1**, cả khi `BJT1, BJT2` dẫn ($+U_{in}$ đặt lên $W_1$) lẫn khi `D3, D4` hoàn năng lượng, dòng qua $W_1$ chỉ chạy **một chiều** từ đầu trên xuống đầu dưới ($i_{W1} \\ge 0$) và thứ cấp $W_2$ chỉ dẫn một chiều qua $D1$, nên **có thành phần một chiều** chảy qua biến áp. Ngược lại, **không có thành phần một chiều chảy qua biến áp** chính là ưu điểm của **Hình 2** (nhờ hai tụ $C_1, C_2$ chặn thành phần DC và kích từ đối xứng hai chiều). Do đó `d` **sai**.\n\n**Lưu ý giáo trình:** Câu bị tách qua 2 trang (`169` và `[170]`); trên Hình 2 trang `169`, cả hai nửa cuộn thứ cấp đều ghi trùng ký hiệu `W_2` (không phân biệt `W_2'`, `W_2''`)",
    "images": [
      "diagrams/fig_10_34_1.webp",
      "diagrams/fig_10_34_2.webp"
    ]
  },
  {
    "id": "10.35",
    "chapter": 10,
    "stem": "Xét sơ đồ hai bộ băm xung áp một chiều (bộ đổi điện) có biến áp cách ly hình sau. Chú giải nào dưới đây là **sai**?",
    "correct": "Trong thực tế dễ tạo được bộ băm xung áp một chiều kiểu cầu đối xứng hoàn toàn.",
    "distractors": [
      "Hình 1 là bộ băm xung áp một chiều kiểu cầu không đối xứng, hình 2 là bộ băm xung áp một chiều kiểu cầu đối xứng",
      "Bộ băm xung áp một chiều kiểu cầu gồm hai bộ đổi điện đồng pha dẫn làm việc ngược pha nhau. Tần số dòng xung qua cuộn thứ cấp so với băm xung nửa cầu tăng gấp 2 lần nên trị số điện cảm $L$ và tụ lọc $C$ cũng giảm đi",
      "Trong sơ đồ cầu đối xứng hình 2 năng lượng được truyền qua biến áp trong cả chu kỳ xung. Trong khi đó mạch cầu không đối xứng hình 1 chỉ truyền năng lượng qua biến áp trong một phần của chu kỳ (thường không lớn hơn $50\\%$). Do đó cấu trúc mạch đối xứng thích hợp với công suất lớn"
    ],
    "orderedOptions": [
      {
        "text": "Hình 1 là bộ băm xung áp một chiều kiểu cầu không đối xứng, hình 2 là bộ băm xung áp một chiều kiểu cầu đối xứng",
        "isCorrect": false
      },
      {
        "text": "Bộ băm xung áp một chiều kiểu cầu gồm hai bộ đổi điện đồng pha dẫn làm việc ngược pha nhau. Tần số dòng xung qua cuộn thứ cấp so với băm xung nửa cầu tăng gấp 2 lần nên trị số điện cảm $L$ và tụ lọc $C$ cũng giảm đi",
        "isCorrect": false
      },
      {
        "text": "Trong sơ đồ cầu đối xứng hình 2 năng lượng được truyền qua biến áp trong cả chu kỳ xung. Trong khi đó mạch cầu không đối xứng hình 1 chỉ truyền năng lượng qua biến áp trong một phần của chu kỳ (thường không lớn hơn $50\\%$). Do đó cấu trúc mạch đối xứng thích hợp với công suất lớn",
        "isCorrect": false
      },
      {
        "text": "Trong thực tế dễ tạo được bộ băm xung áp một chiều kiểu cầu đối xứng hoàn toàn.",
        "isCorrect": true
      }
    ],
    "explanation": "- Các ý `a`, `b`, `c` đều đúng theo lý thuyết bộ biến đổi xung cầu đối xứng và không đối xứng trong giáo trình.\n  - Trong thực tế **rất khó** chế tạo bộ băm xung kiểu cầu **đối xứng hoàn toàn** vì sự sai lệch tham số giữa các tranzito đóng/ngắt (thời gian đóng/ngắt $t_{on}, t_{off}$, sụt áp bão hòa $V_{CE(\\text{sat})}$) và độ rộng xung điều khiển ở hai nửa chu kỳ sẽ sinh ra thành phần điện áp một chiều dư đặt lên cuộn sơ cấp biến áp, dễ gây bão hòa lõi từ nếu không có biện pháp cân bằng dòng hoặc tụ chặn DC. Do đó `d` **sai**.\n\n**Lưu ý giáo trình:** 1. Hình 1 có lỗi vẽ mạch: cực `-` của $U_{in}$ vẽ nối vào đường dây giữa tới điểm giữa sơ cấp trong khi `BJT2` và `D4` nằm trên một đường dây đáy tách rời bên dưới; phía thứ cấp thiếu dây nối điểm giữa cuộn thứ cấp về dây `-` tải và điôt `D2` vẽ hướng mũi tên sang trái trên đường hồi về.\n  2. Cả Hình 1 và Hình 2 đều ghi trùng nhãn `W_2` cho hai nửa cuộn thứ cấp (Hình 1 cũng ghi trùng `W_1` cho hai nửa sơ cấp)",
    "images": [
      "diagrams/fig_10_35_1.webp",
      "diagrams/fig_10_35_2.webp"
    ]
  }
];
