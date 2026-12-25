import { CURIOSITY_FACTS } from './data/facts.js';
import { FORMULA_SHEET, BILINGUAL_GLOSSARY } from './data/glossary.js';
import { FACTS_EN, FORMULAS_EN, GLOSSARY_DEF_EN } from './data/content-en.js';
import { initSharedChrome, getUnitHref, isEn, formatFormulaHtml } from './shared.js';

let factFilter = 'all';

function locFact(f) {
  if (!isEn()) return f;
  const tr = FACTS_EN[f.id];
  return tr ? { ...f, ...tr } : f;
}

function renderFormulasAndGlossary() {
  const en = isEn();
  document.getElementById('formulaList').innerHTML = FORMULA_SHEET.map((f, i) => {
    const tr = en ? FORMULAS_EN[i] : null;
    const eqRaw = tr && tr.equation ? tr.equation : f.equation;
    return `
      <div class="formula-item">
        <div class="formula-item-info">
          <div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--accent-gold);text-transform:uppercase;letter-spacing:0.1em">${tr ? tr.unit : f.unit}</div>
          <h4>${formatFormulaHtml(tr ? tr.title : f.title)}</h4>
          <p>${formatFormulaHtml(tr ? tr.desc : f.desc)}</p>
        </div>
        <div class="formula-item-eq">${formatFormulaHtml(eqRaw)}</div>
      </div>
    `;
  }).join('');

  drawGlossary(document.getElementById('glossarySearch')?.value || '');
}

function drawGlossary(query = '') {
  const en = isEn();
  const q = query.trim().toLowerCase();
  const items = BILINGUAL_GLOSSARY.filter((g) => {
    const defText = en ? (GLOSSARY_DEF_EN[g.en] || g.def) : g.def;
    return (
      g.en.toLowerCase().includes(q) ||
      g.id.toLowerCase().includes(q) ||
      defText.toLowerCase().includes(q)
    );
  });
  const list = document.getElementById('glossaryList');
  if (!items.length) {
    list.innerHTML = `<p style="color:var(--ink-muted);font-size:0.88rem;padding:12px">${en ? `Term “${query}” was not found.` : `Istilah “${query}” tidak ditemukan.`}</p>`;
    return;
  }
  list.innerHTML = items
    .map((g) => {
      const defText = en ? (GLOSSARY_DEF_EN[g.en] || g.def) : g.def;
      return `
        <div class="glossary-entry">
          <div class="glossary-head">
            <span class="glossary-en">${g.en}</span>
            <span class="glossary-id">${g.id}</span>
          </div>
          <p class="glossary-def">${formatFormulaHtml(defText)}</p>
        </div>
      `;
    })
    .join('');
}

function renderFacts() {
  const en = isEn();
  const localized = CURIOSITY_FACTS.map(locFact);
  const categories = ['all', ...new Set(CURIOSITY_FACTS.map((f) => f.category))];
  const catLabel = (rawCat) => {
    if (rawCat === 'all') return en ? 'All Topics' : 'Semua Topik';
    if (!en) return rawCat;
    const sample = CURIOSITY_FACTS.find((f) => f.category === rawCat);
    return sample && FACTS_EN[sample.id] ? FACTS_EN[sample.id].category : rawCat;
  };

  const pillsEl = document.getElementById('factFilterPills');
  pillsEl.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-pill ${factFilter === cat ? 'active' : ''}" data-fact-cat="${cat}">${catLabel(cat)}</button>`
    )
    .join('');

  pillsEl.querySelectorAll('[data-fact-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      factFilter = btn.dataset.factCat;
      renderFacts();
    });
  });

  const filtered =
    factFilter === 'all'
      ? localized
      : localized.filter((_, idx) => CURIOSITY_FACTS[idx].category === factFilter);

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
            <div class="fact-highlight-stat">${formatFormulaHtml(f.stat)}</div>
            <div class="fact-footer" style="margin-top:12px">
              <span>${f.figure}</span>
              <a href="${getUnitHref(f.unitId)}" style="color:var(--accent-gold);font-weight:600">${en ? 'Open Chapter →' : 'Buka Bab →'}</a>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderAllRef() {
  renderFormulasAndGlossary();
  renderFacts();
}

document.addEventListener('DOMContentLoaded', () => {
  initSharedChrome({ onLangSwitch: renderAllRef });
  const searchInput = document.getElementById('glossarySearch');
  if (searchInput) {
    const initialQ = new URLSearchParams(window.location.search).get('q');
    if (initialQ) searchInput.value = initialQ;
    searchInput.addEventListener('input', (e) => drawGlossary(e.target.value));
  }
  document.getElementById('printRefBtn')?.addEventListener('click', () => window.print());
  renderAllRef();
});
