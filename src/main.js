import "katex/dist/katex.min.css";
import "./styles.css";

import {
  ALL_QUESTIONS,
  BANK_EXAMS,
  UNIQUE_DIAGRAM_COUNT,
  buildRetryWrongExam,
  generateCustomExam,
  startFixedExam
} from "./data/exams.js";
import { VARIANT_IDS } from "./data/variants.js";
import { renderRichText } from "./math.js";

const STORAGE_KEY = "dttt_exam_history_v1";
const appEl = document.getElementById("app");

const CUSTOM_PRESETS = [
  { key: "standard", label: "25 câu chuẩn (60 phút)", totalCount: 25, time: 60, focusMode: "balanced" },
  { key: "ch1_boost", label: "25 câu tăng cường Ch.1 (60 phút)", totalCount: 25, time: 60, focusMode: "ch1_boost" },
  { key: "ch1_only", label: "25 câu chuyên sâu Ch.1 (50 phút)", totalCount: 25, time: 50, focusMode: "ch1_only" },
  { key: "quick", label: "15 câu ôn nhanh (35 phút)", totalCount: 15, time: 35, focusMode: "balanced" },
  { key: "intensive", label: "40 câu tổng ôn (90 phút)", totalCount: 40, time: 90, focusMode: "balanced" }
];

const BANK_FILTERS = [
  { key: "all", label: "Tất cả 32 đề" },
  { key: "1-8", label: "Đề 1–8" },
  { key: "9-16", label: "Đề 9–16" },
  { key: "17-24", label: "Đề 17–24" },
  { key: "25-32", label: "Đề 25–32" },
  { key: "todo", label: "Chưa làm" },
  { key: "done", label: "Đã làm" }
];

const state = {
  view: "home", // "home" | "exam" | "result"
  homeTab: "bank", // "bank" | "generator" | "history"
  bankFilter: "all",
  customTotalCount: 25,
  customVaryNumbers: true,
  customFocusMode: "balanced", // "balanced" | "ch1_boost" | "ch1_only"
  customTimeMinutes: 60,

  // Active exam session
  session: null,
  answers: {}, // { [order]: "A"|"B"|"C"|"D"|"E" }
  flags: new Set(),
  currentOrder: 1,
  displayMode: "single", // "single" | "all"
  startedAt: 0,
  remainingSec: 0,
  timerId: null,

  // Graded result
  result: null,
  expandedReview: new Set(),

  // Overlays
  modal: null, // null | { type: "submit"|"exit" }
  lightboxSrc: null
};

// ==================== LOCAL STORAGE ====================
function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistoryEntry(entry) {
  try {
    const list = loadHistory();
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 80)));
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
}

function getBestByExamId() {
  const map = new Map();
  for (const h of loadHistory()) {
    const prev = map.get(h.examId);
    if (!prev || h.score > prev.score) {
      map.set(h.examId, { score: h.score, attempts: (prev?.attempts || 0) + 1 });
    } else {
      prev.attempts += 1;
    }
  }
  return map;
}

// ==================== HELPERS ====================
function formatTimer(totalSec) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function formatDuration(sec) {
  const s = Math.max(1, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m === 0) return `${r} giây`;
  return `${m} phút ${String(r).padStart(2, "0")} giây`;
}

function plainSnippet(text, maxLen = 96) {
  const cleaned = String(text || "")
    .replace(/\$\$[\s\S]*?\$\$/g, " [công thức] ")
    .replace(/\$([^$]+)\$/g, (_, inner) =>
      inner
        .replace(/\\dfrac|\\frac/g, "")
        .replace(/\\text\{([^}]*)\}/g, "$1")
        .replace(/\^\\circ/g, "°")
        .replace(/\\Omega/g, "Ω")
        .replace(/\\Delta/g, "Δ")
        .replace(/\\alpha/g, "α")
        .replace(/\\beta/g, "β")
        .replace(/\\eta/g, "η")
        .replace(/\\mu/g, "μ")
        .replace(/\\pi/g, "π")
        .replace(/\\omega/g, "ω")
        .replace(/\\varphi/g, "φ")
        .replace(/\\pm/g, "±")
        .replace(/\\approx|\\cong/g, "≈")
        .replace(/\\sqrt\{([^}]*)\}/g, "√$1")
        .replace(/\\cdot|\\times/g, "·")
        .replace(/\\,|\\;|\\quad|\\qquad/g, " ")
        .replace(/\\[a-zA-Z]+/g, "")
        .replace(/[{}]/g, "")
    )
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/\\n|\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen)}…` : cleaned;
}

function scoreClassification(score) {
  if (score >= 8.5) return { label: "Xuất sắc", pass: true };
  if (score >= 7.0) return { label: "Giỏi / Khá", pass: true };
  if (score >= 5.0) return { label: "Đạt yêu cầu", pass: true };
  return { label: "Cần ôn tập thêm", pass: false };
}

function stopTimer() {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startTimerIfNeeded() {
  stopTimer();
  if (!state.session || state.session.timeMinutes <= 0) return;
  state.remainingSec = state.session.timeMinutes * 60;
  state.timerId = setInterval(() => {
    state.remainingSec -= 1;
    const pill = document.getElementById("timer-display");
    if (pill) {
      pill.textContent = `⏱ ${formatTimer(state.remainingSec)}`;
      pill.classList.toggle("warn", state.remainingSec <= 600 && state.remainingSec > 180);
      pill.classList.toggle("danger", state.remainingSec <= 180);
    }
    if (state.remainingSec <= 0) {
      stopTimer();
      gradeAndFinish(true);
    }
  }, 1000);
}

// ==================== EXAM FLOW ====================
function beginExamSession(session) {
  stopTimer();
  state.session = session;
  state.answers = {};
  state.flags = new Set();
  state.currentOrder = 1;
  state.startedAt = Date.now();
  state.result = null;
  state.expandedReview = new Set();
  state.modal = null;
  state.lightboxSrc = null;
  state.view = "exam";
  startTimerIfNeeded();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function gradeAndFinish(autoSubmitted = false) {
  stopTimer();
  const sess = state.session;
  if (!sess) return;

  const elapsedSec = Math.round((Date.now() - state.startedAt) / 1000);
  const total = sess.items.length;
  const gradedItems = sess.items.map((item) => {
    const userLabel = state.answers[item.order] || null;
    const isCorrect = userLabel === item.correctLabel;
    return {
      ...item,
      userLabel,
      isCorrect
    };
  });

  const correctItems = gradedItems.filter((x) => x.isCorrect);
  const wrongItems = gradedItems.filter((x) => !x.isCorrect);
  const unansweredCount = gradedItems.filter((x) => x.userLabel === null).length;
  const score = total > 0 ? Number(((correctItems.length / total) * 10).toFixed(2)) : 0;

  state.result = {
    examId: sess.examId,
    code: sess.code,
    title: sess.title,
    isCustom: sess.isCustom,
    varyNumbers: sess.varyNumbers,
    focusMode: sess.focusMode,
    autoSubmitted,
    total,
    correctCount: correctItems.length,
    wrongCount: wrongItems.length,
    unansweredCount,
    score,
    elapsedSec,
    gradedItems,
    correctItems,
    wrongItems
  };

  saveHistoryEntry({
    examId: sess.examId,
    title: sess.title,
    score,
    correctCount: correctItems.length,
    total,
    elapsedSec,
    timestamp: new Date().toISOString()
  });

  state.expandedReview = new Set();
  state.modal = null;
  state.view = "result";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== RENDER: TOPBAR ====================
function renderHomeTopbar() {
  return `
    <header class="topbar">
      <div class="container topbar-inner">
        <button class="brand" data-action="go-home">
          <div class="brand-icon" aria-hidden="true">∿</div>
          <div>
            <div class="brand-title">Ôn thi Điện tử tương tự</div>
            <div class="brand-sub">Ngân hàng ${ALL_QUESTIONS.length} câu • 9 chương • Không API</div>
          </div>
        </button>
        <nav class="nav-pills" aria-label="Điều hướng chính">
          <button class="nav-pill ${state.homeTab === "bank" ? "active" : ""}" data-tab="bank">Bộ ${BANK_EXAMS.length} Đề thi</button>
          <button class="nav-pill ${state.homeTab === "generator" ? "active" : ""}" data-tab="generator">Tạo đề riêng</button>
          <button class="nav-pill ${state.homeTab === "history" ? "active" : ""}" data-tab="history">Lịch sử (${loadHistory().length})</button>
        </nav>
      </div>
    </header>
  `;
}

// ==================== RENDER: HOME ====================
function renderExamCard(exam, bestMap) {
  const best = bestMap.get(exam.id);
  const scoreBadge = best
    ? `<span class="badge ${best.score >= 5 ? "badge-green" : "badge-amber"}">Cao nhất: ${best.score}/10 (${best.attempts} lần)</span>`
    : `<span class="badge badge-gray">Chưa làm</span>`;

  return `
    <article class="card exam-card">
      <div>
        <div class="exam-card-top">
          <span class="badge badge-emerald">${exam.badge}</span>
          ${scoreBadge}
        </div>
        <h3 class="exam-title">${exam.title}</h3>
        <div class="exam-sub">${exam.subtitle} • ${exam.timeMinutes} phút</div>
      </div>
      <div class="exam-card-actions">
        <button class="btn btn-primary" data-start-fixed="${exam.id}" data-vary="0">Làm đề chuẩn</button>
        <button class="btn btn-outline btn-sm" data-start-fixed="${exam.id}" data-vary="1" title="Giữ khung 25 câu nhưng tự động đổi số liệu ở các câu tính toán độc lập">Đổi số liệu</button>
      </div>
    </article>
  `;
}

function getFilteredBankExams(bestMap) {
  const f = state.bankFilter;
  if (f === "1-8") return BANK_EXAMS.filter((e) => e.num >= 1 && e.num <= 8);
  if (f === "9-16") return BANK_EXAMS.filter((e) => e.num >= 9 && e.num <= 16);
  if (f === "17-24") return BANK_EXAMS.filter((e) => e.num >= 17 && e.num <= 24);
  if (f === "25-32") return BANK_EXAMS.filter((e) => e.num >= 25 && e.num <= 32);
  if (f === "todo") return BANK_EXAMS.filter((e) => !bestMap.has(e.id));
  if (f === "done") return BANK_EXAMS.filter((e) => bestMap.has(e.id));
  return BANK_EXAMS;
}

function renderGeneratorPanel() {
  const total = state.customTotalCount;
  const pointPerQ = total === 25 ? "0,4đ/câu" : `${(10 / total).toFixed(2).replace(".", ",")}đ/câu`;
  const focusSummary =
    state.customFocusMode === "ch1_only"
      ? "Chuyên sâu Chương 1 (Linh kiện điện tử)"
      : state.customFocusMode === "ch1_boost"
        ? "Đủ 9 chương • Tăng cường mạnh Chương 1"
        : "Đủ 9 chương ngẫu nhiên • Ưu tiên Chương 1";

  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Tạo đề thi Kỹ thuật Điện tử tương tự riêng</h2>
          <p class="section-desc">Hệ thống tự động bốc ngẫu nhiên câu hỏi phủ đủ 9 chương (Chương 1–8 và 10, bỏ qua Chương 9) với phân phối linh hoạt như đề thi thật, ưu tiên Chương 1, xáo trộn đáp án và tự đổi số liệu bài tập tính toán.</p>
        </div>
      </div>

      <div class="card gen-panel">
        <div class="preset-row">
          ${CUSTOM_PRESETS.map(
            (p) =>
              `<button type="button" class="btn ${
                state.customTotalCount === p.totalCount &&
                state.customTimeMinutes === p.time &&
                state.customFocusMode === p.focusMode
                  ? "btn-primary"
                  : "btn-soft"
              } btn-sm" data-preset="${p.key}">${p.label}</button>`
          ).join("")}
        </div>

        <div class="gen-options-box" style="max-width: 740px;">
          <div class="gen-summary">
            <span>Cấu hình đề tự tạo</span>
            <strong>${total} câu (${pointPerQ}) • ${focusSummary}</strong>
          </div>

          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 14px;">
            <div>
              <label class="field-label" for="sel-custom-count">Số lượng câu hỏi</label>
              <select id="sel-custom-count" class="select-input">
                <option value="15" ${total === 15 ? "selected" : ""}>15 câu (ôn nhanh)</option>
                <option value="25" ${total === 25 ? "selected" : ""}>25 câu (chuẩn đề thi học phần)</option>
                <option value="30" ${total === 30 ? "selected" : ""}>30 câu (luyện mở rộng)</option>
                <option value="40" ${total === 40 ? "selected" : ""}>40 câu (tổng ôn chuyên sâu)</option>
              </select>
            </div>

            <div>
              <label class="field-label" for="sel-custom-focus">Chế độ phân phối câu hỏi</label>
              <select id="sel-custom-focus" class="select-input">
                <option value="balanced" ${state.customFocusMode === "balanced" ? "selected" : ""}>Đủ 9 chương (ưu tiên Chương 1)</option>
                <option value="ch1_boost" ${state.customFocusMode === "ch1_boost" ? "selected" : ""}>Đủ 9 chương (tăng cường mạnh Chương 1)</option>
                <option value="ch1_only" ${state.customFocusMode === "ch1_only" ? "selected" : ""}>Chỉ luyện chuyên sâu Chương 1</option>
              </select>
            </div>

            <div>
              <label class="field-label" for="sel-custom-time">Thời gian làm bài</label>
              <select id="sel-custom-time" class="select-input">
                <option value="35" ${state.customTimeMinutes === 35 ? "selected" : ""}>35 phút</option>
                <option value="50" ${state.customTimeMinutes === 50 ? "selected" : ""}>50 phút</option>
                <option value="60" ${state.customTimeMinutes === 60 ? "selected" : ""}>60 phút (chuẩn thi học phần)</option>
                <option value="75" ${state.customTimeMinutes === 75 ? "selected" : ""}>75 phút</option>
                <option value="90" ${state.customTimeMinutes === 90 ? "selected" : ""}>90 phút</option>
                <option value="0" ${state.customTimeMinutes === 0 ? "selected" : ""}>Không giới hạn thời gian</option>
              </select>
            </div>
          </div>

          <label class="toggle-row">
            <input type="checkbox" id="chk-vary-numbers" ${state.customVaryNumbers ? "checked" : ""} />
            <div>
              <strong>Tự động đổi chỉ số / số liệu bài tập (${VARIANT_IDS.size} dạng tính toán)</strong>
              <div class="exam-sub">Tự động thay đổi thông số điện trở vòng màu, tụ điện, β, I<sub>DSS</sub>, U<sub>P</sub>, hồi tiếp âm, công suất chế độ B... để rèn kỹ năng tính toán thực chất.</div>
            </div>
          </label>

          <button type="button" class="btn btn-primary" data-action="start-custom">
            ∿ Tạo đề ngay (${total} câu) &amp; Bắt đầu làm bài
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderHistoryPanel() {
  const list = loadHistory();
  if (list.length === 0) {
    return `
      <section class="section">
        <div class="card" style="padding: 32px; text-align: center;">
          <h3 style="margin-top: 0;">Chưa có lịch sử làm bài</h3>
          <p class="exam-sub">Kết quả các đề bạn đã nộp được lưu hoàn toàn cục bộ trên trình duyệt của bạn (không gửi dữ liệu lên máy chủ).</p>
          <button class="btn btn-primary" data-tab="bank" style="margin-top: 10px;">Chọn đề thi ngay</button>
        </div>
      </section>
    `;
  }

  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Lịch sử làm bài gần đây</h2>
          <p class="section-desc">Lưu cục bộ trên trình duyệt (${list.length} lượt gần nhất).</p>
        </div>
        <button class="btn btn-outline btn-sm" data-action="clear-history">Xóa lịch sử</button>
      </div>
      <div class="history-list">
        ${list
          .map((h) => {
            const dt = new Date(h.timestamp);
            const dateStr = isNaN(dt) ? "" : dt.toLocaleString("vi-VN");
            return `
              <div class="card history-row">
                <div>
                  <strong>${h.title}</strong>
                  <div class="exam-sub">${dateStr} • Thời gian: ${formatDuration(h.elapsedSec)}</div>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                  <span class="badge ${h.score >= 5 ? "badge-green" : "badge-red"}">${h.score}/10 điểm</span>
                  <span class="badge badge-gray">Đúng ${h.correctCount}/${h.total}</span>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderHome() {
  const bestMap = getBestByExamId();
  const completedExamsCount = BANK_EXAMS.filter((e) => bestMap.has(e.id)).length;

  let tabContent = "";
  if (state.homeTab === "bank") {
    const visibleExams = getFilteredBankExams(bestMap);
    tabContent = `
      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Tạo đề thi riêng &amp; Luyện chuyên sâu Chương 1</h2>
            <p class="section-desc">Bấm 1 lần để tạo ngay đề 25 câu mới hoàn toàn hoặc luyện riêng Chương 1 (chương dài nhất của môn học).</p>
          </div>
        </div>
        <div class="exam-grid">
          <article class="card exam-card featured">
            <div>
              <span class="badge badge-emerald">Tự động sinh đề</span>
              <h3 class="exam-title">Tạo đề ngẫu nhiên 25 câu (Đủ 9 chương)</h3>
              <p class="exam-sub" style="margin: 6px 0 0;">Bốc ngẫu nhiên phủ đủ 9 chương với trọng số ưu tiên Chương 1, tự đổi chỉ số bài tập tính toán và xáo trộn phương án.</p>
            </div>
            <div class="exam-card-actions">
              <button class="btn btn-primary" data-action="quick-custom">∿ Tạo đề 25 câu &amp; Làm ngay</button>
              <button class="btn btn-outline btn-sm" data-tab="generator">Tùy chọn</button>
            </div>
          </article>

          <article class="card exam-card" style="background: linear-gradient(135deg, #ecfeff 0%, #ffffff 55%); border-color: #67e8f9;">
            <div>
              <span class="badge badge-teal">Trọng tâm Chương 1</span>
              <h3 class="exam-title">Luyện tập trung Chương 1 (25 câu)</h3>
              <p class="exam-sub" style="margin: 6px 0 0;">Tạo nhanh đề 25 câu tập trung mạnh vào Chương 1 (Linh kiện điện tử: thụ động, điôt, BJT, FET, tiristo, vi mạch) kết hợp các chương còn lại.</p>
            </div>
            <div class="exam-card-actions">
              <button class="btn btn-primary" data-action="quick-ch1-boost">Tăng cường Ch.1 (9 chương)</button>
              <button class="btn btn-outline btn-sm" data-action="quick-ch1-only">Riêng Ch.1</button>
            </div>
          </article>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2 class="section-title">Ngân hàng ${BANK_EXAMS.length} Đề thi chuẩn (${ALL_QUESTIONS.length} câu — Phủ trọn ngân hàng)</h2>
            <p class="section-desc">Làm trọn ${BANK_EXAMS.length} đề là phủ đủ 100% ngân hàng 9 chương (Chương 1–8 và Chương 10, không trùng câu giữa các đề). Mỗi đề gồm 25 câu trộn ngẫu nhiên như đề thi thật — đã hoàn thành ${completedExamsCount}/${BANK_EXAMS.length} đề.</p>
          </div>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Lọc danh sách đề">
          ${BANK_FILTERS.map(
            (f) =>
              `<button type="button" class="filter-chip ${state.bankFilter === f.key ? "active" : ""}" data-bank-filter="${f.key}">${f.label}</button>`
          ).join("")}
        </div>

        <div class="exam-grid">
          ${
            visibleExams.length > 0
              ? visibleExams.map((exam) => renderExamCard(exam, bestMap)).join("")
              : `<div class="card" style="padding: 24px; grid-column: 1 / -1; text-align: center; color: var(--text-soft);">Không có đề nào trong bộ lọc này.</div>`
          }
        </div>
      </section>
    `;
  } else if (state.homeTab === "generator") {
    tabContent = renderGeneratorPanel();
  } else {
    tabContent = renderHistoryPanel();
  }

  return `
    ${renderHomeTopbar()}
    <main class="container">
      <section class="hero">
        <div class="hero-grid">
          <div>
            <div class="hero-badge">∿ Kỹ thuật Điện tử tương tự • 9 Chương (bỏ Ch.9) • 100% tĩnh không API</div>
            <h1>Luyện thi Trắc nghiệm Kỹ thuật Điện tử tương tự</h1>
            <p>Mỗi đề 25 câu phân phối đầy đủ 9 chương (ưu tiên mạnh Chương 1) và trộn ngẫu nhiên như đề thi thật. Trong lúc làm bài hệ thống ẩn hoàn toàn đáp án — nộp bài xong xem ngay điểm, danh sách câu sai / câu đúng và bấm vào bất kỳ câu nào để xem lời giải chi tiết.</p>
            <div class="hero-actions">
              <button class="btn btn-white" data-action="quick-custom">∿ Tạo đề ngẫu nhiên 25 câu</button>
              <button class="btn btn-ghost-light" data-start-fixed="de-1" data-vary="0">Bắt đầu từ Đề 1</button>
              <button class="btn btn-ghost-light" data-action="quick-ch1-only">Luyện chuyên sâu Chương 1</button>
            </div>
          </div>
          <div class="hero-stats">
            <div class="stat-box">
              <div class="stat-num">${ALL_QUESTIONS.length}</div>
              <div class="stat-label">Câu hỏi chuẩn 9 chương</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${BANK_EXAMS.length}</div>
              <div class="stat-label">Đề ngân hàng 25 câu</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${UNIQUE_DIAGRAM_COUNT}</div>
              <div class="stat-label">Sơ đồ mạch, ký hiệu &amp; đồ thị</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${VARIANT_IDS.size}</div>
              <div class="stat-label">Dạng bài tự đổi số liệu</div>
            </div>
          </div>
        </div>
      </section>

      ${tabContent}
    </main>
    <footer class="footer container">
      Ngân hàng ôn tập học phần <strong>Kỹ thuật Điện tử tương tự</strong> (9 chương: Chương 1–8 &amp; Chương 10 • ${ALL_QUESTIONS.length} câu hỏi kèm lời giải chi tiết). Ứng dụng chạy 100% tĩnh trên trình duyệt — không sử dụng khóa API, không yêu cầu đăng nhập.
    </footer>
  `;
}

// ==================== RENDER: EXAM TAKING (STRICT NO-ANSWER-LEAK) ====================
function renderDiagrams(images, order) {
  if (!images || images.length === 0) return "";
  return images
    .map(
      (src, idx) => `
        <div class="q-diagram-wrap">
          <img src="./${src}" alt="Hình minh họa câu ${order}${images.length > 1 ? ` (${idx + 1})` : ""}" class="q-diagram" data-zoom="./${src}" loading="eager" />
          <div class="q-diagram-hint">Bấm vào hình để phóng to rõ chi tiết</div>
        </div>
      `
    )
    .join("");
}

function renderQuestionBlock(item) {
  const chosen = state.answers[item.order] || null;
  const flagged = state.flags.has(item.order);

  // TUYỆT ĐỐI KHÔNG xuất đáp án, lời giải hay số chương trong DOM khi đang thi
  return `
    <article class="card question-card" id="question-box-${item.order}">
      <div class="q-meta">
        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="q-num">Câu ${item.order} / ${state.session.items.length}</span>
        </div>
        <button type="button" class="btn btn-sm ${flagged ? "btn-soft" : "btn-outline"}" data-flag="${item.order}">
          ${flagged ? "★ Đã đánh dấu xem lại" : "☆ Đánh dấu xem lại"}
        </button>
      </div>

      <div class="q-stem">${renderRichText(item.stem)}</div>

      ${renderDiagrams(item.images, item.order)}

      <div class="options-list" role="radiogroup" aria-label="Các phương án trả lời câu ${item.order}">
        ${item.options
          .map(
            (opt) => `
              <button
                type="button"
                class="option-btn ${chosen === opt.label ? "selected" : ""}"
                data-pick-order="${item.order}"
                data-pick-label="${opt.label}"
                aria-pressed="${chosen === opt.label ? "true" : "false"}"
              >
                <span class="option-letter">${opt.label}</span>
                <span class="option-body">${renderRichText(opt.text)}</span>
              </button>
            `
          )
          .join("")}
      </div>

      ${
        state.displayMode === "single"
          ? `
            <div class="q-nav-footer">
              <button type="button" class="btn btn-outline" data-goto="${item.order - 1}" ${item.order <= 1 ? "disabled" : ""}>← Câu trước</button>
              <span class="exam-sub">${chosen ? `Đã chọn đáp án ${chosen}` : "Chưa chọn đáp án"}</span>
              ${
                item.order < state.session.items.length
                  ? `<button type="button" class="btn btn-primary" data-goto="${item.order + 1}">Câu tiếp theo →</button>`
                  : `<button type="button" class="btn btn-success" data-action="ask-submit">Nộp bài &amp; Xem điểm</button>`
              }
            </div>
          `
          : ""
      }
    </article>
  `;
}

function renderExamView() {
  const sess = state.session;
  const answeredCount = Object.keys(state.answers).length;
  const total = sess.items.length;

  const timerHtml =
    sess.timeMinutes > 0
      ? `<span id="timer-display" class="timer-pill ${state.remainingSec <= 180 ? "danger" : state.remainingSec <= 600 ? "warn" : ""}">⏱ ${formatTimer(state.remainingSec)}</span>`
      : `<span class="timer-pill">⏱ Không giới hạn</span>`;

  const mainQuestionsHtml =
    state.displayMode === "single"
      ? renderQuestionBlock(sess.items[state.currentOrder - 1])
      : sess.items.map((it) => renderQuestionBlock(it)).join("");

  return `
    <header class="exam-bar">
      <div class="container exam-bar-inner">
        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" data-action="ask-exit">← Thoát</button>
          <div>
            <div style="font-weight:800; font-size:15px; line-height:1.2;">${sess.title}</div>
            <div class="exam-sub">Đã trả lời: <strong>${answeredCount}/${total}</strong> câu • Đáp án ẩn hoàn toàn cho đến khi nộp bài</div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-soft btn-sm" data-action="toggle-display-mode">
            ${state.displayMode === "single" ? "☰ Xem cả đề" : "▢ Xem từng câu"}
          </button>
          ${timerHtml}
          <button type="button" class="btn btn-success btn-sm" data-action="ask-submit">Nộp bài</button>
        </div>
      </div>
    </header>

    <main class="container exam-layout">
      <div>${mainQuestionsHtml}</div>

      <aside class="card palette-card">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <strong>Danh sách câu hỏi</strong>
          <span class="badge badge-emerald">${answeredCount}/${total}</span>
        </div>

        <div class="palette-grid">
          ${sess.items
            .map((it) => {
              const cls = ["pal-btn"];
              if (state.answers[it.order]) cls.push("answered");
              if (state.displayMode === "single" && state.currentOrder === it.order) cls.push("current");
              if (state.flags.has(it.order)) cls.push("flagged");
              return `<button type="button" class="${cls.join(" ")}" data-goto="${it.order}">${it.order}</button>`;
            })
            .join("")}
        </div>

        <div class="palette-legend">
          <span><span class="dot dot-ans"></span>Đã làm</span>
          <span><span class="dot dot-un"></span>Chưa làm</span>
          <span><span class="dot dot-flag"></span>Xem lại</span>
        </div>

        <button type="button" class="btn btn-success" style="width:100%;" data-action="ask-submit">
          Nộp bài &amp; Chấm điểm
        </button>
      </aside>
    </main>
  `;
}

// ==================== RENDER: RESULT & CLICKABLE SOLUTIONS ====================
function renderReviewItem(item, kind) {
  const isOpen = state.expandedReview.has(item.order);
  const statusText =
    kind === "correct"
      ? `Chọn ${item.userLabel} ✓`
      : item.userLabel
        ? `Chọn ${item.userLabel} • Đúng: ${item.correctLabel}`
        : `Chưa làm • Đúng: ${item.correctLabel}`;

  return `
    <div class="review-item">
      <button type="button" class="review-row-btn" data-toggle-review="${item.order}" aria-expanded="${isOpen ? "true" : "false"}">
        <div class="review-row-main">
          <span class="review-q-badge ${kind}">Câu ${item.order}</span>
          <span class="review-snippet">${plainSnippet(item.stem)}</span>
        </div>
        <div class="review-row-right">
          <span style="color: ${kind === "correct" ? "var(--success)" : "var(--danger)"};">${statusText}</span>
          <span>${isOpen ? "▲ Ẩn lời giải" : "▼ Xem lời giải"}</span>
        </div>
      </button>

      ${
        isOpen
          ? `
            <div class="review-detail">
              <div class="q-stem" style="margin-bottom:12px;">${renderRichText(item.stem)}</div>

              ${renderDiagrams(item.images, item.order)}

              <div style="margin-top:10px;">
                ${item.options
                  .map((opt) => {
                    const cls = ["review-opt"];
                    let tag = "";
                    if (opt.label === item.correctLabel) {
                      cls.push("is-correct");
                      tag = `<span class="badge badge-green" style="margin-left:auto;">Đáp án đúng</span>`;
                    } else if (opt.label === item.userLabel && opt.label !== item.correctLabel) {
                      cls.push("is-wrong-pick");
                      tag = `<span class="badge badge-red" style="margin-left:auto;">Bạn đã chọn</span>`;
                    }
                    return `
                      <div class="${cls.join(" ")}">
                        <span class="option-letter">${opt.label}</span>
                        <div class="option-body">${renderRichText(opt.text)}</div>
                        ${tag}
                      </div>
                    `;
                  })
                  .join("")}
              </div>

              <div class="solution-box">
                <div class="solution-box-title">💡 Lời giải chi tiết (Câu ${item.order} — Đáp án đúng: ${item.correctLabel})</div>
                <div>${renderRichText(item.explanation)}</div>
              </div>
            </div>
          `
          : ""
      }
    </div>
  `;
}

function renderResultView() {
  const r = state.result;
  const cls = scoreClassification(r.score);

  return `
    ${renderHomeTopbar()}
    <main class="container" style="padding-bottom: 40px;">
      <section class="card result-hero">
        <div class="score-circle ${cls.pass ? "pass" : "fail"}">
          <div class="score-big">${r.score.toFixed(2).replace(".", ",")}</div>
          <div class="score-scale">trên 10 điểm</div>
        </div>

        <div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="badge ${cls.pass ? "badge-green" : "badge-red"}">${cls.label}</span>
            ${r.autoSubmitted ? `<span class="badge badge-amber">Hết giờ — Tự động nộp bài</span>` : ""}
            ${r.varyNumbers ? `<span class="badge badge-teal">Có biến thể đổi số liệu</span>` : ""}
          </div>
          <h1 style="margin: 8px 0 4px; font-size: 22px;">Kết quả: ${r.title}</h1>

          <div class="result-kpis">
            <span class="kpi" style="color:var(--success);">✓ Đúng: ${r.correctCount}/${r.total}</span>
            <span class="kpi" style="color:var(--danger);">✕ Sai / Chưa làm: ${r.wrongCount}</span>
            ${r.unansweredCount > 0 ? `<span class="kpi" style="color:var(--warn);">○ Bỏ trống: ${r.unansweredCount}</span>` : ""}
            <span class="kpi">⏱ Thời gian: ${formatDuration(r.elapsedSec)}</span>
          </div>

          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${
              r.wrongItems.length > 0
                ? `<button type="button" class="btn btn-danger" data-action="retry-wrong">Luyện lại ${r.wrongItems.length} câu sai</button>`
                : ""
            }
            <button type="button" class="btn btn-primary" data-action="redo-exam">Làm lại đề này</button>
            <button type="button" class="btn btn-soft" data-action="quick-custom">∿ Tạo đề mới (25 câu)</button>
            <button type="button" class="btn btn-outline" data-action="go-home">Về trang chủ</button>
          </div>
        </div>
      </section>

      <div class="review-controls">
        <div style="font-size: 14px; color: var(--text-muted);">
          👆 <strong>Bấm vào từng câu bên dưới (kể cả câu đúng hay câu sai)</strong> để xem đáp án và lời giải chi tiết.
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${r.wrongItems.length > 0 ? `<button type="button" class="btn btn-outline btn-sm" data-action="expand-wrong">Mở hết câu sai</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" data-action="expand-all">Mở tất cả lời giải</button>
          <button type="button" class="btn btn-outline btn-sm" data-action="collapse-all">Thu gọn tất cả</button>
        </div>
      </div>

      <section class="review-group" id="wrong-section">
        <div class="review-group-head wrong">
          <span>✕ Các câu làm sai / chưa làm (${r.wrongItems.length} câu)</span>
          <span style="font-size: 13px; font-weight: 600;">Bấm vào từng câu để xem lời giải</span>
        </div>
        <div class="review-list">
          ${
            r.wrongItems.length > 0
              ? r.wrongItems.map((it) => renderReviewItem(it, "wrong")).join("")
              : `<div style="padding: 18px; color: var(--success); font-weight: 700;">Tuyệt vời! Bạn không làm sai câu nào trong đề này.</div>`
          }
        </div>
      </section>

      <section class="review-group" id="correct-section">
        <div class="review-group-head correct">
          <span>✓ Các câu làm đúng (${r.correctItems.length} câu)</span>
          <span style="font-size: 13px; font-weight: 600;">Bấm vào từng câu để ôn lại lời giải</span>
        </div>
        <div class="review-list">
          ${
            r.correctItems.length > 0
              ? r.correctItems.map((it) => renderReviewItem(it, "correct")).join("")
              : `<div style="padding: 18px; color: var(--text-soft);">Chưa có câu làm đúng trong lượt thi này.</div>`
          }
        </div>
      </section>
    </main>
  `;
}

// ==================== RENDER: OVERLAYS ====================
function renderOverlays() {
  let html = "";
  if (state.modal && state.session) {
    const answered = Object.keys(state.answers).length;
    const total = state.session.items.length;
    const left = total - answered;

    if (state.modal.type === "submit") {
      html += `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal-box" role="dialog" aria-modal="true">
            <h3>Xác nhận nộp bài?</h3>
            <p style="margin: 0; color: var(--text-muted); font-size: 14.5px;">
              Bạn đã trả lời <strong>${answered}/${total}</strong> câu.${
                left > 0
                  ? ` Còn <strong style="color:var(--danger);">${left} câu chưa chọn đáp án</strong>.`
                  : " Bạn đã hoàn thành tất cả các câu hỏi!"
              } Sau khi nộp bài hệ thống sẽ chấm điểm và mở toàn bộ lời giải chi tiết.
            </p>
            <div class="modal-actions">
              <button type="button" class="btn btn-outline" data-action="close-modal">Tiếp tục làm</button>
              <button type="button" class="btn btn-success" data-action="confirm-submit">Nộp bài ngay</button>
            </div>
          </div>
        </div>
      `;
    } else if (state.modal.type === "exit") {
      html += `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal-box" role="dialog" aria-modal="true">
            <h3>Thoát khỏi bài thi?</h3>
            <p style="margin: 0; color: var(--text-muted); font-size: 14.5px;">
              Bài làm hiện tại sẽ không được chấm điểm hoặc lưu lại. Bạn có chắc muốn quay về trang chủ?
            </p>
            <div class="modal-actions">
              <button type="button" class="btn btn-outline" data-action="close-modal">Ở lại làm tiếp</button>
              <button type="button" class="btn btn-danger" data-action="confirm-exit">Thoát về trang chủ</button>
            </div>
          </div>
        </div>
      `;
    }
  }

  if (state.lightboxSrc) {
    html += `
      <div class="modal-backdrop" data-action="close-lightbox">
        <div class="lightbox-box">
          <img src="${state.lightboxSrc}" alt="Hình sơ đồ phóng to" />
          <div style="margin-top: 10px;">
            <button type="button" class="btn btn-outline btn-sm" data-action="close-lightbox">Đóng (Esc)</button>
          </div>
        </div>
      </div>
    `;
  }

  return html;
}

// ==================== MASTER RENDER ====================
function render() {
  let content = "";
  if (state.view === "home") content = renderHome();
  else if (state.view === "exam") content = renderExamView();
  else if (state.view === "result") content = renderResultView();

  appEl.innerHTML = content + renderOverlays();
}

// ==================== EVENT DELEGATION ====================
appEl.addEventListener("click", (e) => {
  const target = e.target;

  const zoomEl = target.closest("[data-zoom]");
  if (zoomEl) {
    state.lightboxSrc = zoomEl.getAttribute("data-zoom");
    render();
    return;
  }

  if (target.classList.contains("modal-backdrop")) {
    if (state.lightboxSrc) {
      state.lightboxSrc = null;
      render();
      return;
    }
    if (state.modal) {
      state.modal = null;
      render();
      return;
    }
  }

  const btn = target.closest("button");
  if (!btn) return;

  if (btn.dataset.tab) {
    stopTimer();
    state.homeTab = btn.dataset.tab;
    state.view = "home";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (btn.dataset.bankFilter) {
    state.bankFilter = btn.dataset.bankFilter;
    render();
    return;
  }

  if (btn.dataset.startFixed) {
    const vary = btn.dataset.vary === "1";
    beginExamSession(startFixedExam(btn.dataset.startFixed, { varyNumbers: vary }));
    return;
  }

  if (btn.dataset.preset) {
    const p = CUSTOM_PRESETS.find((x) => x.key === btn.dataset.preset);
    if (p) {
      state.customTotalCount = p.totalCount;
      state.customTimeMinutes = p.time;
      state.customFocusMode = p.focusMode;
      render();
    }
    return;
  }

  if (btn.dataset.pickOrder && btn.dataset.pickLabel) {
    const order = Number(btn.dataset.pickOrder);
    state.answers[order] = btn.dataset.pickLabel;
    render();
    return;
  }

  if (btn.dataset.flag) {
    const order = Number(btn.dataset.flag);
    if (state.flags.has(order)) state.flags.delete(order);
    else state.flags.add(order);
    render();
    return;
  }

  if (btn.dataset.goto) {
    const order = Number(btn.dataset.goto);
    if (!state.session) return;
    const clamped = Math.max(1, Math.min(state.session.items.length, order));
    state.currentOrder = clamped;
    if (state.displayMode === "single") {
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const box = document.getElementById(`question-box-${clamped}`);
      if (box) box.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  if (btn.dataset.toggleReview) {
    const order = Number(btn.dataset.toggleReview);
    if (state.expandedReview.has(order)) state.expandedReview.delete(order);
    else state.expandedReview.add(order);
    render();
    return;
  }

  const action = btn.dataset.action;
  if (!action) return;

  switch (action) {
    case "go-home":
      stopTimer();
      state.view = "home";
      state.modal = null;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      break;

    case "quick-custom":
      beginExamSession(
        generateCustomExam({
          totalCount: 25,
          varyNumbers: true,
          focusMode: "balanced",
          timeMinutes: 60
        })
      );
      break;

    case "quick-ch1-boost":
      beginExamSession(
        generateCustomExam({
          totalCount: 25,
          varyNumbers: true,
          focusMode: "ch1_boost",
          timeMinutes: 60
        })
      );
      break;

    case "quick-ch1-only":
      beginExamSession(
        generateCustomExam({
          totalCount: 25,
          varyNumbers: true,
          focusMode: "ch1_only",
          timeMinutes: 50
        })
      );
      break;

    case "start-custom":
      beginExamSession(
        generateCustomExam({
          totalCount: state.customTotalCount,
          varyNumbers: state.customVaryNumbers,
          focusMode: state.customFocusMode,
          timeMinutes: state.customTimeMinutes
        })
      );
      break;

    case "toggle-display-mode":
      state.displayMode = state.displayMode === "single" ? "all" : "single";
      render();
      break;

    case "ask-submit":
      state.modal = { type: "submit" };
      render();
      break;

    case "ask-exit":
      state.modal = { type: "exit" };
      render();
      break;

    case "close-modal":
      state.modal = null;
      render();
      break;

    case "close-lightbox":
      state.lightboxSrc = null;
      render();
      break;

    case "confirm-submit":
      gradeAndFinish(false);
      break;

    case "confirm-exit":
      stopTimer();
      state.session = null;
      state.modal = null;
      state.view = "home";
      render();
      window.scrollTo({ top: 0, behavior: "instant" });
      break;

    case "redo-exam":
      if (!state.result) return;
      if (state.result.isCustom) {
        beginExamSession(
          generateCustomExam({
            totalCount: state.result.total,
            varyNumbers: state.result.varyNumbers,
            focusMode: state.result.focusMode || "balanced",
            timeMinutes: state.session?.timeMinutes ?? 60
          })
        );
      } else {
        beginExamSession(startFixedExam(state.result.examId, { varyNumbers: state.result.varyNumbers }));
      }
      break;

    case "retry-wrong":
      if (!state.result || state.result.wrongItems.length === 0) return;
      beginExamSession(buildRetryWrongExam(state.result.wrongItems, state.result.code));
      break;

    case "expand-wrong":
      if (!state.result) return;
      state.expandedReview = new Set(state.result.wrongItems.map((x) => x.order));
      render();
      break;

    case "expand-all":
      if (!state.result) return;
      state.expandedReview = new Set(state.result.gradedItems.map((x) => x.order));
      render();
      break;

    case "collapse-all":
      state.expandedReview = new Set();
      render();
      break;

    case "clear-history":
      clearHistory();
      render();
      break;
  }
});

appEl.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "chk-vary-numbers") {
    state.customVaryNumbers = Boolean(el.checked);
  } else if (el.id === "sel-custom-time") {
    state.customTimeMinutes = Number(el.value);
  } else if (el.id === "sel-custom-count") {
    state.customTotalCount = Number(el.value);
    render();
  } else if (el.id === "sel-custom-focus") {
    state.customFocusMode = el.value;
    render();
  }
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (state.lightboxSrc) {
      state.lightboxSrc = null;
      render();
      return;
    }
    if (state.modal) {
      state.modal = null;
      render();
      return;
    }
  }

  if (state.view === "exam" && state.displayMode === "single" && !state.modal && !state.lightboxSrc) {
    if (e.key === "ArrowRight" && state.currentOrder < state.session.items.length) {
      state.currentOrder += 1;
      render();
    } else if (e.key === "ArrowLeft" && state.currentOrder > 1) {
      state.currentOrder -= 1;
      render();
    }
  }
});

render();
