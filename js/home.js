import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import { initSharedChrome, store, getUnitHref, DEEP_PAGES } from './shared.js';

function renderHomeGrid() {
  const grid = document.getElementById('homeChapterGrid');
  const footerList = document.getElementById('footerUnitLinks');

  // Update Featured Ch1 progress badge
  const u1 = CURRICULUM_UNITS[0];
  const u1ObjDone = u1.objectives.filter((_, i) => store.checkedObjectives[`${u1.id}-${i}`]).length;
  const u1Qs = TIERED_QUIZZES.filter((q) => q.unitId === u1.id);
  const u1Correct = u1Qs.filter((q) => store.quizAnswers[q.id]?.correct).length;
  const ch1Badge = document.getElementById('homeCh1Progress');
  if (ch1Badge) {
    ch1Badge.textContent = `${u1ObjDone}/${u1.objectives.length} Tujuan · ${u1Correct}/${u1Qs.length} Soal`;
  }

  grid.innerHTML = CURRICULUM_UNITS.map((u) => {
    const isFull = u.id in DEEP_PAGES;
    const href = getUnitHref(u.id);
    const doneObj = u.objectives.filter((_, i) => store.checkedObjectives[`${u.id}-${i}`]).length;
    return `
      <a href="${href}" class="syllabus-card" aria-label="Buka ${u.title}">
        <div class="syllabus-card-media">
          <img src="${u.image}" alt="Ilustrasi ${u.title}" loading="lazy" />
          <span class="syllabus-code-pill">${u.syllabusCode}</span>
          <span class="chapter-status-pill ${isFull ? 'status-full' : 'status-compact'}">
            ${isFull ? 'Edisi Lengkap' : 'Edisi Ringkas'}
          </span>
        </div>
        <div class="syllabus-card-body">
          <span class="syllabus-unit-num">${u.number} · ${u.strand}</span>
          <h3>${u.shortTitle}</h3>
          <div class="syllabus-en-title">${u.enTitle}</div>
          <p>${u.summary}</p>
          <div class="syllabus-card-footer">
            <span class="syllabus-mastery-mini">${doneObj}/${u.objectives.length} Capaian</span>
            <span class="syllabus-open-link">${isFull ? 'Buka Bab Lengkap →' : 'Buka Halaman Bab →'}</span>
          </div>
        </div>
      </a>
    `;
  }).join('');

  footerList.innerHTML = CURRICULUM_UNITS.map(
    (u) => `<li><a href="${getUnitHref(u.id)}">${u.number} · ${u.shortTitle}</a></li>`
  ).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onProgressReset: renderHomeGrid });
  renderHomeGrid();
});
