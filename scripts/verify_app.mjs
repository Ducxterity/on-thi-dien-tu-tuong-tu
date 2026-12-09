import fs from "node:fs";
import path from "node:path";
import {
  ACTIVE_CHAPTERS,
  ALL_QUESTIONS,
  BANK_EXAMS,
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

console.log("=== VERIFYING ANALOG ELECTRONICS EXAM BANK ===");
console.log("Total questions:", ALL_QUESTIONS.length);
console.log("Fixed bank exams:", BANK_EXAMS.length);
console.log("Unique diagrams:", UNIQUE_DIAGRAM_COUNT);
console.log("Numeric variant templates:", VARIANT_IDS.size);

assert(ALL_QUESTIONS.length === 800, `Expected 800 total questions, got ${ALL_QUESTIONS.length}`);
assert(BANK_EXAMS.length === 32, `Expected 32 fixed exams, got ${BANK_EXAMS.length}`);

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
  // Check balanced $ (ignoring $$ blocks)
  for (const [field, val] of [["stem", q.stem], ["correct", q.correct], ...q.distractors.map((d, i) => [`d${i}`, d])]) {
    const stripped = String(val).replace(/\$\$[\s\S]*?\$\$/g, "").replace(/\\\$/g, "");
    const dollarCount = (stripped.match(/\$/g) || []).length;
    if (dollarCount % 2 !== 0) {
      unbalancedMath++;
      errors.push(`Unbalanced $ in ${q.id}.${field}: ${val.slice(0, 80)}`);
    }
  }
}

// Verify all 32 fixed exams cover 100% of 800 unique questions with all 9 chapters in every exam
const coveredByExams = new Set();
let ch1Min = 99, ch1Max = 0;
for (const exam of BANK_EXAMS) {
  const sess = startFixedExam(exam.id, { varyNumbers: false });
  assert(sess.items.length === 25, `${exam.id} has ${sess.items.length} questions (expected 25)`);
  const chInExam = new Set();
  let ch1Count = 0;
  for (const it of sess.items) {
    assert(!coveredByExams.has(it.id), `Question ${it.id} repeated across fixed exams!`);
    coveredByExams.add(it.id);
    chInExam.add(it.chapter);
    if (it.chapter === 1) ch1Count++;
    const correctCount = it.options.filter((o) => o.isCorrect).length;
    assert(correctCount === 1, `${exam.id} Q#${it.order} (${it.id}) has ${correctCount} correct options`);
    assert(it.options.some((o) => o.label === it.correctLabel && o.isCorrect), `${exam.id} Q#${it.order} correctLabel mismatch`);
  }
  ch1Min = Math.min(ch1Min, ch1Count);
  ch1Max = Math.max(ch1Max, ch1Count);
  for (const ch of ACTIVE_CHAPTERS) {
    assert(chInExam.has(ch), `${exam.id} missing chapter ${ch}!`);
  }
}
assert(coveredByExams.size === 800, `Fixed exams cover ${coveredByExams.size}/800 unique questions`);
console.log(`Fixed exams coverage: ${coveredByExams.size}/800 unique, Ch.1 per exam range: ${ch1Min}..${ch1Max}`);

// Test custom generator across modes & varyNumbers
for (const mode of ["balanced", "ch1_boost", "ch1_only"]) {
  let ch1Sum = 0;
  for (let i = 0; i < 20; i++) {
    const sess = generateCustomExam({ totalCount: 25, varyNumbers: true, focusMode: mode, seed: 10000 + i * 37 });
    assert(sess.items.length === 25, `Custom ${mode} #${i} len=${sess.items.length}`);
    const chSet = new Set(sess.items.map((x) => x.chapter));
    ch1Sum += sess.items.filter((x) => x.chapter === 1).length;
    if (mode !== "ch1_only") {
      for (const ch of ACTIVE_CHAPTERS) assert(chSet.has(ch), `Custom ${mode} #${i} missing Ch.${ch}`);
    } else {
      assert(chSet.size === 1 && chSet.has(1), `Custom ch1_only #${i} leaked non-Ch1`);
    }
    for (const it of sess.items) {
      assert(it.options.filter((o) => o.isCorrect).length === 1, `Variant broken on ${it.id}`);
    }
  }
  console.log(`Custom mode ${mode}: avg Ch.1 = ${(ch1Sum / 20).toFixed(1)} / 25`);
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
