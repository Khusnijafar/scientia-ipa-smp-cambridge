/* ==========================================================================
   Scientia SMP — Global Quick Search Palette (⌘K / Ctrl+K / Header Trigger)
   Searches across all Chapters (ID+EN), Formulas (Cambridge + OSN),
   Bilingual Glossary, and OSN Science Domains across every page.
   ========================================================================== */
import { CURRICULUM_UNITS } from './data/curriculum.js';
import { CURRICULUM_EN } from './data/curriculum-en.js';
import { FORMULA_SHEET, BILINGUAL_GLOSSARY } from './data/glossary.js';
import { OSN_DOMAINS, OSN_FORMULAS } from './data/osn-bank.js';
import { FORMULAS_EN, GLOSSARY_DEF_EN, OSN_DOMAINS_EN, OSN_FORMULAS_EN } from './data/content-en.js';
import { isEn, onLangChange, formatFormulaHtml, getUnitHref } from './shared.js';

let searchIndex = null;

function getRootPrefix() {
  return (window.location.pathname || '').includes('/materi/') ? '../' : '';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightText(text, query) {
  const safe = escapeHtml(text);
  const q = query.trim();
  if (!q) return safe;
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark>$1</mark>');
}

function buildSearchIndex() {
  if (searchIndex) return searchIndex;
  const prefix = getRootPrefix();
  const items = [];

  // 1. All 18 Curriculum Chapters
  CURRICULUM_UNITS.forEach((raw) => {
    const tr = CURRICULUM_EN[raw.id] || {};
    const subj = raw.subject || 'physics';
    const subjId = subj === 'biology' ? 'Biologi' : subj === 'chemistry' ? 'Kimia' : 'Fisika';
    const subjEn = subj === 'biology' ? 'Biology' : subj === 'chemistry' ? 'Chemistry' : 'Physics';
    const conceptBlob = [
      ...(raw.concepts || []).map((c) => `${c.title} ${c.body}`),
      ...(tr.concepts || []).map((c) => `${c.title} ${c.body}`),
      ...(raw.objectives || []),
      ...(tr.objectives || []),
      ...(raw.vocab || []).map((v) => `${v.en} ${v.id}`)
    ].join(' ');

    items.push({
      type: 'chapter',
      id: `ch-${raw.id}`,
      subject: subj,
      badgeId: `${raw.number} · ${subjId}`,
      badgeEn: `${tr.number || raw.number} · ${subjEn}`,
      titleId: raw.title,
      titleEn: tr.title || raw.enTitle || raw.title,
      subId: `${raw.syllabusCode} · ${raw.summary}`,
      subEn: `${raw.syllabusCode} · ${tr.summary || raw.summary}`,
      eqId: raw.formula?.equation || '',
      eqEn: tr.formula?.equation || raw.formula?.equation || '',
      href: getUnitHref(raw.id, prefix),
      haystack: `${raw.number} ${tr.number || ''} ${raw.title} ${raw.shortTitle} ${raw.enTitle || ''} ${tr.title || ''} ${tr.shortTitle || ''} ${raw.syllabusCode} ${raw.strand} ${subjId} ${subjEn} ${raw.summary} ${tr.summary || ''} ${conceptBlob}`.toLowerCase()
    });
  });

  // 2. Reference Formula Sheet (24 formulas)
  FORMULA_SHEET.forEach((f, i) => {
    const tr = FORMULAS_EN[i] || {};
    const eqEn = tr.equation || f.equation;
    items.push({
      type: 'formula',
      id: `fs-${i}`,
      badgeId: f.unit,
      badgeEn: tr.unit || f.unit,
      titleId: f.title,
      titleEn: tr.title || f.title,
      subId: f.desc,
      subEn: tr.desc || f.desc,
      eqId: f.equation,
      eqEn,
      href: `${prefix}referensi.html#rumus`,
      haystack: `${f.title} ${tr.title || ''} ${f.unit} ${tr.unit || ''} ${f.equation} ${eqEn} ${f.desc} ${tr.desc || ''}`.toLowerCase()
    });
  });

  // 3. OSN Golden Formulas (16 formulas)
  OSN_FORMULAS.forEach((f, i) => {
    const tr = OSN_FORMULAS_EN[i] || {};
    const eqEn = tr.eq || f.eq;
    items.push({
      type: 'formula',
      id: `osnf-${i}`,
      badgeId: `OSN · ${f.domain}`,
      badgeEn: `OSN · ${tr.domain || f.domain}`,
      titleId: f.name,
      titleEn: tr.name || f.name,
      subId: 'Rumus Emas Olimpiade Sains Nasional IPA SMP',
      subEn: 'National Science Olympiad (OSN) Golden Formula',
      eqId: f.eq,
      eqEn,
      href: `${prefix}osn.html#rumus-osn`,
      haystack: `osn ${f.domain} ${tr.domain || ''} ${f.name} ${tr.name || ''} ${f.eq} ${eqEn}`.toLowerCase()
    });
  });

  // 4. Bilingual Glossary Terms
  BILINGUAL_GLOSSARY.forEach((g, i) => {
    const defEn = GLOSSARY_DEF_EN[g.en] || g.def;
    items.push({
      type: 'glossary',
      id: `gl-${i}`,
      badgeId: 'Kamus Bilingual',
      badgeEn: 'Bilingual Glossary',
      titleId: `${g.id} (${g.en})`,
      titleEn: `${g.en} (${g.id})`,
      subId: g.def,
      subEn: defEn,
      eqId: '',
      eqEn: '',
      href: `${prefix}referensi.html?q=${encodeURIComponent(g.en)}#kamus`,
      haystack: `${g.en} ${g.id} ${g.def} ${defEn}`.toLowerCase()
    });
  });

  // 5. OSN Domains (10 domains)
  OSN_DOMAINS.forEach((d) => {
    const tr = OSN_DOMAINS_EN[d.id] || {};
    items.push({
      type: 'osn',
      id: `osnd-${d.id}`,
      badgeId: `OSN · Bobot ~${d.weight}`,
      badgeEn: `OSN · Weight ~${d.weight}`,
      titleId: d.name,
      titleEn: tr.name || d.name,
      subId: d.topics,
      subEn: tr.topics || d.topics,
      eqId: '',
      eqEn: '',
      href: `${prefix}osn.html?domain=${encodeURIComponent(d.id)}#bank-osn`,
      haystack: `osn ${d.id} ${d.name} ${tr.name || ''} ${d.topics} ${tr.topics || ''}`.toLowerCase()
    });
  });

  searchIndex = items;
  return items;
}

function scoreItem(item, tokens, fullQuery, en) {
  const title = (en ? item.titleEn : item.titleId).toLowerCase();
  const altTitle = (en ? item.titleId : item.titleEn).toLowerCase();
  const eq = (en ? item.eqEn : item.eqId).toLowerCase();
  const badge = (en ? item.badgeEn : item.badgeId).toLowerCase();

  for (const tok of tokens) {
    if (!item.haystack.includes(tok)) return 0;
  }

  let score = 10;
  if (title === fullQuery || altTitle === fullQuery) score += 120;
  else if (title.startsWith(fullQuery) || altTitle.startsWith(fullQuery)) score += 75;
  else if (title.includes(fullQuery) || altTitle.includes(fullQuery)) score += 45;

  if (badge.includes(fullQuery)) score += 25;
  if (eq && eq.includes(fullQuery)) score += 30;
  if (item.type === 'chapter') score += 8;
  else if (item.type === 'formula') score += 5;

  return score;
}

export function initQuickSearch() {
  if (document.getElementById('quickSearchModal')) return;

  // 1. Inject header search trigger button inside .header-actions
  const actions = document.querySelector('.header-actions');
  let headerBtn = document.getElementById('openQuickSearchBtn');
  if (actions && !headerBtn) {
    headerBtn = document.createElement('button');
    headerBtn.type = 'button';
    headerBtn.id = 'openQuickSearchBtn';
    headerBtn.className = 'qs-trigger-btn';
    headerBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="M20 20l-3.6-3.6"></path>
      </svg>
      <span class="qs-trigger-label"></span>
      <kbd class="qs-trigger-kbd">⌘K</kbd>
    `;
    actions.insertBefore(headerBtn, actions.firstElementChild);
  }

  // 2. Also add a mobile drawer search link for convenience
  const mobileNav = document.getElementById('mobileNav');
  let mobSearchBtn = document.getElementById('mobileQuickSearchBtn');
  if (mobileNav && !mobSearchBtn) {
    mobSearchBtn = document.createElement('button');
    mobSearchBtn.type = 'button';
    mobSearchBtn.id = 'mobileQuickSearchBtn';
    mobSearchBtn.className = 'mobile-nav-link mobile-search-trigger';
    mobileNav.insertBefore(mobSearchBtn, mobileNav.firstElementChild);
  }

  // 3. Inject Quick Search Modal into body
  const backdrop = document.createElement('div');
  backdrop.id = 'quickSearchModal';
  backdrop.className = 'modal-backdrop qs-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'qsModalHeading');
  backdrop.innerHTML = `
    <div class="modal-card qs-card">
      <div class="qs-input-row">
        <svg class="qs-search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7"></circle>
          <path d="M20 20l-3.6-3.6"></path>
        </svg>
        <h2 id="qsModalHeading" class="sr-only">Global Quick Search</h2>
        <input type="search" id="qsInput" class="qs-input" autocomplete="off" spellcheck="false" />
        <button type="button" class="icon-btn qs-close-btn" id="qsCloseBtn" aria-label="Tutup pencarian">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>
        </button>
      </div>
      <div class="qs-filters" id="qsFilters" role="tablist"></div>
      <div class="qs-results" id="qsResults" role="listbox"></div>
      <div class="qs-footer">
        <span id="qsCountText"></span>
        <span class="qs-kbd-hints" id="qsKbdHints"></span>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const input = backdrop.querySelector('#qsInput');
  const filtersEl = backdrop.querySelector('#qsFilters');
  const resultsEl = backdrop.querySelector('#qsResults');
  const countEl = backdrop.querySelector('#qsCountText');
  const hintsEl = backdrop.querySelector('#qsKbdHints');
  const closeBtn = backdrop.querySelector('#qsCloseBtn');

  let activeCat = 'all';
  let activeIdx = 0;
  let currentMatches = [];

  const SUGGESTIONS_ID = ['Besaran Pokok', 'Gravitasi', 'Refleks', 'Reaktivitas', 'Osmosis', 'Hukum Ohm', 'pH', 'OSN'];
  const SUGGESTIONS_EN = ['SI Units', 'Gravity', 'Reflex Arc', 'Reactivity', 'Osmosis', 'Ohm’s Law', 'pH', 'OSN'];

  function syncChromeLabels() {
    const en = isEn();
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    const kbdTxt = isMac ? '⌘K' : 'Ctrl+K';

    if (headerBtn) {
      const lbl = en ? 'Quick Search (Chapters, Formulas, Glossary)' : 'Cari Cepat (Bab, Rumus, Kamus)';
      headerBtn.setAttribute('aria-label', lbl);
      headerBtn.setAttribute('title', `${lbl} (${kbdTxt})`);
      const labelSpan = headerBtn.querySelector('.qs-trigger-label');
      const kbdEl = headerBtn.querySelector('.qs-trigger-kbd');
      if (labelSpan) labelSpan.textContent = en ? 'Search' : 'Cari';
      if (kbdEl) kbdEl.textContent = kbdTxt;
    }

    if (mobSearchBtn) {
      mobSearchBtn.textContent = en ? '🔍 Quick Search (Chapters · Formulas · Glossary)' : '🔍 Cari Cepat (Bab · Rumus · Kamus)';
    }

    const chCount = CURRICULUM_UNITS.length;
    input.setAttribute('placeholder', en ? `Search ${chCount} chapters, formulas, glossary, OSN…` : `Cari ${chCount} bab, rumus, kamus istilah, atau OSN…`);
    input.setAttribute('aria-label', en ? 'Search across chapters, formulas, and glossary' : 'Cari lintas bab, rumus, dan kamus');
    closeBtn.setAttribute('aria-label', en ? 'Close search' : 'Tutup pencarian');
    hintsEl.innerHTML = en
      ? '<kbd>↑↓</kbd> Navigate · <kbd>↵</kbd> Open · <kbd>Esc</kbd> Close'
      : '<kbd>↑↓</kbd> Pilih · <kbd>↵</kbd> Buka · <kbd>Esc</kbd> Tutup';

    renderFilters();
    if (!backdrop.hidden) renderResults();
  }

  function renderFilters() {
    const en = isEn();
    const chCount = CURRICULUM_UNITS.length;
    const fCount = FORMULA_SHEET.length + OSN_FORMULAS.length;
    const gCount = BILINGUAL_GLOSSARY.length;
    const tabs = [
      { id: 'all', label: en ? 'All' : 'Semua' },
      { id: 'chapter', label: en ? `Chapters (${chCount})` : `Bab (${chCount})` },
      { id: 'formula', label: en ? `Formulas (${fCount})` : `Rumus (${fCount})` },
      { id: 'glossary', label: en ? `Glossary (${gCount})` : `Kamus (${gCount})` },
      { id: 'osn', label: en ? 'OSN Domains' : 'Bidang OSN' }
    ];
    filtersEl.innerHTML = tabs
      .map((t) => `<button type="button" class="qs-filter-chip ${activeCat === t.id ? 'active' : ''}" data-qcat="${t.id}" role="tab" aria-selected="${activeCat === t.id}">${t.label}</button>`)
      .join('');

    filtersEl.querySelectorAll('[data-qcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.qcat;
        activeIdx = 0;
        renderFilters();
        renderResults();
        input.focus();
      });
    });
  }

  function renderResults() {
    const en = isEn();
    const allItems = buildSearchIndex();
    const rawQuery = input.value.trim();
    const qLower = rawQuery.toLowerCase();
    const pool = activeCat === 'all' ? allItems : allItems.filter((x) => x.type === activeCat);

    if (!rawQuery) {
      const quickList = pool.slice(0, 8);
      currentMatches = quickList;
      activeIdx = Math.min(activeIdx, Math.max(0, quickList.length - 1));
      const chips = (en ? SUGGESTIONS_EN : SUGGESTIONS_ID)
        .map((s) => `<button type="button" class="qs-suggest-chip" data-qs-fill="${escapeHtml(s)}">${escapeHtml(s)}</button>`)
        .join('');

      resultsEl.innerHTML = `
        <div class="qs-suggest-wrap">
          <div class="qs-section-label">${en ? 'Popular Searches' : 'Pencarian Populer'}</div>
          <div class="qs-suggest-chips">${chips}</div>
        </div>
        <div class="qs-section-label" style="margin-top:6px">${en ? 'Quick Jump' : 'Akses Cepat'}</div>
        ${renderItemsHtml(quickList, '', en)}
      `;
      countEl.textContent = en ? `${allItems.length} indexed items (ID & EN)` : `${allItems.length} entri terindeks (ID & EN)`;
      bindResultListeners();
      return;
    }

    const tokens = qLower.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of pool) {
      const sc = scoreItem(item, tokens, qLower, en);
      if (sc > 0) scored.push({ item, sc });
    }
    scored.sort((a, b) => b.sc - a.sc);
    currentMatches = scored.slice(0, 24).map((x) => x.item);
    activeIdx = Math.min(activeIdx, Math.max(0, currentMatches.length - 1));

    if (!currentMatches.length) {
      resultsEl.innerHTML = `
        <div class="qs-empty">
          <strong>${en ? `No results for “${escapeHtml(rawQuery)}”` : `Tidak ditemukan hasil untuk “${escapeHtml(rawQuery)}”`}</strong>
          <p>${en ? 'Try searching in Indonesian or English (e.g. osmosis, gravity, ohm, pH, vernier).' : 'Coba kata kunci dalam bahasa Indonesia atau Inggris (mis. osmosis, gravitasi, ohm, pH, jangka sorong).'}</p>
        </div>
      `;
      countEl.textContent = en ? '0 matches' : '0 hasil';
      return;
    }

    resultsEl.innerHTML = renderItemsHtml(currentMatches, rawQuery, en);
    countEl.textContent = en
      ? `Showing ${currentMatches.length} of ${scored.length} matches`
      : `Menampilkan ${currentMatches.length} dari ${scored.length} hasil`;
    bindResultListeners();
  }

  function renderItemsHtml(list, rawQuery, en) {
    const typeLabels = {
      chapter: { id: 'Bab', en: 'Chapter', cls: 'qs-type-chapter' },
      formula: { id: 'Rumus', en: 'Formula', cls: 'qs-type-formula' },
      glossary: { id: 'Kamus', en: 'Glossary', cls: 'qs-type-glossary' },
      osn: { id: 'OSN', en: 'OSN', cls: 'qs-type-osn' }
    };

    return list
      .map((item, idx) => {
        const tl = typeLabels[item.type] || typeLabels.chapter;
        const title = en ? item.titleEn : item.titleId;
        const sub = en ? item.subEn : item.subId;
        const badge = en ? item.badgeEn : item.badgeId;
        const eq = en ? item.eqEn : item.eqId;
        return `
          <a href="${item.href}" class="qs-item ${idx === activeIdx ? 'active' : ''}" data-qs-idx="${idx}" role="option" aria-selected="${idx === activeIdx}">
            <div class="qs-item-top">
              <span class="qs-type-pill ${tl.cls}">${en ? tl.en : tl.id}</span>
              <span class="qs-item-badge">${escapeHtml(badge)}</span>
            </div>
            <div class="qs-item-title">${rawQuery ? highlightText(title, rawQuery) : formatFormulaHtml(title)}</div>
            ${eq ? `<div class="qs-item-eq">${formatFormulaHtml(eq)}</div>` : ''}
            <div class="qs-item-sub">${rawQuery ? highlightText(sub, rawQuery) : formatFormulaHtml(sub)}</div>
          </a>
        `;
      })
      .join('');
  }

  function bindResultListeners() {
    resultsEl.querySelectorAll('[data-qs-fill]').forEach((chip) => {
      chip.addEventListener('click', () => {
        input.value = chip.dataset.qsFill;
        activeIdx = 0;
        renderResults();
        input.focus();
      });
    });

    resultsEl.querySelectorAll('.qs-item').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        activeIdx = parseInt(row.dataset.qsIdx, 10);
        updateActiveHighlight();
      });
      row.addEventListener('click', () => {
        close();
      });
    });
  }

  function updateActiveHighlight() {
    resultsEl.querySelectorAll('.qs-item').forEach((el, i) => {
      const isAct = i === activeIdx;
      el.classList.toggle('active', isAct);
      el.setAttribute('aria-selected', String(isAct));
      if (isAct) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function open() {
    backdrop.hidden = false;
    activeIdx = 0;
    renderResults();
    requestAnimationFrame(() => {
      input.focus();
      input.select();
    });
  }

  function close() {
    backdrop.hidden = true;
  }

  headerBtn?.addEventListener('click', open);
  mobSearchBtn?.addEventListener('click', () => {
    if (mobileNav) {
      mobileNav.hidden = true;
      document.getElementById('mobileMenuBtn')?.setAttribute('aria-expanded', 'false');
    }
    open();
  });
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  input.addEventListener('input', () => {
    activeIdx = 0;
    renderResults();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentMatches.length) {
        activeIdx = (activeIdx + 1) % currentMatches.length;
        updateActiveHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentMatches.length) {
        activeIdx = (activeIdx - 1 + currentMatches.length) % currentMatches.length;
        updateActiveHighlight();
      }
    } else if (e.key === 'Enter' && currentMatches[activeIdx]) {
      e.preventDefault();
      const targetHref = currentMatches[activeIdx].href;
      close();
      window.location.href = targetHref;
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) open();
      else close();
      return;
    }
    if (e.key === '/' && backdrop.hidden) {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !document.activeElement?.isContentEditable) {
        e.preventDefault();
        open();
      }
      return;
    }
    if (e.key === 'Escape' && !backdrop.hidden) {
      close();
    }
  });

  onLangChange(syncChromeLabels);
  syncChromeLabels();
}
