import {
  LESSONS,
  TYPE_LABELS,
  SOURCE_LABELS,
  FORMULA_GROUPS,
  Z_ALPHA_TABLE,
  Z_POWER_TABLE,
  F_TABLE,
  DESIGN_COMPARE,
  BTN_GROUPS_SUMMARY
} from './lessons.js?v=20261126g';
import { QUESTIONS_PART_1 } from './questions-part1.js?v=20261126g';
import { QUESTIONS_PART_2 } from './questions-part2.js?v=20261126g';
import { QUESTIONS_PART_3 } from './questions-part3.js?v=20261126g';
import { QUESTIONS_PART_4 } from './questions-part4.js?v=20261126g';
import { renderCalculator } from './calculator.js?v=20261126g';

const ALL_QUESTIONS = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2, ...QUESTIONS_PART_3, ...QUESTIONS_PART_4];
const QUESTION_MAP = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]));
const STORAGE_KEY = 'dich_te_hoc_2026_progress_v1';
const THEME_KEY = 'dich_te_hoc_2026_theme';
const LETTERS = ['A', 'B', 'C', 'D'];
const LIST_PAGE_SIZE = 50;
const DOT_BLOCK_SIZE = 50;

const DEFAULT_STATE = {
  answers: {},      // { [qId]: { chosen: number, isCorrect: boolean } }
  bookmarks: {},    // { [qId]: true }
  activeTab: 'practice',
  selectedLesson: 1, // 0 = all lessons
  sourceFilter: 'all',
  typeFilter: 'all',
  statusFilter: 'all',
  viewMode: 'single',
  revealAllList: false,
  singleIndex: 0,
  listPage: 0,
  exam: null        // active or finished exam state
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      answers: parsed.answers || {},
      bookmarks: parsed.bookmarks || {}
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let examTimerId = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  updateHeaderStats();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getFilteredPracticeQuestions() {
  return ALL_QUESTIONS.filter((q) => {
    if (state.selectedLesson !== 0 && q.lesson !== state.selectedLesson) return false;
    if (state.sourceFilter !== 'all' && q.source !== state.sourceFilter) return false;
    if (state.typeFilter !== 'all' && q.type !== state.typeFilter) return false;
    const ans = state.answers[q.id];
    if (state.statusFilter === 'unanswered' && ans) return false;
    if (state.statusFilter === 'wrong' && (!ans || ans.isCorrect)) return false;
    if (state.statusFilter === 'correct' && (!ans || !ans.isCorrect)) return false;
    return true;
  });
}

function updateHeaderStats() {
  const totalDone = Object.keys(state.answers).length;
  const overallEl = document.getElementById('overallProgressText');
  if (overallEl) overallEl.textContent = `Đã làm ${totalDone}/${ALL_QUESTIONS.length}`;

  const savedIds = new Set(Object.keys(state.bookmarks));
  for (const [id, ans] of Object.entries(state.answers)) {
    if (!ans.isCorrect) savedIds.add(id);
  }
  const savedBadge = document.getElementById('savedNavCount');
  if (savedBadge) savedBadge.textContent = String(savedIds.size);
}

function renderSidebar() {
  const listEl = document.getElementById('lessonList');
  const selectEl = document.getElementById('mobileLessonSelect');
  const allBtn = document.getElementById('selectAllLessonsBtn');

  allBtn.classList.toggle('is-active', state.selectedLesson === 0);

  const itemsHtml = LESSONS.map((lesson) => {
    const qs = ALL_QUESTIONS.filter((q) => q.lesson === lesson.id);
    const done = qs.filter((q) => state.answers[q.id]).length;
    const correct = qs.filter((q) => state.answers[q.id]?.isCorrect).length;
    const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;
    const isActive = state.selectedLesson === lesson.id;
    return `
      <li>
        <button type="button" class="lesson-item ${isActive ? 'is-active' : ''}" data-lesson-id="${lesson.id}">
          <div class="lesson-item-top">
            <span class="lesson-code">${lesson.code} · ${lesson.pages}</span>
            <span class="lesson-progress-pill">${correct}/${qs.length} đúng</span>
          </div>
          <div class="lesson-item-title">${escapeHtml(lesson.title)}</div>
          <div class="lesson-bar"><div class="lesson-bar-fill" style="width:${pct}%"></div></div>
        </button>
      </li>
    `;
  }).join('');

  listEl.innerHTML = itemsHtml;

  selectEl.innerHTML = `
    <option value="0" ${state.selectedLesson === 0 ? 'selected' : ''}>Tất cả 8 bài (${ALL_QUESTIONS.length} câu)</option>
    ${LESSONS.map((l) => {
      const qs = ALL_QUESTIONS.filter((q) => q.lesson === l.id);
      const done = qs.filter((q) => state.answers[q.id]).length;
      return `<option value="${l.id}" ${state.selectedLesson === l.id ? 'selected' : ''}>${l.code}: ${escapeHtml(l.title)} (${done}/${qs.length})</option>`;
    }).join('')}
  `;

  listEl.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedLesson = Number(btn.dataset.lessonId);
      state.singleIndex = 0;
      state.listPage = 0;
      saveState();
      renderPractice();
    });
  });
}

function renderBanner() {
  const banner = document.getElementById('lessonBanner');
  if (state.selectedLesson === 0) {
    const done = Object.keys(state.answers).length;
    const correct = Object.values(state.answers).filter((a) => a.isCorrect).length;
    const wrong = done - correct;
    banner.innerHTML = `
      <div class="banner-head">
        <div>
          <h2 class="banner-title">Toàn bộ giáo trình Dịch tễ học (${ALL_QUESTIONS.length} câu)</h2>
          <p class="banner-sub">Tổng hợp đầy đủ 8 chuyên đề của Thầy Thái Quang Hùng: tình huống bài giảng, chọn phương pháp, công thức, tính toán và lý thuyết.</p>
        </div>
        <div class="banner-stats">
          <span class="stat-pill">Đã làm: ${done}/${ALL_QUESTIONS.length}</span>
          <span class="stat-pill good">Đúng: ${correct}</span>
          <span class="stat-pill bad">Sai: ${wrong}</span>
        </div>
      </div>
    `;
    return;
  }

  const lesson = LESSON_MAP.get(state.selectedLesson);
  const qs = ALL_QUESTIONS.filter((q) => q.lesson === lesson.id);
  const done = qs.filter((q) => state.answers[q.id]).length;
  const correct = qs.filter((q) => state.answers[q.id]?.isCorrect).length;
  const wrong = done - correct;

  banner.innerHTML = `
    <div class="banner-head">
      <div>
        <h2 class="banner-title">${lesson.code}: ${escapeHtml(lesson.title)}</h2>
        <p class="banner-sub">${escapeHtml(lesson.shortDesc)} (${lesson.pages})</p>
      </div>
      <div class="banner-stats">
        <span class="stat-pill">Tiến độ: ${done}/${qs.length}</span>
        <span class="stat-pill good">Đúng: ${correct}</span>
        <span class="stat-pill bad">Sai: ${wrong}</span>
      </div>
    </div>
    <details class="banner-details">
      <summary>Xem mục tiêu &amp; tóm tắt trọng tâm ${lesson.code}</summary>
      <div class="banner-cols">
        <div>
          <strong>Mục tiêu bài giảng</strong>
          <ul>${lesson.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
        </div>
        <div>
          <strong>Kiến thức cốt lõi cần nhớ</strong>
          <ul>${lesson.keyPoints.map((k) => `<li>${escapeHtml(k)}</li>`).join('')}</ul>
        </div>
      </div>
    </details>
  `;
}

function renderQuestionCard(q, indexLabel, opts = {}) {
  const { reveal = false, isExam = false, examChosen = undefined, examFlagged = false } = opts;
  const ansState = isExam ? undefined : state.answers[q.id];
  const chosen = isExam ? examChosen : ansState?.chosen;
  const isRevealed = isExam ? reveal : (Boolean(ansState) || reveal);
  const isSaved = Boolean(state.bookmarks[q.id]);

  const tableHtml = q.table ? `
    <div class="q-table-wrap">
      ${q.table.caption ? `<div class="q-table-caption">${escapeHtml(q.table.caption)}</div>` : ''}
      <table class="q-table">
        <thead><tr>${q.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
        <tbody>
          ${q.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  ` : '';

  const optionsHtml = q.options.map((opt, idx) => {
    let cls = 'opt-btn';
    if (isExam && !reveal && chosen === idx) cls += ' is-selected';
    if (isRevealed) {
      if (idx === q.answer) cls += ' is-correct';
      else if (chosen === idx && chosen !== q.answer) cls += ' is-wrong';
    }
    const disabled = !isExam && Boolean(ansState);
    return `
      <button type="button" class="${cls}" data-q-id="${q.id}" data-opt-idx="${idx}" ${disabled ? 'disabled' : ''}>
        <span class="opt-letter">${LETTERS[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `;
  }).join('');

  let expHtml = '';
  if (isRevealed) {
    const expStatusCls = chosen === undefined ? '' : (chosen === q.answer ? 'is-correct' : 'is-wrong');
    const verdict = chosen === undefined
      ? `Đáp án đúng: <strong>${LETTERS[q.answer]}</strong>.`
      : (chosen === q.answer
          ? `Chính xác (<strong>${LETTERS[q.answer]}</strong>)!`
          : `Chưa đúng. Đáp án đúng là <strong>${LETTERS[q.answer]}</strong>.`);
    expHtml = `
      <div class="explanation-box ${expStatusCls}">
        <div>${verdict}</div>
        <div style="margin-top:4px">${escapeHtml(q.explanation)}</div>
      </div>
    `;
  }

  return `
    <article class="q-card" data-card-id="${q.id}">
      <div class="q-meta">
        <div class="q-badges">
          <span class="badge badge-num">${escapeHtml(indexLabel)}</span>
          <span class="badge badge-type-${q.type}">${TYPE_LABELS[q.type] || q.type}</span>
          <span class="badge badge-src-${q.source}">${SOURCE_LABELS[q.source] || q.source}</span>
        </div>
        <div class="q-badges">
          ${isExam && !reveal ? `
            <button type="button" class="bookmark-btn ${examFlagged ? 'is-saved' : ''}" data-flag-exam="${q.id}">
              ${examFlagged ? '★ Đã đánh dấu xem lại' : '☆ Đánh dấu xem lại'}
            </button>
          ` : `
            <button type="button" class="bookmark-btn ${isSaved ? 'is-saved' : ''}" data-bookmark-id="${q.id}">
              ${isSaved ? '★ Đã lưu' : '☆ Lưu câu này'}
            </button>
          `}
        </div>
      </div>
      <p class="q-stem">${escapeHtml(q.question)}</p>
      ${tableHtml}
      <div class="options-list">${optionsHtml}</div>
      ${expHtml}
    </article>
  `;
}

function attachPracticeHandlers(container, list) {
  container.querySelectorAll('.opt-btn[data-q-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qId = btn.dataset.qId;
      const idx = Number(btn.dataset.optIdx);
      const q = QUESTION_MAP.get(qId);
      if (!q || state.answers[qId]) return;
      state.answers[qId] = { chosen: idx, isCorrect: idx === q.answer };
      saveState();
      renderPractice();
    });
  });

  container.querySelectorAll('[data-bookmark-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bookmarkId;
      if (state.bookmarks[id]) delete state.bookmarks[id];
      else state.bookmarks[id] = true;
      saveState();
      renderPractice();
    });
  });

  if (state.viewMode === 'single') {
    const prevBtn = container.querySelector('#prevQBtn');
    const nextBtn = container.querySelector('#nextQBtn');
    const redoBtn = container.querySelector('#redoSingleBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { state.singleIndex = Math.max(0, state.singleIndex - 1); saveState(); renderPractice(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { state.singleIndex = Math.min(list.length - 1, state.singleIndex + 1); saveState(); renderPractice(); });
    if (redoBtn) redoBtn.addEventListener('click', () => {
      const q = list[state.singleIndex];
      if (q) { delete state.answers[q.id]; saveState(); renderPractice(); }
    });
    container.querySelectorAll('[data-jump-idx]').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.singleIndex = Number(dot.dataset.jumpIdx);
        saveState();
        renderPractice();
      });
    });
    container.querySelectorAll('[data-jump-block]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.singleIndex = Number(btn.dataset.jumpBlock);
        saveState();
        renderPractice();
      });
    });
  } else {
    container.querySelectorAll('[data-list-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.listPage = Number(btn.dataset.listPage);
        saveState();
        renderPractice();
        document.getElementById('practiceContainer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    container.querySelectorAll('[data-list-page-select]').forEach((sel) => {
      sel.addEventListener('change', () => {
        state.listPage = Number(sel.value);
        saveState();
        renderPractice();
        document.getElementById('practiceContainer')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
}

function renderListPaginationBar(totalPages, currentPage, startIdx, endIdx, totalItems, isBottom = false) {
  const optionsHtml = Array.from({ length: totalPages }, (_, p) => {
    const from = p * LIST_PAGE_SIZE + 1;
    const to = Math.min((p + 1) * LIST_PAGE_SIZE, totalItems);
    return `<option value="${p}" ${p === currentPage ? 'selected' : ''}>Trang ${p + 1}/${totalPages} (Câu ${from}–${to})</option>`;
  }).join('');
  return `
    <div class="q-pagination ${isBottom ? 'is-bottom' : ''}">
      <span class="q-page-info">Hiển thị câu ${startIdx + 1}–${endIdx} / ${totalItems}</span>
      <div class="q-page-controls">
        <button type="button" class="btn-secondary btn-sm" data-list-page="${Math.max(0, currentPage - 1)}" ${currentPage === 0 ? 'disabled' : ''}>← Trang trước</button>
        <select class="select-input select-sm" data-list-page-select aria-label="Chọn trang">${optionsHtml}</select>
        <button type="button" class="btn-primary btn-sm" data-list-page="${Math.min(totalPages - 1, currentPage + 1)}" ${currentPage >= totalPages - 1 ? 'disabled' : ''}>Trang sau →</button>
      </div>
    </div>
  `;
}

function renderPractice() {
  renderSidebar();
  renderBanner();

  // Sync filter UI controls
  document.querySelectorAll('[data-filter-source]').forEach((b) => b.classList.toggle('is-active', b.dataset.filterSource === state.sourceFilter));
  document.getElementById('filterType').value = state.typeFilter;
  document.getElementById('filterStatus').value = state.statusFilter;
  document.querySelectorAll('[data-view-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.viewMode === state.viewMode));
  document.getElementById('listToolbar').classList.toggle('is-hidden', state.viewMode !== 'list');
  document.getElementById('revealAllListToggle').checked = Boolean(state.revealAllList);

  const list = getFilteredPracticeQuestions();
  const container = document.getElementById('practiceContainer');

  if (!list.length) {
    container.innerHTML = `
      <div class="empty-box">
        <p>Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
        <button type="button" class="btn-secondary" id="clearFiltersBtn">Đặt lại bộ lọc</button>
      </div>
    `;
    container.querySelector('#clearFiltersBtn').addEventListener('click', () => {
      state.sourceFilter = 'all';
      state.typeFilter = 'all';
      state.statusFilter = 'all';
      state.singleIndex = 0;
      state.listPage = 0;
      saveState();
      renderPractice();
    });
    return;
  }

  if (state.viewMode === 'single') {
    if (state.singleIndex >= list.length) state.singleIndex = 0;
    const q = list[state.singleIndex];
    const hasAns = Boolean(state.answers[q.id]);

    const currentBlock = Math.floor(state.singleIndex / DOT_BLOCK_SIZE);
    const totalBlocks = Math.ceil(list.length / DOT_BLOCK_SIZE);
    const blockStart = currentBlock * DOT_BLOCK_SIZE;
    const blockEnd = Math.min(list.length, blockStart + DOT_BLOCK_SIZE);

    const blocksHtml = totalBlocks > 1
      ? `<div class="q-dot-blocks">${Array.from({ length: totalBlocks }, (_, b) => {
          const from = b * DOT_BLOCK_SIZE + 1;
          const to = Math.min(list.length, (b + 1) * DOT_BLOCK_SIZE);
          return `<button type="button" class="q-block-btn ${b === currentBlock ? 'is-active' : ''}" data-jump-block="${b * DOT_BLOCK_SIZE}">${from}–${to}</button>`;
        }).join('')}</div>`
      : '';

    const dotsHtml = list.slice(blockStart, blockEnd).map((item, offset) => {
      const idx = blockStart + offset;
      const a = state.answers[item.id];
      const cls = [
        'q-dot',
        idx === state.singleIndex ? 'is-current' : '',
        a ? (a.isCorrect ? 'is-correct' : 'is-wrong') : '',
        state.bookmarks[item.id] ? 'is-flagged' : ''
      ].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-jump-idx="${idx}">${idx + 1}</button>`;
    }).join('');

    const navStripHtml = totalBlocks > 1
      ? `<div class="q-dot-panel">${blocksHtml}<div class="q-dot-strip">${dotsHtml}</div></div>`
      : `<div class="q-dot-strip">${dotsHtml}</div>`;

    container.innerHTML = `
      ${renderQuestionCard(q, `Câu ${state.singleIndex + 1}/${list.length} · Bài ${q.lesson}`)}
      <div class="q-nav-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn-secondary" id="prevQBtn" ${state.singleIndex === 0 ? 'disabled' : ''}>← Câu trước (P)</button>
          <button type="button" class="btn-primary" id="nextQBtn" ${state.singleIndex >= list.length - 1 ? 'disabled' : ''}>Câu tiếp theo (N) →</button>
          ${hasAns ? `<button type="button" class="btn-subtle" id="redoSingleBtn">Làm lại câu này</button>` : ''}
        </div>
        <span class="kbd-hint">Phím tắt: 1–4 chọn đáp án · N/P chuyển câu · S lưu câu</span>
      </div>
      ${navStripHtml}
    `;
  } else {
    const totalPages = Math.max(1, Math.ceil(list.length / LIST_PAGE_SIZE));
    state.listPage = Math.min(Math.max(0, Number(state.listPage) || 0), totalPages - 1);
    const startIdx = state.listPage * LIST_PAGE_SIZE;
    const endIdx = Math.min(list.length, startIdx + LIST_PAGE_SIZE);
    const pageItems = list.slice(startIdx, endIdx);
    const topPager = totalPages > 1 ? renderListPaginationBar(totalPages, state.listPage, startIdx, endIdx, list.length, false) : '';
    const bottomPager = totalPages > 1 ? renderListPaginationBar(totalPages, state.listPage, startIdx, endIdx, list.length, true) : '';
    const cardsHtml = pageItems
      .map((q, offset) => renderQuestionCard(q, `Câu ${startIdx + offset + 1}/${list.length} · Bài ${q.lesson}`, { reveal: state.revealAllList }))
      .join('');
    container.innerHTML = `${topPager}${cardsHtml}${bottomPager}`;
  }

  attachPracticeHandlers(container, list);
}

// =========================================================
// TAB 2: THI THỬ
// =========================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startExam(questionIds, minutes, title) {
  stopExamTimer();
  state.exam = {
    title,
    questionIds,
    answers: {},
    flagged: {},
    currentIdx: 0,
    secondsLeft: minutes * 60,
    totalSeconds: minutes * 60,
    submitted: false
  };
  saveState();
  renderExam();
}

function stopExamTimer() {
  if (examTimerId) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

function ensureExamTimer() {
  stopExamTimer();
  if (!state.exam || state.exam.submitted) return;
  examTimerId = setInterval(() => {
    if (!state.exam || state.exam.submitted) {
      stopExamTimer();
      return;
    }
    state.exam.secondsLeft -= 1;
    const timerEl = document.getElementById('examTimerDisplay');
    if (timerEl) {
      timerEl.textContent = formatTime(state.exam.secondsLeft);
      timerEl.classList.toggle('is-low', state.exam.secondsLeft <= 120);
    }
    if (state.exam.secondsLeft <= 0) {
      state.exam.secondsLeft = 0;
      submitExam();
    } else if (state.exam.secondsLeft % 5 === 0) {
      saveState();
    }
  }, 1000);
}

function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function submitExam() {
  stopExamTimer();
  if (!state.exam) return;
  state.exam.submitted = true;
  // Save exam answers into global wrong/history optionally? Better: auto-bookmark/log wrong ones to state.answers if unanswered so user can review
  for (const qId of state.exam.questionIds) {
    const chosen = state.exam.answers[qId];
    const q = QUESTION_MAP.get(qId);
    if (q && chosen !== undefined) {
      state.answers[qId] = { chosen, isCorrect: chosen === q.answer };
    }
  }
  saveState();
  renderExam();
}

function renderExam() {
  const container = document.getElementById('examContainer');
  if (!state.exam) {
    stopExamTimer();
    container.innerHTML = `
      <div class="exam-setup-card">
        <h2 style="margin:0 0 6px;color:var(--accent)">Phòng thi thử Dịch tễ học</h2>
        <p class="muted-text">Chọn một đề thi định dạng chuẩn (tích hợp đủ Tình huống, Chọn phương pháp, Công thức, Tính toán và Lý thuyết) hoặc tự tùy biến đề thi theo bài học.</p>

        <div class="preset-grid">
          <button type="button" class="preset-card" id="presetFull40">
            <h3>Đề tổng hợp chuẩn · 40 câu</h3>
            <p>35 phút · Mỗi bài lấy đều 5 câu (đủ cả 5 dạng câu hỏi)</p>
          </button>
          <button type="button" class="preset-card" id="presetQuick20">
            <h3>Đề kiểm tra nhanh · 20 câu</h3>
            <p>15 phút · Trộn ngẫu nhiên toàn bộ 8 bài</p>
          </button>
          <button type="button" class="preset-card" id="presetCalcFormula">
            <h3>Chuyên đề Công thức &amp; Tính toán · 25 câu</h3>
            <p>30 phút · Tập trung RR, OR, AR/PAR, Chuẩn hóa, Cỡ mẫu, R₀</p>
          </button>
          <button type="button" class="preset-card" id="presetCaseMethod">
            <h3>Chuyên đề Tình huống &amp; Chọn phương pháp · 25 câu</h3>
            <p>20 phút · Tình huống slide, thiết kế NC, sai lệch &amp; nhiễu</p>
          </button>
        </div>

        <div class="custom-exam-box">
          <strong>Tùy chỉnh đề thi riêng</strong>
          <div class="exam-lesson-checks">
            ${LESSONS.map((l) => `
              <label class="checkbox-label">
                <input type="checkbox" class="custom-lesson-chk" value="${l.id}" checked>
                <span>${l.code}: ${escapeHtml(l.title)}</span>
              </label>
            `).join('')}
          </div>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <label>Số câu:
              <select id="customExamCount" class="select-input select-sm">
                <option value="15">15 câu (15 phút)</option>
                <option value="30" selected>30 câu (25 phút)</option>
                <option value="50">50 câu (45 phút)</option>
                <option value="80">80 câu (70 phút)</option>
                <option value="100">100 câu (85 phút)</option>
                <option value="120">120 câu (100 phút)</option>
              </select>
            </label>
            <button type="button" class="btn-primary" id="startCustomExamBtn">Bắt đầu thi tùy chỉnh</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#presetFull40').addEventListener('click', () => {
      const picked = LESSONS.flatMap((l) => shuffleArray(ALL_QUESTIONS.filter((q) => q.lesson === l.id)).slice(0, 5));
      startExam(shuffleArray(picked).map((q) => q.id), 35, 'Đề tổng hợp chuẩn (40 câu)');
    });
    container.querySelector('#presetQuick20').addEventListener('click', () => {
      const picked = shuffleArray(ALL_QUESTIONS).slice(0, 20);
      startExam(picked.map((q) => q.id), 15, 'Đề kiểm tra nhanh (20 câu)');
    });
    container.querySelector('#presetCalcFormula').addEventListener('click', () => {
      const pool = ALL_QUESTIONS.filter((q) => q.type === 'calc' || q.type === 'formula');
      const picked = shuffleArray(pool).slice(0, 25);
      startExam(picked.map((q) => q.id), 30, 'Chuyên đề Công thức & Tính toán (25 câu)');
    });
    container.querySelector('#presetCaseMethod').addEventListener('click', () => {
      const pool = ALL_QUESTIONS.filter((q) => q.type === 'case' || q.type === 'method');
      const picked = shuffleArray(pool).slice(0, 25);
      startExam(picked.map((q) => q.id), 20, 'Chuyên đề Tình huống & Chọn phương pháp (25 câu)');
    });
    container.querySelector('#startCustomExamBtn').addEventListener('click', () => {
      const chosenLessons = [...container.querySelectorAll('.custom-lesson-chk:checked')].map((c) => Number(c.value));
      if (!chosenLessons.length) return alert('Hãy chọn ít nhất 1 bài học!');
      const count = Number(container.querySelector('#customExamCount').value);
      const mins = { 15: 15, 30: 25, 50: 45, 80: 70, 100: 85, 120: 100 }[count] || 30;
      const pool = ALL_QUESTIONS.filter((q) => chosenLessons.includes(q.lesson));
      const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
      startExam(picked.map((q) => q.id), mins, `Đề tùy chỉnh (${picked.length} câu)`);
    });
    return;
  }

  const exam = state.exam;
  const qs = exam.questionIds.map((id) => QUESTION_MAP.get(id)).filter(Boolean);

  if (exam.submitted) {
    stopExamTimer();
    const total = qs.length;
    const correctCount = qs.filter((q) => exam.answers[q.id] === q.answer).length;
    const answeredCount = qs.filter((q) => exam.answers[q.id] !== undefined).length;
    const score10 = ((correctCount / total) * 10).toFixed(2);

    const byLesson = LESSONS.map((l) => {
      const lqs = qs.filter((q) => q.lesson === l.id);
      if (!lqs.length) return '';
      const ok = lqs.filter((q) => exam.answers[q.id] === q.answer).length;
      return `<div class="breakdown-row"><span>${l.code}: ${escapeHtml(l.title)}</span><strong>${ok}/${lqs.length}</strong></div>`;
    }).join('');

    const byType = Object.entries(TYPE_LABELS).map(([tKey, tLabel]) => {
      const tqs = qs.filter((q) => q.type === tKey);
      if (!tqs.length) return '';
      const ok = tqs.filter((q) => exam.answers[q.id] === q.answer).length;
      return `<div class="breakdown-row"><span>${tLabel}</span><strong>${ok}/${tqs.length}</strong></div>`;
    }).join('');

    container.innerHTML = `
      <div class="exam-result-card">
        <div class="banner-head">
          <div>
            <h2 style="margin:0;color:var(--accent)">Kết quả: ${escapeHtml(exam.title)}</h2>
            <p class="muted-text">Đúng <strong>${correctCount}/${total}</strong> câu (đã trả lời ${answeredCount}/${total}) · Điểm quy đổi: <strong style="font-size:18px;color:var(--accent)">${score10}/10</strong></p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn-secondary" id="reviewWrongOnlyBtn">Lọc chỉ xem câu sai / bỏ trống</button>
            <button type="button" class="btn-primary" id="newExamBtn">Tạo đề thi mới</button>
          </div>
        </div>
        <div class="breakdown-grid">
          <div class="breakdown-box"><h4>Phân tích theo Bài học</h4>${byLesson}</div>
          <div class="breakdown-box"><h4>Phân tích theo Dạng câu hỏi</h4>${byType}</div>
        </div>
      </div>
      <div id="examReviewList">
        ${qs.map((q, idx) => renderQuestionCard(q, `Câu ${idx + 1}/${total} · Bài ${q.lesson}`, {
          reveal: true,
          isExam: true,
          examChosen: exam.answers[q.id]
        })).join('')}
      </div>
    `;

    let onlyWrong = false;
    container.querySelector('#reviewWrongOnlyBtn').addEventListener('click', (e) => {
      onlyWrong = !onlyWrong;
      e.target.textContent = onlyWrong ? 'Hiện toàn bộ bài thi' : 'Lọc chỉ xem câu sai / bỏ trống';
      const filtered = onlyWrong ? qs.filter((q) => exam.answers[q.id] !== q.answer) : qs;
      container.querySelector('#examReviewList').innerHTML = filtered.length
        ? filtered.map((q) => renderQuestionCard(q, `Bài ${q.lesson} · #${q.id}`, {
            reveal: true, isExam: true, examChosen: exam.answers[q.id]
          })).join('')
        : '<div class="empty-box">Tuyệt vời! Bạn đã làm đúng 100% các câu hỏi trong đề này.</div>';
      attachExamReviewBookmarks(container);
    });
    container.querySelector('#newExamBtn').addEventListener('click', () => {
      state.exam = null;
      saveState();
      renderExam();
    });
    attachExamReviewBookmarks(container);
    return;
  }

  // Active exam view
  ensureExamTimer();
  const q = qs[exam.currentIdx] || qs[0];
  const answeredCount = qs.filter((item) => exam.answers[item.id] !== undefined).length;
  const dotsHtml = qs.map((item, idx) => {
    const cls = [
      'q-dot',
      idx === exam.currentIdx ? 'is-current' : '',
      exam.answers[item.id] !== undefined ? 'is-answered' : '',
      exam.flagged[item.id] ? 'is-flagged' : ''
    ].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
  }).join('');

  container.innerHTML = `
    <div class="exam-topbar">
      <div>
        <strong>${escapeHtml(exam.title)}</strong>
        <div class="muted-text">Đã chọn ${answeredCount}/${qs.length} câu</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <div class="exam-timer ${exam.secondsLeft <= 120 ? 'is-low' : ''}" id="examTimerDisplay">${formatTime(exam.secondsLeft)}</div>
        <button type="button" class="btn-primary" id="submitExamBtn">Nộp bài</button>
        <button type="button" class="btn-subtle" id="cancelExamBtn">Hủy đề</button>
      </div>
    </div>

    <div class="exam-layout">
      <div>
        ${renderQuestionCard(q, `Câu ${exam.currentIdx + 1}/${qs.length} · Bài ${q.lesson}`, {
          reveal: false,
          isExam: true,
          examChosen: exam.answers[q.id],
          examFlagged: Boolean(exam.flagged[q.id])
        })}
        <div class="q-nav-footer">
          <div style="display:flex;gap:8px">
            <button type="button" class="btn-secondary" id="examPrevBtn" ${exam.currentIdx === 0 ? 'disabled' : ''}>← Câu trước</button>
            <button type="button" class="btn-primary" id="examNextBtn" ${exam.currentIdx >= qs.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
          </div>
        </div>
      </div>

      <aside class="exam-sidebar">
        <div class="sidebar-head"><span>Bảng điều hướng câu</span><span>${answeredCount}/${qs.length}</span></div>
        <div class="q-dot-strip" style="padding:0;border:none">${dotsHtml}</div>
      </aside>
    </div>
  `;

  container.querySelectorAll('.opt-btn[data-q-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      exam.answers[btn.dataset.qId] = Number(btn.dataset.optIdx);
      saveState();
      renderExam();
    });
  });
  container.querySelectorAll('[data-flag-exam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.flagExam;
      if (exam.flagged[id]) delete exam.flagged[id];
      else exam.flagged[id] = true;
      saveState();
      renderExam();
    });
  });
  container.querySelectorAll('[data-exam-jump]').forEach((dot) => {
    dot.addEventListener('click', () => {
      exam.currentIdx = Number(dot.dataset.examJump);
      saveState();
      renderExam();
    });
  });
  container.querySelector('#examPrevBtn')?.addEventListener('click', () => {
    exam.currentIdx = Math.max(0, exam.currentIdx - 1);
    saveState();
    renderExam();
  });
  container.querySelector('#examNextBtn')?.addEventListener('click', () => {
    exam.currentIdx = Math.min(qs.length - 1, exam.currentIdx + 1);
    saveState();
    renderExam();
  });
  container.querySelector('#submitExamBtn').addEventListener('click', () => {
    const unanswered = qs.length - answeredCount;
    const msg = unanswered > 0
      ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài không?`
      : 'Bạn đã trả lời đủ tất cả câu hỏi. Nộp bài và xem điểm ngay?';
    if (confirm(msg)) submitExam();
  });
  container.querySelector('#cancelExamBtn').addEventListener('click', () => {
    if (confirm('Hủy bài thi hiện tại và quay lại màn hình chọn đề?')) {
      stopExamTimer();
      state.exam = null;
      saveState();
      renderExam();
    }
  });
}

function attachExamReviewBookmarks(container) {
  container.querySelectorAll('[data-bookmark-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bookmarkId;
      if (state.bookmarks[id]) delete state.bookmarks[id];
      else state.bookmarks[id] = true;
      saveState();
      btn.classList.toggle('is-saved', Boolean(state.bookmarks[id]));
      btn.textContent = state.bookmarks[id] ? '★ Đã lưu' : '☆ Lưu câu này';
    });
  });
}

// =========================================================
// TAB 3: CÔNG THỨC & MÁY TÍNH
// =========================================================
function renderCram() {
  const container = document.getElementById('cramContainer');
  if (container.dataset.rendered === '1') return;
  container.dataset.rendered = '1';

  const formulasHtml = FORMULA_GROUPS.map((grp) => `
    <div class="cram-section">
      <h3 style="margin:0 0 4px;color:var(--accent)">${escapeHtml(grp.title)}</h3>
      <div class="formula-grid">
        ${grp.items.map((it) => `
          <div class="formula-item">
            <div class="formula-name">${escapeHtml(it.name)}</div>
            <div class="formula-math">${escapeHtml(it.formula)}</div>
            <div class="formula-note">${escapeHtml(it.note)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div id="epiCalcMount"></div>
    ${formulasHtml}
    <div class="cram-section">
      <h3 style="margin:0 0 8px;color:var(--accent)">5. Bảng tra hệ số Z &amp; F(α,β) tính cỡ mẫu</h3>
      <div class="ref-tables-grid">
        <div class="q-table-wrap" style="margin:0">
          <div class="q-table-caption">Giá trị Z_(1−α/2)</div>
          <table class="q-table">
            <thead><tr><th>Mức ý nghĩa α</th><th>Z</th></tr></thead>
            <tbody>${Z_ALPHA_TABLE.map((r) => `<tr><td>${r.alpha}</td><td class="mono">${r.z}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="q-table-wrap" style="margin:0">
          <div class="q-table-caption">Giá trị Z_(1−β) theo Độ mạnh</div>
          <table class="q-table">
            <thead><tr><th>Độ mạnh (1−β)</th><th>Z</th></tr></thead>
            <tbody>${Z_POWER_TABLE.map((r) => `<tr><td>${r.power}</td><td class="mono">${r.z}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <div class="q-table-wrap" style="margin:0">
          <div class="q-table-caption">Bảng trị số F(α,β) (Can thiệp)</div>
          <table class="q-table">
            <thead><tr><th>α \\ β</th><th>0,05</th><th>0,10</th><th>0,20</th><th>0,50</th></tr></thead>
            <tbody>${F_TABLE.map((r) => `<tr><td><strong>${r.alpha}</strong></td><td class="mono">${r.b05}</td><td class="mono">${r.b10}</td><td class="mono">${r.b20}</td><td class="mono">${r.b50}</td></tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="cram-section">
      <h3 style="margin:0 0 8px;color:var(--accent)">6. Bảng đối chiếu nhanh Chọn Thiết kế Nghiên cứu</h3>
      <div class="q-table-wrap" style="margin:0">
        <table class="q-table">
          <thead><tr><th>Thiết kế</th><th>Điểm xuất phát</th><th>Hướng NC</th><th>Số đo chính</th><th>Ưu điểm nổi bật</th><th>Nhược điểm chính</th></tr></thead>
          <tbody>
            ${DESIGN_COMPARE.map((d) => `
              <tr>
                <td><strong>${d.design}</strong></td>
                <td>${escapeHtml(d.start)}</td>
                <td>${escapeHtml(d.direction)}</td>
                <td class="mono">${escapeHtml(d.measure)}</td>
                <td>${escapeHtml(d.strength)}</td>
                <td>${escapeHtml(d.weakness)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="cram-section">
      <h3 style="margin:0 0 8px;color:var(--accent)">7. Tóm tắt 4 nhóm Bệnh truyền nhiễm &amp; Mắt xích ưu tiên</h3>
      <div class="q-table-wrap" style="margin:0">
        <table class="q-table">
          <thead><tr><th>Nhóm bệnh</th><th>Ví dụ điển hình</th><th>Đặc điểm dịch tễ</th><th>Mắt xích ưu tiên phòng chống</th></tr></thead>
          <tbody>
            ${BTN_GROUPS_SUMMARY.map((g) => `
              <tr>
                <td><strong>${escapeHtml(g.group)}</strong></td>
                <td>${escapeHtml(g.example)}</td>
                <td>${escapeHtml(g.feature)}</td>
                <td><strong>${escapeHtml(g.priority)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  renderCalculator(document.getElementById('epiCalcMount'));
}

// =========================================================
// TAB 4: CÂU SAI & ĐÃ LƯU
// =========================================================
let savedFilter = 'all';

function renderSaved() {
  const container = document.getElementById('savedContainer');
  const wrongQs = ALL_QUESTIONS.filter((q) => state.answers[q.id] && !state.answers[q.id].isCorrect);
  const bookmarkedQs = ALL_QUESTIONS.filter((q) => state.bookmarks[q.id]);

  let list = [];
  if (savedFilter === 'wrong') list = wrongQs;
  else if (savedFilter === 'bookmarked') list = bookmarkedQs;
  else {
    const map = new Map();
    wrongQs.forEach((q) => map.set(q.id, q));
    bookmarkedQs.forEach((q) => map.set(q.id, q));
    list = [...map.values()];
  }

  container.innerHTML = `
    <div class="lesson-banner">
      <div class="banner-head">
        <div>
          <h2 class="banner-title">Ôn tập Câu hay sai &amp; Đã đánh dấu</h2>
          <p class="banner-sub">Tập trung xử lý dứt điểm những câu làm sai hoặc công thức dễ nhầm trước giờ thi.</p>
        </div>
        <div class="banner-stats">
          <span class="stat-pill bad">Đang sai: ${wrongQs.length}</span>
          <span class="stat-pill">Đã lưu: ${bookmarkedQs.length}</span>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-group">
        <button type="button" class="chip ${savedFilter === 'all' ? 'is-active' : ''}" data-saved-filter="all">Tất cả (${new Set([...wrongQs, ...bookmarkedQs].map((q) => q.id)).size})</button>
        <button type="button" class="chip ${savedFilter === 'wrong' ? 'is-active' : ''}" data-saved-filter="wrong">Chỉ câu đang sai (${wrongQs.length})</button>
        <button type="button" class="chip ${savedFilter === 'bookmarked' ? 'is-active' : ''}" data-saved-filter="bookmarked">Chỉ câu đã lưu (${bookmarkedQs.length})</button>
      </div>
      ${wrongQs.length ? `<button type="button" class="btn-secondary btn-sm" id="retryAllWrongBtn">Xóa trạng thái sai để làm lại (${wrongQs.length} câu)</button>` : ''}
    </div>

    <div id="savedListWrap">
      ${list.length
        ? list.map((q, idx) => renderQuestionCard(q, `Ôn #${idx + 1} · Bài ${q.lesson}`)).join('')
        : '<div class="empty-box">Chưa có câu sai hay câu được lưu nào. Hãy làm bài ở tab "Ôn theo bài" hoặc "Thi thử"!</div>'}
    </div>
  `;

  container.querySelectorAll('[data-saved-filter]').forEach((b) => {
    b.addEventListener('click', () => {
      savedFilter = b.dataset.savedFilter;
      renderSaved();
    });
  });

  container.querySelector('#retryAllWrongBtn')?.addEventListener('click', () => {
    wrongQs.forEach((q) => delete state.answers[q.id]);
    saveState();
    renderSaved();
  });

  container.querySelectorAll('.opt-btn[data-q-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qId = btn.dataset.qId;
      const idx = Number(btn.dataset.optIdx);
      const q = QUESTION_MAP.get(qId);
      if (!q || state.answers[qId]) return;
      state.answers[qId] = { chosen: idx, isCorrect: idx === q.answer };
      saveState();
      renderSaved();
    });
  });

  container.querySelectorAll('[data-bookmark-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bookmarkId;
      if (state.bookmarks[id]) delete state.bookmarks[id];
      else state.bookmarks[id] = true;
      saveState();
      renderSaved();
    });
  });
}

// =========================================================
// TAB SWITCHING, MODAL & KEYBOARD SHORTCUTS
// =========================================================
function switchTab(tabName) {
  state.activeTab = tabName;
  saveState();
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tabName));
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('is-active', p.id === `tab-${tabName}`));

  if (tabName === 'practice') renderPractice();
  else if (tabName === 'exam') renderExam();
  else if (tabName === 'cram') renderCram();
  else if (tabName === 'saved') renderSaved();
}

function encodeTransfer(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

function decodeTransfer(str) {
  const bin = atob(str.trim());
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function openBackupModal() {
  const modal = document.getElementById('backupModal');
  const total = ALL_QUESTIONS.length;
  const done = Object.keys(state.answers).length;
  const correct = Object.values(state.answers).filter((a) => a.isCorrect).length;
  const saved = Object.keys(state.bookmarks).length;
  document.getElementById('modalStatsSummary').innerHTML = `
    <div class="modal-stat-item"><strong>${done}/${total}</strong><span>Đã làm</span></div>
    <div class="modal-stat-item"><strong>${correct}</strong><span>Làm đúng</span></div>
    <div class="modal-stat-item"><strong>${saved}</strong><span>Đã lưu</span></div>
  `;
  document.getElementById('backupStatusMsg').classList.add('is-hidden');
  modal.classList.remove('is-hidden');
}

function showModalStatus(msg, isError = false) {
  const el = document.getElementById('backupStatusMsg');
  el.textContent = msg;
  el.classList.toggle('is-error', isError);
  el.classList.remove('is-hidden');
}

function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    // Ignore storage quota errors
  }
  const meta = document.getElementById('metaThemeColor');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#0b1324' : '#f1f6fc');

  const iconEl = document.getElementById('themeIcon');
  const labelEl = document.getElementById('themeLabel');
  if (iconEl) iconEl.textContent = next === 'dark' ? '☀️' : '🌙';
  if (labelEl) labelEl.textContent = next === 'dark' ? 'Sáng' : 'Tối';
}

let deferredInstallPrompt = null;

function isStandaloneMode() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function setupPwa() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const installBtn = document.getElementById('installAppBtn');
  const installModal = document.getElementById('installModal');
  if (!installBtn) return;

  if (isStandaloneMode()) {
    installBtn.classList.add('is-hidden');
    return;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.add('is-ready');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    installBtn.classList.add('is-hidden');
    installModal?.classList.add('is-hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try {
        await deferredInstallPrompt.userChoice;
      } catch {
        // Ignore
      }
      deferredInstallPrompt = null;
      installBtn.classList.remove('is-ready');
    } else {
      installModal?.classList.remove('is-hidden');
    }
  });

  document.getElementById('closeInstallModal')?.addEventListener('click', () => installModal?.classList.add('is-hidden'));
  document.getElementById('okInstallModal')?.addEventListener('click', () => installModal?.classList.add('is-hidden'));
  installModal?.addEventListener('click', (e) => {
    if (e.target.id === 'installModal') installModal.classList.add('is-hidden');
  });
}

function init() {
  setupPwa();
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(currentTheme);

  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    const active = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(active === 'dark' ? 'light' : 'dark');
  });

  // Nav buttons
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Practice filters & view controls
  document.getElementById('selectAllLessonsBtn').addEventListener('click', () => {
    state.selectedLesson = 0;
    state.singleIndex = 0;
    state.listPage = 0;
    saveState();
    renderPractice();
  });

  document.getElementById('mobileLessonSelect').addEventListener('change', (e) => {
    state.selectedLesson = Number(e.target.value);
    state.singleIndex = 0;
    state.listPage = 0;
    saveState();
    renderPractice();
  });

  document.querySelectorAll('[data-filter-source]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sourceFilter = btn.dataset.filterSource;
      state.singleIndex = 0;
      state.listPage = 0;
      saveState();
      renderPractice();
    });
  });

  document.getElementById('filterType').addEventListener('change', (e) => {
    state.typeFilter = e.target.value;
    state.singleIndex = 0;
    state.listPage = 0;
    saveState();
    renderPractice();
  });

  document.getElementById('filterStatus').addEventListener('change', (e) => {
    state.statusFilter = e.target.value;
    state.singleIndex = 0;
    state.listPage = 0;
    saveState();
    renderPractice();
  });

  document.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.viewMode;
      saveState();
      renderPractice();
    });
  });

  document.getElementById('revealAllListToggle').addEventListener('change', (e) => {
    state.revealAllList = e.target.checked;
    saveState();
    renderPractice();
  });

  document.getElementById('resetScopeBtn').addEventListener('click', () => {
    const scope = getFilteredPracticeQuestions();
    if (!scope.length) return;
    if (confirm(`Xóa kết quả đã làm của ${scope.length} câu trong bộ lọc hiện tại để làm lại?`)) {
      scope.forEach((q) => delete state.answers[q.id]);
      saveState();
      renderPractice();
    }
  });

  // Modal controls
  document.getElementById('backupBtn').addEventListener('click', openBackupModal);
  document.getElementById('closeBackupModal').addEventListener('click', () => {
    document.getElementById('backupModal').classList.add('is-hidden');
  });
  document.getElementById('backupModal').addEventListener('click', (e) => {
    if (e.target.id === 'backupModal') e.target.classList.add('is-hidden');
  });

  document.getElementById('exportProgressBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ answers: state.answers, bookmarks: state.bookmarks }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `dich-te-hoc-2026-tien-do.json`;
    a.click();
    showModalStatus('Đã tải xuống file sao lưu tiến độ.');
  });

  document.getElementById('importProgressInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      state.answers = data.answers || {};
      state.bookmarks = data.bookmarks || {};
      saveState();
      switchTab(state.activeTab);
      openBackupModal();
      showModalStatus('Khôi phục tiến độ từ file thành công!');
    } catch {
      showModalStatus('File không hợp lệ.', true);
    }
  });

  document.getElementById('copyTransferCodeBtn').addEventListener('click', async () => {
    const code = encodeTransfer({ answers: state.answers, bookmarks: state.bookmarks });
    document.getElementById('transferCodeInput').value = code;
    try {
      await navigator.clipboard.writeText(code);
      showModalStatus('Đã sao chép mã tiến độ vào bộ nhớ tạm.');
    } catch {
      showModalStatus('Đã tạo mã ở ô nhập liệu — bạn có thể chọn và copy thủ công.');
    }
  });

  document.getElementById('applyTransferCodeBtn').addEventListener('click', () => {
    try {
      const val = document.getElementById('transferCodeInput').value;
      const data = decodeTransfer(val);
      state.answers = data.answers || {};
      state.bookmarks = data.bookmarks || {};
      saveState();
      switchTab(state.activeTab);
      openBackupModal();
      showModalStatus('Đã đồng bộ tiến độ từ mã thành công!');
    } catch {
      showModalStatus('Mã tiến độ không hợp lệ.', true);
    }
  });

  document.getElementById('clearAllProgressBtn').addEventListener('click', () => {
    if (confirm('Xóa toàn bộ tiến độ làm bài, câu đánh dấu và đề thi đang làm trên thiết bị này?')) {
      stopExamTimer();
      state = structuredClone(DEFAULT_STATE);
      saveState();
      switchTab('practice');
      document.getElementById('backupModal').classList.add('is-hidden');
    }
  });

  // Keyboard shortcuts for single practice mode
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, select, textarea')) return;
    if (state.activeTab !== 'practice' || state.viewMode !== 'single') return;
    const list = getFilteredPracticeQuestions();
    if (!list.length) return;
    const q = list[state.singleIndex];
    if (!q) return;

    if (['1', '2', '3', '4'].includes(e.key) && !state.answers[q.id]) {
      const idx = Number(e.key) - 1;
      if (idx < q.options.length) {
        state.answers[q.id] = { chosen: idx, isCorrect: idx === q.answer };
        saveState();
        renderPractice();
      }
    } else if (e.key === 'n' || e.key === 'N' || e.key === 'ArrowRight') {
      if (state.singleIndex < list.length - 1) {
        state.singleIndex += 1;
        saveState();
        renderPractice();
      }
    } else if (e.key === 'p' || e.key === 'P' || e.key === 'ArrowLeft') {
      if (state.singleIndex > 0) {
        state.singleIndex -= 1;
        saveState();
        renderPractice();
      }
    } else if (e.key === 's' || e.key === 'S') {
      if (state.bookmarks[q.id]) delete state.bookmarks[q.id];
      else state.bookmarks[q.id] = true;
      saveState();
      renderPractice();
    }
  });

  updateHeaderStats();
  switchTab(state.activeTab || 'practice');
}

init();
