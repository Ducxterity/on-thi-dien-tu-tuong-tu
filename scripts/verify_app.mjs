import fs from "node:fs";
import path from "node:path";
import {
  ACTIVE_CHAPTERS,
  ALL_FIXED_EXAMS,
  ALL_QUESTIONS,
  BANK_EXAMS,
  ORIGINAL_SAMPLE_EXAMS,
  QUESTION_MAP,
  QUESTIONS_BY_CHAPTER,
  UNIQUE_DIAGRAM_COUNT,
  buildRetryWrongExam,
  cloneExamSessionForRedo,
  generateCustomExam,
  startFixedExam
} from "../src/data/exams.js";
import { SAMPLE_EXTRA_QUESTIONS } from "../src/data/sample_exams.js";
import { VARIANT_IDS } from "../src/data/variants.js";

const ROOT = "D:\\on-thi-dien-tu-tuong-tu";
const PUBLIC_DIR = path.join(ROOT, "public");

let errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

console.log("=== VERIFYING ANALOG ELECTRONICS EXAM BANK (STRATIFIED SAMPLE FORM) ===");
console.log("Total questions:", ALL_QUESTIONS.length);
console.log("Fixed bank exams:", BANK_EXAMS.length);
console.log("Unique diagrams:", UNIQUE_DIAGRAM_COUNT);
console.log("Numeric variant templates:", VARIANT_IDS.size);

assert(ALL_QUESTIONS.length === 800, `Expected 800 total questions, got ${ALL_QUESTIONS.length}`);
assert(BANK_EXAMS.length === 4, `Expected 4 fixed exams, got ${BANK_EXAMS.length}`);
assert(ORIGINAL_SAMPLE_EXAMS.length === 2, `Expected 2 original sample exams, got ${ORIGINAL_SAMPLE_EXAMS.length}`);
assert(ALL_FIXED_EXAMS.length === 6, `Expected 6 total fixed exams, got ${ALL_FIXED_EXAMS.length}`);

// Verify extra sample questions diagrams & math
for (const q of SAMPLE_EXTRA_QUESTIONS) {
  assert(q.stem && q.explanation && q.correct && q.distractors.length >= 2, `Invalid extra sample Q: ${q.id}`);
  const imgs = q.images ? q.images : q.image ? [q.image] : [];
  for (const img of imgs) {
    const p = path.join(PUBLIC_DIR, img);
    assert(fs.existsSync(p) && fs.statSync(p).size >= 100, `Missing/empty diagram for ${q.id}: ${img}`);
  }
}

// Verify both original sample exams (00420 & 00207)
for (const exam of ORIGINAL_SAMPLE_EXAMS) {
  const sess = startFixedExam(exam.id, { varyNumbers: false });
  assert(sess.items.length === 25, `${exam.id} expected 25 questions, got ${sess.items.length}`);
  assert(new Set(sess.items.map((x) => x.id)).size === 25, `${exam.id} has duplicate questions!`);
  for (const it of sess.items) {
    assert(it.options.filter((o) => o.isCorrect).length === 1, `${exam.id} Q#${it.order} (${it.id}) broken correct count`);
    assert(it.options.some((o) => o.label === it.correctLabel && o.isCorrect), `${exam.id} Q#${it.order} correctLabel mismatch`);
  }
  const redone = cloneExamSessionForRedo(sess);
  assert(redone.examId === sess.examId && redone.items[0].id === sess.items[0].id, `${exam.id} redo mismatch`);
  console.log(`  Original sample ${exam.id}: 25 unique Qs OK, chapters=${JSON.stringify(exam.distribution)}`);
}

// Verify fix on 1.188
const q1188 = QUESTION_MAP.get("1.188");
assert(q1188 && q1188.distractors.includes("Hình 2: Khuếch đại"), "Question 1.188 distractor fix missing!");
assert(q1188 && !q1188.distractors.includes("Hình 2: Khóa cắt dòng"), "Question 1.188 still has old typo!");

// Chapter totals
const chCounts = {};
for (const ch of ACTIVE_CHAPTERS) chCounts[ch] = QUESTIONS_BY_CHAPTER[ch].length;
console.log("Questions by chapter:", chCounts);
assert(!ALL_QUESTIONS.some((q) => q.chapter === 9), "Chapter 9 must NOT exist!");

// Unique IDs & per-question checks
const seenIds = new Set();
let missingImgs = 0;
let unbalancedMath = 0;
for (const q of ALL_QUESTIONS) {
  assert(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
  seenIds.add(q.id);
  assert(q.stem && q.stem.trim().length > 3, `Empty stem on ${q.id}`);
  assert(q.explanation && q.explanation.trim().length > 5, `Empty explanation on ${q.id}`);
  assert(q.correct && q.correct.trim().length > 0, `Empty correct on ${q.id}`);
  assert(Array.isArray(q.distractors) && q.distractors.length >= 2, `Too few distractors on ${q.id}`);
  assert([1, 2, 3].includes(q.difficulty), `Invalid difficulty on ${q.id}: ${q.difficulty}`);
  const imgs = q.images ? q.images : q.image ? [q.image] : [];
  for (const img of imgs) {
    const p = path.join(PUBLIC_DIR, img);
    if (!fs.existsSync(p) || fs.statSync(p).size < 100) {
      missingImgs++;
      errors.push(`Missing/empty diagram for ${q.id}: ${img}`);
    }
  }
  for (const [field, val] of [["stem", q.stem], ["correct", q.correct], ...q.distractors.map((d, i) => [`d${i}`, d])]) {
    const stripped = String(val).replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\\\$/g, "");
    const dollarCount = (stripped.match(/\$/g) || []).length;
    if (dollarCount % 2 !== 0) {
      unbalancedMath++;
      errors.push(`Unbalanced $ in ${q.id}.${field}: ${val.slice(0, 80)}`);
    }
  }
}

function countByChapter(items) {
  const c = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 10: 0 };
  for (const it of items) c[it.chapter] = (c[it.chapter] || 0) + 1;
  return c;
}

function countByDifficulty(items) {
  const d = { 1: 0, 2: 0, 3: 0 };
  for (const it of items) d[it.difficulty] = (d[it.difficulty] || 0) + 1;
  return d;
}

function assertStratifiedSampleForm25(label, items) {
  assert(items.length === 25, `${label} has ${items.length} questions (expected 25)`);
  const c = countByChapter(items);
  assert(c[1] === 8, `${label} expected Ch.1=8, got ${c[1]}`);
  assert(c[2] === 5, `${label} expected Ch.2=5, got ${c[2]}`);
  assert(c[3] === 4, `${label} expected Ch.3=4, got ${c[3]}`);
  assert(c[5] === 5, `${label} expected Ch.5=5, got ${c[5]}`);
  assert(c[7] === 0 && c[8] === 0, `${label} expected Ch.7=0 & Ch.8=0, got Ch7=${c[7]}, Ch8=${c[8]}`);
  assert(c[4] + c[6] + c[10] === 3, `${label} expected Ch.4+Ch.6+Ch.10=3, got ${c[4] + c[6] + c[10]}`);
  assert(c[6] >= 1, `${label} expected Ch.6>=1, got ${c[6]}`);

  // Exact 3-tier difficulty stratification (Nhận biết=8, Thông hiểu=11, Vận dụng cao=6)
  const d = countByDifficulty(items);
  assert(d[1] === 8, `${label} expected L1(Nhận biết)=8, got ${d[1]}`);
  assert(d[2] === 11, `${label} expected L2(Thông hiểu)=11, got ${d[2]}`);
  assert(d[3] === 6, `${label} expected L3(Vận dụng cao)=6, got ${d[3]}`);
  return { c, d };
}

// Verify all 4 fixed exams follow exact chapter + 3-tier stratification with 100 unique non-overlapping questions
const coveredByExams = new Set();
for (const exam of BANK_EXAMS) {
  const sess = startFixedExam(exam.id, { varyNumbers: false });
  const { c, d } = assertStratifiedSampleForm25(`Fixed ${exam.id}`, sess.items);
  console.log(`  ${exam.id}: chapters=${JSON.stringify(c)} | difficulty(L1/L2/L3)=${d[1]}/${d[2]}/${d[3]}`);
  for (const it of sess.items) {
    assert(!coveredByExams.has(it.id), `Question ${it.id} repeated across fixed exams!`);
    coveredByExams.add(it.id);
    const correctCount = it.options.filter((o) => o.isCorrect).length;
    assert(correctCount === 1, `${exam.id} Q#${it.order} (${it.id}) has ${correctCount} correct options`);
    assert(it.options.some((o) => o.label === it.correctLabel && o.isCorrect), `${exam.id} Q#${it.order} correctLabel mismatch`);
  }
}
assert(coveredByExams.size === 100, `Fixed exams cover ${coveredByExams.size}/100 unique questions`);
console.log(`Fixed exams coverage: ${coveredByExams.size}/100 unique questions (0 overlaps)`);

// Verify random generator strictly matches chapter + 3-tier stratification across 40 trials of 25 Qs + scaled sizes (15, 30, 40)
const auxSeen = new Set();
for (let i = 0; i < 40; i++) {
  const sess = generateCustomExam({ totalCount: 25, varyNumbers: true, seed: 30000 + i * 59 });
  const { c } = assertStratifiedSampleForm25(`Custom25 #${i}`, sess.items);
  auxSeen.add(`${c[4]}-${c[6]}-${c[10]}`);
  const idSet = new Set(sess.items.map((x) => x.id));
  assert(idSet.size === 25, `Custom25 #${i} has duplicate questions!`);
  for (const it of sess.items) {
    assert(it.options.filter((o) => o.isCorrect).length === 1, `Variant broken on ${it.id}`);
  }
}
console.log("Custom 25-Q auxiliary profiles observed:", [...auxSeen].sort());
assert(auxSeen.size >= 3, `Expected varied auxiliary profiles in random generator, got ${auxSeen.size}`);

for (const sz of [15, 30, 40]) {
  const sess = generateCustomExam({ totalCount: sz, varyNumbers: true, seed: 99000 + sz });
  const c = countByChapter(sess.items);
  const d = countByDifficulty(sess.items);
  console.log(`Custom ${sz}-Q: chapters=${JSON.stringify(c)} | difficulty(L1/L2/L3)=${d[1]}/${d[2]}/${d[3]}`);
  assert(sess.items.length === sz, `Custom ${sz} len=${sess.items.length}`);
  assert(c[7] === 0 && c[8] === 0, `Custom ${sz} leaked Ch.7 or Ch.8`);
  assert(c[6] >= 1, `Custom ${sz} expected Ch.6 >= 1`);
  assert(d[1] >= 1 && d[2] >= 1 && d[3] >= 1, `Custom ${sz} missing difficulty tier`);
  assert(new Set(sess.items.map((x) => x.id)).size === sz, `Custom ${sz} duplicate questions`);
}

// Verify redo & retry-wrong preserve the exact same questions, stems, options, and order
const sampleCustom = generateCustomExam({ totalCount: 25, varyNumbers: true, seed: 5160 });
const redoneCustom = cloneExamSessionForRedo(sampleCustom);
assert(redoneCustom.examId === sampleCustom.examId, "Redo changed examId!");
assert(redoneCustom.title === sampleCustom.title, "Redo changed title!");
assert(redoneCustom.items.length === 25, "Redo changed item count!");
for (let i = 0; i < 25; i++) {
  assert(redoneCustom.items[i].id === sampleCustom.items[i].id, `Redo changed Q#${i + 1} id`);
  assert(redoneCustom.items[i].stem === sampleCustom.items[i].stem, `Redo changed Q#${i + 1} stem`);
  assert(
    JSON.stringify(redoneCustom.items[i].options) === JSON.stringify(sampleCustom.items[i].options),
    `Redo changed Q#${i + 1} options`
  );
}
const retriedAll = buildRetryWrongExam(sampleCustom.items, sampleCustom);
assert(retriedAll.items.length === 25, "Retry wrong changed item count!");
for (let i = 0; i < 25; i++) {
  assert(retriedAll.items[i].id === sampleCustom.items[i].id, `Retry changed Q#${i + 1} id`);
  assert(retriedAll.items[i].stem === sampleCustom.items[i].stem, `Retry changed Q#${i + 1} stem`);
  assert(
    JSON.stringify(retriedAll.items[i].options) === JSON.stringify(sampleCustom.items[i].options),
    `Retry changed Q#${i + 1} options`
  );
}
const retriedRedone = cloneExamSessionForRedo(retriedAll);
assert(retriedRedone.examId === retriedAll.examId && retriedRedone.items[0].stem === sampleCustom.items[0].stem, "Redo of retry changed exam!");

// Security / Zero-API check across src/ and index.html
const srcFiles = [path.join(ROOT, "index.html")];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else srcFiles.push(p);
  }
}
walk(path.join(ROOT, "src"));
for (const sf of srcFiles) {
  const txt = fs.readFileSync(sf, "utf-8");
  assert(!/\bfetch\s*\(|XMLHttpRequest|axios|api[_-]?key|Bearer\s+[A-Za-z0-9]|AIza[0-9A-Za-z_-]{20}|sk-[A-Za-z0-9]{20}/i.test(txt), `Suspicious network/API token in ${sf}`);
}

console.log(`Missing images: ${missingImgs}, Unbalanced math: ${unbalancedMath}`);
console.log(`TOTAL ERRORS: ${errors.length}`);
if (errors.length > 0) {
  for (const e of errors.slice(0, 40)) console.error("  ERR:", e);
  process.exit(1);
}
console.log("ALL INTEGRITY CHECKS PASSED 100%!");
