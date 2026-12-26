import { CURRICULUM_UNITS } from './data/curriculum.js';
import { mountLab } from './labs.js';
import { mountLabMissions } from './lab-missions.js';
import {
  initSharedChrome,
  store,
  saveStore,
  updateHeaderMastery,
  DEEP_PAGES,
  isEn,
  getLocalizedUnit,
  renderVideoSalon,
  formatFormulaHtml,
  localizeDiagramSvg
} from './shared.js';

const params = new URLSearchParams(window.location.search);
const requestedId = params.get('unit') || 'energy';

const isRedirecting = Boolean(DEEP_PAGES[requestedId]);
if (isRedirecting) {
  window.location.replace(DEEP_PAGES[requestedId]);
}

const unitIndex = Math.max(0, CURRICULUM_UNITS.findIndex((u) => u.id === requestedId));
const rawUnit = CURRICULUM_UNITS[unitIndex] || CURRICULUM_UNITS[2];
const rawPrev = unitIndex > 0 ? CURRICULUM_UNITS[unitIndex - 1] : null;
const rawNext = unitIndex < CURRICULUM_UNITS.length - 1 ? CURRICULUM_UNITS[unitIndex + 1] : null;

let labCleanup = () => {};

function unitLink(u) {
  return DEEP_PAGES[u.id] ? DEEP_PAGES[u.id] : `bab.html?unit=${u.id}`;
}

function renderBab() {
  labCleanup();
  labCleanup = () => {};

  const en = isEn();
  const unit = getLocalizedUnit(rawUnit);
  const prevUnit = rawPrev ? getLocalizedUnit(rawPrev) : null;
  const nextUnit = rawNext ? getLocalizedUnit(rawNext) : null;

  document.title = `${unit.number}: ${unit.title} — Scientia SMP Cambridge`;
  const bcEl = document.getElementById('babBreadcrumb');
  if (bcEl) bcEl.textContent = `${unit.number} · ${unit.shortTitle}`;

  const subjMeta = {
    physics: { id: 'Fisika', en: 'Physics', cls: 'subject-physics' },
    biology: { id: 'Biologi', en: 'Biology', cls: 'subject-biology' },
    chemistry: { id: 'Kimia', en: 'Chemistry', cls: 'subject-chemistry' }
  }[rawUnit.subject || 'physics'] || { id: 'IPA', en: 'Science', cls: 'subject-physics' };

  const mount = document.getElementById('babMount');
  const objectivesHtml = unit.objectives
    .map((obj, idx) => {
      const key = `${rawUnit.id}-${idx}`;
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

  const conceptsHtml = unit.concepts
    .map(
      (c) => `
        <article class="concept-card">
          <div class="concept-index">${c.index}</div>
          <h4>${c.title}</h4>
          <p>${c.body}</p>
          <ul class="concept-bullets">${c.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
        </article>
      `
    )
    .join('');

  const varsHtml = unit.formula.variables
    .map((v) => `<div><code>${formatFormulaHtml(v.symbol)}</code> ${formatFormulaHtml(v.desc)}</div>`)
    .join('');

  const vocabHtml = rawUnit.vocab
    .map((v) => `<span class="vocab-pill"><strong>${v.en}</strong> — ${v.id}</span>`)
    .join('');

  const plateNum = rawUnit.number.replace(/Bab |Unit /i, '');

  mount.innerHTML = `
    <section class="chapter-opener">
      <div class="hero-blueprint-bg" aria-hidden="true"></div>
      <div class="container chapter-opener-grid" style="position:relative">
        <div>
          <div class="chapter-meta-row">
            <span class="subject-badge ${subjMeta.cls}">${en ? subjMeta.en : subjMeta.id}</span>
            <span class="mono-tag">${unit.number} · ${en ? 'CONCISE EDITION + LAB & VIDEOS' : 'EDISI RINGKAS + LAB & VIDEO'}</span>
            <span class="mono-tag">SYLLABUS ${rawUnit.syllabusCode}</span>
          </div>
          <h1 class="chapter-display-title">${unit.title}</h1>
          <div class="chapter-display-en">${en ? rawUnit.title : rawUnit.enTitle}</div>
          <p class="chapter-lead">${unit.overview}</p>
          <div class="editorial-note" style="margin:0">
            <div class="editorial-note-title">${en ? 'Study Guide & Deep-Dive Monographs' : 'Panduan Belajar & Edisi Deep-Dive'}</div>
            <p style="font-size:0.86rem">
              ${
                en
                  ? 'This chapter includes structured Cambridge notes, an interactive science simulator, and curated English YouTube lectures below. Full monograph editions are available for <a href="besaran-dan-satuan.html" style="color:var(--accent-gold);text-decoration:underline">Ch. 01: Quantities &amp; Units</a>, <a href="gaya-dan-gravitasi.html" style="color:var(--accent-gold);text-decoration:underline">Ch. 02: Forces &amp; Gravity</a>, and <a href="biologi-sel-dan-klasifikasi.html" style="color:var(--accent-gold);text-decoration:underline">Ch. 11: Cell Biology &amp; Classification</a>.'
                  : 'Bab ini memuat ringkasan konsep Cambridge, simulator laboratorium interaktif, serta salon video YouTube berbahasa Inggris di bawah. Edisi <em>Deep-Dive Monograph</em> telah tersedia pada <a href="besaran-dan-satuan.html" style="color:var(--accent-gold);text-decoration:underline">Bab 01: Besaran &amp; Satuan</a>, <a href="gaya-dan-gravitasi.html" style="color:var(--accent-gold);text-decoration:underline">Bab 02: Gaya &amp; Gravitasi</a>, dan <a href="biologi-sel-dan-klasifikasi.html" style="color:var(--accent-gold);text-decoration:underline">Bab 11: Biologi Sel &amp; Klasifikasi</a>.'
              }
            </p>
          </div>
        </div>
        <figure class="plate-frame" style="margin:0">
          <div class="plate-image-wrap">
            <img src="../${rawUnit.image}" alt="${en ? 'Illustration' : 'Ilustrasi'} ${unit.title}" />
          </div>
          <div class="plate-meta-top">
            <span>PLATE ${plateNum} · ${rawUnit.strand.toUpperCase()}</span>
            <span>CAMBRIDGE 0893</span>
          </div>
          <figcaption class="plate-caption">
            <span class="caption-index">Plate ${plateNum}</span>
            <span>${unit.plateCaption}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section">
      <div class="container" style="display:flex;flex-direction:column;gap:38px">
        <div class="objectives-box">
          <div class="objectives-title">${en ? `Cambridge Learning Objectives (${unit.number}) — Tick When Mastered` : `Cambridge Learning Objectives (${unit.number}) — Centang Jika Sudah Paham`}</div>
          <ul class="objectives-list">${objectivesHtml}</ul>
        </div>

        <div class="concept-grid">${conceptsHtml}</div>

        <div class="formula-diagram-row">
          <div class="formula-plaque">
            <div>
              <div class="plaque-kicker">Key Cambridge Equation · ${formatFormulaHtml(unit.formula.title)}</div>
              <div class="formula-equation">${formatFormulaHtml(unit.formula.equation)}</div>
              <div class="formula-vars">${varsHtml}</div>
            </div>
            <div class="formula-example">${formatFormulaHtml(unit.formula.example)}</div>
          </div>
          <div class="diagram-card">
            <div class="diagram-card-header">
              <h4>${unit.diagramTitle}</h4>
              <span class="mono-tag">DIAGRAM</span>
            </div>
            <div class="diagram-stage">${localizeDiagramSvg(rawUnit.diagramSvg, en)}</div>
          </div>
        </div>

        <div id="babLabMount"></div>

        <div id="babMissionsMount"></div>

        <div id="babVideoMount"></div>

        <div class="editorial-callouts">
          <div class="misconception-card">
            <span class="section-eyebrow">${en ? 'Examiner’s Note · Common Student Traps' : 'Examiner’s Note · Jebakan Umum Siswa'}</span>
            <h4>${en ? 'Misconception vs Scientific Concept' : 'Miskonsepsi vs Konsep Ilmiah Cambridge'}</h4>
            <div class="misconception-grid">
              <div class="myth-box"><span class="box-tag">${en ? '✗ Common Misconception' : '✗ Miskonsepsi Umum'}</span><p>${unit.misconception.myth}</p></div>
              <div class="fact-box"><span class="box-tag">${en ? '✓ Scientific Concept' : '✓ Konsep Ilmiah'}</span><p>${unit.misconception.truth}</p></div>
            </div>
          </div>
          <div class="unit-funfact-card">
            <div>
              <span class="mono-tag">${en ? 'Did You Know?' : 'Tahukah Kamu?'}</span>
              <h4>${unit.curiosity.title}</h4>
              <p>${unit.curiosity.body}</p>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.7rem;color:#F6CC63;letter-spacing:0.1em">CAMBRIDGE SCIENTIFIC CURIOSITY</div>
          </div>
        </div>

        <div>
          <div class="objectives-title" style="margin-bottom:10px">${en ? `Key Bilingual Vocabulary (${unit.number})` : `Kosakata Bilingual Kunci (${unit.number})`}</div>
          <div class="unit-vocab-strip">${vocabHtml}</div>
        </div>

        <div class="studio-footer-cta">
          <div>
            <strong>${en ? `Test Your Mastery of ${unit.title}` : `Uji Pemahamanmu pada ${unit.title}`}</strong>
            <p style="font-size:0.86rem;color:var(--ink-secondary)">${en ? 'Practise Core, Extended, Challenge, and OSN questions for this chapter in the Practice Arena.' : 'Kerjakan paket latihan soal Core, Extended, Challenge, dan OSN khusus bab ini di Arena Latihan.'}</p>
          </div>
          <a href="../latihan.html?unit=${rawUnit.id}" class="btn btn-primary btn-sm">${en ? `Open ${unit.number} Practice →` : `Buka Latsol ${unit.number} →`}</a>
        </div>

        <nav class="chapter-next-bar" aria-label="${en ? 'Chapter navigation' : 'Navigasi antar bab'}">
          ${
            prevUnit
              ? `<a href="${unitLink(rawPrev)}" class="nav-card-link"><span class="nav-card-dir">${en ? '← Previous Chapter' : '← Bab Sebelumnya'}</span><span class="nav-card-title">${prevUnit.number} · ${prevUnit.shortTitle}</span></a>`
              : `<a href="../index.html" class="nav-card-link"><span class="nav-card-dir">${en ? '← Back' : '← Kembali'}</span><span class="nav-card-title">${en ? 'Home & Curriculum Map' : 'Beranda &amp; Peta Kurikulum'}</span></a>`
          }
          ${
            nextUnit
              ? `<a href="${unitLink(rawNext)}" class="nav-card-link align-right"><span class="nav-card-dir">${en ? 'Next Chapter →' : 'Bab Berikutnya →'}</span><span class="nav-card-title">${nextUnit.number} · ${nextUnit.shortTitle}</span></a>`
              : `<a href="../latihan.html" class="nav-card-link align-right"><span class="nav-card-dir">${en ? 'Final Challenge →' : 'Tantangan Akhir →'}</span><span class="nav-card-title">${en ? 'Complete Tiered Practice Arena' : 'Arena Latihan Soal Lengkap'}</span></a>`
          }
        </nav>
      </div>
    </section>
  `;

  mount.querySelectorAll('[data-obj-key]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      store.checkedObjectives[e.target.dataset.objKey] = e.target.checked;
      e.target.closest('.objective-item').classList.toggle('checked', e.target.checked);
      saveStore();
      updateHeaderMastery();
    });
  });

  labCleanup = mountLab(rawUnit.labId, mount.querySelector('#babLabMount'));
  mountLabMissions(rawUnit.labId, mount.querySelector('#babMissionsMount'), { onChange: updateHeaderMastery });
  renderVideoSalon(rawUnit.id, mount.querySelector('#babVideoMount'));
}

document.addEventListener('DOMContentLoaded', () => {
  if (isRedirecting) return;
  initSharedChrome({ onProgressReset: renderBab, onLangSwitch: renderBab });
  renderBab();
});
