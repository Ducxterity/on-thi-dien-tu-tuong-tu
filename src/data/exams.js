// Ngân hàng 800 câu Kỹ thuật Điện tử tương tự (Ch.1–8 & Ch.10, bỏ qua Ch.9)
// 4 đề cố định x 25 câu (100 câu không trùng lặp) và bộ Tạo đề ngẫu nhiên
// Đều tuân thủ ĐỒNG THỜI:
//   1) Phân phối chương theo form đề thi mẫu HUMG (00207 & 00420): Ch.1=8, Ch.2=5, Ch.3=4, Ch.5=5, bổ trợ {Ch.4, Ch.6, Ch.10}=3 (Ch.6>=1; Ch.7=0, Ch.8=0)
//   2) Form phân hóa 3 mức độ khó như đề thi thật: Nhận biết (8 câu = 32%), Thông hiểu/Vận dụng (11 câu = 44%), Vận dụng cao (6 câu = 24%)
import { CH1_QUESTIONS } from "./ch1.js";
import { CH2_4_QUESTIONS } from "./ch2_4.js";
import { CH5_10_QUESTIONS } from "./ch5_10.js";
import { SUPPLEMENTARY_QUESTIONS } from "./supplementary.js";
import { ORIGINAL_SAMPLE_EXAM_DEFS, SAMPLE_EXTRA_QUESTIONS } from "./sample_exams.js";
import { applyNumericVariant, createRng, shuffleWithRng } from "./variants.js";

export const ACTIVE_CHAPTERS = [1, 2, 3, 4, 5, 6, 7, 8, 10];

export const CHAPTER_NAMES = {
  1: "Chương 1: Linh kiện điện tử",
  2: "Chương 2: Mạch ứng dụng điôt",
  3: "Chương 3: Mạch khuếch đại tín hiệu nhỏ",
  4: "Chương 4: Ghép tầng trong khuếch đại",
  5: "Chương 5: Mạch khuếch đại thuật toán",
  6: "Chương 6: Mạch khuếch đại có hồi tiếp",
  7: "Chương 7: Mạch tạo dao động",
  8: "Chương 8: Mạch khuếch đại công suất",
  10: "Chương 10: Nguồn cung cấp một chiều"
};

// Phân loại độ khó 3 tầng theo đúng chuẩn đề thi HUMG:
// 1 = Nhận biết (lý thuyết, định nghĩa, nhận dạng sơ đồ/ký hiệu, công thức 1 bước)
// 2 = Thông hiểu / Vận dụng cơ bản (đọc dạng sóng, xét trạng thái mạch, tính toán 1–2 bước)
// 3 = Vận dụng cao / Phân hóa 8–10 điểm (tính toán nhiều bước, phân cực BJT/FET, nguồn dòng, OA tổng hợp, ổn áp, hồi tiếp)
export function classifyQuestionDifficulty(q) {
  const stem = q.stem || "";
  const exp = q.explanation || "";
  const hasImg = Boolean(q.image || (q.images && q.images.length));
  const numCount = (stem.match(/\d+(?:[.,]\d+)?/g) || []).length;
  const isCalc =
    /tính|xác định trị số|giá trị|bằng bao nhiêu|dải thông|điện áp ra|dòng điện|trở kháng|công suất|điện áp vào nhỏ nhất|lớn nhất/i.test(
      stem
    );
  const isMultiStep =
    /(?:I_B.*I_C|U_\{?GSQ\}?.*I_\{?DQ\}?|f_\{?OL\}?|nguồn dòng|hệ số khuếch đại|trở kháng vào|trở kháng ra|Z_\{?vf|U_\{?imin|U_\{?ramax|ổn áp|chế độ khóa|tải.*mạch|biểu thức tính|lọc dải thông|biến đổi|mạch cộng|mạch trừ)/i.test(
      stem
    ) ||
    (isCalc && (numCount >= 4 || exp.length >= 240));
  const isRecognition =
    /phát biểu nào|chú thích nào|câu nào|ký hiệu|cấu tạo|định nghĩa|được phân cực theo|mạch gì|hình nào là|không phải là|tác dụng của|đặc điểm|ưu điểm|nhược điểm|nguyên lý|chức năng|bằng:|là:/i.test(
      stem
    );

  if (isMultiStep && (isCalc || hasImg)) return 3;
  if (isCalc && hasImg && numCount >= 3 && exp.length >= 170) return 3;

  if (!isCalc && !hasImg) return 1;
  if (isRecognition && !isCalc && exp.length < 220) return 1;
  if (!isCalc && numCount <= 1 && exp.length < 180) return 1;

  return 2;
}

export const ALL_QUESTIONS = [
  ...CH1_QUESTIONS,
  ...CH2_4_QUESTIONS,
  ...CH5_10_QUESTIONS,
  ...SUPPLEMENTARY_QUESTIONS
].map((q) => ({
  ...q,
  difficulty: q.difficulty || classifyQuestionDifficulty(q)
}));

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

const SAMPLE_QUESTION_MAP = new Map([
  ...ALL_QUESTIONS.map((q) => [q.id, q]),
  ...SAMPLE_EXTRA_QUESTIONS.map((q) => [
    q.id,
    { ...q, difficulty: q.difficulty || classifyQuestionDifficulty(q) }
  ])
]);

export const UNIQUE_DIAGRAM_COUNT = new Set(
  [...ALL_QUESTIONS, ...SAMPLE_EXTRA_QUESTIONS].flatMap((q) =>
    q.images ? q.images : q.image ? [q.image] : []
  )
).size;

export const QUESTIONS_BY_CHAPTER = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 10: [] };
export const QUESTIONS_BY_CHAPTER_TIER = {};
for (const ch of ACTIVE_CHAPTERS) {
  QUESTIONS_BY_CHAPTER_TIER[ch] = { 1: [], 2: [], 3: [] };
}
for (const q of ALL_QUESTIONS) {
  if (QUESTIONS_BY_CHAPTER[q.chapter]) {
    QUESTIONS_BY_CHAPTER[q.chapter].push(q);
    QUESTIONS_BY_CHAPTER_TIER[q.chapter][q.difficulty].push(q);
  }
}

// Khung phân hóa 25 câu chuẩn (lõi 22 câu cố định cả chương lẫn 3 mức độ khó):
// Ch.1 (8): 3 L1 + 3 L2 + 2 L3
// Ch.2 (5): 1 L1 + 3 L2 + 1 L3
// Ch.3 (4): 1 L1 + 2 L2 + 1 L3
// Ch.5 (5): 1 L1 + 3 L2 + 1 L3
// Cộng lõi (22): 6 L1 + 11 L2 + 5 L3
// Nhóm bổ trợ {Ch.4, Ch.6, Ch.10} (3): 2 L1 + 0 L2 + 1 L3
// => Tổng chuẩn mọi đề 25 câu: 8 Nhận biết (32%) + 11 Thông hiểu/Vận dụng (44%) + 6 Vận dụng cao (24%) = 25 câu
const CORE_TIER_PLAN_25 = {
  1: { 1: 3, 2: 3, 3: 2 },
  2: { 1: 1, 2: 3, 3: 1 },
  3: { 1: 1, 2: 2, 3: 1 },
  5: { 1: 1, 2: 3, 3: 1 }
};

// 4 đề cố định theo đúng form phân phối & phân hóa của bộ đề mẫu HUMG (00207 & 00420)
const FIXED_BLUEPRINTS = [
  {
    // Đề 1: đúng form mã đề 00207 (Ch.4=1, Ch.6=2, Ch.10=0)
    auxTiers: { 4: { 1: 1, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 1 }, 10: { 1: 0, 2: 0, 3: 0 } }
  },
  {
    // Đề 2: form cân bằng 00207 & 00420 (Ch.4=1, Ch.6=1, Ch.10=1)
    auxTiers: { 4: { 1: 1, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 0 }, 10: { 1: 0, 2: 0, 3: 1 } }
  },
  {
    // Đề 3: form mã đề 00420 thiên hồi tiếp & nguồn (Ch.4=0, Ch.6=2, Ch.10=1)
    auxTiers: { 4: { 1: 0, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 1 }, 10: { 1: 1, 2: 0, 3: 0 } }
  },
  {
    // Đề 4: form tổng hợp chuẩn (Ch.4=1, Ch.6=1, Ch.10=1)
    auxTiers: { 4: { 1: 0, 2: 0, 3: 1 }, 6: { 1: 1, 2: 0, 3: 0 }, 10: { 1: 1, 2: 0, 3: 0 } }
  }
];

// Các tổ hợp 3 câu bổ trợ {Ch.4, Ch.6, Ch.10} (luôn có 2 L1 + 1 L3 và Ch.6 >= 1) cho bộ tạo đề ngẫu nhiên 25 câu
const AUX_TIER_PROFILES_25 = [
  { 4: { 1: 1, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 1 }, 10: { 1: 0, 2: 0, 3: 0 } }, // Form 00207 (4:1, 6:2)
  { 4: { 1: 0, 2: 0, 3: 1 }, 6: { 1: 2, 2: 0, 3: 0 }, 10: { 1: 0, 2: 0, 3: 0 } }, // Biến thể 00207 (4:1, 6:2)
  { 4: { 1: 1, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 0 }, 10: { 1: 0, 2: 0, 3: 1 } }, // Form cân bằng (4:1, 6:1, 10:1)
  { 4: { 1: 0, 2: 0, 3: 1 }, 6: { 1: 1, 2: 0, 3: 0 }, 10: { 1: 1, 2: 0, 3: 0 } }, // Form cân bằng (4:1, 6:1, 10:1)
  { 4: { 1: 1, 2: 0, 3: 0 }, 6: { 1: 0, 2: 0, 3: 1 }, 10: { 1: 1, 2: 0, 3: 0 } }, // Form cân bằng (4:1, 6:1, 10:1)
  { 4: { 1: 0, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 1 }, 10: { 1: 1, 2: 0, 3: 0 } }, // Form 00420 (6:2, 10:1)
  { 4: { 1: 0, 2: 0, 3: 0 }, 6: { 1: 1, 2: 0, 3: 0 }, 10: { 1: 1, 2: 0, 3: 1 } }  // Biến thể 00420 (6:1, 10:2)
];

function buildTierPlan25(auxTiers) {
  const plan = {};
  for (const ch of ACTIVE_CHAPTERS) {
    if (CORE_TIER_PLAN_25[ch]) {
      plan[ch] = { ...CORE_TIER_PLAN_25[ch] };
    } else if (auxTiers[ch]) {
      plan[ch] = { ...auxTiers[ch] };
    } else {
      plan[ch] = { 1: 0, 2: 0, 3: 0 };
    }
  }
  return plan;
}

function summarizePlan(plan) {
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };
  const difficultyDist = { 1: 0, 2: 0, 3: 0 };
  for (const ch of ACTIVE_CHAPTERS) {
    for (const lv of [1, 2, 3]) {
      const n = plan[ch]?.[lv] || 0;
      dist[ch] += n;
      difficultyDist[lv] += n;
    }
  }
  return { dist, difficultyDist };
}

function buildFixedBankExams() {
  const poolRng = createRng(20261222);
  const pools = {};
  const cursors = {};
  for (const ch of ACTIVE_CHAPTERS) {
    pools[ch] = {};
    cursors[ch] = {};
    for (const lv of [1, 2, 3]) {
      pools[ch][lv] = shuffleWithRng(QUESTIONS_BY_CHAPTER_TIER[ch][lv], poolRng);
      cursors[ch][lv] = 0;
    }
  }

  return FIXED_BLUEPRINTS.map((bp, idx) => {
    const num = idx + 1;
    const plan = buildTierPlan25(bp.auxTiers);
    const { dist, difficultyDist } = summarizePlan(plan);
    const picked = [];

    for (const ch of ACTIVE_CHAPTERS) {
      for (const lv of [1, 2, 3]) {
        const count = plan[ch][lv] || 0;
        if (count <= 0) continue;
        const slice = pools[ch][lv].slice(cursors[ch][lv], cursors[ch][lv] + count);
        cursors[ch][lv] += count;
        picked.push(...slice);
      }
    }

    const examOrderRng = createRng(8800 + num * 419);
    const questions = shuffleWithRng(picked, examOrderRng);
    return {
      id: `de-${num}`,
      num,
      code: `Đề ${num}`,
      title: `Đề thi số ${num}`,
      subtitle: "25 câu trắc nghiệm • Chuẩn form phân hóa đề mẫu",
      badge: "Form phân hóa",
      timeMinutes: 60,
      seed: 3100 + num * 197,
      distribution: dist,
      difficultyDistribution: difficultyDist,
      questions
    };
  });
}

export const BANK_EXAMS = buildFixedBankExams();

function buildOriginalSampleExams() {
  return ORIGINAL_SAMPLE_EXAM_DEFS.map((def) => {
    const questions = def.questionIds.map((qid) => {
      const q = SAMPLE_QUESTION_MAP.get(qid);
      if (!q) throw new Error(`Không tìm thấy câu hỏi đề mẫu gốc: ${qid}`);
      return q;
    });
    const dist = {};
    const difficultyDist = { 1: 0, 2: 0, 3: 0 };
    for (const q of questions) {
      dist[q.chapter] = (dist[q.chapter] || 0) + 1;
      difficultyDist[q.difficulty] = (difficultyDist[q.difficulty] || 0) + 1;
    }
    return {
      ...def,
      isOriginalSample: true,
      distribution: dist,
      difficultyDistribution: difficultyDist,
      questions
    };
  });
}

export const ORIGINAL_SAMPLE_EXAMS = buildOriginalSampleExams();
export const ALL_FIXED_EXAMS = [...ORIGINAL_SAMPLE_EXAMS, ...BANK_EXAMS];

// Phân phối chương + phân hóa 3 mức độ khó cho bộ Tạo đề ngẫu nhiên
export function buildSampleFormTierPlan(totalCount = 25, rng = Math.random) {
  const maxPool = [1, 2, 3, 4, 5, 6, 10].reduce((s, ch) => s + QUESTIONS_BY_CHAPTER[ch].length, 0);
  const target = Math.max(10, Math.min(maxPool, Math.floor(totalCount)));

  if (target === 25) {
    const aux = AUX_TIER_PROFILES_25[Math.floor(rng() * AUX_TIER_PROFILES_25.length)];
    return buildTierPlan25(aux);
  }

  // Với các cỡ đề khác (15, 30, 40 câu): giữ đúng tỉ lệ chương (32/20/16/20 + 12% bổ trợ)
  // VÀ đúng tỉ lệ phân hóa 3 tầng (32% L1 / 44% L2 / 24% L3)
  const chapterCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };
  const coreRatios = [
    { ch: 1, ratio: 8 / 25 },
    { ch: 2, ratio: 5 / 25 },
    { ch: 3, ratio: 4 / 25 },
    { ch: 5, ratio: 5 / 25 }
  ];
  const coreTarget = Math.round(target * (22 / 25));
  let assignedCore = 0;
  const remainders = [];
  for (const item of coreRatios) {
    const exact = target * item.ratio;
    const base = Math.min(QUESTIONS_BY_CHAPTER[item.ch].length, Math.floor(exact));
    chapterCounts[item.ch] = base;
    assignedCore += base;
    remainders.push({ ch: item.ch, rem: exact - base });
  }
  remainders.sort((a, b) => b.rem - a.rem);
  for (const item of remainders) {
    if (assignedCore >= coreTarget) break;
    if (chapterCounts[item.ch] < QUESTIONS_BY_CHAPTER[item.ch].length) {
      chapterCounts[item.ch] += 1;
      assignedCore += 1;
    }
  }

  let auxRemaining = target - assignedCore;
  if (auxRemaining > 0 && chapterCounts[6] < QUESTIONS_BY_CHAPTER[6].length) {
    chapterCounts[6] += 1;
    auxRemaining -= 1;
  }
  const auxChapters = [4, 6, 10];
  const auxWeights = { 4: 1, 6: 2, 10: 1 };
  while (auxRemaining > 0) {
    const eligible = auxChapters.filter((ch) => chapterCounts[ch] < QUESTIONS_BY_CHAPTER[ch].length);
    if (eligible.length === 0) break;
    const sumW = eligible.reduce((s, ch) => s + auxWeights[ch], 0);
    let r = rng() * sumW;
    let chosen = eligible[eligible.length - 1];
    for (const ch of eligible) {
      r -= auxWeights[ch];
      if (r <= 0) {
        chosen = ch;
        break;
      }
    }
    chapterCounts[chosen] += 1;
    auxRemaining -= 1;
  }

  // Phân bổ mục tiêu 3 mức độ khó tổng thể (32% L1, 44% L2, 24% L3) vào các chương
  const plan = {};
  for (const ch of ACTIVE_CHAPTERS) plan[ch] = { 1: 0, 2: 0, 3: 0 };

  const targetL1 = Math.round(target * (8 / 25));
  const targetL3 = Math.round(target * (6 / 25));
  const targetL2 = target - targetL1 - targetL3;
  const tierNeeds = { 1: targetL1, 2: targetL2, 3: targetL3 };
  const chLeft = { ...chapterCounts };

  // Ưu tiên đặt L3 (vận dụng cao) rải đều theo các chương có câu, sau đó L2, rồi L1
  const tierChapterWeights = {
    3: { 1: 2, 2: 1, 3: 1, 5: 1, 4: 0.4, 6: 0.6, 10: 0.4 },
    2: { 1: 3, 2: 3, 3: 2, 5: 3, 4: 0.2, 6: 0.2, 10: 0.2 },
    1: { 1: 3, 2: 1, 3: 1, 5: 1, 4: 1.5, 6: 1.5, 10: 1.5 }
  };

  for (const lv of [3, 2, 1]) {
    while (tierNeeds[lv] > 0) {
      const eligible = [1, 2, 3, 4, 5, 6, 10].filter(
        (ch) => chLeft[ch] > 0 && plan[ch][lv] < QUESTIONS_BY_CHAPTER_TIER[ch][lv].length
      );
      if (eligible.length === 0) break;
      const sumW = eligible.reduce((s, ch) => s + (tierChapterWeights[lv][ch] || 0.2) * chLeft[ch], 0);
      let r = rng() * sumW;
      let chosen = eligible[eligible.length - 1];
      for (const ch of eligible) {
        r -= (tierChapterWeights[lv][ch] || 0.2) * chLeft[ch];
        if (r <= 0) {
          chosen = ch;
          break;
        }
      }
      plan[chosen][lv] += 1;
      chLeft[chosen] -= 1;
      tierNeeds[lv] -= 1;
    }
  }

  // Fallback nếu còn dư bất kỳ slot chương nào
  for (const ch of [1, 2, 3, 4, 5, 6, 10]) {
    while (chLeft[ch] > 0) {
      const fallback = [2, 1, 3].find((lv) => plan[ch][lv] < QUESTIONS_BY_CHAPTER_TIER[ch][lv].length);
      if (!fallback) break;
      plan[ch][fallback] += 1;
      chLeft[ch] -= 1;
    }
  }

  return plan;
}

export function buildSampleFormCounts(totalCount = 25, rng = Math.random) {
  return summarizePlan(buildSampleFormTierPlan(totalCount, rng)).dist;
}

const LABELS = ["A", "B", "C", "D", "E", "F", "G"];

// Xáo trộn phương án thông minh: giữ nguyên vị trí nếu phương án tham chiếu chữ cái (a và b...) hoặc ghim "Tất cả..." ở cuối
function smartShuffleOptions(rawOptions, rng, preserveOrder = false) {
  if (preserveOrder) return rawOptions;

  const letterRefRe =
    /(?:cả|và|hoặc|phương án|đáp án|câu)\s*[a-e]\s*(?:,|và|&|hoặc)\s*[a-e]\b|\b[a-e]\s*(?:,|và)\s*[a-e]\s*(?:đều|đúng|sai)/i;
  if (rawOptions.some((o) => letterRefRe.test(o.text))) {
    return rawOptions;
  }

  const anchorLastRe =
    /^\s*(?:tất cả|cả\s*(?:2|3|4|hai|ba|bốn)|các\s*(?:phát biểu|đáp án|phương án|ý|nhận xét|câu)\s*trên|không có\s*(?:đáp án|phương án)\s*nào)/i;
  const lastItem = rawOptions[rawOptions.length - 1];
  if (rawOptions.length >= 3 && anchorLastRe.test(lastItem.text)) {
    const headShuffled = shuffleWithRng(rawOptions.slice(0, -1), rng);
    return [...headShuffled, lastItem];
  }

  return shuffleWithRng(rawOptions, rng);
}

function prepareQuestionItem(rawQ, index, rng, varyNumbers) {
  const q = varyNumbers ? applyNumericVariant(rawQ, rng) : { ...rawQ, isVariant: false };

  // Bảo toàn thứ tự gốc nếu q.orderedOptions tồn tại (như câu 5 phương án hoặc câu có tham chiếu chữ cái)
  let rawOptions;
  if (Array.isArray(q.orderedOptions) && q.orderedOptions.length >= 2) {
    rawOptions = q.orderedOptions.map((opt) => ({
      text: opt.text,
      isCorrect: Boolean(opt.isCorrect)
    }));
  } else {
    rawOptions = [
      { text: q.correct, isCorrect: true },
      ...q.distractors.map((text) => ({ text, isCorrect: false }))
    ];
  }

  const arranged = smartShuffleOptions(rawOptions, rng, Boolean(q.keepOrder));
  const options = arranged.map((opt, idx) => ({
    label: LABELS[idx] || String(idx + 1),
    text: opt.text,
    isCorrect: opt.isCorrect
  }));
  const correctLabel = options.find((o) => o.isCorrect)?.label || "A";

  const images = Array.isArray(q.images) && q.images.length > 0 ? q.images : q.image ? [q.image] : [];

  return {
    order: index + 1,
    id: q.id,
    sourceId: q.sourceId || q.id,
    chapter: q.chapter,
    difficulty: q.difficulty || classifyQuestionDifficulty(rawQ),
    stem: q.stem,
    images,
    isVariant: Boolean(q.isVariant),
    options,
    correctLabel,
    explanation: q.explanation
  };
}

export function startFixedExam(examId, { varyNumbers = false } = {}) {
  const def = ALL_FIXED_EXAMS.find((e) => e.id === examId);
  if (!def) throw new Error(`Không tìm thấy đề: ${examId}`);
  const seed = varyNumbers ? ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0) : def.seed;
  const rng = createRng(seed);
  const items = def.questions.map((q, idx) => prepareQuestionItem(q, idx, rng, varyNumbers));
  return {
    examId: def.id,
    code: def.code,
    title: varyNumbers ? `${def.title} (đã đổi số liệu)` : def.title,
    isCustom: false,
    varyNumbers,
    timeMinutes: def.timeMinutes,
    seed,
    distribution: def.distribution,
    difficultyDistribution: def.difficultyDistribution,
    items
  };
}

export function generateCustomExam({
  totalCount = 25,
  varyNumbers = true,
  timeMinutes = 60,
  seed = null
} = {}) {
  const actualSeed = seed !== null ? (seed >>> 0) : ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  const rng = createRng(actualSeed);
  const tierPlan = buildSampleFormTierPlan(totalCount, rng);
  const selected = [];
  const actualDist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };
  const actualDiffDist = { 1: 0, 2: 0, 3: 0 };

  for (const ch of ACTIVE_CHAPTERS) {
    for (const lv of [1, 2, 3]) {
      const avail = QUESTIONS_BY_CHAPTER_TIER[ch][lv];
      const req = Math.max(0, Math.min(avail.length, Number(tierPlan[ch]?.[lv] || 0)));
      if (req > 0) {
        const picked = shuffleWithRng(avail, rng).slice(0, req);
        selected.push(...picked);
        actualDist[ch] += req;
        actualDiffDist[lv] += req;
      }
    }
  }

  const ordered = shuffleWithRng(selected, rng);
  const items = ordered.map((q, idx) => prepareQuestionItem(q, idx, rng, varyNumbers));
  const codeTag = String((actualSeed % 9000) + 1000);

  return {
    examId: `custom-${codeTag}`,
    code: `Đề tự tạo #${codeTag}`,
    title: `Đề ngẫu nhiên #${codeTag} (Form phân hóa đề mẫu)`,
    isCustom: true,
    varyNumbers,
    timeMinutes,
    seed: actualSeed,
    distribution: actualDist,
    difficultyDistribution: actualDiffDist,
    items
  };
}

export function cloneExamSessionForRedo(session) {
  if (!session || !Array.isArray(session.items)) {
    throw new Error("Không có dữ liệu đề thi để làm lại");
  }
  return {
    ...session,
    distribution: session.distribution ? { ...session.distribution } : undefined,
    difficultyDistribution: session.difficultyDistribution ? { ...session.difficultyDistribution } : undefined,
    items: session.items.map((item, idx) => ({
      order: idx + 1,
      id: item.id,
      sourceId: item.sourceId || item.id,
      chapter: item.chapter,
      difficulty: item.difficulty,
      stem: item.stem,
      images: Array.isArray(item.images) ? [...item.images] : [],
      isVariant: Boolean(item.isVariant),
      options: item.options.map((o) => ({
        label: o.label,
        text: o.text,
        isCorrect: Boolean(o.isCorrect)
      })),
      correctLabel: item.correctLabel,
      explanation: item.explanation
    }))
  };
}

export function buildRetryWrongExam(wrongItems, parentSessionOrTitle) {
  const parentTitle =
    typeof parentSessionOrTitle === "string"
      ? parentSessionOrTitle
      : parentSessionOrTitle?.code || parentSessionOrTitle?.title || "Đề trước";
  const parentId =
    typeof parentSessionOrTitle === "object" && parentSessionOrTitle?.examId
      ? parentSessionOrTitle.examId
      : "exam";
  const parentSeed =
    typeof parentSessionOrTitle === "object" && parentSessionOrTitle?.seed !== undefined
      ? parentSessionOrTitle.seed
      : 0;
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };

  // Giữ nguyên chính xác các câu sai, số liệu và phương án từ đề hiện tại (không đổi sang đề khác)
  const items = wrongItems.map((item, idx) => {
    if (dist[item.chapter] !== undefined) dist[item.chapter]++;
    const options = item.options.map((o) => ({
      label: o.label,
      text: o.text,
      isCorrect: Boolean(o.isCorrect)
    }));
    return {
      order: idx + 1,
      id: item.id,
      sourceId: item.sourceId || item.id,
      chapter: item.chapter,
      difficulty: item.difficulty,
      stem: item.stem,
      images: Array.isArray(item.images) ? [...item.images] : [],
      isVariant: Boolean(item.isVariant),
      options,
      correctLabel: item.correctLabel || options.find((o) => o.isCorrect)?.label || "A",
      explanation: item.explanation
    };
  });

  return {
    examId: `retry-${parentId}`,
    code: `Luyện lại (${parentTitle})`,
    title: `Luyện lại ${items.length} câu sai (${parentTitle})`,
    isCustom: true,
    isRetry: true,
    varyNumbers: Boolean(
      typeof parentSessionOrTitle === "object" ? parentSessionOrTitle?.varyNumbers : false
    ),
    timeMinutes:
      typeof parentSessionOrTitle === "object" &&
      parentSessionOrTitle?.items?.length === items.length &&
      parentSessionOrTitle?.timeMinutes > 0
        ? parentSessionOrTitle.timeMinutes
        : Math.max(15, items.length * 2),
    seed: parentSeed,
    distribution: dist,
    items
  };
}
