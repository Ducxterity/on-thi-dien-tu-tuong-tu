// Bộ sinh số ngẫu nhiên theo seed & bộ đổi chỉ số / số liệu tự động cho môn Kỹ thuật Điện tử tương tự
// Chỉ biến đổi các câu tính toán độc lập (không có hình vẽ cố định số liệu) để đảm bảo 100% nhất quán toán học

export function createRng(seed) {
  let a = (seed >>> 0) || 123456789;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

function pick(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function fmt(val, dec = 2) {
  const rounded = Number(val.toFixed(dec));
  return String(rounded).replace(".", "{,}");
}

// Danh sách các bộ sinh biến thể số liệu sạch (100% khớp công thức & lời giải)
const VARIANT_GENERATORS = {
  // ---- CHƯƠNG 1: Linh kiện thụ động, BJT, FET, UJT ----
  "1.336": (q, rng) => {
    const sets = [
      { c1: "Đỏ", d1: 2, c2: "Tím", d2: 7, c3: "Cam", m: 3, unit: "k", val: "27", tol: "Kim nhũ", t: 5, d: ["$27\\,\\text{k}\\Omega \\pm 10\\%$", "$2{,}7\\,\\text{k}\\Omega \\pm 5\\%$", "$270\\,\\text{k}\\Omega \\pm 5\\%$"] },
      { c1: "Nâu", d1: 1, c2: "Đen", d2: 0, c3: "Vàng", m: 4, unit: "k", val: "100", tol: "Kim nhũ", t: 5, d: ["$10\\,\\text{k}\\Omega \\pm 5\\%$", "$100\\,\\text{k}\\Omega \\pm 10\\%$", "$1\\,\\text{M}\\Omega \\pm 5\\%$"] },
      { c1: "Cam", d1: 3, c2: "Cam", d2: 3, c3: "Đỏ", m: 2, unit: "k", val: "3{,}3", tol: "Kim nhũ", t: 5, d: ["$33\\,\\text{k}\\Omega \\pm 5\\%$", "$3{,}3\\,\\text{k}\\Omega \\pm 10\\%$", "$330\\,\\Omega \\pm 5\\%$"] },
      { c1: "Lục", d1: 5, c2: "Lam", d2: 6, c3: "Cam", m: 3, unit: "k", val: "56", tol: "Ngân nhũ", t: 10, d: ["$56\\,\\text{k}\\Omega \\pm 5\\%$", "$5{,}6\\,\\text{k}\\Omega \\pm 10\\%$", "$560\\,\\text{k}\\Omega \\pm 10\\%$"] },
      { c1: "Vàng", d1: 4, c2: "Tím", d2: 7, c3: "Đỏ", m: 2, unit: "k", val: "4{,}7", tol: "Kim nhũ", t: 5, d: ["$47\\,\\text{k}\\Omega \\pm 5\\%$", "$4{,}7\\,\\text{k}\\Omega \\pm 10\\%$", "$470\\,\\Omega \\pm 5\\%$"] }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Một điện trở 4 vòng màu có thứ tự các vòng màu lần lượt là: **${s.c1} – ${s.c2} – ${s.c3} – ${s.tol}**. Giá trị điện trở và dung sai của nó là bao nhiêu?`,
      correct: `$${s.val}\\,\\text{${s.unit}}\\Omega \\pm ${s.t}\\%$`,
      distractors: s.d,
      explanation: `Quy ước mã 4 vòng màu: ${s.c1} $= ${s.d1}$, ${s.c2} $= ${s.d2}$, ${s.c3} $= \\times 10^{${s.m}}$, ${s.tol} $= \\pm ${s.t}\\%$.\nSuy ra $R = ${s.d1}${s.d2} \\times 10^{${s.m}}\\,\\Omega = \\mathbf{${s.val}\\,\\text{${s.unit}}\\Omega \\pm ${s.t}\\%}$.`
    };
  },

  "1.337": (q, rng) => {
    const sets = [
      { txt: "Nâu – Đen – Đen – Đỏ – Nâu", digits: "100", m: 2, ans: "$10\\,\\text{k}\\Omega \\pm 1\\%$", d: ["$1\\,\\text{k}\\Omega \\pm 1\\%$", "$100\\,\\text{k}\\Omega \\pm 1\\%$", "$10\\,\\text{k}\\Omega \\pm 2\\%$"] },
      { txt: "Đỏ – Đỏ – Đen – Đỏ – Nâu", digits: "220", m: 2, ans: "$22\\,\\text{k}\\Omega \\pm 1\\%$", d: ["$2{,}2\\,\\text{k}\\Omega \\pm 1\\%$", "$220\\,\\Omega \\pm 1\\%$", "$22\\,\\text{k}\\Omega \\pm 5\\%$"] },
      { txt: "Cam – Cam – Đen – Nâu – Đỏ", digits: "330", m: 1, ans: "$3{,}3\\,\\text{k}\\Omega \\pm 2\\%$", d: ["$330\\,\\Omega \\pm 2\\%$", "$33\\,\\text{k}\\Omega \\pm 2\\%$", "$3{,}3\\,\\text{k}\\Omega \\pm 1\\%$"] },
      { txt: "Lục – Lam – Đen – Đỏ – Nâu", digits: "560", m: 2, ans: "$56\\,\\text{k}\\Omega \\pm 1\\%$", d: ["$5{,}6\\,\\text{k}\\Omega \\pm 1\\%$", "$560\\,\\Omega \\pm 1\\%$", "$56\\,\\text{k}\\Omega \\pm 2\\%$"] }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Một điện trở chính xác 5 vòng màu có thứ tự các vòng màu: **${s.txt}**. Giá trị điện trở bằng bao nhiêu?`,
      correct: s.ans,
      distractors: s.d,
      explanation: `Mã 5 vòng màu gồm 3 chữ số đầu (${s.digits}) nhân hệ số $10^{${s.m}}$ và vòng cuối là dung sai.\nKết quả: $R = ${s.digits} \\times 10^{${s.m}}\\,\\Omega = $ **${s.ans}**.`
    };
  },

  "1.338": (q, rng) => {
    const sets = [
      { code: "104K", val: "$100\\,\\text{nF} \\pm 10\\%$", n: "10", p: 4, t: 10, d: ["$10\\,\\text{nF} \\pm 10\\%$", "$104\\,\\text{pF} \\pm 10\\%$", "$100\\,\\text{nF} \\pm 5\\%$"] },
      { code: "223J", val: "$22\\,\\text{nF} \\pm 5\\%$", n: "22", p: 3, t: 5, d: ["$22\\,\\text{nF} \\pm 10\\%$", "$2{,}2\\,\\text{nF} \\pm 5\\%$", "$223\\,\\text{pF} \\pm 5\\%$"] },
      { code: "332K", val: "$3{,}3\\,\\text{nF} \\pm 10\\%$", n: "33", p: 2, t: 10, d: ["$33\\,\\text{nF} \\pm 10\\%$", "$332\\,\\text{pF} \\pm 10\\%$", "$3{,}3\\,\\text{nF} \\pm 5\\%$"] },
      { code: "683M", val: "$68\\,\\text{nF} \\pm 20\\%$", n: "68", p: 3, t: 20, d: ["$68\\,\\text{nF} \\pm 10\\%$", "$6{,}8\\,\\text{nF} \\pm 20\\%$", "$683\\,\\text{pF} \\pm 20\\%$"] }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Trên thân một tụ điện gốm có ghi mã **\`${s.code}\`**. Giá trị điện dung và dung sai của tụ là bao nhiêu?`,
      correct: s.val,
      distractors: s.d,
      explanation: `Mã \`${s.code}\`: $C = ${s.n} \\times 10^{${s.p}}\\,\\text{pF}$, chữ cái dung sai tương ứng $\\pm ${s.t}\\%$ (\`J\`=$\\pm 5\\%$, \`K\`=$\\pm 10\\%$, \`M\`=$\\pm 20\\%$). Kết quả: **${s.val}**.`
    };
  },

  "1.339": (q, rng) => {
    const beta = pick([80, 100, 120, 150, 200], rng);
    const ib = pick([15, 20, 25, 30, 40], rng); // uA
    const ic = (beta * ib) / 1000;
    const ie = ((beta + 1) * ib) / 1000;
    return {
      ...q,
      isVariant: true,
      stem: `Một BJT làm việc ở chế độ khuếch đại có hệ số khuếch đại dòng điện $\\beta = ${beta}$ và dòng cực gốc $I_B = ${ib}\\,\\mu\\text{A}$. Tính dòng cực góp $I_C$ và dòng cực phát $I_E$ (bỏ qua dòng ngược $I_{C0}$).`,
      correct: `$I_C = ${fmt(ic, 3)}\\,\\text{mA};\\; I_E = ${fmt(ie, 3)}\\,\\text{mA}$`,
      distractors: [
        `$I_C = ${fmt(ie, 3)}\\,\\text{mA};\\; I_E = ${fmt(ic, 3)}\\,\\text{mA}$`,
        `$I_C = ${fmt(ic * 1.5, 3)}\\,\\text{mA};\\; I_E = ${fmt(ic * 1.5 + ib / 1000, 3)}\\,\\text{mA}$`,
        `$I_C = ${fmt(ic * 10, 2)}\\,\\text{mA};\\; I_E = ${fmt(ie * 10, 2)}\\,\\text{mA}$`
      ],
      explanation: `Trong chế độ khuếch đại:\n- $I_C = \\beta I_B = ${beta} \\times ${ib}\\,\\mu\\text{A} = \\mathbf{${fmt(ic, 3)}\\,\\text{mA}}$.\n- $I_E = I_C + I_B = ${fmt(ic, 3)} + ${fmt(ib / 1000, 3)} = \\mathbf{${fmt(ie, 3)}\\,\\text{mA}}$.`
    };
  },

  "1.340": (q, rng) => {
    const sets = [
      { a: "0{,}98", b: 49, d: ["$\\beta = 50$", "$\\beta = 98$", "$\\beta = 100$"] },
      { a: "0{,}99", b: 99, d: ["$\\beta = 100$", "$\\beta = 990$", "$\\beta = 49$"] },
      { a: "0{,}96", b: 24, d: ["$\\beta = 25$", "$\\beta = 96$", "$\\beta = 48$"] },
      { a: "0{,}975", b: 39, d: ["$\\beta = 40$", "$\\beta = 78$", "$\\beta = 97{,}5$"] },
      { a: "0{,}995", b: 199, d: ["$\\beta = 200$", "$\\beta = 99{,}5$", "$\\beta = 100$"] }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Một BJT có hệ số truyền đạt dòng điện sơ đồ cực gốc chung $\\alpha = ${s.a}$. Hệ số khuếch đại dòng điện $\\beta$ của BJT đó bằng bao nhiêu?`,
      correct: `$\\beta = ${s.b}$`,
      distractors: s.d,
      explanation: `Từ hệ thức $\\beta = \\dfrac{\\alpha}{1 - \\alpha} = \\dfrac{${s.a}}{1 - ${s.a}} = \\mathbf{${s.b}}$.`
    };
  },

  "1.341": (q, rng) => {
    const idss = pick([8, 12, 16, 20], rng);
    const up = pick([-4, -6, -8], rng);
    const ratio = pick([0.25, 0.5, 0.75], rng);
    const ugs = up * ratio;
    const id = idss * Math.pow(1 - ratio, 2);
    return {
      ...q,
      isVariant: true,
      stem: `Một JFET kênh N có $I_{DSS} = ${idss}\\,\\text{mA}$ và điện áp thắt kênh $U_P = ${up}\\,\\text{V}$. Khi đặt điện áp $U_{GS} = ${fmt(ugs, 2)}\\,\\text{V}$ (ở vùng bão hòa), dòng cực máng $I_D$ bằng bao nhiêu?`,
      correct: `$${fmt(id, 2)}\\,\\text{mA}$`,
      distractors: [
        `$${fmt(idss * (1 - ratio), 2)}\\,\\text{mA}$`,
        `$${fmt(idss * ratio * ratio, 2)}\\,\\text{mA}$`,
        `$${fmt(idss * 0.5, 2)}\\,\\text{mA}$`
      ].filter((x, i, a) => x !== `$${fmt(id, 2)}\\,\\text{mA}$` && a.indexOf(x) === i).concat([`$${fmt(id * 2 + 1, 2)}\\,\\text{mA}$`, `$${fmt(id + 2, 2)}\\,\\text{mA}$`]).slice(0, 3),
      explanation: `Áp dụng phương trình Shockley:\n$$I_D = I_{DSS}\\left(1 - \\frac{U_{GS}}{U_P}\\right)^2 = ${idss}\\left(1 - \\frac{${fmt(ugs, 2)}}{${up}}\\right)^2 = ${idss} \\times (${fmt(1 - ratio, 2)})^2 = \\mathbf{${fmt(id, 2)}\\,\\text{mA}}$$`
    };
  },

  "1.342": (q, rng) => {
    const ut = pick([2, 3], rng);
    const d1 = pick([2, 3], rng);
    const uon = ut + d1;
    const k = pick([0.5, 1, 1.5, 2], rng);
    const idon = k * d1 * d1;
    const d2 = d1 + pick([1, 2], rng);
    const ugs = ut + d2;
    const id = k * d2 * d2;
    return {
      ...q,
      isVariant: true,
      stem: `Một E-MOSFET kênh N có điện áp ngưỡng $U_{GS(\\text{th})} = U_T = ${ut}\\,\\text{V}$, biết $I_{D(\\text{on})} = ${fmt(idon, 1)}\\,\\text{mA}$ tại $U_{GS(\\text{on})} = ${uon}\\,\\text{V}$. Tính dòng cực máng $I_D$ khi $U_{GS} = ${ugs}\\,\\text{V}$ (ở vùng bão hòa).`,
      correct: `$${fmt(id, 1)}\\,\\text{mA}$`,
      distractors: [
        `$${fmt(k * ugs * ugs, 1)}\\,\\text{mA}$`,
        `$${fmt((idon * ugs) / uon, 1)}\\,\\text{mA}$`,
        `$${fmt(id * 0.5, 1)}\\,\\text{mA}$`
      ],
      explanation: `Hằng số $K = \\dfrac{I_{D(\\text{on})}}{(U_{GS(\\text{on})} - U_T)^2} = \\dfrac{${fmt(idon, 1)}}{(${uon} - ${ut})^2} = ${fmt(k, 1)}\\,\\text{mA/V}^2$.\nTại $U_{GS} = ${ugs}\\,\\text{V}$: $I_D = ${fmt(k, 1)}(${ugs} - ${ut})^2 = \\mathbf{${fmt(id, 1)}\\,\\text{mA}}$.`
    };
  },

  "1.343": (q, rng) => {
    const idss = pick([6, 8, 10, 12], rng);
    const up = pick([-4, -6], rng);
    const ugs = pick([2, 3], rng);
    const factor = 1 - ugs / up;
    const id = idss * factor * factor;
    return {
      ...q,
      isVariant: true,
      stem: `Một D-MOSFET kênh N có $I_{DSS} = ${idss}\\,\\text{mA}$ và $U_P = ${up}\\,\\text{V}$. Khi phân cực làm việc ở chế độ giàu với $U_{GS} = +${ugs}\\,\\text{V}$, dòng cực máng $I_D$ bằng bao nhiêu?`,
      correct: `$${fmt(id, 2)}\\,\\text{mA}$`,
      distractors: [
        `$${fmt(idss * Math.pow(1 + ugs / up, 2), 2)}\\,\\text{mA}$`,
        `$${fmt(idss * factor, 2)}\\,\\text{mA}$`,
        `$${fmt(idss, 2)}\\,\\text{mA}$`
      ],
      explanation: `Theo phương trình Shockley ở chế độ giàu ($U_{GS} > 0$, $U_P < 0$):\n$$I_D = ${idss}\\left(1 - \\frac{+${ugs}}{${up}}\\right)^2 = ${idss} \\times (${fmt(factor, 2)})^2 = \\mathbf{${fmt(id, 2)}\\,\\text{mA}}$$`
    };
  },

  "1.344": (q, rng) => {
    const sets = [
      { rb1: 4.2, rb2: 1.8, ubb: 15, eta: 0.7 },
      { rb1: 3.6, rb2: 2.4, ubb: 20, eta: 0.6 },
      { rb1: 4.8, rb2: 3.2, ubb: 15, eta: 0.6 },
      { rb1: 5.6, rb2: 2.4, ubb: 20, eta: 0.7 },
      { rb1: 3.9, rb2: 2.1, ubb: 10, eta: 0.65 }
    ];
    const s = pick(sets, rng);
    const up = s.eta * s.ubb + 0.7;
    return {
      ...q,
      isVariant: true,
      stem: `Một UJT ở trạng thái khóa ($I_E = 0$) có $R_{B1} = ${fmt(s.rb1, 1)}\\,\\text{k}\\Omega$, $R_{B2} = ${fmt(s.rb2, 1)}\\,\\text{k}\\Omega$, điện áp nguồn $U_{BB} = ${s.ubb}\\,\\text{V}$ và $U_D = 0{,}7\\,\\text{V}$. Tính tỷ số phân áp nội $\\eta$ và điện áp đỉnh $U_P$ để mở UJT.`,
      correct: `$\\eta = ${fmt(s.eta, 2)};\\; U_P = ${fmt(up, 2)}\\,\\text{V}$`,
      distractors: [
        `$\\eta = ${fmt(1 - s.eta, 2)};\\; U_P = ${fmt((1 - s.eta) * s.ubb + 0.7, 2)}\\,\\text{V}$`,
        `$\\eta = ${fmt(s.eta, 2)};\\; U_P = ${fmt(s.eta * s.ubb, 2)}\\,\\text{V}$`,
        `$\\eta = ${fmt(s.eta, 2)};\\; U_P = ${fmt(s.eta * s.ubb - 0.7, 2)}\\,\\text{V}$`
      ],
      explanation: `$R_{BB} = ${fmt(s.rb1, 1)} + ${fmt(s.rb2, 1)} = ${fmt(s.rb1 + s.rb2, 1)}\\,\\text{k}\\Omega \\Rightarrow \\eta = \\dfrac{R_{B1}}{R_{BB}} = \\mathbf{${fmt(s.eta, 2)}}$.\nĐiện áp đỉnh mở UJT: $U_P = \\eta U_{BB} + U_D = ${fmt(s.eta, 2)} \\times ${s.ubb} + 0{,}7 = \\mathbf{${fmt(up, 2)}\\,\\text{V}}$.`
    };
  },

  "1.345": (q, rng) => {
    const sets = [
      { idss: 20, udss: 5, r: 250, d: ["$100\\,\\Omega$", "$2{,}5\\,\\text{k}\\Omega$", "$400\\,\\Omega$"] },
      { idss: 10, udss: 4, r: 400, d: ["$250\\,\\Omega$", "$40\\,\\Omega$", "$4\\,\\text{k}\\Omega$"] },
      { idss: 16, udss: 4, r: 250, d: ["$64\\,\\Omega$", "$400\\,\\Omega$", "$2{,}5\\,\\text{k}\\Omega$"] },
      { idss: 25, udss: 5, r: 200, d: ["$125\\,\\Omega$", "$500\\,\\Omega$", "$2\\,\\text{k}\\Omega$"] }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Một JFET có dòng bão hòa cực máng $I_{DSS} = ${s.idss}\\,\\text{mA}$ và điện áp bão hòa máng – nguồn $U_{DSS} = ${s.udss}\\,\\text{V}$. Điện trở một chiều của kênh dẫn ở vùng thuần trở bằng bao nhiêu?`,
      correct: `$${s.r}\\,\\Omega$`,
      distractors: s.d,
      explanation: `Điện trở thuần trở một chiều: $R_{DS} = \\dfrac{U_{DSS}}{I_{DSS}} = \\dfrac{${s.udss}\\,\\text{V}}{${s.idss} \\times 10^{-3}\\,\\text{A}} = \\mathbf{${s.r}\\,\\Omega}$.`
    };
  },

  "1.262": (q, rng) => VARIANT_GENERATORS["1.345"](q, rng),

  // ---- CHƯƠNG 6: Hồi tiếp âm ----
  "6.6": (q, rng) => {
    const K = pick([-100, -150, -200, -250], rng);
    const beta = pick([-0.05, -0.1, -0.2], rng);
    const loop = 1 + beta * K;
    const kf = K / loop;
    return {
      ...q,
      isVariant: true,
      stem: `Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = ${K}$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = ${fmt(beta, 2)}$. Tính hệ số khuếch đại điện áp $K_f$.`,
      correct: `$${fmt(kf, 2)}$`,
      distractors: [
        `$${fmt(Math.abs(kf), 2)}$`,
        `$${fmt(K / (beta * K), 2)}$`,
        `$${fmt(kf * 2, 2)}$`
      ],
      explanation: `Lượng hồi tiếp: $\\beta K = (${fmt(beta, 2)})(${K}) = ${fmt(beta * K, 2)} \\Rightarrow 1 + \\beta K = ${fmt(loop, 2)}$.\nHệ số khuếch đại vòng kín: $K_f = \\dfrac{K}{1 + \\beta K} = \\dfrac{${K}}{${fmt(loop, 2)}} \\approx \\mathbf{${fmt(kf, 2)}}$.`
    };
  },

  "6.7": (q, rng) => {
    const K = pick([-100, -200], rng);
    const beta = pick([-0.1, -0.2, -0.05], rng);
    const rv = pick([5, 10, 15], rng);
    const loop = 1 + beta * K;
    const zvf = rv * loop;
    return {
      ...q,
      isVariant: true,
      stem: `Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = ${K}$, $R_v = ${rv}\\,\\text{k}\\Omega$, $R_{ra} = 20\\,\\text{k}\\Omega$, $\\beta = ${fmt(beta, 2)}$. Tính trở kháng vào $Z_{vf}$.`,
      correct: `$${fmt(zvf, 1)}\\,\\text{k}\\Omega$`,
      distractors: [
        `$${fmt(rv / loop, 2)}\\,\\text{k}\\Omega$`,
        `$${fmt(rv * (beta * K), 1)}\\,\\text{k}\\Omega$`,
        `$${fmt(zvf * 2, 1)}\\,\\text{k}\\Omega$`
      ],
      explanation: `Lượng hồi tiếp $1 + \\beta K = ${fmt(loop, 1)}$. Ghép nối tiếp ở đầu vào làm tăng trở kháng vào: $Z_{vf} = R_v(1 + \\beta K) = ${rv} \\times ${fmt(loop, 1)} = \\mathbf{${fmt(zvf, 1)}\\,\\text{k}\\Omega}$.`
    };
  },

  "6.8": (q, rng) => {
    const K = pick([-100, -200], rng);
    const beta = pick([-0.1, -0.2], rng);
    const rra = pick([10, 20, 30], rng);
    const loop = 1 + beta * K;
    const zraf = rra / loop;
    return {
      ...q,
      isVariant: true,
      stem: `Mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = ${K}$, $R_v = 10\\,\\text{k}\\Omega$, $R_{ra} = ${rra}\\,\\text{k}\\Omega$, $\\beta = ${fmt(beta, 2)}$. Tính trở kháng ra $Z_{raf}$.`,
      correct: `$${fmt(zraf, 2)}\\,\\text{k}\\Omega$`,
      distractors: [
        `$${fmt(rra * loop, 1)}\\,\\text{k}\\Omega$`,
        `$${fmt(rra / (beta * K), 2)}\\,\\text{k}\\Omega$`,
        `$${fmt(zraf * 2, 2)}\\,\\text{k}\\Omega$`
      ],
      explanation: `Với $1 + \\beta K = ${fmt(loop, 1)}$ và lấy mẫu điện áp đầu ra: $Z_{raf} = \\dfrac{R_{ra}}{1 + \\beta K} = \\dfrac{${rra}}{${fmt(loop, 1)}} \\approx \\mathbf{${fmt(zraf, 2)}\\,\\text{k}\\Omega}$.`
    };
  },

  "6.19": (q, rng) => {
    const loop = pick([10, 12, 16, 20], rng);
    const kf = pick([15, 20, 25], rng);
    const K = kf * loop;
    const beta = (loop - 1) / K;
    return {
      ...q,
      isVariant: true,
      stem: `Một mạch khuếch đại có hồi tiếp âm điện áp mắc nối tiếp với $K = ${K}$, $R_v = 5\\,\\text{k}\\Omega$, $R_{ra} = 10\\,\\text{k}\\Omega$ và $\\beta = ${fmt(beta, 4)}$. Tính hệ số khuếch đại vòng kín $K_f$.`,
      correct: `$${kf}$`,
      distractors: [`$${fmt(1 / beta, 1)}$`, `$${kf * 2}$`, `$${Math.max(2, kf - 5)}$`],
      explanation: `Ta có $1 + \\beta K = 1 + ${fmt(beta, 4)} \\times ${K} = ${loop} \\Rightarrow K_f = \\dfrac{${K}}{${loop}} = \\mathbf{${kf}}$.`
    };
  },

  "6.22": (q, rng) => {
    const loop = pick([5, 8, 10, 12], rng);
    const rv = pick([2, 3, 4], rng);
    const rra = pick([4, 5, 6], rng);
    return {
      ...q,
      isVariant: true,
      stem: `Một bộ khuếch đại dùng hồi tiếp âm **dòng điện mắc nối tiếp** có $(1 + \\beta K) = ${loop}$, trở kháng vào vòng hở $R_v = ${rv}\\,\\text{k}\\Omega$ và trở kháng ra vòng hở $R_{ra} = ${rra}\\,\\text{k}\\Omega$. Tính $Z_{vf}$ và $Z_{raf}$.`,
      correct: `$Z_{vf} = ${rv * loop}\\,\\text{k}\\Omega;\\; Z_{raf} = ${rra * loop}\\,\\text{k}\\Omega$`,
      distractors: [
        `$Z_{vf} = ${rv * loop}\\,\\text{k}\\Omega;\\; Z_{raf} = ${fmt(rra / loop, 2)}\\,\\text{k}\\Omega$`,
        `$Z_{vf} = ${fmt(rv / loop, 2)}\\,\\text{k}\\Omega;\\; Z_{raf} = ${rra * loop}\\,\\text{k}\\Omega$`,
        `$Z_{vf} = ${fmt(rv / loop, 2)}\\,\\text{k}\\Omega;\\; Z_{raf} = ${fmt(rra / loop, 2)}\\,\\text{k}\\Omega$`
      ],
      explanation: `Ghép **nối tiếp** đầu vào làm tăng $Z_v$ lên ${loop} lần ($${rv * loop}\\,\\text{k}\\Omega$); lấy mẫu **dòng điện** đầu ra làm tăng $Z_{ra}$ lên ${loop} lần ($${rra * loop}\\,\\text{k}\\Omega$).`
    };
  },

  "6.25": (q, rng) => {
    const fh = pick([20, 40, 50, 80], rng);
    const loop = pick([8, 10, 12, 15], rng);
    const fhf = fh * loop;
    return {
      ...q,
      isVariant: true,
      stem: `Một bộ khuếch đại vòng hở có tần số cắt trên $f_H = ${fh}\\,\\text{kHz}$. Khi áp dụng hồi tiếp âm với $(1 + \\beta K) = ${loop}$, tần số cắt trên mới $f_{Hf}$ bằng bao nhiêu?`,
      correct: `$${fhf}\\,\\text{kHz}$`,
      distractors: [
        `$${fmt(fh / loop, 2)}\\,\\text{kHz}$`,
        `$${fh * (loop - 1)}\\,\\text{kHz}$`,
        `$${fh + loop * 10}\\,\\text{kHz}$`
      ],
      explanation: `Tần số cắt trên tăng lên $(1 + \\beta K)$ lần: $f_{Hf} = f_H(1 + \\beta K) = ${fh} \\times ${loop} = \\mathbf{${fhf}\\,\\text{kHz}}$.`
    };
  },

  "6.26": (q, rng) => {
    const loop = pick([5, 6, 8, 10], rng);
    const flf = pick([15, 20, 25, 30], rng);
    const fl = flf * loop;
    return {
      ...q,
      isVariant: true,
      stem: `Một bộ khuếch đại vòng hở có tần số cắt dưới $f_L = ${fl}\\,\\text{Hz}$. Khi mắc hồi tiếp âm có $(1 + \\beta K) = ${loop}$, tần số cắt dưới mới $f_{Lf}$ bằng bao nhiêu?`,
      correct: `$${flf}\\,\\text{Hz}$`,
      distractors: [
        `$${fl * loop}\\,\\text{Hz}$`,
        `$${flf * 2}\\,\\text{Hz}$`,
        `$${Math.round(fl / (loop - 1))}\\,\\text{Hz}$`
      ],
      explanation: `Tần số cắt dưới giảm $(1 + \\beta K)$ lần: $f_{Lf} = \\dfrac{f_L}{1 + \\beta K} = \\dfrac{${fl}}{${loop}} = \\mathbf{${flf}\\,\\text{Hz}}$.`
    };
  },

  "6.27": (q, rng) => {
    const d0 = pick([8, 10, 12, 15], rng);
    const loop = pick([10, 20, 25], rng);
    const df = d0 / loop;
    return {
      ...q,
      isVariant: true,
      stem: `Một tầng khuếch đại khi chưa có hồi tiếp có hệ số méo phi tuyến $D = ${d0}\\%$. Khi đưa hồi tiếp âm vào với $(1 + \\beta K) = ${loop}$, hệ số méo phi tuyến $D_f$ giảm xuống còn bao nhiêu?`,
      correct: `$${fmt(df, 2)}\\%$`,
      distractors: [
        `$${fmt(df * 2, 2)}\\%$`,
        `$${fmt(df * 4, 2)}\\%$`,
        `$${fmt(d0 - loop * 0.2, 2)}\\%$`
      ],
      explanation: `Hồi tiếp âm giảm méo phi tuyến đi $(1 + \\beta K)$ lần: $D_f = \\dfrac{${d0}\\%}{${loop}} = \\mathbf{${fmt(df, 2)}\\%}$.`
    };
  },

  // ---- CHƯƠNG 8: Khuếch đại công suất chế độ B ----
  "8.22": (q, rng) => {
    const pdc = pick([50, 64, 80, 96], rng);
    const pac = pick([28, 36, 44], rng);
    const pt = 0.5 * (pdc - pac);
    return {
      ...q,
      isVariant: true,
      stem: `Mạch khuếch đại công suất chế độ B có công suất ra xoay chiều $P_{ra(AC)} = ${pac}\\,\\text{W}$ và công suất nguồn cung cấp một chiều $P_{v(DC)} = ${pdc}\\,\\text{W}$. Tính công suất tổn hao trên **mỗi** tranzito $P_T$.`,
      correct: `$${fmt(pt, 1)}\\,\\text{W}$`,
      distractors: [
        `$${fmt(pt * 2, 1)}\\,\\text{W}$`,
        `$${fmt(pt * 0.5, 1)}\\,\\text{W}$`,
        `$${fmt(pac * 0.2, 1)}\\,\\text{W}$`
      ],
      explanation: `Tổng tổn hao trên hai tranzito là $P_{v(DC)} - P_{ra(AC)} = ${pdc} - ${pac} = ${pdc - pac}\\,\\text{W}$.\nCông suất tổn hao trên **mỗi** tranzito: $P_T = \\dfrac{${pdc - pac}}{2} = \\mathbf{${fmt(pt, 1)}\\,\\text{W}}$.`
    };
  },

  "8.23": (q, rng) => {
    const sets = [
      { pac: 36, pdc: 60, eta: 60 },
      { pac: 45, pdc: 75, eta: 60 },
      { pac: 39, pdc: 65, eta: 60 },
      { pac: 42, pdc: 60, eta: 70 },
      { pac: 35, pdc: 50, eta: 70 },
      { pac: 32, pdc: 64, eta: 50 }
    ];
    const s = pick(sets, rng);
    return {
      ...q,
      isVariant: true,
      stem: `Mạch khuếch đại công suất chế độ B có công suất ra xoay chiều $P_{ra(AC)} = ${s.pac}\\,\\text{W}$ và công suất nguồn cung cấp một chiều $P_{v(DC)} = ${s.pdc}\\,\\text{W}$. Hiệu suất $\\eta$ của tầng khuếch đại công suất bằng bao nhiêu?`,
      correct: `$${s.eta}\\%$`,
      distractors: [
        `$${s.eta - 12}\\%$`,
        `$${Math.min(78.5, s.eta + 15)}\\%$`,
        `$${Math.round(s.eta / 2)}\\%$`
      ],
      explanation: `Hiệu suất: $\\eta = \\dfrac{P_{ra(AC)}}{P_{v(DC)}} \\times 100\\% = \\dfrac{${s.pac}}{${s.pdc}} \\times 100\\% = \\mathbf{${s.eta}\\%}$.`
    };
  },

  "8.28": (q, rng) => {
    const rt = pick([4, 8, 16], rng);
    const utp = pick([12, 16, 20, 24], rng);
    const ec = utp + 6;
    const pac = (utp * utp) / (2 * rt);
    return {
      ...q,
      isVariant: true,
      stem: `Một mạch khuếch đại công suất đẩy kéo chế độ B có nguồn $E_C = ${ec}\\,\\text{V}$, tải $R_t = ${rt}\\,\\Omega$ và biên độ điện áp ra hình sin trên tải $U_{t(p)} = ${utp}\\,\\text{V}$. Công suất ra xoay chiều $P_{ra(AC)}$ trên tải bằng bao nhiêu?`,
      correct: `$${fmt(pac, 1)}\\,\\text{W}$`,
      distractors: [
        `$${fmt(pac * 2, 1)}\\,\\text{W}$`,
        `$${fmt(pac * 0.5, 1)}\\,\\text{W}$`,
        `$${fmt((ec * ec) / (2 * rt), 1)}\\,\\text{W}$`
      ],
      explanation: `Công suất ra xoay chiều trên tải: $P_{ra(AC)} = \\dfrac{U_{t(p)}^2}{2 R_t} = \\dfrac{${utp}^2}{2 \\times ${rt}} = \\mathbf{${fmt(pac, 1)}\\,\\text{W}}$.`
    };
  },

  "8.29": (q, rng) => {
    const ec = pick([16, 20, 24, 30], rng);
    const rt = pick([4, 8, 16], rng);
    const pmax = (ec * ec) / (2 * rt);
    return {
      ...q,
      isVariant: true,
      stem: `Một tầng khuếch đại công suất đẩy kéo chế độ B làm việc với nguồn cung cấp $E_C = ${ec}\\,\\text{V}$ và điện trở tải $R_t = ${rt}\\,\\Omega$. Công suất ra xoay chiều cực đại lý thuyết $P_{ra(AC)\\max}$ đạt bao nhiêu?`,
      correct: `$${fmt(pmax, 1)}\\,\\text{W}$`,
      distractors: [
        `$${fmt(pmax * 2, 1)}\\,\\text{W}$`,
        `$${fmt(pmax * 0.5, 1)}\\,\\text{W}$`,
        `$${fmt((ec * ec) / (Math.PI * rt), 1)}\\,\\text{W}$`
      ],
      explanation: `Khi $U_{t(p)\\max} = E_C = ${ec}\\,\\text{V}$:\n$$P_{ra(AC)\\max} = \\frac{E_C^2}{2 R_t} = \\frac{${ec}^2}{2 \\times ${rt}} = \\mathbf{${fmt(pmax, 1)}\\,\\text{W}}$$`
    };
  },

  "8.30": (q, rng) => {
    const ec = pick([15, 20, 25, 30], rng);
    const rt = pick([4, 8], rng);
    const ptmax = (ec * ec) / (Math.PI * Math.PI * rt);
    return {
      ...q,
      isVariant: true,
      stem: `Với mạch khuếch đại công suất đẩy kéo chế độ B có $E_C = ${ec}\\,\\text{V}$ và $R_t = ${rt}\\,\\Omega$, công suất tổn hao cực đại trên **mỗi** tranzito $P_{T\\max}$ xấp xỉ bằng bao nhiêu?`,
      correct: `$${fmt(ptmax, 2)}\\,\\text{W}$`,
      distractors: [
        `$${fmt(ptmax * 2, 2)}\\,\\text{W}$`,
        `$${fmt(ptmax * 0.5, 2)}\\,\\text{W}$`,
        `$${fmt((ec * ec) / (2 * rt), 2)}\\,\\text{W}$`
      ],
      explanation: `Tổn hao cực đại trên **mỗi** tranzito xảy ra tại $U_{t(p)} = \\dfrac{2}{\\pi}E_C$:\n$$P_{T\\max} = \\frac{E_C^2}{\\pi^2 R_t} = \\frac{${ec}^2}{\\pi^2 \\times ${rt}} \\approx \\mathbf{${fmt(ptmax, 2)}\\,\\text{W}}$$`
    };
  },

  "8.31": (q, rng) => {
    const ratio = pick([0.4, 0.5, 0.6, 0.75, 0.8], rng);
    const ec = pick([20, 30, 40], rng);
    const utp = ec * ratio;
    const eta = (Math.PI / 4) * ratio * 100;
    return {
      ...q,
      isVariant: true,
      stem: `Một mạch khuếch đại công suất đẩy kéo chế độ B có $E_C = ${ec}\\,\\text{V}$, tải $R_t = 8\\,\\Omega$, khi biên độ điện áp ra trên tải $U_{t(p)} = ${fmt(utp, 1)}\\,\\text{V}$ thì hiệu suất $\\eta$ của tầng công suất xấp xỉ bằng bao nhiêu?`,
      correct: `$${fmt(eta, 1)}\\%$`,
      distractors: [
        `$78{,}5\\%$`,
        `$${fmt(ratio * 100, 1)}\\%$`,
        `$${fmt(eta * 0.5, 1)}\\%$`
      ],
      explanation: `Hiệu suất tầng chế độ B: $\\eta = \\dfrac{\\pi}{4}\\cdot\\dfrac{U_{t(p)}}{E_C}\\cdot 100\\% = 78{,}54\\% \\times \\dfrac{${fmt(utp, 1)}}{${ec}} \\approx \\mathbf{${fmt(eta, 1)}\\%}$.`
    };
  },

  "8.32": (q, rng) => {
    const sets = [
      { pac: 40, pdc: 64 },
      { pac: 30, pdc: 50 },
      { pac: 48, pdc: 80 },
      { pac: 36, pdc: 60 }
    ];
    const s = pick(sets, rng);
    const pt = 0.5 * (s.pdc - s.pac);
    const eta = (s.pac / s.pdc) * 100;
    return {
      ...q,
      isVariant: true,
      stem: `Một tầng khuếch đại công suất đẩy kéo chế độ B tiêu thụ công suất nguồn một chiều $P_{v(DC)} = ${s.pdc}\\,\\text{W}$ và đưa ra tải công suất xoay chiều $P_{ra(AC)} = ${s.pac}\\,\\text{W}$. Tính công suất tổn hao trên **mỗi** tranzito $P_T$ và hiệu suất $\\eta$.`,
      correct: `$P_T = ${fmt(pt, 1)}\\,\\text{W};\\; \\eta = ${fmt(eta, 1)}\\%$`,
      distractors: [
        `$P_T = ${fmt(pt * 2, 1)}\\,\\text{W};\\; \\eta = ${fmt(eta, 1)}\\%$`,
        `$P_T = ${fmt(pt, 1)}\\,\\text{W};\\; \\eta = 78{,}5\\%$`,
        `$P_T = ${fmt(pt + 4, 1)}\\,\\text{W};\\; \\eta = ${fmt(eta - 10, 1)}\\%$`
      ],
      explanation: `- Tổn hao trên mỗi tranzito: $P_T = 0{,}5(${s.pdc} - ${s.pac}) = \\mathbf{${fmt(pt, 1)}\\,\\text{W}}$.\n- Hiệu suất: $\\eta = \\dfrac{${s.pac}}{${s.pdc}} \\times 100\\% = \\mathbf{${fmt(eta, 1)}\\%}$.`
    };
  }
};

export const VARIANT_IDS = new Set(Object.keys(VARIANT_GENERATORS));

export function applyNumericVariant(q, rng) {
  const fn = VARIANT_GENERATORS[q.id];
  if (!fn) return { ...q, isVariant: false };
  try {
    return fn(q, rng);
  } catch {
    return { ...q, isVariant: false };
  }
}
