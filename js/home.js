import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import { CHAPTER_VIDEOS } from './data/videos.js';
import { initSharedChrome, store, getUnitHref, DEEP_PAGES, isEn, getLocalizedUnit } from './shared.js';

let activeStage = 'all';

function renderHomeGrid() {
  const en = isEn();
  const grid = document.getElementById('homeChapterGrid');
  const footerList = document.getElementById('footerUnitLinks');

  const u1 = CURRICULUM_UNITS[0];
  const u1ObjDone = u1.objectives.filter((_, i) => store.checkedObjectives[`${u1.id}-${i}`]).length;
  const u1Qs = TIERED_QUIZZES.filter((q) => q.unitId === u1.id);
  const u1Correct = u1Qs.filter((q) => store.quizAnswers[q.id]?.correct).length;
  const ch1Badge = document.getElementById('homeCh1Progress');
  if (ch1Badge) {
    ch1Badge.textContent = en
      ? `${u1ObjDone}/${u1.objectives.length} Objectives · ${u1Correct}/${u1Qs.length} Questions`
      : `${u1ObjDone}/${u1.objectives.length} Tujuan · ${u1Correct}/${u1Qs.length} Soal`;
  }

  const filtered =
    activeStage === 'all'
      ? CURRICULUM_UNITS
      : CURRICULUM_UNITS.filter((u) => u.stage === activeStage);

  grid.innerHTML = filtered
    .map((raw) => {
      const u = getLocalizedUnit(raw);
      const isFull = raw.id in DEEP_PAGES;
      const href = getUnitHref(raw.id);
      const doneObj = raw.objectives.filter((_, i) => store.checkedObjectives[`${raw.id}-${i}`]).length;
      const vidCount = (CHAPTER_VIDEOS[raw.id] || []).length;
      return `
        <a href="${href}" class="syllabus-card" aria-label="${en ? 'Open' : 'Buka'} ${u.title}">
          <div class="syllabus-card-media">
            <img src="${raw.image}" alt="${en ? 'Illustration' : 'Ilustrasi'} ${u.title}" loading="lazy" />
            <span class="syllabus-code-pill">${raw.syllabusCode}</span>
            <span class="chapter-status-pill ${isFull ? 'status-full' : 'status-compact'}">
              ${isFull ? (en ? 'Full Monograph' : 'Edisi Lengkap') : (en ? 'Lab & Videos' : 'Lab & Video')}
            </span>
          </div>
          <div class="syllabus-card-body">
            <div>
              <span class="grade-pill-badge">${u.gradeLabel}</span>
              ${vidCount ? `<span class="syllabus-video-pill">▶ ${vidCount} EN Video${vidCount > 1 ? 's' : ''}</span>` : ''}
            </div>
            <span class="syllabus-unit-num">${u.number} · ${raw.strand}</span>
            <h3>${u.shortTitle}</h3>
            <div class="syllabus-en-title">${en ? raw.shortTitle : raw.enTitle}</div>
            <p>${u.summary}</p>
            <div class="syllabus-card-footer">
              <span class="syllabus-mastery-mini">${doneObj}/${raw.objectives.length} ${en ? 'Goals' : 'Capaian'}</span>
              <span class="syllabus-open-link">${isFull ? (en ? 'Open Full Chapter →' : 'Buka Bab Lengkap →') : (en ? 'Open Chapter →' : 'Buka Halaman Bab →')}</span>
            </div>
          </div>
        </a>
      `;
    })
    .join('');

  footerList.innerHTML = CURRICULUM_UNITS.slice(0, 6)
    .map((raw) => {
      const u = getLocalizedUnit(raw);
      return `<li><a href="${getUnitHref(raw.id)}">${u.number} · ${u.shortTitle}</a></li>`;
    })
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onProgressReset: renderHomeGrid, onLangSwitch: renderHomeGrid });

  document.querySelectorAll('#stageFilterPills [data-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#stageFilterPills [data-stage]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeStage = btn.dataset.stage;
      renderHomeGrid();
    });
  });

  renderHomeGrid();
});
