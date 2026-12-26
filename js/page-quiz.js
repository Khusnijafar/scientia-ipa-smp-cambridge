import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import {
  initSharedChrome,
  store,
  saveStore,
  updateHeaderMastery,
  isEn,
  getLocalizedUnit,
  getLocalizedQuiz
} from './shared.js';

const params = new URLSearchParams(window.location.search);
let quizTier = 'all';
let quizSubject = 'all';
let quizUnit = CURRICULUM_UNITS.some((u) => u.id === params.get('unit')) ? params.get('unit') : 'all';
let quizIndex = 0;
let showHint = false;

const unitSubjectMap = new Map(CURRICULUM_UNITS.map((u) => [u.id, u.subject || 'physics']));

if (quizUnit !== 'all') {
  quizSubject = unitSubjectMap.get(quizUnit) || 'all';
}

function getBySubjectAndUnit() {
  return TIERED_QUIZZES.filter((q) => {
    const subj = unitSubjectMap.get(q.unitId) || 'physics';
    const matchSubj = quizSubject === 'all' || subj === quizSubject;
    const matchUnit = quizUnit === 'all' || q.unitId === quizUnit;
    return matchSubj && matchUnit;
  });
}

function getFiltered() {
  return getBySubjectAndUnit().filter((q) => quizTier === 'all' || q.tier === quizTier);
}

function populateUnitSelect() {
  const en = isEn();
  const select = document.getElementById('quizUnitSelect');
  if (!select) return;

  const visibleUnits =
    quizSubject === 'all'
      ? CURRICULUM_UNITS
      : CURRICULUM_UNITS.filter((u) => (u.subject || 'physics') === quizSubject);

  const allLabel =
    quizSubject === 'all'
      ? en
        ? `All ${CURRICULUM_UNITS.length} Science Chapters (Physics · Biology · Chemistry)`
        : `Semua ${CURRICULUM_UNITS.length} Bab IPA (Fisika · Biologi · Kimia)`
      : quizSubject === 'physics'
      ? en
        ? `All ${visibleUnits.length} Physics Chapters`
        : `Semua ${visibleUnits.length} Bab Fisika`
      : quizSubject === 'biology'
      ? en
        ? `All ${visibleUnits.length} Biology Chapters`
        : `Semua ${visibleUnits.length} Bab Biologi`
      : en
      ? `All ${visibleUnits.length} Chemistry Chapters`
      : `Semua ${visibleUnits.length} Bab Kimia`;

  select.innerHTML = `<option value="all">${allLabel}</option>`;
  visibleUnits.forEach((raw) => {
    const u = getLocalizedUnit(raw);
    const opt = document.createElement('option');
    opt.value = raw.id;
    opt.textContent = `${u.number} — ${u.shortTitle}`;
    select.appendChild(opt);
  });

  if (quizUnit !== 'all' && !visibleUnits.some((u) => u.id === quizUnit)) {
    quizUnit = 'all';
  }
  select.value = quizUnit;
}

function updateCounts() {
  const en = isEn();
  const suf = en ? 'Questions' : 'Soal';
  const base = getBySubjectAndUnit();
  document.getElementById('countAll').textContent = `${base.length} ${suf}`;
  document.getElementById('countCore').textContent = `${base.filter((q) => q.tier === 'core').length} ${suf}`;
  document.getElementById('countExtended').textContent = `${base.filter((q) => q.tier === 'extended').length} ${suf}`;
  document.getElementById('countChallenge').textContent = `${base.filter((q) => q.tier === 'challenge').length} ${suf}`;
  const osnEl = document.getElementById('countOsn');
  if (osnEl) osnEl.textContent = `${base.filter((q) => q.tier === 'osn').length} ${suf}`;
}

function renderArena() {
  const en = isEn();
  const list = getFiltered();
  const arena = document.getElementById('quizArena');

  const answered = list.filter((q) => store.quizAnswers[q.id]);
  const correct = answered.filter((q) => store.quizAnswers[q.id].correct);
  document.getElementById('quizCorrectCount').textContent = correct.length;
  document.getElementById('quizAttemptedCount').textContent = `${answered.length}/${list.length}`;
  document.getElementById('quizAccuracy').textContent = `${answered.length ? Math.round((correct.length / answered.length) * 100) : 0}%`;

  if (!list.length) {
    arena.innerHTML = `<p style="text-align:center;color:var(--ink-secondary)">${en ? 'No questions match this filter.' : 'Tidak ada soal untuk filter ini.'}</p>`;
    return;
  }

  if (quizIndex >= list.length) quizIndex = 0;
  const q = getLocalizedQuiz(list[quizIndex]);
  const record = store.quizAnswers[q.id];
  const letters = ['A', 'B', 'C', 'D'];
  const tierLabels = {
    core: { text: 'Level I · Core', cls: 'tier-core' },
    extended: { text: 'Level II · Extended', cls: 'tier-extended' },
    challenge: { text: 'Level III · Challenge', cls: 'tier-challenge' },
    osn: { text: 'Level IV · OSN', cls: 'tier-osn' }
  };
  const ti = tierLabels[q.tier];

  arena.innerHTML = `
    <div class="quiz-progress-track">
      <span class="mono-tag">${en ? 'QUESTION' : 'SOAL'} ${quizIndex + 1} / ${list.length}</span>
      <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${Math.round(((quizIndex + 1) / list.length) * 100)}%"></div></div>
      <span class="mono-tag">${q.marks}</span>
    </div>
    <div class="quiz-q-meta">
      <span class="tier-badge ${ti.cls}">${ti.text}</span>
      <span class="mono-tag">${q.unitLabel}</span>
      <span class="mono-tag">REF · ${q.syllabusRef}</span>
    </div>
    <div class="quiz-question-text">${q.question}</div>
    ${q.context ? `<div class="quiz-context-box"><strong>${en ? 'Data / Context:' : 'Data / Konteks:'}</strong> ${q.context}</div>` : ''}
    <div class="quiz-options">
      ${q.options
        .map((opt, idx) => {
          let cls = 'quiz-option';
          if (record) {
            if (idx === q.answer) cls += ' correct';
            else if (idx === record.selected) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-opt-idx="${idx}" ${record ? 'disabled' : ''}><span class="option-letter">${letters[idx]}</span><span>${opt}</span></button>`;
        })
        .join('')}
    </div>
    ${showHint && !record ? `<div class="hint-box"><strong>${en ? 'Hint:' : 'Petunjuk (Hint):'}</strong> ${q.hint}</div>` : ''}
    ${
      record
        ? `<div class="explanation-box ${record.correct ? 'is-correct' : 'is-wrong'}">
             <div class="explanation-title">${record.correct ? (en ? '✓ Correct Answer! (Full Marks)' : '✓ Jawaban Tepat! (Full Marks)') : (en ? `✗ Not Quite — Correct Answer: ${letters[q.answer]}` : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`)}</div>
             <p><strong>Cambridge Mark Scheme:</strong> ${q.explanation}</p>
             <div class="examiner-tip"><strong>Examiner’s Tip:</strong> ${q.examinerTip}</div>
           </div>`
        : ''
    }
    <div class="quiz-actions-bar">
      <div>${!record ? `<button type="button" class="btn btn-outline btn-sm" id="toggleHintBtn">${showHint ? (en ? 'Hide Hint' : 'Sembunyikan Hint') : (en ? 'Need a Hint?' : 'Butuh Petunjuk (Hint)?')}</button>` : `<span style="font-size:0.84rem;color:var(--ink-muted)">${en ? 'Saved automatically to your Scholar’s Record.' : 'Tersimpan otomatis di laporan belajarmu.'}</span>`}</div>
      <div style="display:flex;gap:10px">
        <button type="button" class="btn btn-ghost btn-sm" id="prevQBtn" ${quizIndex === 0 ? 'disabled' : ''}>${en ? '← Previous' : '← Sebelumnya'}</button>
        <button type="button" class="btn btn-primary btn-sm" id="nextQBtn">${quizIndex === list.length - 1 ? (en ? 'Back to Q1' : 'Kembali ke Soal 1') : (en ? 'Next Question →' : 'Soal Berikutnya →')}</button>
      </div>
    </div>
    <div class="quiz-question-dots">
      ${list
        .map((item, idx) => {
          const rec = store.quizAnswers[item.id];
          let cls = 'q-dot' + (idx === quizIndex ? ' current' : '');
          if (rec) cls += rec.correct ? ' dot-correct' : ' dot-wrong';
          return `<button type="button" class="${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
        })
        .join('')}
    </div>
  `;

  arena.querySelectorAll('[data-opt-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = parseInt(btn.dataset.optIdx, 10);
      store.quizAnswers[q.id] = { selected, correct: selected === q.answer };
      showHint = false;
      saveStore();
      updateHeaderMastery();
      renderArena();
    });
  });

  const hb = arena.querySelector('#toggleHintBtn');
  if (hb) hb.addEventListener('click', () => { showHint = !showHint; renderArena(); });
  arena.querySelector('#prevQBtn').addEventListener('click', () => { if (quizIndex > 0) { quizIndex--; showHint = false; renderArena(); } });
  arena.querySelector('#nextQBtn').addEventListener('click', () => { quizIndex = (quizIndex + 1) % list.length; showHint = false; renderArena(); });
  arena.querySelectorAll('[data-jump-q]').forEach((dot) => {
    dot.addEventListener('click', () => { quizIndex = parseInt(dot.dataset.jumpQ, 10); showHint = false; renderArena(); });
  });
}

function renderAllQuiz() {
  document.querySelectorAll('#quizSubjectPills [data-subject]').forEach((b) => {
    b.classList.toggle('active', b.dataset.subject === quizSubject);
  });
  populateUnitSelect();
  updateCounts();
  renderArena();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onProgressReset: renderArena, onLangSwitch: renderAllQuiz });

  document.querySelectorAll('#quizSubjectPills [data-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizSubject = btn.dataset.subject;
      quizUnit = 'all';
      quizIndex = 0;
      showHint = false;
      renderAllQuiz();
    });
  });

  const select = document.getElementById('quizUnitSelect');
  select.addEventListener('change', (e) => {
    quizUnit = e.target.value;
    quizIndex = 0;
    showHint = false;
    updateCounts();
    renderArena();
  });

  document.querySelectorAll('#tierSelector .tier-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#tierSelector .tier-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      quizTier = card.dataset.tier;
      quizIndex = 0;
      showHint = false;
      renderArena();
    });
  });

  document.getElementById('resetQuizBtn').addEventListener('click', () => {
    getFiltered().forEach((q) => delete store.quizAnswers[q.id]);
    quizIndex = 0;
    showHint = false;
    saveStore();
    updateHeaderMastery();
    renderArena();
  });

  renderAllQuiz();
});
