import fs from "node:fs";
import path from "node:path";
import {
  ACTIVE_CHAPTERS,
  ALL_QUESTIONS,
  BANK_EXAMS,
  QUESTION_MAP,
  QUESTIONS_BY_CHAPTER,
  UNIQUE_DIAGRAM_COUNT,
  generateCustomExam,
  startFixedExam
} from "../src/data/exams.js";
import { VARIANT_IDS } from "../src/data/variants.js";

const ROOT = "D:\\on-thi-dien-tu-tuong-tu";
const PUBLIC_DIR = path.join(ROOT, "public");

let errors = [];
function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

console.log("=== VERIFYING ANALOG ELECTRONICS EXAM BANK (SAMPLE FORM) ===");
console.log("Total questions:", ALL_QUESTIONS.length);
console.log("Fixed bank exams:", BANK_EXAMS.length);
console.log("Unique diagrams:", UNIQUE_DIAGRAM_COUNT);
console.log("Numeric variant templates:", VARIANT_IDS.size);

assert(ALL_QUESTIONS.length === 800, `Expected 800 total questions, got ${ALL_QUESTIONS.length}`);
assert(BANK_EXAMS.length === 4, `Expected 4 fixed exams, got ${BANK_EXAMS.length}`);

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

function assertSampleForm25(label, items) {
  assert(items.length === 25, `${label} has ${items.length} questions (expected 25)`);
  const c = countByChapter(items);
  assert(c[1] === 8, `${label} expected Ch.1=8, got ${c[1]}`);
  assert(c[2] === 5, `${label} expected Ch.2=5, got ${c[2]}`);
  assert(c[3] === 4, `${label} expected Ch.3=4, got ${c[3]}`);
  assert(c[5] === 5, `${label} expected Ch.5=5, got ${c[5]}`);
  assert(c[7] === 0 && c[8] === 0, `${label} expected Ch.7=0 & Ch.8=0, got Ch7=${c[7]}, Ch8=${c[8]}`);
  assert(c[4] + c[6] + c[10] === 3, `${label} expected Ch.4+Ch.6+Ch.10=3, got ${c[4] + c[6] + c[10]}`);
  assert(c[6] >= 1, `${label} expected Ch.6>=1, got ${c[6]}`);
  return c;
}

// Verify all 4 fixed exams follow exact sample-folder form and have 100 distinct non-overlapping questions
const coveredByExams = new Set();
for (const exam of BANK_EXAMS) {
  const sess = startFixedExam(exam.id, { varyNumbers: false });
  const c = assertSampleForm25(`Fixed ${exam.id}`, sess.items);
  console.log(`  ${exam.id}:`, c);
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

// Verify random generator strictly matches sample form across 40 trials of 25 Qs + scaled sizes (15, 30, 40)
const auxSeen = new Set();
for (let i = 0; i < 40; i++) {
  const sess = generateCustomExam({ totalCount: 25, varyNumbers: true, seed: 20000 + i * 53 });
  const c = assertSampleForm25(`Custom25 #${i}`, sess.items);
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
  console.log(`Custom ${sz}-Q distribution:`, c);
  assert(sess.items.length === sz, `Custom ${sz} len=${sess.items.length}`);
  assert(c[7] === 0 && c[8] === 0, `Custom ${sz} leaked Ch.7 or Ch.8`);
  assert(c[6] >= 1, `Custom ${sz} expected Ch.6 >= 1`);
  assert(new Set(sess.items.map((x) => x.id)).size === sz, `Custom ${sz} duplicate questions`);
}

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
