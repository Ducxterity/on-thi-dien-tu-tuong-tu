// Ngân hàng 800 câu Kỹ thuật Điện tử tương tự (9 chương: Ch.1–8 & Ch.10, bỏ qua Ch.9)
// 32 đề cố định x 25 câu phủ trọn 100% ngân hàng (không trùng câu giữa các đề, tập trung mạnh Chương 1) và bộ Tạo đề riêng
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

// Ma trận phân phối 32 đề cố định x 25 câu = đúng 800 câu (mọi đề đủ cả 9 chương, phân phối đa dạng, tập trung mạnh Chương 1)
// Tổng theo chương: Ch1=345, Ch2=90, Ch3=89, Ch4=52, Ch5=81, Ch6=34, Ch7=40, Ch8=34, Ch10=35 (tổng = 800)
const FIXED_MATRIX = [
  { 1: 12, 2: 2, 3: 3, 4: 1, 5: 2, 6: 1, 7: 1, 8: 1, 10: 2 }, // Đề 1 (25)
  { 1: 10, 2: 4, 3: 3, 4: 2, 5: 2, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 2 (25)
  { 1: 11, 2: 3, 3: 2, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 3 (25)
  { 1: 11, 2: 2, 3: 2, 4: 3, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 4 (25)
  { 1: 12, 2: 3, 3: 2, 4: 1, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 5 (25)
  { 1: 9,  2: 4, 3: 3, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 6 (25)
  { 1: 11, 2: 3, 3: 3, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 7 (25)
  { 1: 10, 2: 3, 3: 4, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 8 (25)
  { 1: 11, 2: 3, 3: 3, 4: 1, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 9 (25)
  { 1: 12, 2: 3, 3: 2, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 10 (25)
  { 1: 9,  2: 4, 3: 3, 4: 2, 5: 2, 6: 2, 7: 1, 8: 1, 10: 1 }, // Đề 11 (25)
  { 1: 11, 2: 2, 3: 4, 4: 1, 5: 2, 6: 1, 7: 1, 8: 2, 10: 1 }, // Đề 12 (25)
  { 1: 11, 2: 2, 3: 2, 4: 2, 5: 2, 6: 1, 7: 1, 8: 2, 10: 2 }, // Đề 13 (25)
  { 1: 10, 2: 3, 3: 4, 4: 1, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 14 (25)
  { 1: 11, 2: 3, 3: 2, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 15 (25)
  { 1: 10, 2: 4, 3: 2, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 16 (25)
  { 1: 12, 2: 2, 3: 3, 4: 2, 5: 2, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 17 (25)
  { 1: 10, 2: 3, 3: 3, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 18 (25)
  { 1: 11, 2: 2, 3: 3, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 19 (25)
  { 1: 11, 2: 2, 3: 3, 4: 2, 5: 2, 6: 1, 7: 1, 8: 1, 10: 2 }, // Đề 20 (25)
  { 1: 11, 2: 2, 3: 3, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 21 (25)
  { 1: 12, 2: 3, 3: 2, 4: 2, 5: 2, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 22 (25)
  { 1: 10, 2: 3, 3: 3, 4: 1, 5: 3, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 23 (25)
  { 1: 11, 2: 4, 3: 2, 4: 1, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 24 (25)
  { 1: 11, 2: 2, 3: 3, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 25 (25)
  { 1: 11, 2: 3, 3: 2, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 26 (25)
  { 1: 11, 2: 2, 3: 4, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 27 (25)
  { 1: 11, 2: 3, 3: 2, 4: 2, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 28 (25)
  { 1: 10, 2: 3, 3: 2, 4: 3, 5: 2, 6: 2, 7: 1, 8: 1, 10: 1 }, // Đề 29 (25)
  { 1: 11, 2: 2, 3: 3, 4: 1, 5: 3, 6: 1, 7: 2, 8: 1, 10: 1 }, // Đề 30 (25)
  { 1: 11, 2: 2, 3: 4, 4: 1, 5: 3, 6: 1, 7: 1, 8: 1, 10: 1 }, // Đề 31 (25)
  { 1: 10, 2: 4, 3: 3, 4: 1, 5: 2, 6: 1, 7: 2, 8: 1, 10: 1 }  // Đề 32 (25)
];

function buildFixedBankExams() {
  const poolRng = createRng(20261210);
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
      const count = dist[ch];
      const slice = pools[ch].slice(cursors[ch], cursors[ch] + count);
      cursors[ch] += count;
      picked.push(...slice);
    }
    const examOrderRng = createRng(7700 + num * 389);
    const questions = shuffleWithRng(picked, examOrderRng);
    return {
      id: `de-${num}`,
      num,
      code: `Đề ${num}`,
      title: `Đề thi số ${num}`,
      subtitle: "25 câu trắc nghiệm • Đủ 9 chương",
      badge: "Ngân hàng",
      timeMinutes: 60,
      seed: 2000 + num * 173,
      distribution: dist,
      questions
    };
  });
}

export const BANK_EXAMS = buildFixedBankExams();

// Tự động tạo phân phối ngẫu nhiên đủ 9 chương (ưu tiên Chương 1 vì Chương 1 dài nhất)
export function buildRandomNineChapterCounts(totalCount = 25, rng = Math.random, focusMode = "balanced") {
  const target = Math.max(9, Math.min(ALL_QUESTIONS.length, Math.floor(totalCount)));

  if (focusMode === "ch1_only") {
    const ch1Avail = QUESTIONS_BY_CHAPTER[1].length;
    return { 1: Math.min(target, ch1Avail), 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };
  }

  // Trọng số bám sát tỉ trọng thực tế; chế độ ch1_boost tăng thêm tỉ trọng Chương 1
  const baseWeights =
    focusMode === "ch1_boost"
      ? { 1: 780, 2: 65, 3: 65, 4: 38, 5: 60, 6: 22, 7: 28, 8: 22, 10: 25 }
      : { 1: 420, 2: 90, 3: 89, 4: 52, 5: 81, 6: 34, 7: 40, 8: 34, 10: 35 };

  const counts = {};
  for (const ch of ACTIVE_CHAPTERS) counts[ch] = 1;
  let remaining = target - ACTIVE_CHAPTERS.length;

  const jittered = {};
  for (const ch of ACTIVE_CHAPTERS) {
    jittered[ch] = baseWeights[ch] * (0.76 + rng() * 0.48);
  }

  const totalBase = ACTIVE_CHAPTERS.reduce((s, ch) => s + baseWeights[ch], 0);

  while (remaining > 0) {
    let sumW = 0;
    const eligible = [];
    for (const ch of ACTIVE_CHAPTERS) {
      const cap = QUESTIONS_BY_CHAPTER[ch].length;
      const maxRatio = ch === 1 ? (focusMode === "ch1_boost" ? 0.64 : 0.52) : 1.5 * (baseWeights[ch] / totalBase);
      const softCap = Math.min(cap, Math.max(2, Math.ceil(maxRatio * target)));
      if (counts[ch] < softCap) {
        eligible.push(ch);
        sumW += jittered[ch];
      }
    }
    if (eligible.length === 0) {
      for (const ch of ACTIVE_CHAPTERS) {
        if (counts[ch] < QUESTIONS_BY_CHAPTER[ch].length) {
          eligible.push(ch);
          sumW += jittered[ch];
        }
      }
    }
    if (eligible.length === 0) break;

    let r = rng() * sumW;
    let chosen = eligible[eligible.length - 1];
    for (const ch of eligible) {
      r -= jittered[ch];
      if (r <= 0) {
        chosen = ch;
        break;
      }
    }
    counts[chosen] += 1;
    remaining -= 1;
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
    focusMode: "balanced",
    timeMinutes: def.timeMinutes,
    seed,
    distribution: def.distribution,
    items
  };
}

export function generateCustomExam({
  totalCount = 25,
  varyNumbers = true,
  focusMode = "balanced", // "balanced" | "ch1_boost" | "ch1_only"
  timeMinutes = 60,
  seed = null
} = {}) {
  const actualSeed = seed !== null ? (seed >>> 0) : ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  const rng = createRng(actualSeed);
  const targetCounts = buildRandomNineChapterCounts(totalCount, rng, focusMode);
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
  const modeLabel =
    focusMode === "ch1_only"
      ? "Chuyên sâu Chương 1"
      : focusMode === "ch1_boost"
        ? "Tăng cường Chương 1"
        : "Tổng hợp 9 chương";

  return {
    examId: `custom-${codeTag}`,
    code: `Đề tự tạo #${codeTag}`,
    title: `Đề tự tạo #${codeTag} (${modeLabel})`,
    isCustom: true,
    varyNumbers,
    focusMode,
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
    focusMode: "balanced",
    timeMinutes: Math.max(15, items.length * 2),
    seed,
    distribution: dist,
    items
  };
}
