import { CURRICULUM_UNITS } from './data/curriculum.js';
import { CURRICULUM_EN } from './data/curriculum-en.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import { QUIZZES_EN } from './data/quizzes-en.js';
import { CHAPTER_VIDEOS } from './data/videos.js';
import { initQuickSearch } from './quick-search.js';

export const STORAGE_KEY = 'physica_vii_cambridge_state_v2';
const LEGACY_KEY = 'physica_vii_cambridge_state_v1';

export const store = {
  checkedObjectives: {},
  completedSections: {},
  inlineChecks: {},
  completedMissions: {},
  quizAnswers: {},
  osnAnswers: {},
  theme: 'light',
  lang: 'id', // 'id' | 'en'
  fontScale: 1
};

const langListeners = new Set();

export function isEn() {
  return store.lang === 'en';
}

export function pick(idText, enText) {
  return store.lang === 'en' && enText !== undefined ? enText : idText;
}

export function onLangChange(fn) {
  if (typeof fn === 'function') langListeners.add(fn);
}

export function getLocalizedUnit(unit) {
  if (!unit || store.lang !== 'en') return unit;
  const tr = CURRICULUM_EN[unit.id];
  if (!tr) return unit;
  return {
    ...unit,
    ...tr,
    formula: tr.formula ? { ...unit.formula, ...tr.formula } : unit.formula
  };
}

export function getLocalizedQuiz(q) {
  if (!q || store.lang !== 'en') return q;
  const tr = QUIZZES_EN[q.id];
  return tr ? { ...q, ...tr } : q;
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.checkedObjectives) store.checkedObjectives = saved.checkedObjectives;
    if (saved.completedSections) store.completedSections = saved.completedSections;
    if (saved.inlineChecks) store.inlineChecks = saved.inlineChecks;
    if (saved.completedMissions) store.completedMissions = saved.completedMissions;
    if (saved.quizAnswers) store.quizAnswers = saved.quizAnswers;
    if (saved.osnAnswers) store.osnAnswers = saved.osnAnswers;
    if (saved.theme === 'dark' || saved.theme === 'light') store.theme = saved.theme;
    if (saved.lang === 'id' || saved.lang === 'en') store.lang = saved.lang;
    if (typeof saved.fontScale === 'number' && saved.fontScale >= 0.9 && saved.fontScale <= 1.25) {
      store.fontScale = saved.fontScale;
    }
  } catch (_) {}
}

export function saveStore() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        checkedObjectives: store.checkedObjectives,
        completedSections: store.completedSections,
        inlineChecks: store.inlineChecks,
        completedMissions: store.completedMissions,
        quizAnswers: store.quizAnswers,
        osnAnswers: store.osnAnswers,
        theme: store.theme,
        lang: store.lang,
        fontScale: store.fontScale
      })
    );
  } catch (_) {}
}

export function applyTheme() {
  document.documentElement.setAttribute('data-theme', store.theme);
}

export function formatFormulaHtml(raw) {
  if (!raw) return '';
  const escaped = String(raw)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/\^\(([^)]+)\)/g, '<sup>$1</sup>')
    .replace(/\^([A-Za-z0-9Δ−+-]+)/g, '<sup>$1</sup>')
    .replace(/_([A-Za-z0-9Δρ]+)/g, '<sub>$1</sub>');
}

const DIAGRAM_SVG_EN_MAP = [
  ['TEPAT (90°)', 'EXACT (90°)'],
  ['Melebur (0°C · Q=mL)', 'Melting (0°C · Q=mL)'],
  ['Mendidih (100°C)', 'Boiling (100°C)'],
  ['KALOR DIBERIKAN (Q) →', 'HEAT SUPPLIED (Q) →'],
  ['Luas = Perpindahan (s)', 'Area = Displacement (s)'],
  ['GLBB (a = gradien)', 'Accel. (a = gradient)'],
  ['GLB (a = 0)', 'Steady (a = 0)'],
  ['WAKTU (t, sekon)', 'TIME (t, seconds)'],
  ['Benda (s)', 'Object (s)'],
  ['Bayangan (s′)', 'Image (s′)'],
  ['Seri: A₁ = A₂', 'Series: A₁ = A₂'],
  ['MATAHARI', 'SUN'],
  ['BULAN', 'MOON'],
  ['BUMI', 'EARTH'],
  ['SEL TUMBUHAN (Dinding + Kloroplas)', 'PLANT CELL (Cell Wall + Chloroplasts)'],
  ['SEL HEWAN (Tanpa Dinding Sel)', 'ANIMAL CELL (No Cell Wall)'],
  ['Cahaya Pembatas', 'Light Limiting'],
  ['Plateau: CO₂ / Suhu Pembatas', 'Plateau: CO₂ / Temp Limiting'],
  ['INTENSITAS CAHAYA →', 'LIGHT INTENSITY →'],
  ['Amilase (pH 7)', 'Amylase (pH 7)'],
  ['SKALA pH (1 → 14)', 'pH SCALE (1 → 14)'],
  ['Produsen (Tumbuhan) · 10.000 kJ', 'Producers (Plants) · 10,000 kJ'],
  ['Konsumen I (Herbivora) · 1.000 kJ', 'Primary Consumers (Herbivores) · 1,000 kJ'],
  ['Konsumen II · 100 kJ', 'Secondary Consumers · 100 kJ'],
  ['PADAT (Teratur)', 'SOLID (Ordered)'],
  ['CAIR (Acak Rapat)', 'LIQUID (Close Random)'],
  ['GAS (Bebas Cepat)', 'GAS (Fast &amp; Free)'],
  ['1 e⁻ valensi', '1 valence e⁻'],
  ['7 NETRAL', '7 NEUTRAL'],
  ['← ASAM (pH &lt; 7)', '← ACIDIC (pH &lt; 7)'],
  ['BASA / ALKALI (pH &gt; 7) →', 'ALKALINE / BASE (pH &gt; 7) →'],
  ['Serbuk / Suhu Tinggi (Cepat)', 'Powder / High Temp (Fast)'],
  ['Bongkahan (Lebih Lambat)', 'Lumps (Slower)'],
  ['WAKTU REAKSI (t, sekon) →', 'REACTION TIME (t, seconds) →'],
  ['RESEPTOR', 'RECEPTOR'],
  ['(Kulit / Panas)', '(Skin / Heat)'],
  ['Neuron Sensorik', 'Sensory Neuron'],
  ['SUMSUM', 'SPINAL'],
  ['T. BELAKANG', 'CORD'],
  ['(Interneuron)', '(Relay Neuron)'],
  ['Neuron Motorik', 'Motor Neuron'],
  ['EFEKTOR', 'EFFECTOR'],
  ['(Otot Menarik)', '(Muscle Pulls)'],
  ['JALUR REFLEKS CEPAT — TANPA MENUNGGU OTAK SADAR', 'FAST REFLEX PATHWAY — BYPASSES CONSCIOUS BRAIN'],
  ['Ekstraksi: ELEKTROLISIS', 'Extraction: ELECTROLYSIS'],
  ['[ KARBON (C) ] — Batas Reduksi', '[ CARBON (C) ] — Reduction Line'],
  ['Ekstraksi: REDUKSI KARBON', 'Extraction: CARBON REDUCTION'],
  ['[ HIDROGEN (H) ] — Batas Asam', '[ HYDROGEN (H) ] — Acid Line'],
  ['Cu · Ag · Au (Logam Mulia)', 'Cu · Ag · Au (Noble Metals)'],
  ['Tidak Bereaksi dgn Asam', 'No Reaction With Acids']
];

export function localizeDiagramSvg(svgHtml, en = isEn()) {
  if (!svgHtml) return '';
  let out = String(svgHtml).replace(
    'F_a = ρ_f · g · V_celup',
    en
      ? 'F<tspan dy="2.5" font-size="75%">b</tspan><tspan dy="-2.5"> = ρ</tspan><tspan dy="2.5" font-size="75%">f</tspan><tspan dy="-2.5"> · g · V</tspan><tspan dy="2.5" font-size="75%">sub</tspan>'
      : 'F<tspan dy="2.5" font-size="75%">a</tspan><tspan dy="-2.5"> = ρ</tspan><tspan dy="2.5" font-size="75%">f</tspan><tspan dy="-2.5"> · g · V</tspan><tspan dy="2.5" font-size="75%">celup</tspan>'
  );
  if (en) {
    for (const [idTxt, enTxt] of DIAGRAM_SVG_EN_MAP) {
      out = out.split(idTxt).join(enTxt);
    }
  }
  return out;
}

export function applyStaticI18n() {
  const en = store.lang === 'en';
  document.documentElement.setAttribute('data-lang', store.lang);
  document.documentElement.lang = store.lang;

  document.querySelectorAll('[data-i18n-id]').forEach((el) => {
    el.textContent = en ? (el.dataset.i18nEn || el.dataset.i18nId) : el.dataset.i18nId;
  });

  document.querySelectorAll('[data-i18n-html-id]').forEach((el) => {
    el.innerHTML = en ? (el.dataset.i18nHtmlEn || el.dataset.i18nHtmlId) : el.dataset.i18nHtmlId;
  });

  document.querySelectorAll('[data-placeholder-id]').forEach((el) => {
    el.setAttribute('placeholder', en ? (el.dataset.placeholderEn || el.dataset.placeholderId) : el.dataset.placeholderId);
  });

  document.querySelectorAll('.lang-toggle-btn[data-set-lang]').forEach((btn) => {
    const active = btn.dataset.setLang === store.lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Bilingual brand subtitle & button accessible labels
  document.querySelectorAll('.brand-subtitle').forEach((el) => {
    if (el.textContent.includes('0893')) {
      if (el.closest('.site-header')) {
        el.textContent = en ? 'Cambridge 0893 · Science' : 'Cambridge 0893 · IPA SMP';
      } else {
        el.textContent = en ? 'Cambridge 0893 · Physics · Biology · Chemistry' : 'Cambridge 0893 · Fisika · Biologi · Kimia';
      }
    }
  });
  const progBtn = document.getElementById('openProgressBtn');
  if (progBtn) {
    const lbl = en ? 'Open Learning Progress Report' : 'Lihat Progres Belajar Anda';
    progBtn.setAttribute('aria-label', lbl);
    progBtn.setAttribute('title', lbl);
  }
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    const lbl = en ? 'Toggle Light / Dark Mode' : 'Ubah mode pencahayaan';
    themeBtn.setAttribute('aria-label', lbl);
    themeBtn.setAttribute('title', lbl);
  }
  const glSearch = document.getElementById('glossarySearch');
  if (glSearch) {
    glSearch.setAttribute('aria-label', en ? 'Search scientific terms' : 'Cari istilah sains');
  }
  const mobBtn = document.getElementById('mobileMenuBtn');
  if (mobBtn) {
    mobBtn.setAttribute('aria-label', en ? 'Open navigation menu' : 'Buka menu navigasi');
  }
}

export function setLang(nextLang) {
  if (nextLang !== 'id' && nextLang !== 'en') return;
  if (store.lang === nextLang) return;
  store.lang = nextLang;
  saveStore();
  applyStaticI18n();
  updateHeaderMastery();
  langListeners.forEach((fn) => {
    try { fn(store.lang); } catch (_) {}
  });
}

export function computeMastery() {
  const totalObjectives = CURRICULUM_UNITS.reduce((sum, u) => sum + u.objectives.length, 0);
  const doneObjectives = Object.values(store.checkedObjectives).filter(Boolean).length;

  const totalQuestions = TIERED_QUIZZES.length;
  const correctQuestions = Object.values(store.quizAnswers).filter((a) => a.correct).length;
  const attemptedQuestions = Object.keys(store.quizAnswers).length;

  const totalMissions = CURRICULUM_UNITS.length * 3;
  const doneMissions = Object.values(store.completedMissions || {}).filter(Boolean).length;

  const objRatio = totalObjectives ? doneObjectives / totalObjectives : 0;
  const quizRatio = totalQuestions ? correctQuestions / totalQuestions : 0;
  const missionRatio = totalMissions ? doneMissions / totalMissions : 0;
  const overallPct = Math.round((objRatio * 0.35 + quizRatio * 0.50 + missionRatio * 0.15) * 100);

  let rank = 'Junior Apprentice';
  if (overallPct >= 85) rank = 'Royal Society Laureate';
  else if (overallPct >= 60) rank = 'Cambridge Science Fellow';
  else if (overallPct >= 30) rank = 'Natural Philosopher';

  return {
    totalObjectives,
    doneObjectives,
    totalQuestions,
    correctQuestions,
    attemptedQuestions,
    totalMissions,
    doneMissions,
    overallPct,
    rank
  };
}

export function updateHeaderMastery() {
  const m = computeMastery();
  const el = document.getElementById('headerMasteryText');
  if (el) el.textContent = isEn() ? `${m.overallPct}% Mastered` : `${m.overallPct}% Dikuasai`;
}

function mountLangToggle() {
  const actions = document.querySelector('.header-actions');
  if (actions && !document.getElementById('langToggle')) {
    const wrap = document.createElement('div');
    wrap.id = 'langToggle';
    wrap.className = 'lang-toggle';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Language switcher Indonesia / English');
    wrap.innerHTML = `
      <button type="button" class="lang-toggle-btn" data-set-lang="id">ID</button>
      <button type="button" class="lang-toggle-btn" data-set-lang="en">EN</button>
    `;
    const firstChild = actions.firstElementChild;
    actions.insertBefore(wrap, firstChild);
  }

  document.querySelectorAll('.lang-toggle-btn[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.setLang));
  });
}

function autoTranslateCommonChrome() {
  // Automatically apply clean bilingual labels to shared nav, buttons & modal across all pages
  const navMap = [
    ['Beranda', 'Home'],
    ['Kurikulum VII–IX', 'Curriculum Gr. 7–9'],
    ['Kurikulum IPA', 'Science Curriculum'],
    ['OSN Fisika', 'OSN Science'],
    ['OSN IPA', 'OSN Science'],
    ['Bab 01 · Besaran', 'Ch. 01 · Quantities'],
    ['Bab 02 · Gravitasi', 'Ch. 02 · Gravity'],
    ['Akademi OSN', 'OSN Academy'],
    ['Latsol Berjenjang', 'Tiered Practice'],
    ['Kamus & Rumus', 'Glossary & Formulas'],
    ['Kamus & Fakta', 'Glossary & Facts'],
    ['Beranda & Peta Kurikulum IPA VII–IX', 'Home & Grade 7–9 Science Map'],
    ['Beranda & Peta Kurikulum VII–IX', 'Home & Grade 7–9 Curriculum Map'],
    ['Bab 01 · Besaran & Satuan (Lengkap)', 'Ch. 01 · Quantities & Units (Full)'],
    ['Bab 02 · Gaya & Gravitasi (Lengkap)', 'Ch. 02 · Forces & Gravity (Full)'],
    ['Bab 02 · Gaya, Gravitasi & Berat (Lengkap)', 'Ch. 02 · Forces, Gravity & Weight (Full)'],
    ['Bab 11 · Biologi Sel & Klasifikasi (Lengkap)', 'Ch. 11 · Cell Biology & Classification (Full)'],
    ['Akademi Persiapan OSN IPA SMP', 'OSN Science Prep Academy'],
    ['Akademi Persiapan OSN IPA Fisika', 'OSN Science Prep Academy'],
    ['Akademi OSN IPA Fisika 2025', 'OSN Science Academy 2025'],
    ['Arena Latihan Soal Berjenjang', 'Tiered Practice Arena'],
    ['Arena Latsol Berjenjang', 'Tiered Practice Arena'],
    ['Kamus Bilingual, Rumus & Fakta', 'Bilingual Glossary, Formulas & Facts'],
    ['Kamus, Rumus & Fakta Menarik', 'Glossary, Formulas & Curiosities'],
    ['Reset Semua Progres', 'Reset All Progress'],
    ['Lanjut Belajar', 'Continue Learning'],
    ['Laporan Penguasaan IPA SMP', 'Lower Secondary Science Mastery Report'],
    ['Laporan Penguasaan Fisika SMP', 'Lower Secondary Science Mastery Report'],
    ['Laporan Penguasaan Fisika VII', 'Lower Secondary Science Mastery Report'],
    ['Laporan Penguasaan Fisika', 'Science Mastery Report'],
    ['Laporan Penguasaan', 'Mastery Report']
  ];
  const lookup = new Map(navMap);

  document.querySelectorAll('.nav-link, .mobile-nav-link, #resetAllProgressBtn, #closeProgressOkBtn, #progressModalTitle').forEach((el) => {
    if (el.dataset.i18nId) return;
    const txt = el.textContent.trim();
    if (lookup.has(txt)) {
      el.dataset.i18nId = txt;
      el.dataset.i18nEn = lookup.get(txt);
    }
  });
}

export function renderVideoSalon(unitId, mountEl) {
  if (!mountEl) return;
  const videos = CHAPTER_VIDEOS[unitId] || [];
  if (!videos.length) {
    mountEl.innerHTML = '';
    return;
  }

  const en = isEn();
  const colsClass = videos.length >= 3 ? 'cols-3' : '';

  mountEl.innerHTML = `
    <div class="video-salon-box">
      <div class="video-salon-header">
        <div>
          <span class="section-eyebrow">${en ? 'CAMBRIDGE ENGLISH VIDEO SCREENING SALON' : 'SALON VIDEO REFERENSI CAMBRIDGE (BAHASA INGGRIS)'}</span>
          <h3>${en ? 'Curated English YouTube Lectures for This Chapter' : 'Video Penunjang Bahasa Inggris Standar Cambridge'}</h3>
          <p style="font-size:0.88rem;color:var(--ink-secondary);margin-top:6px;max-width:68ch">
            ${
              en
                ? 'Reinforce concepts with verified Cambridge IGCSE & UK GCSE Science tutorials in English. Click any play medallion to watch directly inside the page.'
                : 'Perkuat pemahaman sekaligus biasakan istilah IPA berbahasa Inggris berstandar Cambridge / GCSE. Klik tombol putar untuk menonton langsung di dalam halaman.'
            }
          </p>
        </div>
        <span class="mono-tag">EN AUDIO · ${videos.length} ${en ? 'VIDEOS' : 'VIDEO TERVERIFIKASI'}</span>
      </div>

      <div class="video-salon-grid ${colsClass}">
        ${videos
          .map(
            (v) => `
              <article class="video-card">
                <div class="video-stage" data-yt-stage="${v.id}">
                  <button type="button" class="video-thumb-btn" data-yt-play="${v.id}" data-yt-title="${v.title.replace(/"/g, '&quot;')}" aria-label="Play ${v.title.replace(/"/g, '')}">
                    <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title.replace(/"/g, '')}" loading="lazy" />
                    <span class="video-lang-tag">EN · CAMBRIDGE REF</span>
                    <span class="video-play-medallion" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
                    </span>
                  </button>
                </div>
                <div class="video-card-body">
                  <div class="video-channel-row">
                    <span class="video-channel-name">${v.channel}</span>
                    <span class="mono-tag" style="font-size:0.62rem;padding:2px 8px">${v.syllabusTag}</span>
                  </div>
                  <h4>${v.title}</h4>
                  <p class="video-takeaway">
                    <strong>${en ? 'Watch For:' : 'Fokus Simak:'}</strong> ${en ? v.focusEn : v.focusId}
                  </p>
                  <div class="video-card-foot">
                    <span style="color:var(--ink-muted);font-size:0.75rem">${en ? 'Click thumbnail to play' : 'Klik gambar untuk putar'}</span>
                    <a class="video-yt-ext" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">${en ? 'Watch on YouTube ↗' : 'Buka di YouTube ↗'}</a>
                  </div>
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    </div>
  `;

  mountEl.querySelectorAll('[data-yt-play]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vid = btn.dataset.ytPlay;
      const title = btn.dataset.ytTitle || 'Cambridge Physics Video';
      const stage = btn.closest('[data-yt-stage]');
      if (!stage) return;
      stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    });
  });
}

function detectChapterContext() {
  const path = window.location.pathname || '';
  if (!path.includes('/materi/')) return null;
  if (path.includes('besaran-dan-satuan')) return 'measurement';
  if (path.includes('gaya-dan-gravitasi')) return 'gravity';
  if (path.includes('biologi-sel-dan-klasifikasi')) return 'bio-cells';
  const params = new URLSearchParams(window.location.search);
  return params.get('unit') || 'energy';
}

function mountChapterQuickSwitcher() {
  const currentId = detectChapterContext();
  const bar = document.querySelector('.breadcrumb-inner');
  if (!currentId || !bar) return;

  const en = isEn();
  let select = document.getElementById('quickChapterSelect');
  if (!select) {
    select = document.createElement('select');
    select.id = 'quickChapterSelect';
    select.className = 'quick-chapter-select';
    select.addEventListener('change', (e) => {
      const targetId = e.target.value;
      if (!targetId || targetId === currentId) return;
      const href = DEEP_PAGES[targetId] ? DEEP_PAGES[targetId] : `bab.html?unit=${targetId}`;
      window.location.href = href;
    });

    const tools = bar.querySelector('.reading-tools');
    if (tools) {
      bar.insertBefore(select, tools);
    } else {
      bar.appendChild(select);
    }
  }

  select.setAttribute('aria-label', en ? 'Jump to another chapter' : 'Lompat ke bab lain');
  const groups = [
    { key: 'physics', label: en ? 'Physics (Ch. 01–10)' : 'Fisika (Bab 01–10)' },
    { key: 'biology', label: en ? 'Biology (Ch. 11–15)' : 'Biologi (Bab 11–15)' },
    { key: 'chemistry', label: en ? 'Chemistry (Ch. 16–20)' : 'Kimia (Bab 16–20)' }
  ];

  select.innerHTML = groups
    .map((g) => {
      const opts = CURRICULUM_UNITS.filter((u) => (u.subject || 'physics') === g.key)
        .map((raw) => {
          const u = getLocalizedUnit(raw);
          return `<option value="${raw.id}" ${raw.id === currentId ? 'selected' : ''}>${u.number} · ${u.shortTitle}</option>`;
        })
        .join('');
      return `<optgroup label="${g.label}">${opts}</optgroup>`;
    })
    .join('');
}

export function initSharedChrome({ onProgressReset, onLangSwitch } = {}) {
  loadStore();
  applyTheme();
  mountLangToggle();
  autoTranslateCommonChrome();
  applyStaticI18n();
  updateHeaderMastery();
  mountChapterQuickSwitcher();
  initQuickSearch();

  onLangChange(() => {
    mountChapterQuickSwitcher();
  });

  if (typeof onLangSwitch === 'function') {
    onLangChange(onLangSwitch);
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      store.theme = store.theme === 'light' ? 'dark' : 'light';
      applyTheme();
      saveStore();
    });
  }

  // Mobile nav drawer
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll progress bar
  const bar = document.getElementById('scrollProgress');
  if (bar) {
    window.addEventListener(
      'scroll',
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  // Progress Modal
  const modal = document.getElementById('progressModal');
  const openBtn = document.getElementById('openProgressBtn');
  const closeBtn = document.getElementById('closeProgressModal');
  const okBtn = document.getElementById('closeProgressOkBtn');
  const resetBtn = document.getElementById('resetAllProgressBtn');

  function renderModalBody() {
    const body = document.getElementById('progressModalBody');
    if (!body) return;
    const m = computeMastery();
    const en = isEn();

    const groups = [
      { key: 'physics', label: en ? 'Physics (10 Ch.)' : 'Fisika (10 Bab)', cls: 'subject-physics' },
      { key: 'biology', label: en ? 'Biology (5 Ch.)' : 'Biologi (5 Bab)', cls: 'subject-biology' },
      { key: 'chemistry', label: en ? 'Chemistry (5 Ch.)' : 'Kimia (5 Bab)', cls: 'subject-chemistry' }
    ];

    const groupedHtml = groups
      .map((g) => {
        const units = CURRICULUM_UNITS.filter((u) => (u.subject || 'physics') === g.key);
        let pctSum = 0;
        const rows = units
          .map((raw) => {
            const u = getLocalizedUnit(raw);
            const doneObj = raw.objectives.filter((_, i) => store.checkedObjectives[`${raw.id}-${i}`]).length;
            const unitQs = TIERED_QUIZZES.filter((q) => q.unitId === raw.id);
            const unitCorrect = unitQs.filter((q) => store.quizAnswers[q.id]?.correct).length;
            const objScore = raw.objectives.length ? doneObj / raw.objectives.length : 0;
            const quizScore = unitQs.length ? unitCorrect / unitQs.length : 0;
            const pct = Math.round((objScore * 0.5 + quizScore * 0.5) * 100);
            pctSum += pct;
            return `
              <div class="pb-row">
                <div class="pb-head">
                  <span><strong>${u.number}</strong> · ${u.shortTitle}</span>
                  <span style="font-family:var(--font-mono);color:var(--accent-gold)">${pct}%</span>
                </div>
                <div class="pb-bar"><div class="pb-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          })
          .join('');
        const avgPct = units.length ? Math.round(pctSum / units.length) : 0;
        return `
          <div class="modal-subject-group">
            <div class="modal-subject-head">
              <span class="subject-badge ${g.cls}">${g.label}</span>
              <span class="modal-subject-pct">${avgPct}%</span>
            </div>
            <div class="progress-breakdown">${rows}</div>
          </div>
        `;
      })
      .join('');

    body.innerHTML = `
      <div class="scholar-banner">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.66rem;letter-spacing:0.14em;color:#F6CC63;text-transform:uppercase">${en ? 'Academic Standing' : 'Peringkat Akademik'}</div>
          <div class="scholar-rank-title">${m.rank}</div>
          <div style="font-size:0.8rem;color:rgba(255,251,242,0.82);margin-top:4px">
            ${m.doneObjectives}/${m.totalObjectives} ${en ? 'Objectives' : 'Tujuan'} · ${m.doneMissions}/${m.totalMissions} ${en ? 'Lab Missions' : 'Misi Lab'} · ${m.correctQuestions}/${m.totalQuestions} ${en ? 'Quiz Correct' : 'Soal Benar'}
          </div>
        </div>
        <div class="scholar-pct">${m.overallPct}%</div>
      </div>
      ${groupedHtml}
    `;
  }

  if (modal && openBtn) {
    const close = () => { modal.hidden = true; };
    openBtn.addEventListener('click', () => {
      renderModalBody();
      modal.hidden = false;
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (okBtn) okBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        store.checkedObjectives = {};
        store.completedSections = {};
        store.inlineChecks = {};
        store.completedMissions = {};
        store.quizAnswers = {};
        store.osnAnswers = {};
        saveStore();
        updateHeaderMastery();
        renderModalBody();
        if (typeof onProgressReset === 'function') onProgressReset();
      });
    }
  }
}

export const DEEP_PAGES = {
  measurement: 'besaran-dan-satuan.html',
  gravity: 'gaya-dan-gravitasi.html',
  'bio-cells': 'biologi-sel-dan-klasifikasi.html'
};

export function getUnitHref(unitId, prefix = '') {
  if (DEEP_PAGES[unitId]) return `${prefix}materi/${DEEP_PAGES[unitId]}`;
  return `${prefix}materi/bab.html?unit=${unitId}`;
}
