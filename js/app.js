import { CURRICULUM_UNITS } from './data/curriculum.js';
import { CURIOSITY_FACTS } from './data/facts.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import { FORMULA_SHEET, BILINGUAL_GLOSSARY } from './data/glossary.js';
import { mountLab } from './labs.js';

const STORAGE_KEY = 'physica_vii_cambridge_state_v1';

const state = {
  activeUnitId: CURRICULUM_UNITS[0].id,
  factFilter: 'all',
  quizTier: 'all',
  quizUnit: 'all',
  quizIndex: 0,
  showHint: false,
  checkedObjectives: {}, // { 'measurement-0': true }
  quizAnswers: {},       // { 'q1-c1': { selected: 2, correct: true } }
  theme: 'light'
};

let activeLabCleanup = () => {};

/* ==================== PERSISTENCE ==================== */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.checkedObjectives) state.checkedObjectives = saved.checkedObjectives;
    if (saved.quizAnswers) state.quizAnswers = saved.quizAnswers;
    if (saved.theme === 'dark' || saved.theme === 'light') state.theme = saved.theme;
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        checkedObjectives: state.checkedObjectives,
        quizAnswers: state.quizAnswers,
        theme: state.theme
      })
    );
  } catch (_) {}
}

/* ==================== THEME & NAVIGATION ==================== */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function initHeaderControls() {
  const themeBtn = document.getElementById('themeToggleBtn');
  themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    saveState();
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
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

  // Scroll progress bar
  const bar = document.getElementById('scrollProgress');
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

/* ==================== MASTERY METRICS ==================== */
function computeMastery() {
  const totalObjectives = CURRICULUM_UNITS.reduce((sum, u) => sum + u.objectives.length, 0);
  const doneObjectives = Object.values(state.checkedObjectives).filter(Boolean).length;

  const totalQuestions = TIERED_QUIZZES.length;
  const correctQuestions = Object.values(state.quizAnswers).filter((a) => a.correct).length;
  const attemptedQuestions = Object.keys(state.quizAnswers).length;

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

function updateMasteryDisplays() {
  const m = computeMastery();
  document.getElementById('headerMasteryText').textContent = `${m.overallPct}% Dikuasai`;

  // Update active unit badge
  const unit = CURRICULUM_UNITS.find((u) => u.id === state.activeUnitId);
  if (unit) {
    const doneInUnit = unit.objectives.filter((_, idx) => state.checkedObjectives[`${unit.id}-${idx}`]).length;
    document.getElementById('unitMasteryBadge').textContent = `${doneInUnit} / ${unit.objectives.length} Tujuan`;
  }

  // Update mini badges on syllabus cards
  CURRICULUM_UNITS.forEach((u) => {
    const el = document.querySelector(`[data-syllabus-mastery="${u.id}"]`);
    if (el) {
      const d = u.objectives.filter((_, i) => state.checkedObjectives[`${u.id}-${i}`]).length;
      el.textContent = `${d}/${u.objectives.length} Capaian`;
    }
  });
}

/* ==================== SYLLABUS MAP & FOOTER ==================== */
function renderSyllabusGrid() {
  const grid = document.getElementById('syllabusGrid');
  grid.innerHTML = CURRICULUM_UNITS.map(
    (u) => `
      <article class="syllabus-card" data-open-unit="${u.id}" tabindex="0" role="button" aria-label="Buka ${u.title}">
        <div class="syllabus-card-media">
          <img src="${u.image}" alt="Ilustrasi ${u.title}" loading="lazy" />
          <span class="syllabus-code-pill">${u.syllabusCode}</span>
        </div>
        <div class="syllabus-card-body">
          <span class="syllabus-unit-num">${u.number} · ${u.strand}</span>
          <h3>${u.title}</h3>
          <div class="syllabus-en-title">${u.enTitle}</div>
          <p>${u.summary}</p>
          <div class="syllabus-card-footer">
            <span class="syllabus-mastery-mini" data-syllabus-mastery="${u.id}">0/${u.objectives.length} Capaian</span>
            <span class="syllabus-open-link">Pelajari Unit →</span>
          </div>
        </div>
      </article>
    `
  ).join('');

  grid.querySelectorAll('[data-open-unit]').forEach((card) => {
    const open = () => {
      selectUnit(card.dataset.openUnit);
      document.getElementById('studio-belajar').scrollIntoView({ behavior: 'smooth' });
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  // Footer links
  const footerList = document.getElementById('footerUnitLinks');
  footerList.innerHTML = CURRICULUM_UNITS.map(
    (u) => `<li><a href="#studio-belajar" data-footer-unit="${u.id}">${u.number} · ${u.shortTitle}</a></li>`
  ).join('');

  footerList.querySelectorAll('[data-footer-unit]').forEach((a) => {
    a.addEventListener('click', () => selectUnit(a.dataset.footerUnit));
  });
}

/* ==================== STUDY STUDIO & TABS ==================== */
function renderUnitTabs() {
  const tabsEl = document.getElementById('unitTabs');
  tabsEl.innerHTML = CURRICULUM_UNITS.map(
    (u) => `
      <button type="button"
              class="unit-tab ${u.id === state.activeUnitId ? 'active' : ''}"
              role="tab"
              aria-selected="${u.id === state.activeUnitId}"
              data-unit-tab="${u.id}">
        <span class="unit-tab-code">${u.number} · ${u.syllabusCode.split(' ')[0]}</span>
        <span class="unit-tab-title">${u.shortTitle}</span>
      </button>
    `
  ).join('');

  tabsEl.querySelectorAll('[data-unit-tab]').forEach((btn) => {
    btn.addEventListener('click', () => selectUnit(btn.dataset.unitTab));
  });
}

function selectUnit(unitId) {
  state.activeUnitId = unitId;
  renderUnitTabs();
  renderActiveStudio();
  updateMasteryDisplays();
}

function renderActiveStudio() {
  activeLabCleanup();
  activeLabCleanup = () => {};

  const unit = CURRICULUM_UNITS.find((u) => u.id === state.activeUnitId) || CURRICULUM_UNITS[0];
  const shell = document.getElementById('studioContent');

  const objectivesHtml = unit.objectives
    .map((obj, idx) => {
      const key = `${unit.id}-${idx}`;
      const checked = Boolean(state.checkedObjectives[key]);
      return `
        <li class="objective-item ${checked ? 'checked' : ''}">
          <label>
            <input type="checkbox" data-obj-key="${key}" ${checked ? 'checked' : ''} />
            <span>${obj}</span>
          </label>
        </li>
      `;
    })
    .join('');

  const conceptsHtml = unit.concepts
    .map(
      (c) => `
        <article class="concept-card">
          <div class="concept-index">${c.index}</div>
          <h4>${c.title}</h4>
          <p>${c.body}</p>
          <ul class="concept-bullets">
            ${c.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');

  const varsHtml = unit.formula.variables
    .map((v) => `<div><code>${v.symbol}</code> ${v.desc}</div>`)
    .join('');

  const vocabHtml = unit.vocab
    .map((v) => `<span class="vocab-pill"><strong>${v.en}</strong> — ${v.id}</span>`)
    .join('');

  const refTablesHtml = unit.referenceTables?.length
    ? `
      <section class="ref-table-card" aria-label="Tabel Referensi Besaran dan Satuan">
        <div class="ref-table-head">
          <div>
            <span class="section-eyebrow">Cambridge Reference Tables</span>
            <h4 id="activeRefTableTitle">${unit.referenceTables[0].title}</h4>
          </div>
          <div class="ref-table-tabs" role="tablist">
            ${unit.referenceTables
              .map(
                (t, idx) =>
                  `<button type="button" class="lab-chip ${idx === 0 ? 'active' : ''}" data-reftab="${t.id}">${t.label}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="editorial-table-wrap" id="activeRefTableBody"></div>
        <p class="ref-table-note" id="activeRefTableNote"></p>
      </section>
    `
    : '';

  shell.innerHTML = `
    <div class="studio-hero">
      <div>
        <div class="studio-badges">
          <span class="mono-tag">${unit.number}</span>
          <span class="mono-tag">SYLLABUS ${unit.syllabusCode}</span>
        </div>
        <h3>${unit.title}</h3>
        <div class="studio-en-sub">${unit.enTitle}</div>
        <p class="studio-overview">${unit.overview}</p>

        <div class="objectives-box">
          <div class="objectives-title">Cambridge Learning Objectives — Centang Jika Sudah Paham</div>
          <ul class="objectives-list">${objectivesHtml}</ul>
        </div>
      </div>

      <figure class="studio-plate">
        <img src="${unit.image}" alt="Ilustrasi ${unit.title}" />
        <figcaption>
          <span class="caption-index">Plate ${unit.number.replace('Unit ', '')}</span>
          <span>${unit.plateCaption}</span>
        </figcaption>
      </figure>
    </div>

    <div class="studio-body">
      <div class="concept-grid">${conceptsHtml}</div>

      ${refTablesHtml}

      <div class="formula-diagram-row">
        <div class="formula-plaque">
          <div>
            <div class="plaque-kicker">Key Cambridge Equation · ${unit.formula.title}</div>
            <div class="formula-equation">${unit.formula.equation}</div>
            <div class="formula-vars">${varsHtml}</div>
          </div>
          <div class="formula-example">${unit.formula.example}</div>
        </div>

        <div class="diagram-card">
          <div class="diagram-card-header">
            <h4>${unit.diagramTitle}</h4>
            <span class="mono-tag">DIAGRAM</span>
          </div>
          <div class="diagram-stage">${unit.diagramSvg}</div>
        </div>
      </div>

      <!-- Interactive Lab Mount Point -->
      <div id="activeLabMount"></div>

      <div class="editorial-callouts">
        <div class="misconception-card">
          <span class="section-eyebrow">Examiner’s Note · Jebakan Umum Siswa</span>
          <h4>Miskonsepsi vs Konsep Ilmiah Cambridge</h4>
          <div class="misconception-grid">
            <div class="myth-box">
              <span class="box-tag">✗ Miskonsepsi Umum</span>
              <p>${unit.misconception.myth}</p>
            </div>
            <div class="fact-box">
              <span class="box-tag">✓ Konsep Ilmiah</span>
              <p>${unit.misconception.truth}</p>
            </div>
          </div>
        </div>

        <div class="unit-funfact-card">
          <div>
            <span class="mono-tag">Tahukah Kamu?</span>
            <h4>${unit.curiosity.title}</h4>
            <p>${unit.curiosity.body}</p>
          </div>
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:#D4AE66;letter-spacing:0.1em">
            CAMBRIDGE SCIENTIFIC CURIOSITY
          </div>
        </div>
      </div>

      <div>
        <div class="objectives-title" style="margin-bottom:10px">Kosakata Bilingual Kunci (${unit.number})</div>
        <div class="unit-vocab-strip">${vocabHtml}</div>
      </div>

      <div class="studio-footer-cta">
        <div>
          <strong>Siap menguji pemahamanmu pada ${unit.title}?</strong>
          <p style="font-size:0.86rem;color:var(--ink-secondary)">Langsung buka paket soal Core, Extended, dan Challenge khusus unit ini.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="jumpToUnitQuizBtn">
          Latihan Soal ${unit.number} →
        </button>
      </div>
    </div>
  `;

  // Bind reference tables tabs if present
  if (unit.referenceTables?.length) {
    const titleEl = shell.querySelector('#activeRefTableTitle');
    const bodyEl = shell.querySelector('#activeRefTableBody');
    const noteEl = shell.querySelector('#activeRefTableNote');

    const renderRefTable = (tableId) => {
      const tbl = unit.referenceTables.find((t) => t.id === tableId) || unit.referenceTables[0];
      titleEl.textContent = tbl.title;
      noteEl.textContent = tbl.note;
      bodyEl.innerHTML = `
        <table class="editorial-table">
          <thead>
            <tr>${tbl.columns.map((c) => `<th>${c}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${tbl.rows
              .map((row) => `<tr>${row.map((cell, i) => `<td class="${i === 1 || i === 3 ? 'cell-emphasis' : ''}">${cell}</td>`).join('')}</tr>`)
              .join('')}
          </tbody>
        </table>
      `;
    };

    shell.querySelectorAll('[data-reftab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        shell.querySelectorAll('[data-reftab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderRefTable(btn.dataset.reftab);
      });
    });

    renderRefTable(unit.referenceTables[0].id);
  }

  // Bind objectives checkboxes
  shell.querySelectorAll('[data-obj-key]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      const key = e.target.dataset.objKey;
      state.checkedObjectives[key] = e.target.checked;
      e.target.closest('.objective-item').classList.toggle('checked', e.target.checked);
      saveState();
      updateMasteryDisplays();
    });
  });

  // Jump to quiz filtered by this unit
  shell.querySelector('#jumpToUnitQuizBtn').addEventListener('click', () => {
    state.quizUnit = unit.id;
    state.quizTier = 'all';
    state.quizIndex = 0;
    state.showHint = false;
    document.getElementById('quizUnitSelect').value = unit.id;
    updateTierActiveUI();
    renderQuizArena();
    document.getElementById('latihan-soal').scrollIntoView({ behavior: 'smooth' });
  });

  // Mount interactive lab
  const labMount = shell.querySelector('#activeLabMount');
  activeLabCleanup = mountLab(unit.labId, labMount);
}

/* ==================== CABINET OF CURIOSITIES ==================== */
function renderFactsSection() {
  const categories = ['all', ...new Set(CURIOSITY_FACTS.map((f) => f.category))];
  const pillsEl = document.getElementById('factFilterPills');

  pillsEl.innerHTML = categories
    .map(
      (cat) => `
        <button type="button" class="filter-pill ${state.factFilter === cat ? 'active' : ''}" data-fact-cat="${cat}">
          ${cat === 'all' ? 'Semua Topik' : cat}
        </button>
      `
    )
    .join('');

  pillsEl.querySelectorAll('[data-fact-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.factFilter = btn.dataset.factCat;
      renderFactsSection();
    });
  });

  const filtered =
    state.factFilter === 'all'
      ? CURIOSITY_FACTS
      : CURIOSITY_FACTS.filter((f) => f.category === state.factFilter);

  const grid = document.getElementById('factsGrid');
  grid.innerHTML = filtered
    .map(
      (f) => `
        <article class="fact-card">
          <div>
            <div class="fact-top-meta">
              <span class="fact-number">${f.number}</span>
              <span class="mono-tag">${f.category}</span>
            </div>
            <h3>${f.title}</h3>
            <p>${f.body}</p>
          </div>
          <div>
            <div class="fact-highlight-stat">${f.stat}</div>
            <div class="fact-footer" style="margin-top:12px">
              <span>${f.figure}</span>
              <a href="#studio-belajar" data-fact-unit="${f.unitId}" style="color:var(--accent-gold);font-weight:600">Buka Materi →</a>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  grid.querySelectorAll('[data-fact-unit]').forEach((link) => {
    link.addEventListener('click', () => selectUnit(link.dataset.factUnit));
  });
}

/* ==================== TIERED QUIZ ARENA ==================== */
function getFilteredQuestions() {
  return TIERED_QUIZZES.filter((q) => {
    const matchTier = state.quizTier === 'all' || q.tier === state.quizTier;
    const matchUnit = state.quizUnit === 'all' || q.unitId === state.quizUnit;
    return matchTier && matchUnit;
  });
}

function updateTierCounts() {
  const byUnit =
    state.quizUnit === 'all'
      ? TIERED_QUIZZES
      : TIERED_QUIZZES.filter((q) => q.unitId === state.quizUnit);

  document.getElementById('countAll').textContent = `${byUnit.length} Soal`;
  document.getElementById('countCore').textContent = `${byUnit.filter((q) => q.tier === 'core').length} Soal`;
  document.getElementById('countExtended').textContent = `${byUnit.filter((q) => q.tier === 'extended').length} Soal`;
  document.getElementById('countChallenge').textContent = `${byUnit.filter((q) => q.tier === 'challenge').length} Soal`;
}

function updateTierActiveUI() {
  document.querySelectorAll('#tierSelector .tier-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.tier === state.quizTier);
  });
}

function initQuizControls() {
  const unitSelect = document.getElementById('quizUnitSelect');
  CURRICULUM_UNITS.forEach((u) => {
    const opt = document.createElement('option');
    opt.value = u.id;
    opt.textContent = `${u.number} — ${u.shortTitle}`;
    unitSelect.appendChild(opt);
  });

  unitSelect.addEventListener('change', (e) => {
    state.quizUnit = e.target.value;
    state.quizIndex = 0;
    state.showHint = false;
    updateTierCounts();
    renderQuizArena();
  });

  document.querySelectorAll('#tierSelector .tier-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.quizTier = card.dataset.tier;
      state.quizIndex = 0;
      state.showHint = false;
      updateTierActiveUI();
      renderQuizArena();
    });
  });

  document.getElementById('resetQuizBtn').addEventListener('click', () => {
    const currentSet = getFilteredQuestions();
    currentSet.forEach((q) => {
      delete state.quizAnswers[q.id];
    });
    state.quizIndex = 0;
    state.showHint = false;
    saveState();
    updateMasteryDisplays();
    renderQuizArena();
  });

  updateTierCounts();
}

function renderQuizArena() {
  const list = getFilteredQuestions();
  const arena = document.getElementById('quizArena');

  // Update inline score stats for current filtered set
  const answeredInSet = list.filter((q) => state.quizAnswers[q.id]);
  const correctInSet = answeredInSet.filter((q) => state.quizAnswers[q.id].correct);
  const acc = answeredInSet.length ? Math.round((correctInSet.length / answeredInSet.length) * 100) : 0;

  document.getElementById('quizCorrectCount').textContent = correctInSet.length;
  document.getElementById('quizAttemptedCount').textContent = `${answeredInSet.length}/${list.length}`;
  document.getElementById('quizAccuracy').textContent = `${acc}%`;

  if (list.length === 0) {
    arena.innerHTML = `<p style="text-align:center;color:var(--ink-secondary)">Tidak ada soal pada kombinasi filter ini.</p>`;
    return;
  }

  if (state.quizIndex >= list.length) state.quizIndex = 0;
  const q = list[state.quizIndex];
  const record = state.quizAnswers[q.id];
  const letters = ['A', 'B', 'C', 'D'];
  const tierLabels = {
    core: { text: 'Level I · Core', cls: 'tier-core' },
    extended: { text: 'Level II · Extended', cls: 'tier-extended' },
    challenge: { text: 'Level III · Challenge', cls: 'tier-challenge' }
  };
  const tierInfo = tierLabels[q.tier];
  const pct = Math.round(((state.quizIndex + 1) / list.length) * 100);

  const optionsHtml = q.options
    .map((opt, idx) => {
      let cls = 'quiz-option';
      if (record) {
        if (idx === q.answer) cls += ' correct';
        else if (idx === record.selected) cls += ' wrong';
      }
      return `
        <button type="button" class="${cls}" data-opt-idx="${idx}" ${record ? 'disabled' : ''}>
          <span class="option-letter">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `;
    })
    .join('');

  const dotsHtml = list
    .map((item, idx) => {
      const rec = state.quizAnswers[item.id];
      let cls = 'q-dot';
      if (idx === state.quizIndex) cls += ' current';
      if (rec) cls += rec.correct ? ' dot-correct' : ' dot-wrong';
      return `<button type="button" class="${cls}" data-jump-q="${idx}" title="Soal ${idx + 1}">${idx + 1}</button>`;
    })
    .join('');

  arena.innerHTML = `
    <div class="quiz-progress-track">
      <span class="mono-tag">SOAL ${state.quizIndex + 1} / ${list.length}</span>
      <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${pct}%"></div></div>
      <span class="mono-tag">${q.marks}</span>
    </div>

    <div class="quiz-q-meta">
      <span class="tier-badge ${tierInfo.cls}">${tierInfo.text}</span>
      <span class="mono-tag">${q.unitLabel}</span>
      <span class="mono-tag">REF · ${q.syllabusRef}</span>
    </div>

    <div class="quiz-question-text">${q.question}</div>
    ${q.context ? `<div class="quiz-context-box"><strong>Data / Konteks:</strong> ${q.context}</div>` : ''}

    <div class="quiz-options">${optionsHtml}</div>

    ${
      state.showHint && !record
        ? `<div class="hint-box"><strong>Petunjuk (Hint):</strong> ${q.hint}</div>`
        : ''
    }

    ${
      record
        ? `
          <div class="explanation-box ${record.correct ? 'is-correct' : 'is-wrong'}">
            <div class="explanation-title">
              ${record.correct ? '✓ Jawaban Tepat! (Full Marks)' : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`}
            </div>
            <p><strong>Cambridge Mark Scheme:</strong> ${q.explanation}</p>
            <div class="examiner-tip"><strong>Examiner’s Tip:</strong> ${q.examinerTip}</div>
          </div>
        `
        : ''
    }

    <div class="quiz-actions-bar">
      <div>
        ${
          !record
            ? `<button type="button" class="btn btn-outline btn-sm" id="toggleHintBtn">${state.showHint ? 'Sembunyikan Hint' : 'Butuh Petunjuk (Hint)?'}</button>`
            : `<span style="font-size:0.84rem;color:var(--ink-muted)">Jawaban tersimpan di catatan belajarmu.</span>`
        }
      </div>
      <div style="display:flex;gap:10px">
        <button type="button" class="btn btn-ghost btn-sm" id="prevQBtn" ${state.quizIndex === 0 ? 'disabled' : ''}>← Sebelumnya</button>
        <button type="button" class="btn btn-primary btn-sm" id="nextQBtn">${state.quizIndex === list.length - 1 ? 'Kembali ke Soal 1' : 'Soal Berikutnya →'}</button>
      </div>
    </div>

    <div class="quiz-question-dots">${dotsHtml}</div>
  `;

  arena.querySelectorAll('[data-opt-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = parseInt(btn.dataset.optIdx, 10);
      state.quizAnswers[q.id] = {
        selected,
        correct: selected === q.answer
      };
      state.showHint = false;
      saveState();
      updateMasteryDisplays();
      renderQuizArena();
    });
  });

  const hintBtn = arena.querySelector('#toggleHintBtn');
  if (hintBtn) {
    hintBtn.addEventListener('click', () => {
      state.showHint = !state.showHint;
      renderQuizArena();
    });
  }

  arena.querySelector('#prevQBtn').addEventListener('click', () => {
    if (state.quizIndex > 0) {
      state.quizIndex -= 1;
      state.showHint = false;
      renderQuizArena();
    }
  });

  arena.querySelector('#nextQBtn').addEventListener('click', () => {
    state.quizIndex = (state.quizIndex + 1) % list.length;
    state.showHint = false;
    renderQuizArena();
  });

  arena.querySelectorAll('[data-jump-q]').forEach((dot) => {
    dot.addEventListener('click', () => {
      state.quizIndex = parseInt(dot.dataset.jumpQ, 10);
      state.showHint = false;
      renderQuizArena();
    });
  });
}

/* ==================== REFERENCE DESK (FORMULAS & GLOSSARY) ==================== */
function renderReferenceDesk() {
  const fList = document.getElementById('formulaList');
  fList.innerHTML = FORMULA_SHEET.map(
    (f) => `
      <div class="formula-item">
        <div class="formula-item-info">
          <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.1em">${f.unit}</div>
          <h4>${f.title}</h4>
          <p>${f.desc}</p>
        </div>
        <div class="formula-item-eq">${f.equation}</div>
      </div>
    `
  ).join('');

  const searchInput = document.getElementById('glossarySearch');
  function drawGlossary(query = '') {
    const q = query.trim().toLowerCase();
    const items = BILINGUAL_GLOSSARY.filter(
      (g) =>
        g.en.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.def.toLowerCase().includes(q)
    );
    const gList = document.getElementById('glossaryList');
    if (items.length === 0) {
      gList.innerHTML = `<p style="color:var(--ink-muted);font-size:0.88rem;padding:12px">Istilah “${query}” tidak ditemukan.</p>`;
      return;
    }
    gList.innerHTML = items
      .map(
        (g) => `
          <div class="glossary-entry">
            <div class="glossary-head">
              <span class="glossary-en">${g.en}</span>
              <span class="glossary-id">${g.id}</span>
            </div>
            <p class="glossary-def">${g.def}</p>
          </div>
        `
      )
      .join('');
  }

  searchInput.addEventListener('input', (e) => drawGlossary(e.target.value));
  drawGlossary();

  document.getElementById('printRefBtn').addEventListener('click', () => window.print());
}

/* ==================== SCHOLAR PROGRESS MODAL ==================== */
function initProgressModal() {
  const modal = document.getElementById('progressModal');
  const openBtn = document.getElementById('openProgressBtn');
  const closeBtn = document.getElementById('closeProgressModal');
  const okBtn = document.getElementById('closeProgressOkBtn');
  const resetBtn = document.getElementById('resetAllProgressBtn');

  function renderModalBody() {
    const m = computeMastery();
    const unitRows = CURRICULUM_UNITS.map((u) => {
      const doneObj = u.objectives.filter((_, i) => state.checkedObjectives[`${u.id}-${i}`]).length;
      const unitQs = TIERED_QUIZZES.filter((q) => q.unitId === u.id);
      const unitCorrect = unitQs.filter((q) => state.quizAnswers[q.id]?.correct).length;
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

    document.getElementById('progressModalBody').innerHTML = `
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

  function close() {
    modal.hidden = true;
  }

  openBtn.addEventListener('click', () => {
    renderModalBody();
    modal.hidden = false;
  });
  closeBtn.addEventListener('click', close);
  okBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  resetBtn.addEventListener('click', () => {
    state.checkedObjectives = {};
    state.quizAnswers = {};
    saveState();
    updateMasteryDisplays();
    renderActiveStudio();
    renderQuizArena();
    renderModalBody();
  });
}

/* ==================== BOOTSTRAP ==================== */
function init() {
  loadState();
  applyTheme();
  initHeaderControls();
  renderSyllabusGrid();
  renderUnitTabs();
  renderActiveStudio();
  renderFactsSection();
  initQuizControls();
  renderQuizArena();
  renderReferenceDesk();
  initProgressModal();
  updateMasteryDisplays();
}

document.addEventListener('DOMContentLoaded', init);
