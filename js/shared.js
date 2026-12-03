import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';

export const STORAGE_KEY = 'physica_vii_cambridge_state_v2';
const LEGACY_KEY = 'physica_vii_cambridge_state_v1';

export const store = {
  checkedObjectives: {}, // { 'measurement-0': true }
  completedSections: {}, // { 'ch1-s1': true }
  inlineChecks: {},      // { 'ch1-q1': true }
  quizAnswers: {},       // { 'q1-c1': { selected: 2, correct: true } }
  osnAnswers: {},        // { 'osn-k1': { selected: 2, correct: true } }
  theme: 'light',
  fontScale: 1
};

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.checkedObjectives) store.checkedObjectives = saved.checkedObjectives;
    if (saved.completedSections) store.completedSections = saved.completedSections;
    if (saved.inlineChecks) store.inlineChecks = saved.inlineChecks;
    if (saved.quizAnswers) store.quizAnswers = saved.quizAnswers;
    if (saved.osnAnswers) store.osnAnswers = saved.osnAnswers;
    if (saved.theme === 'dark' || saved.theme === 'light') store.theme = saved.theme;
    if (typeof saved.fontScale === 'number' && saved.fontScale >= 0.9 && saved.fontScale <= 1.25) {
      store.fontScale = saved.fontScale;
    }
  } catch (_) {}
}

export function saveStore() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        checkedObjectives: store.checkedObjectives,
        completedSections: store.completedSections,
        inlineChecks: store.inlineChecks,
        quizAnswers: store.quizAnswers,
        osnAnswers: store.osnAnswers,
        theme: store.theme,
        fontScale: store.fontScale
      })
    );
  } catch (_) {}
}

export function applyTheme() {
  document.documentElement.setAttribute('data-theme', store.theme);
}

export function computeMastery() {
  const totalObjectives = CURRICULUM_UNITS.reduce((sum, u) => sum + u.objectives.length, 0);
  const doneObjectives = Object.values(store.checkedObjectives).filter(Boolean).length;

  const totalQuestions = TIERED_QUIZZES.length;
  const correctQuestions = Object.values(store.quizAnswers).filter((a) => a.correct).length;
  const attemptedQuestions = Object.keys(store.quizAnswers).length;

  const objRatio = totalObjectives ? doneObjectives / totalObjectives : 0;
  const quizRatio = totalQuestions ? correctQuestions / totalQuestions : 0;
  const overallPct = Math.round((objRatio * 0.45 + quizRatio * 0.55) * 100);

  let rank = 'Junior Apprentice';
  if (overallPct >= 85) rank = 'Royal Society Laureate';
  else if (overallPct >= 60) rank = 'Cambridge Physics Fellow';
  else if (overallPct >= 30) rank = 'Natural Philosopher';

  return {
    totalObjectives,
    doneObjectives,
    totalQuestions,
    correctQuestions,
    attemptedQuestions,
    overallPct,
    rank
  };
}

export function updateHeaderMastery() {
  const m = computeMastery();
  const el = document.getElementById('headerMasteryText');
  if (el) el.textContent = `${m.overallPct}% Dikuasai`;
}

export function initSharedChrome({ onProgressReset } = {}) {
  loadStore();
  applyTheme();
  updateHeaderMastery();

  // Theme toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      store.theme = store.theme === 'light' ? 'dark' : 'light';
      applyTheme();
      saveStore();
    });
  }

  // Mobile nav drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll progress bar
  const bar = document.getElementById('scrollProgress');
  if (bar) {
    window.addEventListener(
      'scroll',
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  // Progress Modal
  const modal = document.getElementById('progressModal');
  const openBtn = document.getElementById('openProgressBtn');
  const closeBtn = document.getElementById('closeProgressModal');
  const okBtn = document.getElementById('closeProgressOkBtn');
  const resetBtn = document.getElementById('resetAllProgressBtn');

  function renderModalBody() {
    const body = document.getElementById('progressModalBody');
    if (!body) return;
    const m = computeMastery();
    const unitRows = CURRICULUM_UNITS.map((u) => {
      const doneObj = u.objectives.filter((_, i) => store.checkedObjectives[`${u.id}-${i}`]).length;
      const unitQs = TIERED_QUIZZES.filter((q) => q.unitId === u.id);
      const unitCorrect = unitQs.filter((q) => store.quizAnswers[q.id]?.correct).length;
      const pct = Math.round(((doneObj / u.objectives.length) * 0.5 + (unitCorrect / unitQs.length) * 0.5) * 100);
      return `
        <div class="pb-row">
          <div class="pb-head">
            <span><strong>${u.number}</strong> · ${u.shortTitle}</span>
            <span style="font-family:var(--font-mono);color:var(--accent-gold)">${pct}%</span>
          </div>
          <div class="pb-bar"><div class="pb-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="scholar-banner">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.66rem;letter-spacing:0.14em;color:#D4AE66;text-transform:uppercase">Peringkat Akademik</div>
          <div class="scholar-rank-title">${m.rank}</div>
          <div style="font-size:0.8rem;color:rgba(247,244,237,0.75);margin-top:4px">
            ${m.doneObjectives}/${m.totalObjectives} Tujuan Belajar · ${m.correctQuestions}/${m.totalQuestions} Soal Benar
          </div>
        </div>
        <div class="scholar-pct">${m.overallPct}%</div>
      </div>
      <div class="progress-breakdown">${unitRows}</div>
    `;
  }

  if (modal && openBtn) {
    const close = () => { modal.hidden = true; };
    openBtn.addEventListener('click', () => {
      renderModalBody();
      modal.hidden = false;
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (okBtn) okBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        store.checkedObjectives = {};
        store.completedSections = {};
        store.inlineChecks = {};
        store.quizAnswers = {};
        store.osnAnswers = {};
        saveStore();
        updateHeaderMastery();
        renderModalBody();
        if (typeof onProgressReset === 'function') onProgressReset();
      });
    }
  }
}

export const DEEP_PAGES = {
  measurement: 'besaran-dan-satuan.html',
  gravity: 'gaya-dan-gravitasi.html'
};

export function getUnitHref(unitId, prefix = '') {
  if (DEEP_PAGES[unitId]) return `${prefix}materi/${DEEP_PAGES[unitId]}`;
  return `${prefix}materi/bab.html?unit=${unitId}`;
}
