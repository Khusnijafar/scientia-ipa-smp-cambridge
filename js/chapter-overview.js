import { CURRICULUM_UNITS } from './data/curriculum.js';
import { mountLab } from './labs.js';
import { initSharedChrome, store, saveStore, updateHeaderMastery, DEEP_PAGES } from './shared.js';

const params = new URLSearchParams(window.location.search);
const requestedId = params.get('unit') || 'energy';

// Redirect units that already have dedicated Deep-Dive Monograph pages
const isRedirecting = Boolean(DEEP_PAGES[requestedId]);
if (isRedirecting) {
  window.location.replace(DEEP_PAGES[requestedId]);
}

const unitIndex = Math.max(0, CURRICULUM_UNITS.findIndex((u) => u.id === requestedId));
const unit = CURRICULUM_UNITS[unitIndex] || CURRICULUM_UNITS[2];
const prevUnit = unitIndex > 0 ? CURRICULUM_UNITS[unitIndex - 1] : null;
const nextUnit = unitIndex < CURRICULUM_UNITS.length - 1 ? CURRICULUM_UNITS[unitIndex + 1] : null;

let labCleanup = () => {};

function unitLink(u) {
  return DEEP_PAGES[u.id] ? DEEP_PAGES[u.id] : `bab.html?unit=${u.id}`;
}

function renderBab() {
  labCleanup();
  labCleanup = () => {};

  document.title = `${unit.number}: ${unit.title} — Physica VII Cambridge`;
  document.getElementById('babBreadcrumb').textContent = `${unit.number} · ${unit.shortTitle}`;

  const mount = document.getElementById('babMount');
  const objectivesHtml = unit.objectives
    .map((obj, idx) => {
      const key = `${unit.id}-${idx}`;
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
    .map((v) => `<div><code>${v.symbol}</code> ${v.desc}</div>`)
    .join('');

  const vocabHtml = unit.vocab
    .map((v) => `<span class="vocab-pill"><strong>${v.en}</strong> — ${v.id}</span>`)
    .join('');

  mount.innerHTML = `
    <section class="chapter-opener">
      <div class="hero-blueprint-bg" aria-hidden="true"></div>
      <div class="container chapter-opener-grid" style="position:relative">
        <div>
          <div class="chapter-meta-row">
            <span class="mono-tag">${unit.number} · EDISI RINGKAS + LAB INTERAKTIF</span>
            <span class="mono-tag">SYLLABUS ${unit.syllabusCode}</span>
          </div>
          <h1 class="chapter-display-title">${unit.title}</h1>
          <div class="chapter-display-en">${unit.enTitle}</div>
          <p class="chapter-lead">${unit.overview}</p>
          <div class="editorial-note" style="margin:0">
            <div class="editorial-note-title">Status Edisi Deep-Dive</div>
            <p style="font-size:0.86rem">
              Bab ini tampil dalam edisi ringkas lengkap dengan simulator laboratorium interaktif. Edisi <em>Deep-Dive Monograph</em> telah hadir pada <a href="besaran-dan-satuan.html" style="color:var(--accent-gold);text-decoration:underline">Bab 01: Besaran &amp; Satuan</a> dan <a href="gaya-dan-gravitasi.html" style="color:var(--accent-gold);text-decoration:underline">Bab 02: Gaya &amp; Gravitasi</a>; bab lainnya akan menyusul!
            </p>
          </div>
        </div>
        <figure class="plate-frame" style="margin:0">
          <div class="plate-meta-top">
            <span>PLATE ${unit.number.replace('Unit ', '')} · ${unit.strand.toUpperCase()}</span>
            <span>CAMBRIDGE 0893</span>
          </div>
          <div class="plate-image-wrap">
            <img src="../${unit.image}" alt="Ilustrasi ${unit.title}" />
          </div>
          <figcaption class="plate-caption">
            <span class="caption-index">Plate ${unit.number.replace('Unit ', '')}</span>
            <span>${unit.plateCaption}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="section">
      <div class="container" style="display:flex;flex-direction:column;gap:38px">
        <div class="objectives-box">
          <div class="objectives-title">Cambridge Learning Objectives (${unit.number}) — Centang Jika Sudah Paham</div>
          <ul class="objectives-list">${objectivesHtml}</ul>
        </div>

        <div class="concept-grid">${conceptsHtml}</div>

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

        <div id="babLabMount"></div>

        <div class="editorial-callouts">
          <div class="misconception-card">
            <span class="section-eyebrow">Examiner’s Note · Jebakan Umum Siswa</span>
            <h4>Miskonsepsi vs Konsep Ilmiah Cambridge</h4>
            <div class="misconception-grid">
              <div class="myth-box"><span class="box-tag">✗ Miskonsepsi Umum</span><p>${unit.misconception.myth}</p></div>
              <div class="fact-box"><span class="box-tag">✓ Konsep Ilmiah</span><p>${unit.misconception.truth}</p></div>
            </div>
          </div>
          <div class="unit-funfact-card">
            <div>
              <span class="mono-tag">Tahukah Kamu?</span>
              <h4>${unit.curiosity.title}</h4>
              <p>${unit.curiosity.body}</p>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.7rem;color:#D4AE66;letter-spacing:0.1em">CAMBRIDGE SCIENTIFIC CURIOSITY</div>
          </div>
        </div>

        <div>
          <div class="objectives-title" style="margin-bottom:10px">Kosakata Bilingual Kunci (${unit.number})</div>
          <div class="unit-vocab-strip">${vocabHtml}</div>
        </div>

        <div class="studio-footer-cta">
          <div>
            <strong>Uji Pemahamanmu pada ${unit.title}</strong>
            <p style="font-size:0.86rem;color:var(--ink-secondary)">Kerjakan paket latihan soal Core, Extended, dan Challenge khusus bab ini di Arena Latihan.</p>
          </div>
          <a href="../latihan.html?unit=${unit.id}" class="btn btn-primary btn-sm">Buka Latsol ${unit.number} →</a>
        </div>

        <nav class="chapter-next-bar" aria-label="Navigasi antar bab">
          ${
            prevUnit
              ? `<a href="${unitLink(prevUnit)}" class="nav-card-link"><span class="nav-card-dir">← Bab Sebelumnya</span><span class="nav-card-title">${prevUnit.number} · ${prevUnit.shortTitle}</span></a>`
              : `<a href="../index.html" class="nav-card-link"><span class="nav-card-dir">← Kembali</span><span class="nav-card-title">Beranda &amp; Peta Kurikulum</span></a>`
          }
          ${
            nextUnit
              ? `<a href="${unitLink(nextUnit)}" class="nav-card-link align-right"><span class="nav-card-dir">Bab Berikutnya →</span><span class="nav-card-title">${nextUnit.number} · ${nextUnit.shortTitle}</span></a>`
              : `<a href="../latihan.html" class="nav-card-link align-right"><span class="nav-card-dir">Tantangan Akhir →</span><span class="nav-card-title">Arena Latihan Soal Lengkap</span></a>`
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

  labCleanup = mountLab(unit.labId, mount.querySelector('#babLabMount'));
}

document.addEventListener('DOMContentLoaded', () => {
  if (isRedirecting) return;
  initSharedChrome({ onProgressReset: renderBab });
  renderBab();
});
