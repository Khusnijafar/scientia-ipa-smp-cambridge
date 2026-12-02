import { CURIOSITY_FACTS } from './data/facts.js';
import { FORMULA_SHEET, BILINGUAL_GLOSSARY } from './data/glossary.js';
import { initSharedChrome, getUnitHref } from './shared.js';

let factFilter = 'all';

function renderFormulasAndGlossary() {
  document.getElementById('formulaList').innerHTML = FORMULA_SHEET.map(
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
      (g) => g.en.toLowerCase().includes(q) || g.id.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
    );
    const list = document.getElementById('glossaryList');
    if (!items.length) {
      list.innerHTML = `<p style="color:var(--ink-muted);font-size:0.88rem;padding:12px">Istilah “${query}” tidak ditemukan.</p>`;
      return;
    }
    list.innerHTML = items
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

function renderFacts() {
  const categories = ['all', ...new Set(CURIOSITY_FACTS.map((f) => f.category))];
  const pillsEl = document.getElementById('factFilterPills');

  pillsEl.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-pill ${factFilter === cat ? 'active' : ''}" data-fact-cat="${cat}">${cat === 'all' ? 'Semua Topik' : cat}</button>`
    )
    .join('');

  pillsEl.querySelectorAll('[data-fact-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      factFilter = btn.dataset.factCat;
      renderFacts();
    });
  });

  const filtered = factFilter === 'all' ? CURIOSITY_FACTS : CURIOSITY_FACTS.filter((f) => f.category === factFilter);
  document.getElementById('factsGrid').innerHTML = filtered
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
              <a href="${getUnitHref(f.unitId)}" style="color:var(--accent-gold);font-weight:600">Buka Bab →</a>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome();
  renderFormulasAndGlossary();
  renderFacts();
});
