import { EXAM_META, TOPICS, QUESTIONS } from './data/questions.js';
import { LECTURE_SUMMARIES } from './data/lectures.js';
import { FLASHCARD_CATEGORIES, FLASHCARDS } from './data/flashcards.js';

const STORAGE_KEY = 'envm7015_exam_prep_v2';
const LETTERS = ['A', 'B', 'C', 'D'];
const TF_LETTERS = ['T', 'F'];
const EXAM_DURATION_SECONDS = 2 * 60 * 60; // 2 hours
const TIER_LABELS = {
  recall: 'Recall',
  apply: 'Apply',
  exam: 'Exam-hard'
};

// =========================================================================
// Deterministic seeded option shuffle
// =========================================================================
function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildOptionPermutation(q, sessionSeed) {
  const n = q.options.length;
  const indices = Array.from({ length: n }, (_, i) => i);
  if (q.type === 'tf' || n <= 2) {
    return indices; // Keep True / False in fixed order
  }
  const rng = mulberry32(hashString(`${sessionSeed}:${q.id}`));
  for (let i = n - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function createOptionPermutations(sessionSeed) {
  const perms = {};
  for (const q of QUESTIONS) {
    perms[q.id] = buildOptionPermutation(q, sessionSeed);
  }
  return perms;
}

function normalizeTier(raw) {
  const v = String(raw || '').toLowerCase();
  if (v === 'recall' || v === 'core') return 'recall';
  if (v === 'exam' || v === 'hard') return 'exam';
  return 'apply';
}

function getQuestionType(q) {
  return q.type === 'tf' ? 'tf' : 'mc';
}

// =========================================================================
// State
// =========================================================================
function defaultState() {
  const sessionSeed = String(Date.now());
  return {
    mode: 'practice', // 'practice' | 'exam' | 'lectures' | 'analytics' | 'reference'
    activeLectureId: LECTURE_SUMMARIES[0]?.id ?? 'L1',
    topicFilter: 'all',
    tierFilter: 'all',
    formatFilter: 'all',
    statusFilter: 'all',
    sessionSeed,
    optionPermutations: createOptionPermutations(sessionSeed),
    order: QUESTIONS.map((q) => q.id),
    currentQuestionId: QUESTIONS[0]?.id ?? 1,
    practiceAnswers: {}, // { [qId]: canonicalOptionIndex }
    flaggedIds: [],
    optionStats: {}, // { [qId]: { counts: number[] } }
    exam: {
      answers: {},
      submitted: false,
      remainingSeconds: EXAM_DURATION_SECONDS,
      currentQuestionId: QUESTIONS[0]?.id ?? 1,
      questionIds: buildMockExamIds()
    },
    flashcards: {
      view: 'deck', // 'deck' | 'grid'
      topicFilter: 'all',
      categoryFilter: 'all',
      statusFilter: 'all', // 'all' | 'queue' | 'review' | 'known'
      searchQuery: '',
      currentCardId: FLASHCARDS[0]?.id ?? 'FC01',
      isFlipped: false,
      order: FLASHCARDS.map((c) => c.id),
      statusById: {} // { [cardId]: 'known' | 'review' }
    }
  };
}

function buildMockExamIds() {
  // Real paper shape: 16 T/F (Section A) + 34 MC (Section B) = 50 total.
  // Any case studies included are kept as contiguous 5-question blocks.
  const tfQs = QUESTIONS.filter((q) => getQuestionType(q) === 'tf');
  const standaloneMc = QUESTIONS.filter((q) => getQuestionType(q) === 'mc' && !q.caseId);
  const caseGroupsMap = new Map();
  for (const q of QUESTIONS) {
    if (q.caseId) {
      if (!caseGroupsMap.has(q.caseId)) caseGroupsMap.set(q.caseId, []);
      caseGroupsMap.get(q.caseId).push(q);
    }
  }
  const caseGroups = Array.from(caseGroupsMap.values());

  const shuffleCopy = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const chosenTf = shuffleCopy(tfQs).slice(0, 16);
  const mcTarget = 50 - chosenTf.length;

  // Pick up to 3 complete 5-question cases (15 MC) + fill remainder from standalone MC
  const chosenCases = shuffleCopy(caseGroups).slice(0, Math.min(3, caseGroups.length));
  const caseMc = chosenCases.flat();
  const remainingMc = Math.max(0, mcTarget - caseMc.length);
  const chosenStandalone = shuffleCopy(standaloneMc).slice(0, remainingMc);

  return [...chosenTf, ...chosenStandalone, ...caseMc].map((q) => q.id);
}

let state = loadState();
let timerHandle = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    const merged = {
      ...base,
      ...parsed,
      exam: {
        ...base.exam,
        ...(parsed.exam || {})
      },
      flashcards: {
        ...base.flashcards,
        ...(parsed.flashcards || {}),
        statusById: {
          ...base.flashcards.statusById,
          ...((parsed.flashcards && parsed.flashcards.statusById) || {})
        }
      }
    };
    // Ensure flashcard order covers all current FLASHCARDS without losing saved progress
    const validCardIds = new Set(FLASHCARDS.map((c) => c.id));
    merged.flashcards.order = (merged.flashcards.order || []).filter((id) => validCardIds.has(id));
    for (const c of FLASHCARDS) {
      if (!merged.flashcards.order.includes(c.id)) {
        merged.flashcards.order.push(c.id);
      }
    }
    if (!validCardIds.has(merged.flashcards.currentCardId)) {
      merged.flashcards.currentCardId = merged.flashcards.order[0] || 'FC01';
    }
    // Ensure permutations & order cover all current QUESTIONS
    const validIds = new Set(QUESTIONS.map((q) => q.id));
    merged.order = (merged.order || []).filter((id) => validIds.has(id));
    for (const q of QUESTIONS) {
      if (!merged.order.includes(q.id)) merged.order.push(q.id);
      if (
        !merged.optionPermutations[q.id] ||
        merged.optionPermutations[q.id].length !== q.options.length
      ) {
        merged.optionPermutations[q.id] = buildOptionPermutation(q, merged.sessionSeed);
      }
    }
    if (!merged.exam.questionIds || merged.exam.questionIds.length === 0) {
      merged.exam.questionIds = buildMockExamIds();
    } else {
      merged.exam.questionIds = merged.exam.questionIds.filter((id) => validIds.has(id));
      if (merged.exam.questionIds.length === 0) {
        merged.exam.questionIds = buildMockExamIds();
      }
    }
    return merged;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function recordOptionPick(q, canonicalOptIdx) {
  if (!state.optionStats[q.id]) {
    state.optionStats[q.id] = { counts: Array(q.options.length).fill(0) };
  }
  const entry = state.optionStats[q.id];
  if (entry.counts.length !== q.options.length) {
    entry.counts = Array(q.options.length).fill(0);
  }
  entry.counts[canonicalOptIdx] += 1;
}

// =========================================================================
// DOM References
// =========================================================================
const els = {
  modeTabs: document.querySelectorAll('.mode-tab'),
  headerStat: document.getElementById('header-stat'),
  resetBtn: document.getElementById('reset-btn'),

  quizView: document.getElementById('quiz-view'),
  flashcardsView: document.getElementById('flashcards-view'),
  lecturesView: document.getElementById('lectures-view'),
  analyticsView: document.getElementById('analytics-view'),
  referenceView: document.getElementById('reference-view'),
  lectureList: document.getElementById('lecture-list'),
  lectureDetail: document.getElementById('lecture-detail'),

  fcTopicSelect: document.getElementById('fc-topic-select'),
  fcCategorySelect: document.getElementById('fc-category-select'),
  fcStatusSelect: document.getElementById('fc-status-select'),
  fcSearchInput: document.getElementById('fc-search-input'),
  fcViewBtns: document.querySelectorAll('[data-fc-view]'),
  fcShuffleBtn: document.getElementById('fc-shuffle-btn'),
  fcProgressStats: document.getElementById('fc-progress-stats'),
  fcShowingCount: document.getElementById('fc-showing-count'),
  fcResetBtn: document.getElementById('fc-reset-btn'),
  fcEmptyState: document.getElementById('fc-empty-state'),
  fcClearFiltersBtn: document.getElementById('fc-clear-filters-btn'),
  fcDeckStage: document.getElementById('fc-deck-stage'),
  fcPosition: document.getElementById('fc-position'),
  fcTopic: document.getElementById('fc-topic'),
  fcCategory: document.getElementById('fc-category'),
  fcRef: document.getElementById('fc-ref'),
  fcStatusText: document.getElementById('fc-status-text'),
  fcFlipZone: document.getElementById('fc-flip-zone'),
  fcPrompt: document.getElementById('fc-prompt'),
  fcRevealCue: document.getElementById('fc-reveal-cue'),
  fcAnswerPanel: document.getElementById('fc-answer-panel'),
  fcBackBody: document.getElementById('fc-back-body'),
  fcCaveatText: document.getElementById('fc-caveat-text'),
  fcPrevBtn: document.getElementById('fc-prev-btn'),
  fcNextBtn: document.getElementById('fc-next-btn'),
  fcFlipBtn: document.getElementById('fc-flip-btn'),
  fcReviewBtn: document.getElementById('fc-review-btn'),
  fcKnownBtn: document.getElementById('fc-known-btn'),
  fcGridStage: document.getElementById('fc-grid-stage'),

  practiceToolbar: document.getElementById('practice-toolbar'),
  topicSelect: document.getElementById('topic-select'),
  tierSelect: document.getElementById('tier-select'),
  formatSelect: document.getElementById('format-select'),
  statusSelect: document.getElementById('status-select'),
  shuffleBtn: document.getElementById('shuffle-btn'),

  examToolbar: document.getElementById('exam-toolbar'),
  examTimer: document.getElementById('exam-timer'),
  examProgressText: document.getElementById('exam-progress-text'),
  submitExamBtn: document.getElementById('submit-exam-btn'),
  restartExamBtn: document.getElementById('restart-exam-btn'),
  examSummary: document.getElementById('exam-summary'),

  emptyState: document.getElementById('empty-state'),
  clearFiltersBtn: document.getElementById('clear-filters-btn'),

  questionCard: document.getElementById('question-card'),
  qNumber: document.getElementById('q-number'),
  qTopic: document.getElementById('q-topic'),
  qTier: document.getElementById('q-tier'),
  qRef: document.getElementById('q-ref'),
  flagBtn: document.getElementById('flag-btn'),
  flagLabel: document.getElementById('flag-label'),
  casePanel: document.getElementById('case-panel'),
  casePanelCode: document.getElementById('case-panel-code'),
  casePanelTitle: document.getElementById('case-panel-title'),
  casePanelStem: document.getElementById('case-panel-stem'),
  questionStem: document.getElementById('question-stem'),
  dataTableWrap: document.getElementById('data-table-wrap'),
  optionsList: document.getElementById('options-list'),
  explanationBox: document.getElementById('explanation-box'),
  explanationVerdict: document.getElementById('explanation-verdict'),
  explanationRef: document.getElementById('explanation-ref'),
  explanationText: document.getElementById('explanation-text'),
  prevBtn: document.getElementById('prev-btn'),
  nextBtn: document.getElementById('next-btn'),

  sidebar: document.getElementById('study-sidebar'),
  mobileGridBtn: document.getElementById('mobile-grid-btn'),
  mobileGridBtnExam: document.getElementById('mobile-grid-btn-exam'),
  gridCount: document.getElementById('grid-count'),
  omrGrid: document.getElementById('omr-grid'),
  overallAccuracy: document.getElementById('overall-accuracy'),
  masteryList: document.getElementById('mastery-list'),

  analyticsTbody: document.getElementById('analytics-tbody'),
  exportStatsBtn: document.getElementById('export-stats-btn'),
  clearStatsBtn: document.getElementById('clear-stats-btn'),

  examLogistics: document.getElementById('exam-logistics')
};

const questionById = new Map(QUESTIONS.map((q) => [q.id, q]));
const topicById = new Map(TOPICS.map((t) => [t.id, t]));
const flashcardById = new Map(FLASHCARDS.map((c) => [c.id, c]));
const fcCategoryById = new Map(FLASHCARD_CATEGORIES.map((c) => [c.id, c]));

// =========================================================================
// Helpers
// =========================================================================
function getActiveAnswers() {
  return state.mode === 'exam' ? state.exam.answers : state.practiceAnswers;
}

function getExamQuestions() {
  return state.exam.questionIds.map((id) => questionById.get(id)).filter(Boolean);
}

function getVisibleQuestions() {
  if (state.mode === 'exam') {
    return getExamQuestions();
  }

  const ordered = state.order.map((id) => questionById.get(id)).filter(Boolean);
  return ordered.filter((q) => {
    if (state.topicFilter !== 'all' && q.topic !== state.topicFilter) return false;
    if (state.tierFilter !== 'all' && normalizeTier(q.difficulty) !== state.tierFilter) return false;
    if (state.formatFilter === 'case' && !q.caseId) return false;
    if (state.formatFilter === 'standalone' && q.caseId) return false;
    if ((state.formatFilter === 'tf' || state.formatFilter === 'mc') && getQuestionType(q) !== state.formatFilter) return false;

    const ans = state.practiceAnswers[q.id];
    if (state.statusFilter === 'unanswered' && ans !== undefined) return false;
    if (state.statusFilter === 'missed' && (ans === undefined || ans === q.answerIndex)) return false;
    if (state.statusFilter === 'flagged' && !state.flaggedIds.includes(q.id)) return false;
    return true;
  });
}

function getCurrentQuestionId() {
  return state.mode === 'exam' ? state.exam.currentQuestionId : state.currentQuestionId;
}

function setCurrentQuestionId(id) {
  if (state.mode === 'exam') {
    state.exam.currentQuestionId = id;
  } else {
    state.currentQuestionId = id;
  }
}

function getDisplayPermutation(q) {
  const perm = state.optionPermutations[q.id];
  if (perm && perm.length === q.options.length) return perm;
  return Array.from({ length: q.options.length }, (_, i) => i);
}

function getDisplayLabelForCanonical(q, canonicalIdx) {
  const perm = getDisplayPermutation(q);
  const displayPos = perm.indexOf(canonicalIdx);
  if (getQuestionType(q) === 'tf') {
    return q.options[canonicalIdx] || TF_LETTERS[displayPos] || '?';
  }
  return LETTERS[displayPos] || '?';
}

function remapExplanationLetters(text, q) {
  if (!text || getQuestionType(q) === 'tf') return text;
  const perm = getDisplayPermutation(q);
  const mapLetter = (ch) => {
    const canonicalIdx = LETTERS.indexOf(ch);
    if (canonicalIdx === -1) return ch;
    const displayPos = perm.indexOf(canonicalIdx);
    return displayPos !== -1 ? LETTERS[displayPos] : ch;
  };

  // Remap "Options A, B, and C" / "Options C and D" (and sort remapped letters)
  let out = text.replace(/\bOptions\s+([A-D])(?:\s*,\s*([A-D]))?(?:,?\s+and\s+([A-D]))\b/g, (_, a, b, c) => {
    const mapped = [a, b, c].filter(Boolean).map(mapLetter).sort();
    if (mapped.length === 2) return `Options ${mapped[0]} and ${mapped[1]}`;
    return `Options ${mapped.slice(0, -1).join(', ')}, and ${mapped[mapped.length - 1]}`;
  });

  // Remap singular "Option A" .. "Option D"
  out = out.replace(/\bOption\s+([A-D])\b/g, (_, ch) => `Option ${mapLetter(ch)}`);
  return out;
}

function formatTimer(totalSec) {
  const safe = Math.max(0, totalSec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

// =========================================================================
// Timer Management
// =========================================================================
function syncTimer() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }

  if (state.mode === 'exam' && !state.exam.submitted) {
    timerHandle = setInterval(() => {
      if (state.exam.remainingSeconds > 0) {
        state.exam.remainingSeconds -= 1;
        els.examTimer.textContent = formatTimer(state.exam.remainingSeconds);
        if (state.exam.remainingSeconds % 5 === 0) saveState();
      } else {
        submitMockExam();
      }
    }, 1000);
  }
}

function submitMockExam() {
  if (!state.exam.submitted) {
    // Record final exam selections into optionStats
    for (const q of getExamQuestions()) {
      const picked = state.exam.answers[q.id];
      if (picked !== undefined) {
        recordOptionPick(q, picked);
      }
    }
  }
  state.exam.submitted = true;
  saveState();
  syncTimer();
  render();
}

// =========================================================================
// Rendering
// =========================================================================
function renderTopicSelect() {
  els.topicSelect.innerHTML = '';
  for (const t of TOPICS) {
    const count = t.id === 'all'
      ? QUESTIONS.length
      : QUESTIONS.filter((q) => q.topic === t.id).length;
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = `${t.label} (${count})`;
    if (t.id === state.topicFilter) opt.selected = true;
    els.topicSelect.appendChild(opt);
  }
}

function renderLogistics() {
  const rows = [
    ['Course', `${EXAM_META.courseCode}: ${EXAM_META.courseTitle}`],
    ['Date', EXAM_META.date],
    ['Time', EXAM_META.time],
    ['Weight', EXAM_META.weight],
    ['Real Format', EXAM_META.realFormat],
    ['Open Book', EXAM_META.rules[0]],
    ['Materials', `${EXAM_META.rules[1]}; ${EXAM_META.rules[2]}`],
    ['Marking', EXAM_META.rules[3]]
  ];

  els.examLogistics.innerHTML = rows
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`)
    .join('');
}

function renderHeaderStat() {
  if (state.mode === 'flashcards') {
    const statuses = state.flashcards.statusById || {};
    const knownCount = FLASHCARDS.filter((c) => statuses[c.id] === 'known').length;
    const reviewCount = FLASHCARDS.filter((c) => statuses[c.id] === 'review').length;
    els.headerStat.textContent = `${knownCount} got it · ${reviewCount} review · ${FLASHCARDS.length} cards`;
    return;
  }

  const answers = getActiveAnswers();
  const pool = state.mode === 'exam' ? getExamQuestions() : QUESTIONS;
  const answeredCount = pool.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = pool.filter((q) => answers[q.id] === q.answerIndex).length;

  if (state.mode === 'exam' && !state.exam.submitted) {
    els.headerStat.textContent = `Exam: ${answeredCount} / ${pool.length} answered`;
  } else {
    els.headerStat.textContent = `${correctCount} correct · ${answeredCount} / ${pool.length} answered`;
  }
}

function renderQuestion(visibleQuestions) {
  if (visibleQuestions.length === 0) {
    els.emptyState.classList.remove('is-hidden');
    els.questionCard.classList.add('is-hidden');
    return;
  }

  els.emptyState.classList.add('is-hidden');
  els.questionCard.classList.remove('is-hidden');

  let currentId = getCurrentQuestionId();
  let idx = visibleQuestions.findIndex((q) => q.id === currentId);
  if (idx === -1) {
    idx = 0;
    currentId = visibleQuestions[0].id;
    setCurrentQuestionId(currentId);
  }

  const q = visibleQuestions[idx];
  const qType = getQuestionType(q);
  const tier = normalizeTier(q.difficulty);
  const answers = getActiveAnswers();
  const selectedCanonical = answers[q.id];
  const revealFeedback = state.mode === 'practice'
    ? selectedCanonical !== undefined
    : state.exam.submitted;

  const sectionLabel = qType === 'tf' ? 'Section A (T/F)' : 'Section B (MC)';
  els.qNumber.textContent = `Question ${idx + 1} of ${visibleQuestions.length} · ${sectionLabel}`;
  els.qTopic.textContent = topicById.get(q.topic)?.label || q.topic;
  els.qTier.textContent = TIER_LABELS[tier] || tier;
  els.qRef.textContent = q.lectureRef;

  const isFlagged = state.flaggedIds.includes(q.id);
  els.flagBtn.classList.toggle('is-flagged', isFlagged);
  els.flagBtn.setAttribute('aria-pressed', String(isFlagged));
  els.flagLabel.textContent = isFlagged ? 'Flagged' : 'Flag';

  // Render optional Case Study scenario panel
  if (q.caseStem) {
    const siblings = QUESTIONS.filter((item) => item.caseId === q.caseId);
    const posInCase = siblings.findIndex((item) => item.id === q.id) + 1;
    const caseNum = String(q.caseId || '').replace(/^case0?/i, '');
    els.casePanel.classList.remove('is-hidden');
    els.casePanelCode.textContent = `Case ${caseNum} · Part ${posInCase} of ${siblings.length}`;
    els.casePanelTitle.textContent = q.caseTitle || '';
    els.casePanelStem.textContent = q.caseStem;
  } else {
    els.casePanel.classList.add('is-hidden');
  }

  els.questionStem.textContent = q.question;

  // Render optional SPSS / data table
  if (q.table) {
    els.dataTableWrap.classList.remove('is-hidden');
    const headerCells = q.table.headers.map((h) => `<th scope="col">${h}</th>`).join('');
    const bodyRows = q.table.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
      .join('');
    els.dataTableWrap.innerHTML = `
      <table class="spss-table">
        <caption>${q.table.caption}</caption>
        <thead><tr>${headerCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  } else {
    els.dataTableWrap.classList.add('is-hidden');
    els.dataTableWrap.innerHTML = '';
  }

  // Render options using per-question seeded permutation
  const perm = getDisplayPermutation(q);
  const badgeLetters = qType === 'tf' ? TF_LETTERS : LETTERS;

  els.optionsList.innerHTML = '';
  perm.forEach((canonicalIdx, displayIdx) => {
    const optText = q.options[canonicalIdx];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(selectedCanonical === canonicalIdx));

    if (revealFeedback) {
      if (canonicalIdx === q.answerIndex) {
        btn.classList.add('is-correct');
      } else if (selectedCanonical === canonicalIdx && canonicalIdx !== q.answerIndex) {
        btn.classList.add('is-wrong');
      }
      if (state.mode === 'exam' && state.exam.submitted) {
        btn.disabled = true;
      }
    } else if (selectedCanonical === canonicalIdx) {
      btn.classList.add('is-selected');
    }

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = badgeLetters[displayIdx] || String(displayIdx + 1);

    const textSpan = document.createElement('span');
    textSpan.textContent = optText;

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    btn.addEventListener('click', () => handleSelectOption(q.id, canonicalIdx));
    els.optionsList.appendChild(btn);
  });

  // Render explanation
  if (revealFeedback) {
    els.explanationBox.classList.remove('is-hidden', 'is-correct', 'is-wrong');
    const isRight = selectedCanonical === q.answerIndex;
    els.explanationBox.classList.add(isRight ? 'is-correct' : 'is-wrong');
    const keyLabel = getDisplayLabelForCanonical(q, q.answerIndex);
    if (selectedCanonical === undefined) {
      els.explanationVerdict.textContent = `Unanswered · Correct answer: ${keyLabel}`;
    } else {
      els.explanationVerdict.textContent = isRight
        ? `Correct (${keyLabel})`
        : `Incorrect · Correct answer: ${keyLabel}`;
    }
    els.explanationRef.textContent = `Source: ${q.lectureRef}`;
    els.explanationText.textContent = remapExplanationLetters(q.explanation, q);
  } else {
    els.explanationBox.classList.add('is-hidden');
  }

  els.prevBtn.disabled = idx === 0;
  els.nextBtn.disabled = idx === visibleQuestions.length - 1;
}

function renderSidebar(visibleQuestions) {
  const answers = getActiveAnswers();
  const currentId = getCurrentQuestionId();
  const revealFeedback = state.mode === 'practice' || state.exam.submitted;

  els.gridCount.textContent = `${visibleQuestions.length} items`;
  els.omrGrid.innerHTML = '';

  visibleQuestions.forEach((q, idx) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'omr-cell';
    cell.textContent = String(idx + 1);
    cell.title = `Q${idx + 1} (#${q.id}, ${getQuestionType(q).toUpperCase()}): ${q.subtopic}`;

    const ans = answers[q.id];
    if (q.id === currentId) cell.classList.add('is-current');
    if (state.flaggedIds.includes(q.id)) cell.classList.add('is-flagged');

    if (ans !== undefined) {
      if (revealFeedback) {
        cell.classList.add(ans === q.answerIndex ? 'is-correct' : 'is-wrong');
      } else {
        cell.classList.add('is-answered');
      }
    }

    cell.addEventListener('click', () => {
      setCurrentQuestionId(q.id);
      saveState();
      render();
    });
    els.omrGrid.appendChild(cell);
  });

  // Topic Mastery
  const pool = state.mode === 'exam' ? getExamQuestions() : QUESTIONS;
  const totalAnswered = pool.filter((q) => answers[q.id] !== undefined).length;
  const totalCorrect = pool.filter((q) => answers[q.id] === q.answerIndex).length;
  const accuracyPct = totalAnswered > 0 && revealFeedback
    ? Math.round((totalCorrect / totalAnswered) * 100)
    : 0;
  els.overallAccuracy.textContent = revealFeedback
    ? `${accuracyPct}% accuracy`
    : `${totalAnswered}/${pool.length} done`;

  els.masteryList.innerHTML = '';
  TOPICS.filter((t) => t.id !== 'all').forEach((t) => {
    const topicQs = pool.filter((q) => q.topic === t.id);
    if (topicQs.length === 0) return;
    const answered = topicQs.filter((q) => answers[q.id] !== undefined).length;
    const correct = topicQs.filter((q) => answers[q.id] === q.answerIndex).length;
    const pct = revealFeedback
      ? Math.round((correct / topicQs.length) * 100)
      : Math.round((answered / topicQs.length) * 100);

    const row = document.createElement('div');
    row.className = 'mastery-row';
    row.innerHTML = `
      <div class="mastery-top">
        <span>${t.shortLabel}</span>
        <span class="mastery-score">${revealFeedback ? `${correct}/${topicQs.length}` : `${answered}/${topicQs.length}`}</span>
      </div>
      <div class="mastery-track">
        <div class="mastery-fill" style="width: ${pct}%"></div>
      </div>
    `;
    els.masteryList.appendChild(row);
  });
}

function renderExamChrome() {
  const examQs = getExamQuestions();
  const answeredCount = examQs.filter((q) => state.exam.answers[q.id] !== undefined).length;
  els.examTimer.textContent = formatTimer(state.exam.remainingSeconds);
  els.examProgressText.textContent = `${answeredCount} of ${examQs.length} answered`;

  els.submitExamBtn.classList.toggle('is-hidden', state.exam.submitted);
  els.restartExamBtn.classList.toggle('is-hidden', !state.exam.submitted);

  if (state.mode === 'exam' && state.exam.submitted) {
    const correct = examQs.filter((q) => state.exam.answers[q.id] === q.answerIndex).length;
    const pct = examQs.length ? Math.round((correct / examQs.length) * 100) : 0;
    els.examSummary.classList.remove('is-hidden');
    els.examSummary.innerHTML = `
      <div>
        <div class="exam-summary-score">Score: ${correct} / ${examQs.length} (${pct}%)</div>
        <div class="exam-summary-detail">Review every question below using the OMR grid. Missed questions are highlighted in red.</div>
      </div>
    `;
  } else {
    els.examSummary.classList.add('is-hidden');
  }
}

function renderAnalytics() {
  els.analyticsTbody.innerHTML = '';

  QUESTIONS.forEach((q) => {
    const qType = getQuestionType(q);
    const stat = state.optionStats[q.id];
    const counts = stat ? stat.counts : Array(q.options.length).fill(0);
    const total = counts.reduce((a, b) => a + b, 0);
    const correct = counts[q.answerIndex] || 0;
    const wrongTotal = total - correct;
    const accText = total > 0 ? `${Math.round((correct / total) * 100)}%` : '-';

    const labels = qType === 'tf' ? TF_LETTERS : LETTERS;
    let hasDead = false;
    const pickSpans = counts.map((c, idx) => {
      const isKey = idx === q.answerIndex;
      const isDead = !isKey && wrongTotal >= 5 && c / wrongTotal < 0.05;
      if (isDead) hasDead = true;
      const pct = total > 0 ? Math.round((c / total) * 100) : 0;
      const cls = isKey ? 'is-key' : isDead ? 'is-dead' : '';
      return `<span class="pick-cell ${cls}">${labels[idx]}: ${c} (${pct}%)</span>`;
    }).join('');

    let statusHtml = '<span class="status-none">No data</span>';
    if (total > 0) {
      statusHtml = hasDead
        ? '<span class="status-dead">Dead distractor (&lt;5% wrong)</span>'
        : '<span class="status-ok">Active</span>';
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${q.id}</td>
      <td>${topicById.get(q.topic)?.shortLabel || q.topic}</td>
      <td>${TIER_LABELS[normalizeTier(q.difficulty)]}</td>
      <td>${qType.toUpperCase()}</td>
      <td>${total}</td>
      <td>${accText}</td>
      <td><div class="pick-list">${pickSpans}</div></td>
      <td>${statusHtml}</td>
    `;
    els.analyticsTbody.appendChild(tr);
  });
}

function renderLectures() {
  const activeIdx = Math.max(
    0,
    LECTURE_SUMMARIES.findIndex((l) => l.id === state.activeLectureId)
  );
  const lec = LECTURE_SUMMARIES[activeIdx];
  state.activeLectureId = lec.id;

  els.lectureList.innerHTML = '';
  LECTURE_SUMMARIES.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `lecture-nav-btn ${item.id === lec.id ? 'is-active' : ''}`;
    btn.innerHTML = `
      <span class="lecture-nav-code">${item.code}</span>
      <span class="lecture-nav-title">${item.title}</span>
    `;
    btn.addEventListener('click', () => {
      state.activeLectureId = item.id;
      saveState();
      renderLectures();
    });
    els.lectureList.appendChild(btn);
  });

  const topicLabel = topicById.get(lec.topicId)?.shortLabel || 'Topic';
  const sectionsHtml = lec.sections.map((sec) => {
    const bulletsHtml = sec.bullets.map((b) => `<li>${b}</li>`).join('');
    let tableHtml = '';
    if (sec.table) {
      const ths = sec.table.headers.map((h) => `<th scope="col">${h}</th>`).join('');
      const trs = sec.table.rows
        .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
        .join('');
      tableHtml = `
        <div class="data-table-wrap">
          <table class="spss-table">
            <caption>${sec.table.caption}</caption>
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }
    return `
      <section class="lecture-section">
        <div class="lecture-section-head">
          <h3 class="lecture-section-title">${sec.heading}</h3>
          <span class="lecture-slide-ref">${sec.slideRange}</span>
        </div>
        <ul class="lecture-bullets">${bulletsHtml}</ul>
        ${tableHtml}
      </section>
    `;
  }).join('');

  const trapsHtml = lec.examTraps.map((t) => `<li>${t}</li>`).join('');

  els.lectureDetail.innerHTML = `
    <header class="lecture-head">
      <div>
        <div class="lecture-kicker">${lec.code} · ${lec.lecturer}</div>
        <h2 class="lecture-title">${lec.title}</h2>
        <div class="lecture-meta-line">Exam scope: ${lec.examScope}</div>
      </div>
      <button type="button" class="primary-btn" id="practice-lecture-topic-btn">
        Practice ${topicLabel} questions
      </button>
    </header>
    <p class="lecture-takeaway">${lec.keyTakeaway}</p>
    ${sectionsHtml}
    <div class="lecture-traps">
      <h3 class="lecture-traps-title">High-yield exam traps</h3>
      <ul>${trapsHtml}</ul>
    </div>
    <footer class="lecture-footer">
      <button type="button" class="secondary-btn" id="prev-lecture-btn" ${activeIdx === 0 ? 'disabled' : ''}>
        Previous lecture
      </button>
      <button type="button" class="secondary-btn" id="next-lecture-btn" ${activeIdx === LECTURE_SUMMARIES.length - 1 ? 'disabled' : ''}>
        Next lecture
      </button>
    </footer>
  `;

  document.getElementById('practice-lecture-topic-btn')?.addEventListener('click', () => {
    state.mode = 'practice';
    state.topicFilter = lec.topicId;
    state.statusFilter = 'all';
    state.tierFilter = 'all';
    state.formatFilter = 'all';
    saveState();
    syncTimer();
    render();
  });

  document.getElementById('prev-lecture-btn')?.addEventListener('click', () => {
    if (activeIdx > 0) {
      state.activeLectureId = LECTURE_SUMMARIES[activeIdx - 1].id;
      saveState();
      renderLectures();
    }
  });

  document.getElementById('next-lecture-btn')?.addEventListener('click', () => {
    if (activeIdx < LECTURE_SUMMARIES.length - 1) {
      state.activeLectureId = LECTURE_SUMMARIES[activeIdx + 1].id;
      saveState();
      renderLectures();
    }
  });
}

function renderFlashcardSelects() {
  els.fcTopicSelect.innerHTML = '';
  for (const t of TOPICS) {
    const count = t.id === 'all'
      ? FLASHCARDS.length
      : FLASHCARDS.filter((c) => c.topic === t.id).length;
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = `${t.label} (${count})`;
    if (t.id === state.flashcards.topicFilter) opt.selected = true;
    els.fcTopicSelect.appendChild(opt);
  }

  els.fcCategorySelect.innerHTML = '';
  for (const cat of FLASHCARD_CATEGORIES) {
    const count = cat.id === 'all'
      ? FLASHCARDS.length
      : FLASHCARDS.filter((c) => c.category === cat.id).length;
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = `${cat.label} (${count})`;
    if (cat.id === state.flashcards.categoryFilter) opt.selected = true;
    els.fcCategorySelect.appendChild(opt);
  }
}

function getVisibleFlashcards() {
  const fc = state.flashcards;
  const query = (fc.searchQuery || '').trim().toLowerCase();
  const ordered = fc.order.map((id) => flashcardById.get(id)).filter(Boolean);

  return ordered.filter((card) => {
    if (fc.topicFilter !== 'all' && card.topic !== fc.topicFilter) return false;
    if (fc.categoryFilter !== 'all' && card.category !== fc.categoryFilter) return false;

    const status = fc.statusById[card.id]; // 'known' | 'review' | undefined
    if (fc.statusFilter === 'known' && status !== 'known') return false;
    if (fc.statusFilter === 'review' && status !== 'review') return false;
    if (fc.statusFilter === 'queue' && status === 'known') return false;

    if (query) {
      const hay = `${card.id} ${card.lectureRef} ${card.front} ${card.back} ${card.caveat}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

function buildFlashcardPromptNode(targetEl, card) {
  targetEl.textContent = '';
  const raw = card.front;
  if (raw.startsWith('FACE-PLANT TRAP:')) {
    const prefix = document.createElement('span');
    prefix.className = 'fc-trap-prefix';
    prefix.textContent = 'Trap: ';
    const rest = document.createTextNode(raw.replace(/^FACE-PLANT TRAP:\s*/, ''));
    targetEl.appendChild(prefix);
    targetEl.appendChild(rest);
  } else {
    targetEl.textContent = raw;
  }
}

function buildFlashcardBackLines(container, text) {
  container.textContent = '';
  const lines = String(text || '').split('\n').filter((line) => line.trim().length > 0);
  for (const line of lines) {
    const p = document.createElement('p');
    p.className = 'fc-back-line';
    p.textContent = line;
    container.appendChild(p);
  }
}

function renderFlashcards() {
  const fc = state.flashcards;
  els.fcTopicSelect.value = fc.topicFilter;
  els.fcCategorySelect.value = fc.categoryFilter;
  els.fcStatusSelect.value = fc.statusFilter;
  if (els.fcSearchInput.value !== fc.searchQuery) {
    els.fcSearchInput.value = fc.searchQuery;
  }

  els.fcViewBtns.forEach((btn) => {
    const active = btn.dataset.fcView === fc.view;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const knownTotal = FLASHCARDS.filter((c) => fc.statusById[c.id] === 'known').length;
  const reviewTotal = FLASHCARDS.filter((c) => fc.statusById[c.id] === 'review').length;
  const unseenTotal = FLASHCARDS.length - knownTotal - reviewTotal;
  els.fcProgressStats.textContent = `Got it: ${knownTotal} · Need review: ${reviewTotal} · Unseen: ${unseenTotal}`;

  const visible = getVisibleFlashcards();
  els.fcShowingCount.textContent = `Showing ${visible.length} of ${FLASHCARDS.length} cards`;

  if (visible.length === 0) {
    els.fcEmptyState.classList.remove('is-hidden');
    els.fcDeckStage.classList.add('is-hidden');
    els.fcGridStage.classList.add('is-hidden');
    return;
  }

  els.fcEmptyState.classList.add('is-hidden');

  let idx = visible.findIndex((c) => c.id === fc.currentCardId);
  if (idx === -1) {
    idx = 0;
    fc.currentCardId = visible[0].id;
    fc.isFlipped = false;
  }

  if (fc.view === 'grid') {
    els.fcDeckStage.classList.add('is-hidden');
    els.fcGridStage.classList.remove('is-hidden');
    els.fcGridStage.textContent = '';

    visible.forEach((card, cardIdx) => {
      const article = document.createElement('article');
      const isTrap = card.category === 'trap';
      article.className = `fc-browse-card ${isTrap ? 'is-trap-card' : ''}`;

      const status = fc.statusById[card.id];
      const statusLabel = status === 'known' ? 'Got it' : status === 'review' ? 'Need review' : 'Unseen';
      const statusCls = status === 'known' ? 'is-known' : status === 'review' ? 'is-review' : '';

      const meta = document.createElement('div');
      meta.className = 'question-meta';
      const metaLeft = document.createElement('div');
      metaLeft.className = 'question-meta-left';

      const numSpan = document.createElement('span');
      numSpan.className = 'q-number';
      numSpan.textContent = `${card.id} (#${cardIdx + 1})`;

      const dot1 = document.createElement('span');
      dot1.className = 'meta-dot';
      dot1.textContent = '·';

      const topicSpan = document.createElement('span');
      topicSpan.className = 'q-topic';
      topicSpan.textContent = topicById.get(card.topic)?.shortLabel || card.topic;

      const dot2 = document.createElement('span');
      dot2.className = 'meta-dot';
      dot2.textContent = '·';

      const catSpan = document.createElement('span');
      catSpan.className = `fc-cat-label ${isTrap ? 'is-trap' : ''}`;
      catSpan.textContent = fcCategoryById.get(card.category)?.label || card.category;

      const dot3 = document.createElement('span');
      dot3.className = 'meta-dot';
      dot3.textContent = '·';

      const refSpan = document.createElement('span');
      refSpan.className = 'q-ref';
      refSpan.textContent = card.lectureRef;

      metaLeft.append(numSpan, dot1, topicSpan, dot2, catSpan, dot3, refSpan);

      const statSpan = document.createElement('span');
      statSpan.className = `fc-status-text ${statusCls}`;
      statSpan.textContent = statusLabel;
      meta.append(metaLeft, statSpan);

      const h3 = document.createElement('h3');
      h3.className = 'fc-browse-prompt';
      buildFlashcardPromptNode(h3, card);

      const backDiv = document.createElement('div');
      backDiv.className = 'fc-browse-back';
      buildFlashcardBackLines(backDiv, card.back);

      const caveatDiv = document.createElement('div');
      caveatDiv.className = 'fc-caveat-bar';
      const caveatLead = document.createElement('strong');
      caveatLead.className = 'fc-caveat-lead';
      caveatLead.textContent = 'Watch-out caveat:';
      const caveatBody = document.createElement('span');
      caveatBody.textContent = ` ${card.caveat}`;
      caveatDiv.append(caveatLead, caveatBody);

      const actions = document.createElement('div');
      actions.className = 'fc-browse-actions';

      const revBtn = document.createElement('button');
      revBtn.type = 'button';
      revBtn.className = `fc-rate-btn fc-rate-review ${status === 'review' ? 'is-selected' : ''}`;
      revBtn.textContent = 'Need review';
      revBtn.addEventListener('click', () => markFlashcardStatus(card.id, 'review', false));

      const knBtn = document.createElement('button');
      knBtn.type = 'button';
      knBtn.className = `fc-rate-btn fc-rate-known ${status === 'known' ? 'is-selected' : ''}`;
      knBtn.textContent = 'Got it';
      knBtn.addEventListener('click', () => markFlashcardStatus(card.id, 'known', false));

      actions.append(revBtn, knBtn);
      article.append(meta, h3, backDiv, caveatDiv, actions);
      els.fcGridStage.appendChild(article);
    });
    return;
  }

  // Deck Flip View
  els.fcGridStage.classList.add('is-hidden');
  els.fcDeckStage.classList.remove('is-hidden');

  const card = visible[idx];
  const isTrap = card.category === 'trap';
  els.fcDeckStage.classList.toggle('is-trap-card', isTrap);

  els.fcPosition.textContent = `Card ${idx + 1} of ${visible.length} · ${card.id}`;
  els.fcTopic.textContent = topicById.get(card.topic)?.label || card.topic;
  els.fcCategory.textContent = fcCategoryById.get(card.category)?.label || card.category;
  els.fcCategory.classList.toggle('is-trap', isTrap);
  els.fcRef.textContent = card.lectureRef;

  const status = fc.statusById[card.id];
  els.fcStatusText.classList.remove('is-known', 'is-review');
  if (status === 'known') {
    els.fcStatusText.textContent = 'Got it';
    els.fcStatusText.classList.add('is-known');
  } else if (status === 'review') {
    els.fcStatusText.textContent = 'Need review';
    els.fcStatusText.classList.add('is-review');
  } else {
    els.fcStatusText.textContent = 'Unseen';
  }

  buildFlashcardPromptNode(els.fcPrompt, card);
  buildFlashcardBackLines(els.fcBackBody, card.back);
  els.fcCaveatText.textContent = card.caveat;

  els.fcFlipZone.setAttribute('aria-expanded', String(fc.isFlipped));
  els.fcRevealCue.classList.toggle('is-hidden', fc.isFlipped);
  els.fcAnswerPanel.classList.toggle('is-hidden', !fc.isFlipped);
  els.fcFlipBtn.textContent = fc.isFlipped ? 'Hide answer' : 'Show answer';

  els.fcReviewBtn.classList.toggle('is-selected', status === 'review');
  els.fcKnownBtn.classList.toggle('is-selected', status === 'known');

  els.fcPrevBtn.disabled = idx === 0;
  els.fcNextBtn.disabled = idx === visible.length - 1;
}

function render() {
  els.modeTabs.forEach((tab) => {
    const active = tab.dataset.mode === state.mode;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  const isRef = state.mode === 'reference';
  const isAnalytics = state.mode === 'analytics';
  const isLectures = state.mode === 'lectures';
  const isFlashcards = state.mode === 'flashcards';
  const isQuiz = !isRef && !isAnalytics && !isLectures && !isFlashcards;

  els.quizView.classList.toggle('is-hidden', !isQuiz);
  els.flashcardsView.classList.toggle('is-hidden', !isFlashcards);
  els.lecturesView.classList.toggle('is-hidden', !isLectures);
  els.analyticsView.classList.toggle('is-hidden', !isAnalytics);
  els.referenceView.classList.toggle('is-hidden', !isRef);

  renderHeaderStat();

  if (isRef) return;
  if (isFlashcards) {
    renderFlashcards();
    return;
  }
  if (isLectures) {
    renderLectures();
    return;
  }
  if (isAnalytics) {
    renderAnalytics();
    return;
  }

  const isExam = state.mode === 'exam';
  els.practiceToolbar.classList.toggle('is-hidden', isExam);
  els.examToolbar.classList.toggle('is-hidden', !isExam);

  if (isExam) {
    renderExamChrome();
  } else {
    els.examSummary.classList.add('is-hidden');
    els.topicSelect.value = state.topicFilter;
    els.tierSelect.value = state.tierFilter;
    els.formatSelect.value = state.formatFilter;
    els.statusSelect.value = state.statusFilter;
  }

  const visibleQuestions = getVisibleQuestions();
  renderQuestion(visibleQuestions);
  renderSidebar(visibleQuestions);
}

// =========================================================================
// Event Handlers
// =========================================================================
function handleSelectOption(qId, canonicalOptIdx) {
  const q = questionById.get(qId);
  if (!q) return;

  if (state.mode === 'exam') {
    if (state.exam.submitted) return;
    state.exam.answers[qId] = canonicalOptIdx;
  } else {
    // Only record first attempt per question in practice stats unless cleared
    if (state.practiceAnswers[qId] === undefined) {
      recordOptionPick(q, canonicalOptIdx);
    }
    state.practiceAnswers[qId] = canonicalOptIdx;
  }
  saveState();
  render();
}

els.modeTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.mode = tab.dataset.mode;
    saveState();
    syncTimer();
    render();
  });
});

els.topicSelect.addEventListener('change', (e) => {
  state.topicFilter = e.target.value;
  saveState();
  render();
});

els.tierSelect.addEventListener('change', (e) => {
  state.tierFilter = e.target.value;
  saveState();
  render();
});

els.formatSelect.addEventListener('change', (e) => {
  state.formatFilter = e.target.value;
  saveState();
  render();
});

els.statusSelect.addEventListener('change', (e) => {
  state.statusFilter = e.target.value;
  saveState();
  render();
});

els.shuffleBtn.addEventListener('click', () => {
  // Shuffle while keeping every 5-question case block contiguous
  const blocks = [];
  const seenCases = new Set();
  for (const id of state.order) {
    const q = questionById.get(id);
    if (!q) continue;
    if (q.caseId) {
      if (seenCases.has(q.caseId)) continue;
      seenCases.add(q.caseId);
      const caseIds = QUESTIONS.filter((item) => item.caseId === q.caseId).map((item) => item.id);
      blocks.push(caseIds);
    } else {
      blocks.push([id]);
    }
  }
  for (let i = blocks.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
  }
  const arr = blocks.flat();
  state.order = arr;
  state.currentQuestionId = arr[0];
  state.sessionSeed = String(Date.now());
  state.optionPermutations = createOptionPermutations(state.sessionSeed);
  saveState();
  render();
});

els.clearFiltersBtn.addEventListener('click', () => {
  state.topicFilter = 'all';
  state.tierFilter = 'all';
  state.formatFilter = 'all';
  state.statusFilter = 'all';
  saveState();
  render();
});

els.flagBtn.addEventListener('click', () => {
  const id = getCurrentQuestionId();
  const idx = state.flaggedIds.indexOf(id);
  if (idx === -1) {
    state.flaggedIds.push(id);
  } else {
    state.flaggedIds.splice(idx, 1);
  }
  saveState();
  render();
});

function navigateStep(delta) {
  const visible = getVisibleQuestions();
  if (visible.length === 0) return;
  const currentId = getCurrentQuestionId();
  const idx = visible.findIndex((q) => q.id === currentId);
  const nextIdx = Math.min(visible.length - 1, Math.max(0, idx + delta));
  setCurrentQuestionId(visible[nextIdx].id);
  saveState();
  render();
}

els.prevBtn.addEventListener('click', () => navigateStep(-1));
els.nextBtn.addEventListener('click', () => navigateStep(1));

els.submitExamBtn.addEventListener('click', () => {
  const examQs = getExamQuestions();
  const unanswered = examQs.filter((q) => state.exam.answers[q.id] === undefined).length;
  if (unanswered > 0) {
    const ok = window.confirm(`You still have ${unanswered} unanswered questions. Submit mock exam now?`);
    if (!ok) return;
  }
  submitMockExam();
});

els.restartExamBtn.addEventListener('click', () => {
  const ids = buildMockExamIds();
  state.sessionSeed = String(Date.now());
  state.optionPermutations = createOptionPermutations(state.sessionSeed);
  state.exam = {
    answers: {},
    submitted: false,
    remainingSeconds: EXAM_DURATION_SECONDS,
    currentQuestionId: ids[0] ?? QUESTIONS[0].id,
    questionIds: ids
  };
  saveState();
  syncTimer();
  render();
});

els.resetBtn.addEventListener('click', () => {
  const ok = window.confirm('Reset practice progress, flags, and mock exam answers? (Pick analytics and flashcard marks are kept unless cleared in their own tabs.)');
  if (!ok) return;
  const preservedStats = state.optionStats;
  const preservedFlashcards = state.flashcards;
  state = defaultState();
  state.optionStats = preservedStats;
  state.flashcards = preservedFlashcards;
  saveState();
  syncTimer();
  renderTopicSelect();
  renderFlashcardSelects();
  render();
});

// =========================================================================
// Flashcards Event Handlers
// =========================================================================
function toggleFlashcardFlip() {
  state.flashcards.isFlipped = !state.flashcards.isFlipped;
  saveState();
  render();
}

function navigateFlashcard(delta) {
  const visible = getVisibleFlashcards();
  if (visible.length === 0) return;
  const idx = visible.findIndex((c) => c.id === state.flashcards.currentCardId);
  const nextIdx = Math.min(visible.length - 1, Math.max(0, idx + delta));
  if (visible[nextIdx].id !== state.flashcards.currentCardId) {
    state.flashcards.currentCardId = visible[nextIdx].id;
    state.flashcards.isFlipped = false;
    saveState();
    render();
  }
}

function markFlashcardStatus(cardId, nextStatus, autoAdvance = true) {
  const fc = state.flashcards;
  const visibleBefore = getVisibleFlashcards();
  const prevIdx = visibleBefore.findIndex((c) => c.id === cardId);

  if (!autoAdvance && fc.statusById[cardId] === nextStatus) {
    delete fc.statusById[cardId];
  } else {
    fc.statusById[cardId] = nextStatus;
  }

  if (autoAdvance) {
    const visibleAfter = getVisibleFlashcards();
    if (visibleAfter.length > 0) {
      const stillThereIdx = visibleAfter.findIndex((c) => c.id === cardId);
      if (stillThereIdx !== -1) {
        const targetIdx = Math.min(visibleAfter.length - 1, stillThereIdx + 1);
        fc.currentCardId = visibleAfter[targetIdx].id;
      } else {
        const fallbackIdx = Math.min(visibleAfter.length - 1, Math.max(0, prevIdx));
        fc.currentCardId = visibleAfter[fallbackIdx].id;
      }
      fc.isFlipped = false;
    }
  }

  saveState();
  render();
}

els.fcTopicSelect.addEventListener('change', (e) => {
  state.flashcards.topicFilter = e.target.value;
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcCategorySelect.addEventListener('change', (e) => {
  state.flashcards.categoryFilter = e.target.value;
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcStatusSelect.addEventListener('change', (e) => {
  state.flashcards.statusFilter = e.target.value;
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcSearchInput.addEventListener('input', (e) => {
  state.flashcards.searchQuery = e.target.value;
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcViewBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.flashcards.view = btn.dataset.fcView;
    saveState();
    render();
  });
});

els.fcShuffleBtn.addEventListener('click', () => {
  const arr = [...state.flashcards.order];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  state.flashcards.order = arr;
  const visible = getVisibleFlashcards();
  if (visible.length > 0) {
    state.flashcards.currentCardId = visible[0].id;
  }
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcResetBtn.addEventListener('click', () => {
  const ok = window.confirm('Clear all Got it / Need review marks on flashcards? (Quiz and mock exam progress will stay untouched.)');
  if (!ok) return;
  state.flashcards.statusById = {};
  state.flashcards.order = FLASHCARDS.map((c) => c.id);
  state.flashcards.currentCardId = FLASHCARDS[0]?.id ?? 'FC01';
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcClearFiltersBtn.addEventListener('click', () => {
  state.flashcards.topicFilter = 'all';
  state.flashcards.categoryFilter = 'all';
  state.flashcards.statusFilter = 'all';
  state.flashcards.searchQuery = '';
  state.flashcards.isFlipped = false;
  saveState();
  render();
});

els.fcFlipZone.addEventListener('click', () => {
  toggleFlashcardFlip();
});

els.fcFlipZone.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    e.stopPropagation();
    toggleFlashcardFlip();
  }
});

els.fcFlipBtn.addEventListener('click', () => toggleFlashcardFlip());
els.fcPrevBtn.addEventListener('click', () => navigateFlashcard(-1));
els.fcNextBtn.addEventListener('click', () => navigateFlashcard(1));
els.fcReviewBtn.addEventListener('click', () => {
  markFlashcardStatus(state.flashcards.currentCardId, 'review', true);
});
els.fcKnownBtn.addEventListener('click', () => {
  markFlashcardStatus(state.flashcards.currentCardId, 'known', true);
});

els.exportStatsBtn.addEventListener('click', () => {
  const payload = JSON.stringify(state.optionStats, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'envm7015-distractor-stats.json';
  a.click();
  URL.revokeObjectURL(url);
});

els.clearStatsBtn.addEventListener('click', () => {
  const ok = window.confirm('Clear all recorded per-option pick statistics?');
  if (!ok) return;
  state.optionStats = {};
  saveState();
  render();
});

function toggleMobileSidebar() {
  const isOpen = els.sidebar.classList.toggle('is-open');
  els.mobileGridBtn.setAttribute('aria-expanded', String(isOpen));
  els.mobileGridBtnExam.setAttribute('aria-expanded', String(isOpen));
}

els.mobileGridBtn.addEventListener('click', toggleMobileSidebar);
els.mobileGridBtnExam.addEventListener('click', toggleMobileSidebar);

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

  if (state.mode === 'flashcards') {
    if (state.flashcards.view !== 'deck') return;
    const visibleCards = getVisibleFlashcards();
    if (visibleCards.length === 0) return;
    const key = e.key.toLowerCase();
    if (key === ' ') {
      e.preventDefault();
      toggleFlashcardFlip();
    } else if (key === 'arrowleft') {
      e.preventDefault();
      navigateFlashcard(-1);
    } else if (key === 'arrowright') {
      e.preventDefault();
      navigateFlashcard(1);
    } else if (key === '1' || key === 'r') {
      e.preventDefault();
      markFlashcardStatus(state.flashcards.currentCardId, 'review', true);
    } else if (key === '2' || key === 'g') {
      e.preventDefault();
      markFlashcardStatus(state.flashcards.currentCardId, 'known', true);
    }
    return;
  }

  if (state.mode === 'reference' || state.mode === 'analytics' || state.mode === 'lectures') return;

  const key = e.key.toLowerCase();
  const visible = getVisibleQuestions();
  if (visible.length === 0) return;

  if (key === 'arrowleft') {
    e.preventDefault();
    navigateStep(-1);
    return;
  }
  if (key === 'arrowright') {
    e.preventDefault();
    navigateStep(1);
    return;
  }
  if (key === 'f' && getQuestionType(questionById.get(getCurrentQuestionId())) !== 'tf') {
    e.preventDefault();
    els.flagBtn.click();
    return;
  }

  const q = questionById.get(getCurrentQuestionId());
  if (!q) return;
  const qType = getQuestionType(q);
  const perm = getDisplayPermutation(q);

  if (qType === 'tf') {
    if (key === 't' || key === '1') {
      handleSelectOption(q.id, perm[0]);
    } else if (key === 'f' || key === '2') {
      handleSelectOption(q.id, perm[1]);
    }
  } else if (['a', 'b', 'c', 'd', '1', '2', '3', '4'].includes(key)) {
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    const displayIdx = map[key];
    if (displayIdx < perm.length) {
      handleSelectOption(q.id, perm[displayIdx]);
    }
  }
});

// =========================================================================
// Boot
// =========================================================================
renderTopicSelect();
renderFlashcardSelects();
renderLogistics();
syncTimer();
render();
