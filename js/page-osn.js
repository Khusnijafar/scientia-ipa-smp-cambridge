import { OSN_DOMAINS, OSN_FORMULAS, OSN_MCQ_BANK, OSN_ESSAY_BANK } from './data/osn-bank.js';
import { initSharedChrome, store, saveStore, getUnitHref } from './shared.js';

let activeLevel = 'all';
let activeDomain = 'all';
let curIdx = 0;
let showHint = false;

// Ensure osnAnswers map exists in store
function getOsnAnswers() {
  if (!store.osnAnswers) store.osnAnswers = {};
  return store.osnAnswers;
}

function renderDomains() {
  const grid = document.getElementById('osnDomainGrid');
  grid.innerHTML = OSN_DOMAINS.map(
    (d) => `
      <article class="osn-domain-card ${activeDomain === d.id ? 'active' : ''}" data-pick-domain="${d.id}">
        <div class="osn-domain-top">
          <span class="mono-tag">BOBOT ~${d.weight}</span>
          <a href="${getUnitHref(d.unitId)}" class="osn-unit-link" onclick="event.stopPropagation()">Pelajari Bab →</a>
        </div>
        <h3>${d.name}</h3>
        <p>${d.topics}</p>
      </article>
    `
  ).join('');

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
  return OSN_MCQ_BANK.filter((q) => {
    const matchL = activeLevel === 'all' || q.level === activeLevel;
    const matchD = activeDomain === 'all' || q.domain === activeDomain;
    return matchL && matchD;
  });
}

function renderOsnArena() {
  const list = getFilteredOsn();
  const arena = document.getElementById('osnQuizArena');
  const osnAns = getOsnAnswers();

  const answered = list.filter((q) => osnAns[q.id]);
  const correct = answered.filter((q) => osnAns[q.id].correct);

  document.getElementById('osnCorrectCount').textContent = correct.length;
  document.getElementById('osnAttemptedCount').textContent = `${answered.length}/${list.length}`;
  document.getElementById('osnAccuracy').textContent = `${answered.length ? Math.round((correct.length / answered.length) * 100) : 0}%`;

  if (!list.length) {
    arena.innerHTML = '<p style="text-align:center;color:var(--ink-secondary);padding:18px">Belum ada soal pada kombinasi tingkat &amp; bidang ini. Coba pilih “Semua Tingkat” atau bidang lain.</p>';
    return;
  }

  if (curIdx >= list.length) curIdx = 0;
  const q = list[curIdx];
  const rec = osnAns[q.id];
  const letters = ['A', 'B', 'C', 'D'];
  const levelClass = {
    kabupaten: 'tier-core',
    provinsi: 'tier-extended',
    semifinal: 'tier-challenge',
    final: 'tier-osn'
  }[q.level] || 'tier-osn';

  const domInfo = OSN_DOMAINS.find((d) => d.id === q.domain);

  arena.innerHTML = `
    <div class="quiz-progress-track">
      <span class="mono-tag">SOAL ${curIdx + 1} / ${list.length}</span>
      <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${Math.round(((curIdx + 1) / list.length) * 100)}%"></div></div>
      <span class="mono-tag">${q.ref}</span>
    </div>

    <div class="quiz-q-meta">
      <span class="tier-badge ${levelClass}">${q.levelLabel}</span>
      <span class="mono-tag">${domInfo ? domInfo.name : q.domain}</span>
      <a href="${getUnitHref(q.unitId)}" class="mono-tag" style="text-decoration:underline">Buka Materi Terkait →</a>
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

    ${showHint && !rec ? `<div class="hint-box"><strong>Strategi Olimpiade (Hint):</strong> ${q.hint}</div>` : ''}

    ${
      rec
        ? `<div class="explanation-box ${rec.correct ? 'is-correct' : 'is-wrong'}">
             <div class="explanation-title">${rec.correct ? '✓ Benar! Nalar Olimpiade Tajam!' : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`}</div>
             <p><strong>Pembahasan Lengkap:</strong> ${q.solution}</p>
           </div>`
        : ''
    }

    <div class="quiz-actions-bar">
      <div>${!rec ? `<button type="button" class="btn btn-outline btn-sm" id="osnHintBtn">${showHint ? 'Sembunyikan Hint' : 'Strategi / Hint?'}</button>` : '<span style="font-size:0.83rem;color:var(--ink-muted)">Jawaban tersimpan otomatis.</span>'}</div>
      <div style="display:flex;gap:10px">
        <button type="button" class="btn btn-ghost btn-sm" id="osnPrevBtn" ${curIdx === 0 ? 'disabled' : ''}>← Sebelumnya</button>
        <button type="button" class="btn btn-primary btn-sm" id="osnNextBtn">${curIdx === list.length - 1 ? 'Kembali ke Soal 1' : 'Soal Berikutnya →'}</button>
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

function initOsnEssays() {
  const container = document.getElementById('osnEssayList');
  const revealed = {};
  OSN_ESSAY_BANK.forEach((e) => { revealed[e.id] = 0; });

  function draw() {
    container.innerHTML = OSN_ESSAY_BANK.map((w) => {
      const count = revealed[w.id];
      const shown = w.steps.slice(0, count);
      const done = count >= w.steps.length;
      return `
        <article class="worked-card">
          <div class="worked-head">
            <div>
              <span class="tier-badge tier-osn">${w.num}</span>
              <span style="font-size:0.84rem;color:var(--ink-muted);margin-left:8px">${w.tag}</span>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold)">${count} / ${w.steps.length} Langkah</span>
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
                  ? `<button type="button" class="btn btn-primary btn-sm" data-enext="${w.id}">${count === 0 ? 'Buka Langkah 1 →' : `Buka Langkah ${count + 1} →`}</button>
                     <button type="button" class="btn btn-outline btn-sm" data-eall="${w.id}">Tampilkan Solusi Penuh</button>`
                  : `<button type="button" class="btn btn-ghost btn-sm" data-ereset="${w.id}">↺ Sembunyikan &amp; Coba Lagi</button>`
              }
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-enext]').forEach((b) => {
      b.addEventListener('click', () => { revealed[b.dataset.enext]++; draw(); });
    });
    container.querySelectorAll('[data-eall]').forEach((b) => {
      b.addEventListener('click', () => {
        const w = OSN_ESSAY_BANK.find((x) => x.id === b.dataset.eall);
        if (w) revealed[w.id] = w.steps.length;
        draw();
      });
    });
    container.querySelectorAll('[data-ereset]').forEach((b) => {
      b.addEventListener('click', () => { revealed[b.dataset.ereset] = 0; draw(); });
    });
  }
  draw();
}

function renderOsnFormulas() {
  document.getElementById('osnFormulaGrid').innerHTML = OSN_FORMULAS.map(
    (f) => `
      <div class="formula-item" style="flex-direction:column;align-items:flex-start;gap:8px">
        <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.12em">${f.domain}</div>
        <h4 style="font-size:1.18rem">${f.name}</h4>
        <div class="formula-item-eq" style="white-space:normal;width:100%;text-align:center">${f.eq}</div>
      </div>
    `
  ).join('');
}

function initTryoutTimer() {
  let secondsLeft = 30 * 60;
  let timerId = null;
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
      toggleBtn.textContent = 'Lanjut';
    } else {
      toggleBtn.textContent = 'Jeda';
      timerId = setInterval(() => {
        if (secondsLeft > 0) {
          secondsLeft--;
          updateDisplay();
        } else {
          clearInterval(timerId);
          timerId = null;
          toggleBtn.textContent = 'Selesai';
        }
      }, 1000);
    }
  });

  resetBtn.addEventListener('click', () => {
    if (timerId) clearInterval(timerId);
    timerId = null;
    secondsLeft = 30 * 60;
    toggleBtn.textContent = 'Mulai';
    updateDisplay();
  });

  updateDisplay();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onProgressReset: renderOsnArena });

  const domSelect = document.getElementById('osnDomainSelect');
  OSN_DOMAINS.forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = d.name;
    domSelect.appendChild(opt);
  });

  domSelect.addEventListener('change', (e) => {
    activeDomain = e.target.value;
    curIdx = 0;
    showHint = false;
    renderDomains();
    renderOsnArena();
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

  renderDomains();
  renderOsnArena();
  initOsnEssays();
  renderOsnFormulas();
  initTryoutTimer();
});
