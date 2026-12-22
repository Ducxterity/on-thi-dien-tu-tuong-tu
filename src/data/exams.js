// Ngân hàng 800 câu Kỹ thuật Điện tử tương tự (Ch.1–8 & Ch.10, bỏ qua Ch.9)
// 4 đề cố định x 25 câu (100 câu không trùng lặp) và bộ Tạo đề ngẫu nhiên — đều phân phối theo đúng form đề thi mẫu HUMG
import { CH1_QUESTIONS } from "./ch1.js";
import { CH2_4_QUESTIONS } from "./ch2_4.js";
import { CH5_10_QUESTIONS } from "./ch5_10.js";
import { SUPPLEMENTARY_QUESTIONS } from "./supplementary.js";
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

export const ALL_QUESTIONS = [
  ...CH1_QUESTIONS,
  ...CH2_4_QUESTIONS,
  ...CH5_10_QUESTIONS,
  ...SUPPLEMENTARY_QUESTIONS
];

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

export const UNIQUE_DIAGRAM_COUNT = new Set(
  ALL_QUESTIONS.flatMap((q) => (q.images ? q.images : q.image ? [q.image] : []))
).size;

export const QUESTIONS_BY_CHAPTER = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 10: [] };
for (const q of ALL_QUESTIONS) {
  if (QUESTIONS_BY_CHAPTER[q.chapter]) {
    QUESTIONS_BY_CHAPTER[q.chapter].push(q);
  }
}

// Form phân phối rút trực tiếp từ folder đề thi thật HUMG (mã đề 00207 & 00420):
// - Khung lõi cố định 22/25 câu (88%): Ch.1 = 8 (32%), Ch.2 = 5 (20%), Ch.3 = 4 (16%), Ch.5 = 5 (20%)
// - 3 câu còn lại (12%) phân bổ vào nhóm chương bổ trợ xuất hiện trong đề mẫu {Ch.4, Ch.6, Ch.10} (Ch.6 >= 1; Ch.7 = 0, Ch.8 = 0)
const FIXED_MATRIX = [
  { 1: 8, 2: 5, 3: 4, 4: 1, 5: 5, 6: 2, 7: 0, 8: 0, 10: 0 }, // Đề 1 (25 câu — đúng form mã đề 00207)
  { 1: 8, 2: 5, 3: 4, 4: 1, 5: 5, 6: 1, 7: 0, 8: 0, 10: 1 }, // Đề 2 (25 câu — form cân bằng 00207 & 00420)
  { 1: 8, 2: 5, 3: 4, 4: 0, 5: 5, 6: 2, 7: 0, 8: 0, 10: 1 }, // Đề 3 (25 câu — form mã đề 00420 thiên hồi tiếp & nguồn)
  { 1: 8, 2: 5, 3: 4, 4: 1, 5: 5, 6: 1, 7: 0, 8: 0, 10: 1 }  // Đề 4 (25 câu — form tổng hợp chuẩn)
];

// Các tổ hợp 3 câu bổ trợ {Ch.4, Ch.6, Ch.10} bám sát đề thi mẫu 00207 & 00420
const AUX_PROFILES_25 = [
  { 4: 1, 6: 2, 10: 0 }, // Form 00207
  { 4: 1, 6: 1, 10: 1 }, // Form cân bằng 00207 / 00420
  { 4: 0, 6: 2, 10: 1 }, // Form 00420
  { 4: 0, 6: 1, 10: 2 }  // Biến thể 00420 thiên nguồn
];

function buildFixedBankExams() {
  const poolRng = createRng(20261222);
  const pools = {};
  const cursors = {};
  for (const ch of ACTIVE_CHAPTERS) {
    pools[ch] = shuffleWithRng(QUESTIONS_BY_CHAPTER[ch], poolRng);
    cursors[ch] = 0;
  }

  return FIXED_MATRIX.map((dist, idx) => {
    const num = idx + 1;
    const picked = [];
    for (const ch of ACTIVE_CHAPTERS) {
      const count = dist[ch] || 0;
      if (count <= 0) continue;
      const slice = pools[ch].slice(cursors[ch], cursors[ch] + count);
      cursors[ch] += count;
      picked.push(...slice);
    }
    const examOrderRng = createRng(8800 + num * 419);
    const questions = shuffleWithRng(picked, examOrderRng);
    return {
      id: `de-${num}`,
      num,
      code: `Đề ${num}`,
      title: `Đề thi số ${num}`,
      subtitle: "25 câu trắc nghiệm • Theo form đề thi mẫu",
      badge: "Form đề mẫu",
      timeMinutes: 60,
      seed: 3100 + num * 197,
      distribution: dist,
      questions
    };
  });
}

export const BANK_EXAMS = buildFixedBankExams();

// Phân phối câu hỏi cho bộ Tạo đề ngẫu nhiên theo đúng form đề thi mẫu
export function buildSampleFormCounts(totalCount = 25, rng = Math.random) {
  const maxPool = [1, 2, 3, 4, 5, 6, 10].reduce((s, ch) => s + QUESTIONS_BY_CHAPTER[ch].length, 0);
  const target = Math.max(10, Math.min(maxPool, Math.floor(totalCount)));

  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };

  if (target === 25) {
    counts[1] = 8;
    counts[2] = 5;
    counts[3] = 4;
    counts[5] = 5;
    const aux = AUX_PROFILES_25[Math.floor(rng() * AUX_PROFILES_25.length)];
    counts[4] = aux[4];
    counts[6] = aux[6];
    counts[10] = aux[10];
    return counts;
  }

  // Với các cỡ đề khác (15, 30, 40 câu...): giữ nguyên tỉ lệ chuẩn của form mẫu (32% / 20% / 16% / 20% + 12% bổ trợ {4,6,10})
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
    counts[item.ch] = base;
    assignedCore += base;
    remainders.push({ ch: item.ch, rem: exact - base });
  }
  remainders.sort((a, b) => b.rem - a.rem);
  for (const item of remainders) {
    if (assignedCore >= coreTarget) break;
    if (counts[item.ch] < QUESTIONS_BY_CHAPTER[item.ch].length) {
      counts[item.ch] += 1;
      assignedCore += 1;
    }
  }

  // Phần bổ trợ còn lại phân bổ vào {Ch.4, Ch.6, Ch.10}, ưu tiên luôn có ít nhất 1 câu Ch.6 như đề mẫu
  let auxRemaining = target - assignedCore;
  if (auxRemaining > 0 && counts[6] < QUESTIONS_BY_CHAPTER[6].length) {
    counts[6] += 1;
    auxRemaining -= 1;
  }

  const auxChapters = [4, 6, 10];
  const auxWeights = { 4: 1, 6: 2, 10: 1 };
  while (auxRemaining > 0) {
    const eligible = auxChapters.filter((ch) => counts[ch] < QUESTIONS_BY_CHAPTER[ch].length);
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
    counts[chosen] += 1;
    auxRemaining -= 1;
  }

  return counts;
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
    stem: q.stem,
    images,
    isVariant: Boolean(q.isVariant),
    options,
    correctLabel,
    explanation: q.explanation
  };
}

export function startFixedExam(examId, { varyNumbers = false } = {}) {
  const def = BANK_EXAMS.find((e) => e.id === examId);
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
  const targetCounts = buildSampleFormCounts(totalCount, rng);
  const selected = [];
  const actualDist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };

  for (const ch of ACTIVE_CHAPTERS) {
    const avail = QUESTIONS_BY_CHAPTER[ch];
    const req = Math.max(0, Math.min(avail.length, Number(targetCounts[ch] || 0)));
    if (req > 0) {
      const picked = shuffleWithRng(avail, rng).slice(0, req);
      selected.push(...picked);
      actualDist[ch] = req;
    }
  }

  const ordered = shuffleWithRng(selected, rng);
  const items = ordered.map((q, idx) => prepareQuestionItem(q, idx, rng, varyNumbers));
  const codeTag = String((actualSeed % 9000) + 1000);

  return {
    examId: `custom-${codeTag}`,
    code: `Đề tự tạo #${codeTag}`,
    title: `Đề ngẫu nhiên #${codeTag} (Theo form đề mẫu)`,
    isCustom: true,
    varyNumbers,
    timeMinutes,
    seed: actualSeed,
    distribution: actualDist,
    items
  };
}

export function buildRetryWrongExam(wrongItems, parentTitle) {
  const seed = ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  const rng = createRng(seed);
  const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };

  const items = wrongItems.map((item, idx) => {
    if (dist[item.chapter] !== undefined) dist[item.chapter]++;
    const arranged = smartShuffleOptions(
      item.options.map((o) => ({ text: o.text, isCorrect: o.isCorrect })),
      rng,
      false
    );
    const options = arranged.map((o, i) => ({
      label: LABELS[i] || String(i + 1),
      text: o.text,
      isCorrect: o.isCorrect
    }));
    return {
      ...item,
      order: idx + 1,
      options,
      correctLabel: options.find((o) => o.isCorrect)?.label || "A"
    };
  });

  return {
    examId: `retry-${(seed % 9000) + 1000}`,
    code: "Luyện câu sai",
    title: `Luyện lại ${items.length} câu sai (${parentTitle})`,
    isCustom: true,
    varyNumbers: false,
    timeMinutes: Math.max(15, items.length * 2),
    seed,
    distribution: dist,
    items
  };
}
