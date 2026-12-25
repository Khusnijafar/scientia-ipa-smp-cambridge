import { OSN_DOMAINS, OSN_FORMULAS, OSN_MCQ_BANK, OSN_ESSAY_BANK } from './data/osn-bank.js';
import { OSN_DOMAINS_EN, OSN_FORMULAS_EN, OSN_MCQ_EN, OSN_ESSAYS_EN } from './data/content-en.js';
import { initSharedChrome, store, saveStore, getUnitHref, isEn, formatFormulaHtml } from './shared.js';

let activeLevel = 'all';
let activeSubject = 'all';
const initialDomainParam = new URLSearchParams(window.location.search).get('domain');
let activeDomain = OSN_DOMAINS.some((d) => d.id === initialDomainParam) ? initialDomainParam : 'all';
let curIdx = 0;
let showHint = false;
const essayRevealed = {};
OSN_ESSAY_BANK.forEach((e) => { essayRevealed[e.id] = 0; });

function getOsnAnswers() {
  if (!store.osnAnswers) store.osnAnswers = {};
  return store.osnAnswers;
}

function locDomain(d) {
  if (!isEn()) return d;
  const tr = OSN_DOMAINS_EN[d.id];
  return tr ? { ...d, ...tr } : d;
}

function locMcq(q) {
  if (!isEn()) return q;
  const tr = OSN_MCQ_EN[q.id];
  return tr ? { ...q, ...tr } : q;
}

function locEssay(w) {
  if (!isEn()) return w;
  const tr = OSN_ESSAYS_EN[w.id];
  return tr ? { ...w, ...tr } : w;
}

function populateDomainSelect() {
  const en = isEn();
  const domSelect = document.getElementById('osnDomainSelect');
  if (!domSelect) return;
  domSelect.innerHTML = `<option value="all">${en ? 'All 10 Science Domains (Physics · Biology · Chemistry)' : 'Semua 10 Bidang IPA (Fisika · Biologi · Kimia)'}</option>`;
  OSN_DOMAINS.forEach((raw) => {
    const d = locDomain(raw);
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = d.name;
    domSelect.appendChild(opt);
  });
  domSelect.value = activeDomain;
}

function renderDomains() {
  const en = isEn();
  const subjLabels = {
    physics: { id: 'Fisika', en: 'Physics', cls: 'subject-physics' },
    biology: { id: 'Biologi', en: 'Biology', cls: 'subject-biology' },
    chemistry: { id: 'Kimia', en: 'Chemistry', cls: 'subject-chemistry' }
  };
  const grid = document.getElementById('osnDomainGrid');
  grid.innerHTML = OSN_DOMAINS.map((raw) => {
    const d = locDomain(raw);
    const s = subjLabels[raw.subject || 'physics'] || subjLabels.physics;
    return `
      <article class="osn-domain-card ${activeDomain === d.id ? 'active' : ''}" data-pick-domain="${d.id}">
        <div class="osn-domain-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="subject-badge ${s.cls}">${en ? s.en : s.id}</span>
            <span class="mono-tag">${en ? `WEIGHT ~${d.weight}` : `BOBOT ~${d.weight}`}</span>
          </div>
          <a href="${getUnitHref(d.unitId)}" class="osn-unit-link" onclick="event.stopPropagation()">${en ? 'Study Chapter →' : 'Pelajari Bab →'}</a>
        </div>
        <h3>${d.name}</h3>
        <p>${d.topics}</p>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-pick-domain]').forEach((card) => {
    card.addEventListener('click', () => {
      const dom = card.dataset.pickDomain;
      activeDomain = activeDomain === dom ? 'all' : dom;
      document.getElementById('osnDomainSelect').value = activeDomain;
      curIdx = 0;
      showHint = false;
      renderDomains();
      renderOsnArena();
      document.getElementById('bank-osn').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function getFilteredOsn() {
  const domainSubjMap = new Map(OSN_DOMAINS.map((d) => [d.id, d.subject || 'physics']));
  return OSN_MCQ_BANK.filter((q) => {
    const matchL = activeLevel === 'all' || q.level === activeLevel;
    const matchS = activeSubject === 'all' || (domainSubjMap.get(q.domain) || 'physics') === activeSubject;
    const matchD = activeDomain === 'all' || q.domain === activeDomain;
    return matchL && matchS && matchD;
  });
}

function renderOsnArena() {
  const en = isEn();
  const list = getFilteredOsn();
  const arena = document.getElementById('osnQuizArena');
  const osnAns = getOsnAnswers();

  const answered = list.filter((q) => osnAns[q.id]);
  const correct = answered.filter((q) => osnAns[q.id].correct);

  document.getElementById('osnCorrectCount').textContent = correct.length;
  document.getElementById('osnAttemptedCount').textContent = `${answered.length}/${list.length}`;
  document.getElementById('osnAccuracy').textContent = `${answered.length ? Math.round((correct.length / answered.length) * 100) : 0}%`;

  if (!list.length) {
    arena.innerHTML = `<p style="text-align:center;color:var(--ink-secondary);padding:18px">${en ? 'No problems match this stage & domain combination yet. Try selecting “All Stages” or another domain.' : 'Belum ada soal pada kombinasi tingkat &amp; bidang ini. Coba pilih “Semua Tingkat” atau bidang lain.'}</p>`;
    return;
  }

  if (curIdx >= list.length) curIdx = 0;
  const q = locMcq(list[curIdx]);
  const rec = osnAns[q.id];
  const letters = ['A', 'B', 'C', 'D'];
  const levelClass = {
    kabupaten: 'tier-core',
    provinsi: 'tier-extended',
    semifinal: 'tier-challenge',
    final: 'tier-osn'
  }[q.level] || 'tier-osn';

  const domRaw = OSN_DOMAINS.find((d) => d.id === q.domain);
  const domInfo = domRaw ? locDomain(domRaw) : null;

  arena.innerHTML = `
    <div class="quiz-progress-track">
      <span class="mono-tag">${en ? 'PROBLEM' : 'SOAL'} ${curIdx + 1} / ${list.length}</span>
      <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${Math.round(((curIdx + 1) / list.length) * 100)}%"></div></div>
      <span class="mono-tag">${q.ref}</span>
    </div>

    <div class="quiz-q-meta">
      <span class="tier-badge ${levelClass}">${q.levelLabel}</span>
      <span class="mono-tag">${domInfo ? domInfo.name : q.domain}</span>
      <a href="${getUnitHref(q.unitId)}" class="mono-tag" style="text-decoration:underline">${en ? 'Open Related Chapter →' : 'Buka Materi Terkait →'}</a>
    </div>

    <div class="quiz-question-text">${q.question}</div>

    <div class="quiz-options">
      ${q.options
        .map((opt, idx) => {
          let cls = 'quiz-option';
          if (rec) {
            if (idx === q.answer) cls += ' correct';
            else if (idx === rec.selected) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-oopt="${idx}" ${rec ? 'disabled' : ''}><span class="option-letter">${letters[idx]}</span><span>${opt}</span></button>`;
        })
        .join('')}
    </div>

    ${showHint && !rec ? `<div class="hint-box"><strong>${en ? 'Olympiad Strategy (Hint):' : 'Strategi Olimpiade (Hint):'}</strong> ${q.hint}</div>` : ''}

    ${
      rec
        ? `<div class="explanation-box ${rec.correct ? 'is-correct' : 'is-wrong'}">
             <div class="explanation-title">${rec.correct ? (en ? '✓ Correct! Sharp Olympiad Reasoning!' : '✓ Benar! Nalar Olimpiade Tajam!') : (en ? `✗ Not Quite — Correct Answer: ${letters[q.answer]}` : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`)}</div>
             <p><strong>${en ? 'Full Solution:' : 'Pembahasan Lengkap:'}</strong> ${q.solution}</p>
           </div>`
        : ''
    }

    <div class="quiz-actions-bar">
      <div>${!rec ? `<button type="button" class="btn btn-outline btn-sm" id="osnHintBtn">${showHint ? (en ? 'Hide Hint' : 'Sembunyikan Hint') : (en ? 'Strategy / Hint?' : 'Strategi / Hint?')}</button>` : `<span style="font-size:0.83rem;color:var(--ink-muted)">${en ? 'Answer saved automatically.' : 'Jawaban tersimpan otomatis.'}</span>`}</div>
      <div style="display:flex;gap:10px">
        <button type="button" class="btn btn-ghost btn-sm" id="osnPrevBtn" ${curIdx === 0 ? 'disabled' : ''}>${en ? '← Previous' : '← Sebelumnya'}</button>
        <button type="button" class="btn btn-primary btn-sm" id="osnNextBtn">${curIdx === list.length - 1 ? (en ? 'Back to Problem 1' : 'Kembali ke Soal 1') : (en ? 'Next Problem →' : 'Soal Berikutnya →')}</button>
      </div>
    </div>

    <div class="quiz-question-dots">
      ${list
        .map((item, i) => {
          const r = osnAns[item.id];
          let c = 'q-dot' + (i === curIdx ? ' current' : '');
          if (r) c += r.correct ? ' dot-correct' : ' dot-wrong';
          return `<button type="button" class="${c}" data-odot="${i}">${i + 1}</button>`;
        })
        .join('')}
    </div>
  `;

  arena.querySelectorAll('[data-oopt]').forEach((b) => {
    b.addEventListener('click', () => {
      const sel = parseInt(b.dataset.oopt, 10);
      osnAns[q.id] = { selected: sel, correct: sel === q.answer };
      showHint = false;
      saveStore();
      renderOsnArena();
    });
  });

  arena.querySelector('#osnHintBtn')?.addEventListener('click', () => { showHint = !showHint; renderOsnArena(); });
  arena.querySelector('#osnPrevBtn')?.addEventListener('click', () => { if (curIdx > 0) { curIdx--; showHint = false; renderOsnArena(); } });
  arena.querySelector('#osnNextBtn')?.addEventListener('click', () => { curIdx = (curIdx + 1) % list.length; showHint = false; renderOsnArena(); });
  arena.querySelectorAll('[data-odot]').forEach((d) => {
    d.addEventListener('click', () => { curIdx = parseInt(d.dataset.odot, 10); showHint = false; renderOsnArena(); });
  });
}

function renderOsnEssays() {
  const en = isEn();
  const container = document.getElementById('osnEssayList');
  container.innerHTML = OSN_ESSAY_BANK.map((raw) => {
    const w = locEssay(raw);
    const count = essayRevealed[w.id];
    const shown = w.steps.slice(0, count);
    const done = count >= w.steps.length;
    return `
      <article class="worked-card">
        <div class="worked-head">
          <div>
            <span class="tier-badge tier-osn">${w.num}</span>
            <span style="font-size:0.84rem;color:var(--ink-muted);margin-left:8px">${w.tag}</span>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold)">${count} / ${w.steps.length} ${en ? 'Steps' : 'Langkah'}</span>
        </div>
        <div class="worked-body">
          <p class="worked-problem">${w.problem}</p>
          ${
            shown.length
              ? `<div class="worked-steps">${shown
                  .map((s, idx) => `<div class="worked-step ${idx === w.steps.length - 1 ? 'final-step' : ''}">${s}</div>`)
                  .join('')}</div>`
              : ''
          }
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${
              !done
                ? `<button type="button" class="btn btn-primary btn-sm" data-enext="${w.id}">${count === 0 ? (en ? 'Reveal Step 1 →' : 'Buka Langkah 1 →') : (en ? `Reveal Step ${count + 1} →` : `Buka Langkah ${count + 1} →`)}</button>
                   <button type="button" class="btn btn-outline btn-sm" data-eall="${w.id}">${en ? 'Show Full Solution' : 'Tampilkan Solusi Penuh'}</button>`
                : `<button type="button" class="btn btn-ghost btn-sm" data-ereset="${w.id}">${en ? '↺ Hide & Try Again' : '↺ Sembunyikan &amp; Coba Lagi'}</button>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('[data-enext]').forEach((b) => {
    b.addEventListener('click', () => { essayRevealed[b.dataset.enext]++; renderOsnEssays(); });
  });
  container.querySelectorAll('[data-eall]').forEach((b) => {
    b.addEventListener('click', () => {
      const w = OSN_ESSAY_BANK.find((x) => x.id === b.dataset.eall);
      if (w) essayRevealed[w.id] = w.steps.length;
      renderOsnEssays();
    });
  });
  container.querySelectorAll('[data-ereset]').forEach((b) => {
    b.addEventListener('click', () => { essayRevealed[b.dataset.ereset] = 0; renderOsnEssays(); });
  });
}

function renderOsnFormulas() {
  const en = isEn();
  document.getElementById('osnFormulaGrid').innerHTML = OSN_FORMULAS.map((f, i) => {
    const tr = en ? OSN_FORMULAS_EN[i] : null;
    const eqRaw = tr && tr.eq ? tr.eq : f.eq;
    return `
      <div class="formula-item" style="flex-direction:column;align-items:flex-start;gap:8px">
        <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.12em">${tr ? tr.domain : f.domain}</div>
        <h4 style="font-size:1.18rem">${formatFormulaHtml(tr ? tr.name : f.name)}</h4>
        <div class="formula-item-eq" style="white-space:normal;width:100%;text-align:center">${formatFormulaHtml(eqRaw)}</div>
      </div>
    `;
  }).join('');
}

let timerId = null;
let secondsLeft = 30 * 60;

function syncTimerLabels() {
  const toggleBtn = document.getElementById('osnTimerToggle');
  if (!toggleBtn) return;
  const en = isEn();
  if (timerId) toggleBtn.textContent = en ? 'Pause' : 'Jeda';
  else if (secondsLeft === 0) toggleBtn.textContent = en ? 'Done' : 'Selesai';
  else if (secondsLeft < 30 * 60) toggleBtn.textContent = en ? 'Resume' : 'Lanjut';
  else toggleBtn.textContent = en ? 'Start' : 'Mulai';
}

function initTryoutTimer() {
  const disp = document.getElementById('osnTimerDisplay');
  const toggleBtn = document.getElementById('osnTimerToggle');
  const resetBtn = document.getElementById('osnTimerReset');

  function fmt(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function updateDisplay() {
    disp.textContent = fmt(secondsLeft);
    disp.style.color = secondsLeft <= 300 ? 'var(--accent-crimson)' : 'var(--ink-primary)';
  }

  toggleBtn.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    } else {
      timerId = setInterval(() => {
        if (secondsLeft > 0) {
          secondsLeft--;
          updateDisplay();
        } else {
          clearInterval(timerId);
          timerId = null;
          syncTimerLabels();
        }
      }, 1000);
    }
    syncTimerLabels();
  });

  resetBtn.addEventListener('click', () => {
    if (timerId) clearInterval(timerId);
    timerId = null;
    secondsLeft = 30 * 60;
    updateDisplay();
    syncTimerLabels();
  });

  updateDisplay();
  syncTimerLabels();
}

function renderAllOsn() {
  populateDomainSelect();
  renderDomains();
  renderOsnArena();
  renderOsnEssays();
  renderOsnFormulas();
  syncTimerLabels();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onProgressReset: renderOsnArena, onLangSwitch: renderAllOsn });

  const domSelect = document.getElementById('osnDomainSelect');
  domSelect.addEventListener('change', (e) => {
    activeDomain = e.target.value;
    curIdx = 0;
    showHint = false;
    renderDomains();
    renderOsnArena();
  });

  document.querySelectorAll('#osnSubjectPills [data-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#osnSubjectPills [data-subject]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeSubject = btn.dataset.subject;
      activeDomain = 'all';
      domSelect.value = 'all';
      curIdx = 0;
      showHint = false;
      renderDomains();
      renderOsnArena();
    });
  });

  document.querySelectorAll('#osnLevelPills [data-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#osnLevelPills [data-level]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeLevel = btn.dataset.level;
      curIdx = 0;
      showHint = false;
      renderOsnArena();
    });
  });

  document.getElementById('osnResetBtn').addEventListener('click', () => {
    const ans = getOsnAnswers();
    getFilteredOsn().forEach((q) => delete ans[q.id]);
    curIdx = 0;
    showHint = false;
    saveStore();
    renderOsnArena();
  });

  initTryoutTimer();
  renderAllOsn();
});
