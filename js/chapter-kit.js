import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import {
  store,
  saveStore,
  updateHeaderMastery,
  isEn,
  onLangChange,
  getLocalizedUnit,
  getLocalizedQuiz
} from './shared.js';

export function initFontControls() {
  const article = document.getElementById('chapterArticle');
  const resetBtn = document.getElementById('fontResetBtn');
  if (!article || !resetBtn) return;

  function applyScale() {
    article.style.setProperty('--reading-scale', store.fontScale);
    resetBtn.textContent = `${Math.round(store.fontScale * 100)}%`;
  }

  document.getElementById('fontDownBtn')?.addEventListener('click', () => {
    store.fontScale = Math.max(0.9, Number((store.fontScale - 0.08).toFixed(2)));
    applyScale();
    saveStore();
  });

  document.getElementById('fontUpBtn')?.addEventListener('click', () => {
    store.fontScale = Math.min(1.24, Number((store.fontScale + 0.08).toFixed(2)));
    applyScale();
    saveStore();
  });

  resetBtn.addEventListener('click', () => {
    store.fontScale = 1;
    applyScale();
    saveStore();
  });

  applyScale();
}

export function initScrollSpy() {
  const sections = [...document.querySelectorAll('.prose-section')];
  const links = [...document.querySelectorAll('#tocList .toc-link[data-sec]')];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => l.classList.toggle('active', l.dataset.sec === id));
        }
      });
    },
    { rootMargin: '-18% 0px -65% 0px' }
  );

  sections.forEach((s) => observer.observe(s));

  const pctEl = document.getElementById('tocReadPct');
  if (pctEl) {
    window.addEventListener(
      'scroll',
      () => {
        const top = window.scrollY;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        pctEl.textContent = `${h > 0 ? Math.min(100, Math.round((top / h) * 100)) : 0}%`;
      },
      { passive: true }
    );
  }
}

export function renderObjectives(unitId, onChange) {
  const raw = CURRICULUM_UNITS.find((u) => u.id === unitId);
  const list = document.getElementById('chObjectivesList');
  if (!raw || !list) return;
  const unit = getLocalizedUnit(raw);

  list.innerHTML = unit.objectives
    .map((obj, idx) => {
      const key = `${unitId}-${idx}`;
      const checked = Boolean(store.checkedObjectives[key]);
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

  list.querySelectorAll('[data-obj-key]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      store.checkedObjectives[e.target.dataset.objKey] = e.target.checked;
      e.target.closest('.objective-item').classList.toggle('checked', e.target.checked);
      saveStore();
      if (typeof onChange === 'function') onChange();
    });
  });
}

export function createChapterProgress({ unitId, inlineChecks = {}, finalSectionId }) {
  const unit = CURRICULUM_UNITS.find((u) => u.id === unitId);
  const unitQuestions = TIERED_QUIZZES.filter((q) => q.unitId === unitId);

  const update = function update() {
    if (!unit) return;
    const en = isEn();
    const doneObj = unit.objectives.filter((_, i) => store.checkedObjectives[`${unitId}-${i}`]).length;
    const correctQs = unitQuestions.filter((q) => store.quizAnswers[q.id]?.correct).length;
    const objRatio = unit.objectives.length ? doneObj / unit.objectives.length : 0;
    const qRatio = unitQuestions.length ? correctQs / unitQuestions.length : 0;
    const pct = Math.round((objRatio * 0.45 + qRatio * 0.55) * 100);

    const heading = document.getElementById('chMasteryHeading');
    const fill = document.getElementById('chMasteryFill');
    const detail = document.getElementById('chMasteryDetail');
    if (heading) heading.textContent = en ? `${pct}% Complete` : `${pct}% Selesai`;
    if (fill) fill.style.width = `${pct}%`;
    if (detail) {
      detail.textContent = en
        ? `${doneObj}/${unit.objectives.length} Objectives · ${correctQs}/${unitQuestions.length} Correct`
        : `${doneObj}/${unit.objectives.length} Tujuan · ${correctQs}/${unitQuestions.length} Soal Benar`;
    }

    Object.entries(inlineChecks).forEach(([qId, cfg]) => {
      const mark = document.querySelector(`[data-done="${cfg.sectionId}"]`);
      if (mark) mark.textContent = store.inlineChecks[qId] ? '✓' : '';
    });

    if (finalSectionId && unitQuestions.length && correctQs === unitQuestions.length) {
      const mFinal = document.querySelector(`[data-done="${finalSectionId}"]`);
      if (mFinal) mFinal.textContent = '✓';
    }
    updateHeaderMastery();
  };

  onLangChange(update);
  return update;
}

export function initInlineChecks(checksMap, onSolved) {
  document.querySelectorAll('[data-inline-check]').forEach((box) => {
    const id = box.dataset.inlineCheck;
    const q = checksMap[id];
    if (!q) return;
    let picked = store.inlineChecks[id] ? q.answer : null;

    function draw() {
      const en = isEn();
      box.innerHTML = `
        <div class="inline-check-head">
          <span class="mono-tag">${en && q.badgeEn ? q.badgeEn : q.badge}</span>
          ${
            picked !== null
              ? `<span style="font-size:0.78rem;font-weight:700;color:${picked === q.answer ? 'var(--accent-emerald)' : 'var(--accent-crimson)'}">${picked === q.answer ? (en ? '✓ Mastered' : '✓ Dikuasai') : (en ? 'Review the explanation below' : 'Coba pahami pembahasannya')}</span>`
              : ''
          }
        </div>
        <div class="inline-check-q">${en && q.questionEn ? q.questionEn : q.question}</div>
        <div class="inline-check-opts">
          ${(en && q.optionsEn ? q.optionsEn : q.options)
            .map((opt, idx) => {
              let cls = 'inline-opt';
              if (picked !== null) {
                if (idx === q.answer) cls += ' correct';
                else if (idx === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-iopt="${idx}" ${picked !== null ? 'disabled' : ''}>${opt}</button>`;
            })
            .join('')}
        </div>
        ${picked !== null ? `<div class="inline-check-fb">${en && q.explanationEn ? q.explanationEn : q.explanation}</div>` : ''}
      `;

      box.querySelectorAll('[data-iopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          picked = parseInt(btn.dataset.iopt, 10);
          if (picked === q.answer) {
            store.inlineChecks[id] = true;
            saveStore();
            if (typeof onSolved === 'function') onSolved();
          }
          draw();
        });
      });
    }
    onLangChange(draw);
    draw();
  });
}

export function initWorkedExamples(list) {
  const container = document.getElementById('workedExamplesList');
  if (!container) return;
  const revealed = {};
  list.forEach((w) => {
    revealed[w.id] = 0;
  });

  function draw() {
    const en = isEn();
    container.innerHTML = list
      .map((w) => {
        const count = revealed[w.id];
        const stepsArr = en && w.stepsEn ? w.stepsEn : w.steps;
        const shownSteps = stepsArr.slice(0, count);
        const isDone = count >= stepsArr.length;
        return `
          <article class="worked-card">
            <div class="worked-head">
              <div>
                <span class="mono-tag">${en && w.numEn ? w.numEn : w.num}</span>
                <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:8px">${en && w.tagEn ? w.tagEn : w.tag}</span>
              </div>
              <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold)">
                ${count} / ${stepsArr.length} ${en ? 'Steps' : 'Langkah'}
              </span>
            </div>
            <div class="worked-body">
              <p class="worked-problem">${en && w.problemEn ? w.problemEn : w.problem}</p>
              ${
                shownSteps.length
                  ? `<div class="worked-steps">${shownSteps
                      .map((s, idx) => `<div class="worked-step ${idx === stepsArr.length - 1 ? 'final-step' : ''}">${s}</div>`)
                      .join('')}</div>`
                  : ''
              }
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                ${
                  !isDone
                    ? `<button type="button" class="btn btn-primary btn-sm" data-we-next="${w.id}">${count === 0 ? (en ? 'Reveal Step 1 →' : 'Buka Langkah 1 →') : (en ? `Reveal Step ${count + 1} →` : `Buka Langkah ${count + 1} →`)}</button>
                       <button type="button" class="btn btn-outline btn-sm" data-we-all="${w.id}">${en ? 'Show All Steps' : 'Tampilkan Semua'}</button>`
                    : `<button type="button" class="btn btn-ghost btn-sm" data-we-reset="${w.id}">${en ? '↺ Hide & Repeat' : '↺ Sembunyikan &amp; Ulangi'}</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('[data-we-next]').forEach((b) => {
      b.addEventListener('click', () => {
        revealed[b.dataset.weNext]++;
        draw();
      });
    });
    container.querySelectorAll('[data-we-all]').forEach((b) => {
      b.addEventListener('click', () => {
        const w = list.find((x) => x.id === b.dataset.weAll);
        if (w) revealed[w.id] = w.steps.length;
        draw();
      });
    });
    container.querySelectorAll('[data-we-reset]').forEach((b) => {
      b.addEventListener('click', () => {
        revealed[b.dataset.weReset] = 0;
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

export function initChapterQuiz(unitId, onAnswer) {
  const unitQuestions = TIERED_QUIZZES.filter((q) => q.unitId === unitId);
  let tier = 'all';
  let idx = 0;
  let showHint = false;

  const pills = document.querySelectorAll('#chQuizTierPills [data-tier]');
  const arena = document.getElementById('chQuizArena');

  function filtered() {
    return tier === 'all' ? unitQuestions : unitQuestions.filter((q) => q.tier === tier);
  }

  function render() {
    if (!arena) return;
    const en = isEn();
    const list = filtered();
    const answered = list.filter((q) => store.quizAnswers[q.id]);
    const correct = answered.filter((q) => store.quizAnswers[q.id].correct);

    const cEl = document.getElementById('chQCorrect');
    const aEl = document.getElementById('chQAttempted');
    const accEl = document.getElementById('chQAcc');
    if (cEl) cEl.textContent = correct.length;
    if (aEl) aEl.textContent = `${answered.length}/${list.length}`;
    if (accEl) accEl.textContent = `${answered.length ? Math.round((correct.length / answered.length) * 100) : 0}%`;

    if (!list.length) return;
    if (idx >= list.length) idx = 0;
    const q = getLocalizedQuiz(list[idx]);
    const rec = store.quizAnswers[q.id];
    const letters = ['A', 'B', 'C', 'D'];
    const tierMap = {
      core: { t: 'Level I · Core', c: 'tier-core' },
      extended: { t: 'Level II · Extended', c: 'tier-extended' },
      challenge: { t: 'Level III · Challenge', c: 'tier-challenge' },
      osn: { t: 'Level IV · OSN', c: 'tier-osn' }
    };
    const ti = tierMap[q.tier] || tierMap.core;

    arena.innerHTML = `
      <div class="quiz-progress-track">
        <span class="mono-tag">${en ? 'QUESTION' : 'SOAL'} ${idx + 1} / ${list.length}</span>
        <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${Math.round(((idx + 1) / list.length) * 100)}%"></div></div>
        <span class="mono-tag">${q.marks}</span>
      </div>
      <div class="quiz-q-meta">
        <span class="tier-badge ${ti.c}">${ti.t}</span>
        <span class="mono-tag">REF · ${q.syllabusRef}</span>
      </div>
      <div class="quiz-question-text">${q.question}</div>
      ${q.context ? `<div class="quiz-context-box"><strong>${en ? 'Data / Context:' : 'Data / Konteks:'}</strong> ${q.context}</div>` : ''}
      <div class="quiz-options">
        ${q.options
          .map((opt, i) => {
            let cls = 'quiz-option';
            if (rec) {
              if (i === q.answer) cls += ' correct';
              else if (i === rec.selected) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-qopt="${i}" ${rec ? 'disabled' : ''}><span class="option-letter">${letters[i]}</span><span>${opt}</span></button>`;
          })
          .join('')}
      </div>
      ${showHint && !rec ? `<div class="hint-box"><strong>Hint:</strong> ${q.hint}</div>` : ''}
      ${
        rec
          ? `<div class="explanation-box ${rec.correct ? 'is-correct' : 'is-wrong'}">
               <div class="explanation-title">${rec.correct ? (en ? '✓ Correct Answer! (Full Marks)' : '✓ Jawaban Tepat! (Full Marks)') : (en ? `✗ Not Quite — Correct Answer: ${letters[q.answer]}` : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`)}</div>
               <p><strong>Cambridge Mark Scheme:</strong> ${q.explanation}</p>
               <div class="examiner-tip"><strong>Examiner’s Tip:</strong> ${q.examinerTip}</div>
             </div>`
          : ''
      }
      <div class="quiz-actions-bar">
        <div>${!rec ? `<button type="button" class="btn btn-outline btn-sm" id="chHintBtn">${showHint ? (en ? 'Hide Hint' : 'Sembunyikan Hint') : (en ? 'Need a Hint?' : 'Butuh Hint?')}</button>` : `<span style="font-size:0.83rem;color:var(--ink-muted)">${en ? 'Saved automatically.' : 'Tersimpan otomatis.'}</span>`}</div>
        <div style="display:flex;gap:10px">
          <button type="button" class="btn btn-ghost btn-sm" id="chPrevBtn" ${idx === 0 ? 'disabled' : ''}>${en ? '← Previous' : '← Sebelumnya'}</button>
          <button type="button" class="btn btn-primary btn-sm" id="chNextBtn">${idx === list.length - 1 ? (en ? 'Back to Q1' : 'Kembali ke Soal 1') : (en ? 'Next →' : 'Berikutnya →')}</button>
        </div>
      </div>
      <div class="quiz-question-dots">
        ${list
          .map((item, i) => {
            const r = store.quizAnswers[item.id];
            let c = 'q-dot' + (i === idx ? ' current' : '');
            if (r) c += r.correct ? ' dot-correct' : ' dot-wrong';
            return `<button type="button" class="${c}" data-qdot="${i}">${i + 1}</button>`;
          })
          .join('')}
      </div>
    `;

    arena.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        const sel = parseInt(b.dataset.qopt, 10);
        store.quizAnswers[q.id] = { selected: sel, correct: sel === q.answer };
        showHint = false;
        saveStore();
        if (typeof onAnswer === 'function') onAnswer();
        render();
      });
    });

    const hb = arena.querySelector('#chHintBtn');
    if (hb) hb.addEventListener('click', () => { showHint = !showHint; render(); });
    arena.querySelector('#chPrevBtn')?.addEventListener('click', () => { if (idx > 0) { idx--; showHint = false; render(); } });
    arena.querySelector('#chNextBtn')?.addEventListener('click', () => { idx = (idx + 1) % list.length; showHint = false; render(); });
    arena.querySelectorAll('[data-qdot]').forEach((d) => {
      d.addEventListener('click', () => { idx = parseInt(d.dataset.qdot, 10); showHint = false; render(); });
    });
  }

  pills.forEach((p) => {
    p.addEventListener('click', () => {
      pills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      tier = p.dataset.tier;
      idx = 0;
      showHint = false;
      render();
    });
  });

  document.getElementById('chResetQuizBtn')?.addEventListener('click', () => {
    filtered().forEach((q) => delete store.quizAnswers[q.id]);
    idx = 0;
    showHint = false;
    saveStore();
    if (typeof onAnswer === 'function') onAnswer();
    render();
  });

  onLangChange(render);
  render();
  return render;
}
