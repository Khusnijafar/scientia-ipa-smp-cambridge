/* ==========================================================================
   Scientia SMP — 10 Interactive Biology & Chemistry Virtual Laboratories
   Bilingual (ID / EN) interactive SVG & calculation simulators.
   ========================================================================== */
import { isEn } from './shared.js';

export function mountBioChemLab(labId, container) {
  switch (labId) {
    case 'bio-cells': return mountCellOsmosisLab(container);
    case 'bio-plants': return mountPhotosynthesisLab(container);
    case 'bio-human': return mountHumanEnzymeHeartLab(container);
    case 'bio-nervous': return mountNervousMuscleLab(container);
    case 'bio-genetics': return mountGeneticsLab(container);
    case 'chem-matter': return mountMatterLab(container);
    case 'chem-atoms': return mountBohrAtomLab(container);
    case 'chem-acids': return mountPhLab(container);
    case 'chem-reactivity': return mountReactivityLab(container);
    case 'chem-reactions': return mountReactionRateLab(container);
    default: return () => {};
  }
}

/* 1. BIOLOGY LAB: CELL & OSMOSIS TONICITY EXPLORER */
function mountCellOsmosisLab(container) {
  const en = isEn();
  let cellType = 'plant';
  let saltPct = 0;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">BIOLOGY VIRTUAL LAB · 7Bs / OSMOSIS</span>
          <h4>${en ? 'Cell Structure & Osmosis Tonicity Simulator' : 'Simulasi Sel Hewan–Tumbuhan & Osmosis'}</h4>
        </div>
        <div class="lab-chip-group">
          <button type="button" class="lab-chip active" data-ct="plant">${en ? 'Plant Cell' : 'Sel Tumbuhan'}</button>
          <button type="button" class="lab-chip" data-ct="animal">${en ? 'Animal Cell' : 'Sel Hewan'}</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'External Salt Concentration' : 'Konsentrasi Larutan Garam Luar'}: <strong id="osmVal">0%</strong></label>
            <input type="range" id="osmSlider" min="0" max="10" step="1" value="0" />
            <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--ink-muted)">
              <span>0% (${en ? 'Pure Water' : 'Air Murni'})</span>
              <span>3% (${en ? 'Isotonic' : 'Isotonik'})</span>
              <span>10% (${en ? 'Hypertonic' : 'Hipertonik'})</span>
            </div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Solution Type' : 'Jenis Larutan'}</span><strong id="osmType">-</strong></div>
            <div class="readout-box"><span>${en ? 'Net Water Flow' : 'Arah Air (Osmosis)'}</span><strong id="osmFlow">-</strong></div>
            <div class="readout-box"><span>${en ? 'Cell State' : 'Kondisi Sel'}</span><strong id="osmState">-</strong></div>
          </div>
          <div class="lab-insight" id="osmInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="osmSvg" viewBox="0 0 420 232"></svg></div>
        </div>
      </div>
    </div>
  `;

  // Deterministic salt ion positions around the outer beaker
  const SALT_IONS = [
    [32, 34], [64, 52], [44, 96], [28, 140], [58, 172], [382, 36], [358, 62], [392, 102],
    [376, 146], [362, 178], [96, 22], [154, 18], [272, 18], [326, 24], [84, 188], [336, 188],
    [50, 70], [368, 82], [48, 122], [386, 126], [70, 154], [350, 158], [122, 18], [298, 20],
    [22, 66], [398, 66], [24, 166], [396, 166]
  ];

  function draw() {
    container.querySelector('#osmVal').textContent = `${saltPct}%`;
    const isHypo = saltPct < 3;
    const isIso = saltPct === 3;
    const solType = isHypo ? (en ? 'Hypotonic' : 'Hipotonik') : isIso ? (en ? 'Isotonic' : 'Isotonik') : (en ? 'Hypertonic' : 'Hipertonik');
    const flow = isHypo ? (en ? 'Water Enters →' : 'Air Masuk →') : isIso ? (en ? 'Balanced (Net 0)' : 'Setimbang (Neto 0)') : (en ? '← Water Exits' : '← Air Keluar');
    let state = '';
    if (cellType === 'plant') {
      state = isHypo ? (en ? 'Turgid (Firm)' : 'Turgid (Segar Kokoh)') : isIso ? (en ? 'Flaccid' : 'Flaksid (Normal)') : (en ? 'Plasmolysed!' : 'Plasmolisis!');
    } else {
      state = isHypo ? (en ? 'Lysis / Bursts!' : 'Lisis / Pecah!') : isIso ? (en ? 'Normal Disc' : 'Normal Stabil') : (en ? 'Crenated (Shrivelled)' : 'Krenasi (Mengkerut)');
    }

    container.querySelector('#osmType').textContent = solType;
    container.querySelector('#osmFlow').textContent = flow;
    container.querySelector('#osmState').textContent = state;
    container.querySelector('#osmInsight').innerHTML = cellType === 'plant'
      ? (isHypo
          ? (en ? '<strong>Turgor Pressure:</strong> Water enters by osmosis, swelling the central vacuole. The strong cellulose <strong>cell wall prevents bursting</strong>!' : '<strong>Tekanan Turgor:</strong> Air masuk secara osmosis mengisi vakuola. <strong>Dinding sel selulosa</strong> menahan sel agar tidak pecah!')
          : isIso
          ? (en ? '<strong>Dynamic Equilibrium:</strong> Water enters and leaves at identical rates — zero net osmotic change.' : '<strong>Kesetimbangan Dinamis:</strong> Laju air masuk dan keluar sama besar sehingga volume sel tetap.')
          : (en ? '<strong>Plasmolysis:</strong> Water leaves the vacuole into the concentrated salt solution, pulling the cell membrane away from the cell wall!' : '<strong>Plasmolisis:</strong> Air keluar dari vakuola menuju larutan garam pekat sehingga membran sel lepas dari dinding sel!'))
      : (isHypo
          ? (en ? '<strong>Osmotic Lysis:</strong> Without a rigid cell wall, excess incoming water causes animal red blood cells to swell and burst!' : '<strong>Lisis Sel Hewan:</strong> Karena tidak memiliki dinding sel, air yang terus masuk membuat sel hewan membengkak hingga pecah!')
          : isIso
          ? (en ? '<strong>Isotonic Homeostasis:</strong> Ideal physiological saline keeps animal cells healthy and stable.' : '<strong>Isotonik Ideal:</strong> Konsentrasi seimbang menjaga bentuk dan fungsi sel hewan tetap optimal.')
          : (en ? '<strong>Crenation:</strong> Water exits into salty surroundings, causing the animal cell to shrivel.' : '<strong>Krenasi:</strong> Air keluar menuju larutan pekat sehingga sel hewan mengerut.'));

    const svg = container.querySelector('#osmSvg');
    const shrink = isHypo ? 1.1 : isIso ? 1.0 : Math.max(0.58, 1 - (saltPct - 3) * 0.06);
    const ionCount = Math.round((saltPct / 10) * SALT_IONS.length);
    const ionsMarkup = SALT_IONS.slice(0, ionCount)
      .map(([x, y], idx) => `<circle cx="${x}" cy="${y}" r="${idx % 2 === 0 ? 3.2 : 2.4}" fill="${idx % 2 === 0 ? '#E5A93B' : '#FFFDF8'}" stroke="#8F5D06" stroke-width="0.9" opacity="0.92"/>`)
      .join('');

    const bgTint = isHypo ? '#EBF6FC' : isIso ? '#EDF6F2' : '#FAF0DC';
    const statusAccent = isHypo
      ? (cellType === 'plant' ? '#26604E' : '#B74126')
      : isIso ? '#2F6F8F' : '#B74126';

    // Directional H2O arrows on left & right of cell
    let arrowsMarkup = '';
    if (isHypo) {
      arrowsMarkup = `
        <g stroke="#2B84C2" stroke-width="2.6" stroke-linecap="round" fill="none">
          <path d="M36 96 L78 96"/><path d="M70 90 L78 96 L70 102"/>
          <path d="M384 96 L342 96"/><path d="M350 90 L342 96 L350 102"/>
        </g>
        <text x="54" y="84" fill="#1C6294" font-size="9.5" font-family="monospace" font-weight="700" text-anchor="middle">H₂O →</text>
        <text x="366" y="84" fill="#1C6294" font-size="9.5" font-family="monospace" font-weight="700" text-anchor="middle">← H₂O</text>
      `;
    } else if (isIso) {
      arrowsMarkup = `
        <g stroke="#2F6F8F" stroke-width="2.2" stroke-linecap="round" fill="none">
          <path d="M40 94 L76 94"/><path d="M69 89 L76 94 L69 99"/><path d="M47 89 L40 94 L47 99"/>
          <path d="M344 94 L380 94"/><path d="M373 89 L380 94 L373 99"/><path d="M351 89 L344 94 L351 99"/>
        </g>
        <text x="58" y="82" fill="#2F6F8F" font-size="9" font-family="monospace" font-weight="700" text-anchor="middle">H₂O ⇄</text>
        <text x="362" y="82" fill="#2F6F8F" font-size="9" font-family="monospace" font-weight="700" text-anchor="middle">⇄ H₂O</text>
      `;
    } else {
      arrowsMarkup = `
        <g stroke="#B74126" stroke-width="2.6" stroke-linecap="round" fill="none">
          <path d="M80 96 L36 96"/><path d="M44 90 L36 96 L44 102"/>
          <path d="M340 96 L384 96"/><path d="M376 90 L384 96 L376 102"/>
        </g>
        <text x="58" y="84" fill="#9E341D" font-size="9.5" font-family="monospace" font-weight="700" text-anchor="middle">← H₂O</text>
        <text x="362" y="84" fill="#9E341D" font-size="9.5" font-family="monospace" font-weight="700" text-anchor="middle">H₂O →</text>
      `;
    }

    const commonDefs = `
      <defs>
        <radialGradient id="osmVacGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#D7F2FF"/>
          <stop offset="55%" stop-color="#79C7F2"/>
          <stop offset="100%" stop-color="#3E92CC"/>
        </radialGradient>
        <radialGradient id="osmNucGrad" cx="35%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#B98CE0"/>
          <stop offset="65%" stop-color="#7E4EA8"/>
          <stop offset="100%" stop-color="#532E78"/>
        </radialGradient>
        <radialGradient id="osmAnimGrad" cx="42%" cy="34%" r="68%">
          <stop offset="0%" stop-color="#FFF2DC"/>
          <stop offset="68%" stop-color="#F6CE9A"/>
          <stop offset="100%" stop-color="#E29E63"/>
        </radialGradient>
        <linearGradient id="osmWallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#69B56F"/>
          <stop offset="100%" stop-color="#367A47"/>
        </linearGradient>
      </defs>
    `;

    let cellMarkup = '';
    if (cellType === 'plant') {
      const mw = isHypo ? 208 : isIso ? 196 : Math.round(196 * shrink);
      const mh = isHypo ? 132 : isIso ? 122 : Math.round(122 * shrink);
      const mx = 210 - mw / 2;
      const my = 100 - mh / 2;
      const vrx = Math.max(24, Math.round(54 * shrink));
      const vry = Math.max(16, Math.round(35 * shrink));

      // Wavy plasmolysed membrane path if hypertonic, tight smooth rect otherwise
      const membranePath = !isHypo && !isIso
        ? `<path d="M${mx + 14} ${my} Q210 ${my + 10} ${mx + mw - 14} ${my} Q${mx + mw - 4} 100 ${mx + mw - 14} ${my + mh} Q210 ${my + mh - 10} ${mx + 14} ${my + mh} Q${mx + 4} 100 ${mx + 14} ${my} Z" fill="#EAF7DE" stroke="#C98A2C" stroke-width="2.4"/>`
        : `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="18" fill="#EAF7DE" stroke="#D4A64A" stroke-width="2.4"/>`;

      cellMarkup = `
        <!-- Rigid Hex-Rounded Cellulose Cell Wall -->
        <rect x="94" y="24" width="232" height="152" rx="28" fill="url(#osmWallGrad)" stroke="#235733" stroke-width="3"/>
        <!-- Space between wall & membrane (visible during plasmolysis!) -->
        <rect x="106" y="34" width="208" height="132" rx="18" fill="${!isHypo && !isIso ? '#F5E7C8' : '#EAF7DE'}" opacity="0.9"/>
        ${membranePath}
        <!-- Glassy 3D Central Vacuole -->
        <ellipse cx="222" cy="102" rx="${vrx}" ry="${vry}" fill="url(#osmVacGrad)" stroke="#2E7AB3" stroke-width="1.6" opacity="0.92"/>
        <ellipse cx="${222 - vrx * 0.28}" cy="${102 - vry * 0.28}" rx="${vrx * 0.3}" ry="${vry * 0.2}" fill="#FFFFFF" opacity="0.45"/>
        <!-- Nucleus & Nucleolus -->
        <circle cx="${Math.max(128, mx + 30)}" cy="${Math.max(58, my + 30)}" r="15" fill="url(#osmNucGrad)" stroke="#48256B" stroke-width="1.2"/>
        <circle cx="${Math.max(128, mx + 32)}" cy="${Math.max(58, my + 28)}" r="5" fill="#3B1A5C" opacity="0.72"/>
        <!-- Chloroplasts with grana detail -->
        <g transform="translate(${Math.min(286, mx + mw - 24)},${Math.max(54, my + 24)})">
          <ellipse cx="0" cy="0" rx="13" ry="6.5" fill="#3FA152" stroke="#1E5C2C" stroke-width="1.2"/>
          <line x1="-6" y1="-2" x2="-6" y2="2" stroke="#A6F0B3" stroke-width="2"/><line x1="0" y1="-3" x2="0" y2="3" stroke="#A6F0B3" stroke-width="2"/><line x1="6" y1="-2" x2="6" y2="2" stroke="#A6F0B3" stroke-width="2"/>
        </g>
        <g transform="translate(${Math.max(132, mx + 32)},${Math.min(146, my + mh - 22)})">
          <ellipse cx="0" cy="0" rx="13" ry="6.5" fill="#3FA152" stroke="#1E5C2C" stroke-width="1.2"/>
          <line x1="-6" y1="-2" x2="-6" y2="2" stroke="#A6F0B3" stroke-width="2"/><line x1="0" y1="-3" x2="0" y2="3" stroke="#A6F0B3" stroke-width="2"/><line x1="6" y1="-2" x2="6" y2="2" stroke="#A6F0B3" stroke-width="2"/>
        </g>
        <!-- Mitochondrion -->
        <ellipse cx="${Math.min(284, mx + mw - 28)}" cy="${Math.min(144, my + mh - 22)}" rx="11" ry="5.5" fill="#E6833A" stroke="#9C4914" stroke-width="1.1"/>
        ${!isHypo && !isIso ? `<text x="210" y="162" fill="#8F2E18" font-size="8.5" font-family="monospace" font-weight="700" text-anchor="middle">${en ? 'MEMBRANE DETACHED FROM WALL' : 'MEMBRAN LEPAS DARI DINDING'}</text>` : ''}
      `;
    } else {
      const r = isHypo ? (saltPct === 0 ? 72 : 66) : Math.round(56 * shrink);
      let bodyShape = '';
      if (isHypo && saltPct === 0) {
        // Bursting / Lysis cell with fracture gaps and escaping droplets
        bodyShape = `
          <circle cx="210" cy="100" r="${r}" fill="url(#osmAnimGrad)" stroke="#B74126" stroke-width="3.2" stroke-dasharray="28 9 18 11 22 8"/>
          <path d="M262 56 L278 44 M276 80 L294 76 M152 58 L138 46 M268 134 L286 146" stroke="#B74126" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="284" cy="48" r="4.5" fill="#E66F54"/><circle cx="298" cy="78" r="3.5" fill="#E66F54"/><circle cx="134" cy="46" r="4" fill="#E66F54"/>
        `;
      } else if (!isHypo && !isIso) {
        // Organic spiky crenated contour
        const pts = [];
        const spikes = 14;
        for (let i = 0; i < spikes * 2; i++) {
          const ang = (i * Math.PI) / spikes;
          const rad = i % 2 === 0 ? r + 4 : r - 6;
          pts.push(`${(210 + Math.cos(ang) * rad).toFixed(1)},${(100 + Math.sin(ang) * rad).toFixed(1)}`);
        }
        bodyShape = `<polygon points="${pts.join(' ')}" fill="url(#osmAnimGrad)" stroke="#B74126" stroke-width="2.6" stroke-linejoin="round"/>`;
      } else {
        bodyShape = `<circle cx="210" cy="100" r="${r}" fill="url(#osmAnimGrad)" stroke="#B74126" stroke-width="2.8"/>`;
      }

      cellMarkup = `
        ${bodyShape}
        <!-- Nucleus & Nucleolus -->
        <circle cx="210" cy="100" r="${Math.max(12, Math.round(r * 0.3))}" fill="url(#osmNucGrad)" stroke="#48256B" stroke-width="1.3"/>
        <circle cx="212" cy="98" r="${Math.max(4, Math.round(r * 0.1))}" fill="#3B1A5C" opacity="0.72"/>
        <!-- Mitochondria -->
        <ellipse cx="${210 - r * 0.52}" cy="${100 - r * 0.25}" rx="10" ry="5" transform="rotate(-24 ${210 - r * 0.52} ${100 - r * 0.25})" fill="#E6833A" stroke="#9C4914" stroke-width="1.1"/>
        <ellipse cx="${210 + r * 0.48}" cy="${100 + r * 0.32}" rx="10" ry="5" transform="rotate(20 ${210 + r * 0.48} ${100 + r * 0.32})" fill="#E6833A" stroke="#9C4914" stroke-width="1.1"/>
        <circle cx="${210 + r * 0.42}" cy="${100 - r * 0.38}" r="5.5" fill="#79C7F2" stroke="#2E7AB3" stroke-width="1"/>
      `;
    }

    svg.innerHTML = `
      ${commonDefs}
      <!-- Lab Beaker Aqueous Solution Background -->
      <rect x="4" y="4" width="412" height="190" rx="14" fill="${bgTint}" stroke="var(--border-strong)" stroke-width="1.4"/>
      <text x="16" y="21" fill="#4D423A" font-size="8.5" font-family="monospace" font-weight="700">${en ? `SALINE BATH: ${saltPct}% NaCl (${solType.toUpperCase()})` : `LARUTAN GARAM: ${saltPct}% NaCl (${solType.toUpperCase()})`}</text>
      ${ionsMarkup}
      ${arrowsMarkup}
      ${cellMarkup}
      <!-- High-Contrast Status Pill Footer -->
      <rect x="64" y="200" width="292" height="26" rx="13" fill="var(--bg-elevated)" stroke="${statusAccent}" stroke-width="1.5"/>
      <circle cx="80" cy="213" r="4.5" fill="${statusAccent}"/>
      <text x="216" y="217" fill="var(--ink-primary)" font-size="11" font-family="sans-serif" font-weight="700" text-anchor="middle">${state} · ${flow}</text>
    `;
  }

  container.querySelectorAll('[data-ct]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-ct]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      cellType = b.dataset.ct;
      draw();
    });
  });
  container.querySelector('#osmSlider').addEventListener('input', (e) => { saltPct = Number(e.target.value); draw(); });
  draw();
  return () => {};
}

/* 2. BIOLOGY LAB: PHOTOSYNTHESIS LIMITING FACTORS */
function mountPhotosynthesisLab(container) {
  const en = isEn();
  let light = 60, co2 = 0.04, temp = 28;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">BIOLOGY VIRTUAL LAB · 9Bp / PHOTOSYNTHESIS</span>
          <h4>${en ? 'Photosynthesis Rate & Limiting Factors Simulator' : 'Simulasi Laju Fotosintesis & Faktor Pembatas'}</h4>
        </div>
        <span class="mono-tag">6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Light Intensity' : 'Intensitas Cahaya'}: <strong id="phLVal">60%</strong></label>
            <input type="range" id="phL" min="0" max="100" value="60" />
          </div>
          <div class="control-group">
            <label>${en ? 'CO₂ Concentration' : 'Kadar CO₂'}: <strong id="phCVal">0.04%</strong></label>
            <input type="range" id="phC" min="1" max="12" value="4" />
          </div>
          <div class="control-group">
            <label>${en ? 'Temperature' : 'Suhu Lingkungan'}: <strong id="phTVal">28 °C</strong></label>
            <input type="range" id="phT" min="5" max="55" value="28" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'O₂ Bubbles / min' : 'Gelembung O₂ / mnt'}</span><strong id="phRate">0</strong></div>
            <div class="readout-box"><span>${en ? 'Limiting Factor' : 'Faktor Pembatas'}</span><strong id="phLim">-</strong></div>
          </div>
          <div class="lab-insight" id="phInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="phSvg" viewBox="0 0 420 205"></svg></div>
        </div>
      </div>
    </div>
  `;

  function draw() {
    container.querySelector('#phLVal').textContent = `${light}%`;
    container.querySelector('#phCVal').textContent = `${co2.toFixed(2)}%`;
    container.querySelector('#phTVal').textContent = `${temp} °C`;

    const fLight = Math.min(1, light / 75);
    const fCo2 = Math.min(1, co2 / 0.08);
    const fTemp = temp > 45 ? Math.max(0, 1 - (temp - 45) * 0.14) : Math.max(0.05, 1 - Math.abs(temp - 30) / 35);
    const rate = Math.round(Math.min(fLight, fCo2) * fTemp * 60);

    let lim = en ? 'Balanced Optimal' : 'Optimal Seimbang';
    if (temp >= 45) lim = en ? 'Enzyme Denatured!' : 'Enzim Terdenaturasi!';
    else if (fTemp < Math.min(fLight, fCo2)) lim = en ? 'Low Temperature' : 'Suhu Rendah';
    else if (fLight <= fCo2 && light < 75) lim = en ? 'Light Intensity' : 'Intensitas Cahaya';
    else if (co2 < 0.08) lim = en ? 'CO₂ Supply' : 'Kadar CO₂';

    container.querySelector('#phRate').textContent = `${rate}`;
    container.querySelector('#phLim').textContent = lim;
    container.querySelector('#phInsight').innerHTML = temp >= 45
      ? (en ? '<strong>Denaturation Warning (> 45 °C):</strong> High heat distorts active sites of photosynthetic enzymes — O₂ bubble output collapses!' : '<strong>Denaturasi Enzim (> 45 °C):</strong> Suhu ekstrem merusak bentuk aktif enzim fotosintesis sehingga produksi gelembung O₂ anjlok!')
      : (en ? `<strong>Blackman’s Law:</strong> Current limiting factor is <strong>${lim}</strong>. Raising a non-limiting factor will not increase O₂ output further.` : `<strong>Hukum Faktor Pembatas:</strong> Pembatas utama saat ini adalah <strong>${lim}</strong>. Menaikkan faktor lain tidak akan menaikkan laju O₂.`);

    const bubbles = Array.from({ length: Math.min(14, Math.ceil(rate / 4)) }, (_, i) => {
      const bx = 192 + ((i * 19) % 36);
      const by = 132 - ((i * 17) % 86);
      return `<circle cx="${bx}" cy="${by}" r="${3 + (i % 3)}" fill="#466183" fill-opacity="0.55" stroke="#26604E" stroke-width="1"/>`;
    }).join('');

    container.querySelector('#phSvg').innerHTML = `
      <rect width="420" height="205" fill="var(--bg-primary)"/>
      <circle cx="64" cy="48" r="${16 + light * 0.14}" fill="#E5B241" opacity="${0.35 + light * 0.0065}"/>
      <rect x="148" y="34" width="124" height="148" rx="10" fill="var(--accent-cerulean)" fill-opacity="0.16" stroke="var(--accent-cerulean)" stroke-width="2"/>
      <path d="M180 172 C175 138, 195 126, 210 112 C225 126, 245 138, 240 172 Z" fill="var(--accent-emerald)" opacity="0.9"/>
      ${bubbles}
      <text x="342" y="92" fill="var(--accent-emerald)" font-size="22" font-weight="700" font-family="monospace" text-anchor="middle">${rate}</text>
      <text x="342" y="112" fill="var(--ink-secondary)" font-size="10" text-anchor="middle">${en ? 'O₂ bubbles/min' : 'O₂ / menit'}</text>
    `;
  }

  container.querySelector('#phL').addEventListener('input', (e) => { light = Number(e.target.value); draw(); });
  container.querySelector('#phC').addEventListener('input', (e) => { co2 = Number(e.target.value) / 100; draw(); });
  container.querySelector('#phT').addEventListener('input', (e) => { temp = Number(e.target.value); draw(); });
  draw();
  return () => {};
}

/* 3. BIOLOGY LAB: ENZYME pH & CARDIAC OUTPUT LAB */
function mountHumanEnzymeHeartLab(container) {
  const en = isEn();
  let pH = 7;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">BIOLOGY VIRTUAL LAB · 8Bs / DIGESTIVE ENZYMES</span>
          <h4>${en ? 'Digestive Enzyme Optimum pH Bench' : 'Laboratorium pH Optimum Enzim Pencernaan'}</h4>
        </div>
        <span class="mono-tag">PEPSIN · AMYLASE · LIPASE</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Test Tube pH Level' : 'pH Tabung Uji'}: <strong id="enzPhVal">pH 7.0</strong></label>
            <input type="range" id="enzPh" min="1" max="12" step="0.5" value="7" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Pepsin (${en ? 'Stomach' : 'Lambung'})</span><strong id="enzPep">0%</strong></div>
            <div class="readout-box"><span>${en ? 'Amylase (Mouth)' : 'Amilase (Mulut)'}</span><strong id="enzAmy">100%</strong></div>
            <div class="readout-box"><span>Lipase (${en ? 'Intestine' : 'Usus'})</span><strong id="enzLip">78%</strong></div>
          </div>
          <div class="lab-insight" id="enzInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="enzSvg" viewBox="0 0 420 195"></svg></div>
        </div>
      </div>
    </div>
  `;

  function activity(opt, width) {
    return Math.round(100 * Math.exp(-Math.pow((pH - opt) / width, 2)));
  }

  function draw() {
    const pep = activity(2, 1.5);
    const amy = activity(7, 1.8);
    const lip = activity(8.5, 1.8);
    container.querySelector('#enzPhVal').textContent = `pH ${pH.toFixed(1)}`;
    container.querySelector('#enzPep').textContent = `${pep}%`;
    container.querySelector('#enzAmy').textContent = `${amy}%`;
    container.querySelector('#enzLip').textContent = `${lip}%`;
    container.querySelector('#enzInsight').innerHTML = pH <= 3.5
      ? (en ? '<strong>Acidic Stomach (HCl, pH ~2):</strong> Pepsin peaks to digest proteins into peptides while salivary amylase denatures.' : '<strong>Suasana Asam Lambung (HCl, pH ~2):</strong> Enzim Pepsin bekerja puncak memecah protein, sedangkan Amilase inaktif.')
      : pH >= 7.5 && pH <= 9.5
      ? (en ? '<strong>Alkaline Small Intestine (Bile, pH ~8.5):</strong> Bile neutralises stomach acid so pancreatic Lipase digests emulsified lipids at peak speed!' : '<strong>Suasana Basa Usus Halus (Empedu, pH ~8,5):</strong> Cairan empedu menetralkan asam lambung sehingga Lipase memecah lemak optimal!')
      : (en ? '<strong>Neutral Mouth (pH ~7):</strong> Salivary Amylase rapidly breaks down starch into maltose sugar.' : '<strong>Suasana Netral Mulut (pH ~7):</strong> Amilase air liur bekerja maksimal memecah amilum menjadi maltosa.');

    const bars = [
      { label: 'Pepsin', val: pep, x: 78, col: 'var(--accent-crimson)' },
      { label: en ? 'Amylase' : 'Amilase', val: amy, x: 188, col: 'var(--accent-emerald)' },
      { label: 'Lipase', val: lip, x: 298, col: 'var(--accent-cerulean)' }
    ];
    container.querySelector('#enzSvg').innerHTML = `
      <rect width="420" height="195" fill="var(--bg-primary)"/>
      <line x1="36" y1="158" x2="390" y2="158" stroke="var(--ink-primary)" stroke-width="1.5"/>
      ${bars.map((b) => {
        const h = Math.max(4, b.val * 1.18);
        return `<rect x="${b.x}" y="${158 - h}" width="54" height="${h}" rx="6" fill="${b.col}"/>
                <text x="${b.x + 27}" y="${150 - h}" fill="${b.col}" font-size="11" font-weight="700" text-anchor="middle">${b.val}%</text>
                <text x="${b.x + 27}" y="177" fill="var(--ink-primary)" font-size="10.5" font-weight="700" text-anchor="middle">${b.label}</text>`;
      }).join('')}
    `;
  }
  container.querySelector('#enzPh').addEventListener('input', (e) => { pH = Number(e.target.value); draw(); });
  draw();
  return () => {};
}

/* 4. BIOLOGY LAB: MENDELIAN PUNNETT SQUARE STUDIO */
function mountGeneticsLab(container) {
  const en = isEn();
  let p1 = 'Aa', p2 = 'Aa';

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">BIOLOGY VIRTUAL LAB · 9Bs / MENDELIAN GENETICS</span>
          <h4>${en ? 'Interactive Punnett Square Inheritance Studio' : 'Simulator Persilangan Mendel (Diagram Punnett)'}</h4>
        </div>
        <span class="mono-tag">A = ${en ? 'Dominant Tall' : 'Dominan Tinggi'} · a = ${en ? 'Recessive Short' : 'Resesif Pendek'}</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Parent 1 Genotype' : 'Genotipe Induk 1 (P₁)'}:</label>
            <div class="lab-chip-group" id="genP1">
              <button type="button" class="lab-chip" data-g="AA">AA</button>
              <button type="button" class="lab-chip active" data-g="Aa">Aa</button>
              <button type="button" class="lab-chip" data-g="aa">aa</button>
            </div>
          </div>
          <div class="control-group">
            <label>${en ? 'Parent 2 Genotype' : 'Genotipe Induk 2 (P₂)'}:</label>
            <div class="lab-chip-group" id="genP2">
              <button type="button" class="lab-chip" data-g="AA">AA</button>
              <button type="button" class="lab-chip active" data-g="Aa">Aa</button>
              <button type="button" class="lab-chip" data-g="aa">aa</button>
            </div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Dominant Phenotype' : 'Fenotipe Dominan'}</span><strong id="genDom">75%</strong></div>
            <div class="readout-box"><span>${en ? 'Recessive Phenotype' : 'Fenotipe Resesif'}</span><strong id="genRec">25%</strong></div>
          </div>
          <div class="lab-insight" id="genInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="genSvg" viewBox="0 0 380 205"></svg></div>
        </div>
      </div>
    </div>
  `;

  function norm(a, b) { return a === 'A' || b === 'A' ? (a === 'A' && b === 'A' ? 'AA' : 'Aa') : 'aa'; }

  function draw() {
    const g1 = [p1[0], p1[1]], g2 = [p2[0], p2[1]];
    const cells = [norm(g1[0], g2[0]), norm(g1[0], g2[1]), norm(g1[1], g2[0]), norm(g1[1], g2[1])];
    const counts = { AA: 0, Aa: 0, aa: 0 };
    cells.forEach((c) => counts[c]++);
    const domPct = (counts.AA + counts.Aa) * 25;
    const recPct = counts.aa * 25;

    container.querySelector('#genDom').textContent = `${domPct}%`;
    container.querySelector('#genRec').textContent = `${recPct}%`;
    container.querySelector('#genInsight').innerHTML = en
      ? `<strong>Cross ${p1} × ${p2}:</strong> Genotype ratio AA (${counts.AA * 25}%) : Aa (${counts.Aa * 25}%) : aa (${counts.aa * 25}%). Phenotype = <strong>${domPct}% Dominant : ${recPct}% Recessive</strong>.`
      : `<strong>Persilangan ${p1} × ${p2}:</strong> Genotipe AA (${counts.AA * 25}%) : Aa (${counts.Aa * 25}%) : aa (${counts.aa * 25}%). Rasio Fenotipe = <strong>${domPct}% Dominan : ${recPct}% Resesif</strong>.`;

    container.querySelector('#genSvg').innerHTML = `
      <rect width="380" height="205" fill="var(--bg-primary)"/>
      <text x="150" y="34" fill="var(--accent-crimson)" font-size="16" font-weight="700" font-family="monospace" text-anchor="middle">${g2[0]}</text>
      <text x="246" y="34" fill="var(--accent-crimson)" font-size="16" font-weight="700" font-family="monospace" text-anchor="middle">${g2[1]}</text>
      <text x="72" y="88" fill="var(--accent-emerald)" font-size="16" font-weight="700" font-family="monospace" text-anchor="middle">${g1[0]}</text>
      <text x="72" y="158" fill="var(--accent-emerald)" font-size="16" font-weight="700" font-family="monospace" text-anchor="middle">${g1[1]}</text>
      ${cells.map((c, idx) => {
        const col = idx % 2, row = Math.floor(idx / 2);
        const x = 104 + col * 96, y = 48 + row * 70;
        const fill = c === 'aa' ? '#E5B241' : '#26604E';
        const txt = c === 'aa' ? '#1E1713' : '#FFFBF2';
        return `<rect x="${x}" y="${y}" width="88" height="62" rx="10" fill="${fill}" opacity="0.9"/>
                <text x="${x + 44}" y="${y + 38}" fill="${txt}" font-size="18" font-weight="700" font-family="monospace" text-anchor="middle">${c}</text>`;
      }).join('')}
    `;
  }

  container.querySelectorAll('#genP1 [data-g]').forEach((b) => b.addEventListener('click', () => {
    container.querySelectorAll('#genP1 [data-g]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); p1 = b.dataset.g; draw();
  }));
  container.querySelectorAll('#genP2 [data-g]').forEach((b) => b.addEventListener('click', () => {
    container.querySelectorAll('#genP2 [data-g]').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); p2 = b.dataset.g; draw();
  }));
  draw();
  return () => {};
}

/* 5. CHEMISTRY LAB: PARTICLE STATE & CHROMATOGRAPHY Rf SIMULATOR */
function mountMatterLab(container) {
  const en = isEn();
  let tempC = 25, dyeDist = 5.4, solvDist = 9.0;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">CHEMISTRY VIRTUAL LAB · 7Cm / MATTER &amp; CHROMATOGRAPHY</span>
          <h4>${en ? 'States of Water & Chromatography Rf Calculator' : 'Simulator Wujud Zat & Nilai Rf Kromatografi'}</h4>
        </div>
        <span class="mono-tag">R<sub>f</sub> = d<sub>spot</sub> / d<sub>solvent</sub></span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Water Temperature' : 'Suhu Sampel Air'}: <strong id="matTVal">25 °C</strong></label>
            <input type="range" id="matT" min="-40" max="140" value="25" />
          </div>
          <div class="control-group">
            <label>${en ? 'Chromatography Dye Distance (cm)' : 'Jarak Noda Pewarna (cm)'}: <strong id="matDVal">5.4 cm</strong></label>
            <input type="range" id="matD" min="10" max="85" value="54" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Physical State' : 'Wujud Zat'}</span><strong id="matState">-</strong></div>
            <div class="readout-box"><span>${en ? 'Chromatography R<sub>f</sub>' : 'Nilai R<sub>f</sub>'}</span><strong id="matRf">0.60</strong></div>
          </div>
          <div class="lab-insight" id="matInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="matSvg" viewBox="0 0 420 195"></svg></div>
        </div>
      </div>
    </div>
  `;

  function draw() {
    container.querySelector('#matTVal').textContent = `${tempC} °C (${tempC + 273} K)`;
    container.querySelector('#matDVal').textContent = `${dyeDist.toFixed(1)} cm / ${solvDist.toFixed(1)} cm`;
    const state = tempC < 0 ? (en ? 'Solid (Ice)' : 'Padat (Es)') : tempC < 100 ? (en ? 'Liquid (Water)' : 'Cair (Air)') : (en ? 'Gas (Steam)' : 'Gas (Uap Air)');
    const rf = dyeDist / solvDist;
    container.querySelector('#matState').textContent = state;
    container.querySelector('#matRf').textContent = rf.toFixed(2);
    container.querySelector('#matInsight').innerHTML = en
      ? `At <strong>${tempC} °C</strong>, water is <strong>${state}</strong>. In chromatography, <strong>R<sub>f</sub> = ${dyeDist.toFixed(1)} / ${solvDist.toFixed(1)} = ${rf.toFixed(2)}</strong> (${rf > 0.65 ? 'highly soluble in mobile solvent' : 'stronger attraction to paper stationary phase'}).`
      : `Pada <strong>${tempC} °C</strong>, air berwujud <strong>${state}</strong>. Pada kromatografi, <strong>R<sub>f</sub> = ${dyeDist.toFixed(1)} / ${solvDist.toFixed(1)} = ${rf.toFixed(2)}</strong> (${rf > 0.65 ? 'sangat mudah larut dalam pelarut' : 'lebih kuat tertahan pada kertas'}).`;

    const pts = tempC < 0
      ? [0,1,2,3,4,5,6,7,8].map((i) => `<circle cx="${52 + (i % 3)*32}" cy="${68 + Math.floor(i/3)*32}" r="11" fill="var(--accent-cerulean)"/>`).join('')
      : tempC < 100
      ? [[48,130],[78,136],[110,126],[62,102],[94,106],[122,98],[56,78],[88,78]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="10" fill="var(--accent-emerald)"/>`).join('')
      : [[44,44],[124,52],[78,88],[118,124],[52,134]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="8" fill="var(--accent-crimson)"/>`).join('');

    const spotY = 160 - (dyeDist / solvDist) * 124;
    container.querySelector('#matSvg').innerHTML = `
      <rect width="420" height="195" fill="var(--bg-primary)"/>
      <rect x="24" y="24" width="132" height="146" rx="10" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="1.6"/>
      ${pts}
      <rect x="220" y="22" width="160" height="150" rx="8" fill="var(--bg-elevated)" stroke="var(--accent-cerulean)" stroke-width="1.6"/>
      <line x1="234" y1="160" x2="366" y2="160" stroke="var(--ink-muted)" stroke-width="1.5"/>
      <line x1="234" y1="36" x2="366" y2="36" stroke="var(--accent-cerulean)" stroke-dasharray="5 3" stroke-width="1.5"/>
      <circle cx="300" cy="${spotY}" r="10" fill="var(--accent-crimson)" opacity="0.88"/>
      <text x="300" y="186" fill="var(--accent-cerulean)" font-size="10" font-weight="700" text-anchor="middle">Rf = ${rf.toFixed(2)}</text>
    `;
  }
  container.querySelector('#matT').addEventListener('input', (e) => { tempC = Number(e.target.value); draw(); });
  container.querySelector('#matD').addEventListener('input', (e) => { dyeDist = Number(e.target.value) / 10; draw(); });
  draw();
  return () => {};
}

/* 6. CHEMISTRY LAB: INTERACTIVE BOHR ATOM BUILDER (Z = 1..20) */
function mountBohrAtomLab(container) {
  const en = isEn();
  const ELEMENTS = [
    null,
    ['H','Hidrogen','Hydrogen',1], ['He','Helium','Helium',4], ['Li','Litium','Lithium',7], ['Be','Berilium','Beryllium',9],
    ['B','Boron','Boron',11], ['C','Karbon','Carbon',12], ['N','Nitrogen','Nitrogen',14], ['O','Oksigen','Oxygen',16],
    ['F','Fluorin','Fluorine',19], ['Ne','Neon','Neon',20], ['Na','Natrium','Sodium',23], ['Mg','Magnesium','Magnesium',24],
    ['Al','Aluminium','Aluminium',27], ['Si','Silikon','Silicon',28], ['P','Fosforus','Phosphorus',31], ['S','Belerang','Sulfur',32],
    ['Cl','Klorin','Chlorine',35], ['Ar','Argon','Argon',40], ['K','Kalium','Potassium',39], ['Ca','Kalsium','Calcium',40]
  ];
  let Z = 11;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">CHEMISTRY VIRTUAL LAB · 9Cm / ATOMIC STRUCTURE</span>
          <h4>${en ? 'Interactive Bohr Atom & Shell Builder (Z = 1–20)' : 'Simulator Struktur Atom Bohr & Kulit Elektron (Z = 1–20)'}</h4>
        </div>
        <span class="mono-tag">PERIODIC TABLE 1–20</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Atomic Number (Z = Protons)' : 'Nomor Atom (Z = Proton)'}: <strong id="atomZVal">11 (Na)</strong></label>
            <input type="range" id="atomZ" min="1" max="20" value="11" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Shells' : 'Konfigurasi'}</span><strong id="atomShells">2, 8, 1</strong></div>
            <div class="readout-box"><span>${en ? 'Group / Period' : 'Gol. / Periode'}</span><strong id="atomGP">G1 / P3</strong></div>
            <div class="readout-box"><span>${en ? 'Neutrons (A−Z)' : 'Neutron (A−Z)'}</span><strong id="atomN">12</strong></div>
          </div>
          <div class="lab-insight" id="atomInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="atomSvg" viewBox="0 0 380 210"></svg></div>
        </div>
      </div>
    </div>
  `;

  function getShells(z) {
    const cap = [2, 8, 8, 2];
    const out = [];
    let rem = z;
    for (const c of cap) {
      if (rem <= 0) break;
      const put = Math.min(c, rem);
      out.push(put);
      rem -= put;
    }
    return out;
  }

  function draw() {
    const [sym, nameId, nameEn, A] = ELEMENTS[Z];
    const shells = getShells(Z);
    const val = shells[shells.length - 1];
    const period = shells.length;
    const isNoble = Z === 2 || val === 8;
    const grp = isNoble ? '0 / VIII' : `${val}`;
    const n = A - Z;
    const ionText = isNoble
      ? (en ? 'Stable Noble Gas (inert)' : 'Gas Mulia Stabil (sukar bereaksi)')
      : val <= 3 && Z !== 1
      ? (en ? `Tends to lose ${val} e⁻ → forms +${val} cation (Ionic)` : `Cenderung melepas ${val} e⁻ → kation +${val} (Ikatan Ionik)`)
      : val >= 5
      ? (en ? `Tends to gain/share ${8 - val} e⁻ → anion −${8 - val} or Covalent` : `Cenderung menerima/berbagi ${8 - val} e⁻ → anion −${8 - val} / Kovalen`)
      : (en ? 'Forms strong Covalent bonds by sharing electrons' : 'Membentuk Ikatan Kovalen dengan berbagi elektron');

    container.querySelector('#atomZVal').textContent = `${Z} · ${en ? nameEn : nameId} (${sym})`;
    container.querySelector('#atomShells').textContent = shells.join(', ');
    container.querySelector('#atomGP').textContent = `G${grp} · P${period}`;
    container.querySelector('#atomN').textContent = `${n} n⁰`;
    container.querySelector('#atomInsight').innerHTML = `<strong>${en ? nameEn : nameId} (Z=${Z}, A=${A}):</strong> ${Z}p⁺, ${n}n⁰, ${Z}e⁻. ${ionText}.`;

    const radii = [32, 54, 76, 94];
    const rings = shells.map((cnt, si) => {
      const r = radii[si];
      const dots = Array.from({ length: cnt }, (_, ei) => {
        const ang = (ei / cnt) * Math.PI * 2 - Math.PI / 2;
        const x = 190 + r * Math.cos(ang), y = 105 + r * Math.sin(ang);
        const col = si === shells.length - 1 ? 'var(--accent-crimson)' : 'var(--accent-cerulean)';
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="${col}" stroke="var(--bg-elevated)" stroke-width="1"/>`;
      }).join('');
      return `<circle cx="190" cy="105" r="${r}" fill="none" stroke="var(--accent-cerulean)" stroke-opacity="0.5" stroke-width="1.3"/>${dots}`;
    }).join('');

    container.querySelector('#atomSvg').innerHTML = `
      <rect width="380" height="210" fill="var(--bg-primary)"/>
      ${rings}
      <circle cx="190" cy="105" r="18" fill="#E5B241" stroke="var(--accent-crimson)" stroke-width="2"/>
      <text x="190" y="110" fill="#1E1713" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">${sym}</text>
    `;
  }
  container.querySelector('#atomZ').addEventListener('input', (e) => { Z = Number(e.target.value); draw(); });
  draw();
  return () => {};
}

/* 7. CHEMISTRY LAB: UNIVERSAL INDICATOR pH & NEUTRALISATION */
function mountPhLab(container) {
  const en = isEn();
  let acidVol = 25, alkaliVol = 25;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">CHEMISTRY VIRTUAL LAB · 7Cc / ACIDS &amp; ALKALIS</span>
          <h4>${en ? 'Universal Indicator & HCl + NaOH Neutralisation Bench' : 'Laboratorium Indikator Universal & Netralisasi HCl + NaOH'}</h4>
        </div>
        <span class="mono-tag">HCl + NaOH → NaCl + H₂O</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Hydrochloric Acid (HCl) Volume' : 'Volume Asam Klorida (HCl)'}: <strong id="phAcidVal">25 mL</strong></label>
            <input type="range" id="phAcid" min="0" max="50" value="25" />
          </div>
          <div class="control-group">
            <label>${en ? 'Sodium Hydroxide (NaOH) Volume' : 'Volume Natrium Hidroksida (NaOH)'}: <strong id="phAlkVal">25 mL</strong></label>
            <input type="range" id="phAlk" min="0" max="50" value="25" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Measured pH' : 'Nilai pH'}</span><strong id="phNum">7.0</strong></div>
            <div class="readout-box"><span>${en ? 'Nature' : 'Sifat Larutan'}</span><strong id="phNat">Neutral</strong></div>
          </div>
          <div class="lab-insight" id="phMixInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="phMixSvg" viewBox="0 0 380 195"></svg></div>
        </div>
      </div>
    </div>
  `;

  function phColor(p) {
    if (p <= 2.5) return '#C92A2A';
    if (p <= 4.5) return '#E8590C';
    if (p <= 6.2) return '#E5B241';
    if (p <= 7.8) return '#2B8A3E';
    if (p <= 10.5) return '#1C7ED6';
    return '#5F3DC4';
  }

  function draw() {
    container.querySelector('#phAcidVal').textContent = `${acidVol} mL`;
    container.querySelector('#phAlkVal').textContent = `${alkaliVol} mL`;
    const diff = alkaliVol - acidVol;
    const pH = Math.max(1, Math.min(13.5, 7 + (diff / 50) * 6.5));
    const col = phColor(pH);
    const nat = pH < 6.6 ? (en ? 'Acidic (Excess H⁺)' : 'Asam (Kelebihan H⁺)') : pH > 7.4 ? (en ? 'Alkaline (Excess OH⁻)' : 'Basa / Alkali (OH⁻)') : (en ? 'Neutral (Salt + Water)' : 'Netral (Garam + Air)');

    container.querySelector('#phNum').textContent = `pH ${pH.toFixed(1)}`;
    container.querySelector('#phNat').textContent = nat;
    container.querySelector('#phMixInsight').innerHTML = Math.abs(diff) <= 2
      ? (en ? '<strong>Exact Neutralisation Point (Green, pH 7)!</strong> Equal H⁺ and OH⁻ react completely leaving pure neutral NaCl salt solution + H₂O.' : '<strong>Titik Netralisasi Sempurna (Hijau, pH 7)!</strong> Seluruh ion H⁺ dan OH⁻ tepat habis bereaksi menghasilkan larutan garam NaCl netral + air!')
      : diff < 0
      ? (en ? '<strong>Excess Acid:</strong> Blue litmus turns red. Add more NaOH alkali to climb toward neutral pH 7!' : '<strong>Kelebihan Asam:</strong> Kertas lakmus biru berubah merah. Tambahkan basa NaOH untuk mendekati pH 7!')
      : (en ? '<strong>Excess Alkali:</strong> Red litmus turns blue. Add more HCl acid to neutralise toward pH 7!' : '<strong>Kelebihan Basa:</strong> Kertas lakmus merah berubah biru. Tambahkan asam HCl untuk menetralkan ke pH 7!');

    container.querySelector('#phMixSvg').innerHTML = `
      <rect width="380" height="195" fill="var(--bg-primary)"/>
      <polygon points="158,34 222,34 256,162 124,162" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="2.2"/>
      <polygon points="142,96 238,96 254,160 126,160" fill="${col}" opacity="0.86"/>
      <text x="190" y="138" fill="#FFFFFF" font-size="18" font-weight="700" font-family="monospace" text-anchor="middle">pH ${pH.toFixed(1)}</text>
      <text x="190" y="182" fill="var(--ink-primary)" font-size="10.5" font-weight="700" text-anchor="middle">${nat}</text>
    `;
  }
  container.querySelector('#phAcid').addEventListener('input', (e) => { acidVol = Number(e.target.value); draw(); });
  container.querySelector('#phAlk').addEventListener('input', (e) => { alkaliVol = Number(e.target.value); draw(); });
  draw();
  return () => {};
}

/* 8. CHEMISTRY LAB: COLLISION THEORY & RATE OF REACTION */
function mountReactionRateLab(container) {
  const en = isEn();
  let temp = 30, conc = 2, powder = false, catalyst = false;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">CHEMISTRY VIRTUAL LAB · 9Cc / COLLISION THEORY</span>
          <h4>${en ? 'Rate of Reaction & Collision Theory Studio' : 'Simulator Laju Reaksi & Teori Tumbukan'}</h4>
        </div>
        <div class="lab-chip-group">
          <button type="button" class="lab-chip" id="rrPowder">${en ? 'Lumps → Powder' : 'Bongkahan → Serbuk'}</button>
          <button type="button" class="lab-chip" id="rrCat">${en ? '+ Catalyst' : '+ Katalis'}</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Temperature' : 'Suhu Reaksi'}: <strong id="rrTVal">30 °C</strong></label>
            <input type="range" id="rrT" min="15" max="75" value="30" />
          </div>
          <div class="control-group">
            <label>${en ? 'Acid Concentration' : 'Konsentrasi Asam'}: <strong id="rrCVal">2.0 M</strong></label>
            <input type="range" id="rrC" min="1" max="4" step="0.5" value="2" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Initial Rate' : 'Laju Awal'}</span><strong id="rrRate">-</strong></div>
            <div class="readout-box"><span>${en ? 'Total Gas Yield' : 'Total Gas Akhir'}</span><strong>60 cm³</strong></div>
          </div>
          <div class="lab-insight" id="rrInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="rrSvg" viewBox="0 0 420 195"></svg></div>
        </div>
      </div>
    </div>
  `;

  function draw() {
    container.querySelector('#rrTVal').textContent = `${temp} °C`;
    container.querySelector('#rrCVal').textContent = `${conc.toFixed(1)} M`;
    const k = 0.04 * (temp / 25) * (conc / 1.5) * (powder ? 1.8 : 1) * (catalyst ? 1.7 : 1);
    const initRate = (60 * k).toFixed(1);
    container.querySelector('#rrRate').textContent = `${initRate} cm³/s`;
    container.querySelector('#rrInsight').innerHTML = en
      ? `<strong>Collision Factor:</strong> Higher temperature, concentration, surface area (powder), or a catalyst steepens the initial gradient (<strong>${initRate} cm³/s</strong>), yet total final gas remains <strong>60 cm³</strong> because limiting reactant mass is unchanged!`
      : `<strong>Teori Tumbukan:</strong> Kenaikan suhu, konsentrasi, serbuk (luas permukaan besar), atau katalis mempercuram kemiringan grafik (<strong>${initRate} cm³/s</strong>), namun volume gas akhir tetap <strong>60 cm³</strong>!`;

    const pts = Array.from({ length: 40 }, (_, i) => {
      const t = i * 1.5;
      const yVal = 60 * (1 - Math.exp(-k * t));
      const px = 42 + (i / 39) * 340;
      const py = 158 - (yVal / 65) * 124;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(' ');

    container.querySelector('#rrSvg').innerHTML = `
      <rect width="420" height="195" fill="var(--bg-primary)"/>
      <line x1="42" y1="158" x2="390" y2="158" stroke="var(--ink-primary)" stroke-width="1.5"/>
      <line x1="42" y1="158" x2="42" y2="24" stroke="var(--ink-primary)" stroke-width="1.5"/>
      <line x1="42" y1="43" x2="386" y2="43" stroke="var(--accent-emerald)" stroke-dasharray="4 3" opacity="0.6"/>
      <polyline points="${pts}" fill="none" stroke="var(--accent-crimson)" stroke-width="3"/>
      <text x="380" y="37" fill="var(--accent-emerald)" font-size="9.5" font-weight="700" text-anchor="end">Max Yield = 60 cm³</text>
      <text x="216" y="180" fill="var(--ink-secondary)" font-size="10" font-family="monospace" text-anchor="middle">${en ? 'REACTION TIME (seconds) →' : 'WAKTU REAKSI (sekon) →'}</text>
    `;
  }

  container.querySelector('#rrT').addEventListener('input', (e) => { temp = Number(e.target.value); draw(); });
  container.querySelector('#rrC').addEventListener('input', (e) => { conc = Number(e.target.value); draw(); });
  container.querySelector('#rrPowder').addEventListener('click', (e) => { powder = !powder; e.target.classList.toggle('active', powder); draw(); });
  container.querySelector('#rrCat').addEventListener('click', (e) => { catalyst = !catalyst; e.target.classList.toggle('active', catalyst); draw(); });
  draw();
  return () => {};
}

/* 9. BIOLOGY LAB: ANTAGONISTIC MUSCLES & SPINAL REFLEX ARC STUDIO */
function mountNervousMuscleLab(container) {
  const en = isEn();
  let mode = 'muscle'; // 'muscle' | 'reflex'
  let angle = 55; // elbow angle in degrees (35 = flexed, 165 = extended)
  let pathway = 'reflex'; // 'reflex' | 'voluntary'
  let myelinated = true;
  let pulseProgress = 1; // 0..1 animation
  let rafId = null;

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">BIOLOGY VIRTUAL LAB · 8Bs / 9Bp · COORDINATION</span>
          <h4>${en ? 'Antagonistic Muscles & Spinal Reflex Arc Simulator' : 'Simulator Otot Antagonis (Bisep–Trisep) & Lengkung Refleks'}</h4>
        </div>
        <div class="lab-chip-group">
          <button type="button" class="lab-chip active" data-nm-mode="muscle">${en ? 'Arm Muscles' : 'Otot Antagonis'}</button>
          <button type="button" class="lab-chip" data-nm-mode="reflex">${en ? 'Reflex Arc' : 'Lengkung Refleks'}</button>
        </div>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div id="nmMuscleCtrl">
            <div class="control-group">
              <label>${en ? 'Elbow Joint Angle' : 'Sudut Sendi Engsel Siku'}: <strong id="nmAngVal">55°</strong></label>
              <input type="range" id="nmAng" min="35" max="165" step="5" value="55" />
              <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--ink-muted)">
                <span>35° (${en ? 'Full Flexion' : 'Fleksi Penuh'})</span>
                <span>100° (${en ? 'Neutral' : 'Netral'})</span>
                <span>165° (${en ? 'Full Extension' : 'Ekstensi Penuh'})</span>
              </div>
            </div>
            <div class="lab-readouts">
              <div class="readout-box"><span>${en ? 'Movement' : 'Gerakan'}</span><strong id="nmMove">-</strong></div>
              <div class="readout-box"><span>${en ? 'Biceps' : 'Otot Bisep'}</span><strong id="nmBi">-</strong></div>
              <div class="readout-box"><span>${en ? 'Triceps' : 'Otot Trisep'}</span><strong id="nmTri">-</strong></div>
            </div>
          </div>

          <div id="nmReflexCtrl" hidden>
            <div class="control-group">
              <label>${en ? 'Neural Pathway' : 'Jalur Saraf'}</label>
              <div class="lab-chip-group" style="margin-top:6px">
                <button type="button" class="lab-chip active" data-nm-path="reflex">${en ? 'Spinal Reflex (Hot Pan)' : 'Refleks Spinal (Panas)'}</button>
                <button type="button" class="lab-chip" data-nm-path="voluntary">${en ? 'Voluntary (Via Brain)' : 'Gerak Sadar (Otak)'}</button>
              </div>
            </div>
            <div class="control-group">
              <label>${en ? 'Axon Insulation' : 'Selubung Akson'}</label>
              <div class="lab-chip-group" style="margin-top:6px">
                <button type="button" class="lab-chip active" data-nm-myelin="1">${en ? 'Myelinated (100 m/s)' : 'Bermielin (100 m/s)'}</button>
                <button type="button" class="lab-chip" data-nm-myelin="0">${en ? 'Unmyelinated (10 m/s)' : 'Tanpa Mielin (10 m/s)'}</button>
              </div>
            </div>
            <div class="lab-readouts">
              <div class="readout-box"><span>${en ? 'Coordinator' : 'Pusat Koordinasi'}</span><strong id="nmCenter">-</strong></div>
              <div class="readout-box"><span>${en ? 'Path Distance' : 'Jarak Lintasan'}</span><strong id="nmDist">-</strong></div>
              <div class="readout-box"><span>${en ? 'Response Time' : 'Waktu Tanggap'}</span><strong id="nmTime">-</strong></div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="nmFireBtn" style="margin-top:4px;align-self:flex-start">${en ? '⚡ Trigger Stimulus Impulse' : '⚡ Beri Rangsang Impuls'}</button>
          </div>

          <div class="lab-insight" id="nmInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="nmSvg" viewBox="0 0 420 215"></svg></div>
        </div>
      </div>
    </div>
  `;

  function drawMuscle() {
    container.querySelector('#nmAngVal').textContent = `${angle}°`;
    const isFlex = angle < 95;
    const isExt = angle > 115;
    const moveLbl = isFlex
      ? (en ? 'Flexion (Bending)' : 'Fleksi (Menekuk)')
      : isExt
      ? (en ? 'Extension (Straightening)' : 'Ekstensi (Meluruskan)')
      : (en ? 'Mid-Angle Hold' : 'Posisi Tengah');
    const biLbl = isFlex
      ? (en ? 'Contracting' : 'Berkontraksi')
      : isExt
      ? (en ? 'Relaxing' : 'Relaksasi')
      : (en ? 'Partial Tone' : 'Tonus Sedang');
    const triLbl = isFlex
      ? (en ? 'Relaxing' : 'Relaksasi')
      : isExt
      ? (en ? 'Contracting' : 'Berkontraksi')
      : (en ? 'Partial Tone' : 'Tonus Sedang');

    container.querySelector('#nmMove').textContent = moveLbl;
    container.querySelector('#nmBi').textContent = biLbl;
    container.querySelector('#nmTri').textContent = triLbl;
    container.querySelector('#nmInsight').innerHTML = isFlex
      ? (en
          ? '<strong>Antagonistic Pair (Flexion):</strong> The <strong>biceps contracts</strong> (shortens &amp; thickens) to pull the radius bone upward, while the <strong>triceps relaxes</strong> and stretches. Muscles can ONLY pull!'
          : '<strong>Otot Antagonis (Fleksi):</strong> <strong>Bisep berkontraksi</strong> (memendek &amp; membesar) menarik tulang pengumpil naik, sementara <strong>trisep relaksasi</strong> memanjang. Otot hanya bisa menarik!')
      : isExt
      ? (en
          ? '<strong>Antagonistic Pair (Extension):</strong> To straighten your arm, the <strong>triceps contracts</strong> and pulls the ulna downward while the <strong>biceps relaxes</strong> — the biceps never pushes!'
          : '<strong>Otot Antagonis (Ekstensi):</strong> Untuk meluruskan lengan, <strong>trisep berkontraksi</strong> menarik tulang hasta turun sementara <strong>bisep relaksasi</strong> — bisep tidak pernah mendorong!')
      : (en
          ? '<strong>Balanced Joint Tension:</strong> At ~100°, both antagonistic muscles maintain light tension around the hinge elbow joint.'
          : '<strong>Tegangan Seimbang:</strong> Di sekitar 100°, kedua otot antagonis menjaga stabilitas sendi engsel siku.');

    // Arm geometry: shoulder (105, 42), elbow (105, 148), forearm length 118
    const sx = 112, sy = 38, ex = 112, ey = 148;
    const rad = ((180 - angle) * Math.PI) / 180;
    const wx = ex + Math.sin(rad) * 116;
    const wy = ey + Math.cos(rad) * 116;
    const flexFactor = Math.max(0, Math.min(1, (165 - angle) / 130)); // 1 = full flexion, 0 = full extension
    const biBulge = 12 + flexFactor * 16;
    const triBulge = 10 + (1 - flexFactor) * 15;
    // Attachment points on forearm
    const biAttachX = ex + Math.sin(rad) * 32;
    const biAttachY = ey + Math.cos(rad) * 32;

    container.querySelector('#nmSvg').innerHTML = `
      <rect width="420" height="215" fill="var(--bg-primary)"/>
      <!-- Humerus bone -->
      <line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="var(--ink-secondary)" stroke-width="14" stroke-linecap="round" opacity="0.35"/>
      <line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="var(--ink-primary)" stroke-width="4" stroke-linecap="round"/>
      <!-- Forearm radius/ulna -->
      <line x1="${ex}" y1="${ey}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" stroke="var(--ink-secondary)" stroke-width="11" stroke-linecap="round" opacity="0.35"/>
      <line x1="${ex}" y1="${ey}" x2="${wx.toFixed(1)}" y2="${wy.toFixed(1)}" stroke="var(--ink-primary)" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Triceps (posterior / left side of humerus) -->
      <path d="M${sx - 8} ${sy + 14} Q${sx - 12 - triBulge} ${(sy + ey) / 2} ${ex - 10} ${ey + 4}" fill="var(--accent-cerulean)" fill-opacity="${0.22 + (1 - flexFactor) * 0.48}" stroke="var(--accent-cerulean)" stroke-width="2.2"/>
      <!-- Biceps (anterior / right side of humerus) -->
      <path d="M${sx + 8} ${sy + 10} Q${sx + 14 + biBulge} ${(sy + ey) / 2 - 4} ${biAttachX.toFixed(1)} ${biAttachY.toFixed(1)}" fill="var(--accent-crimson)" fill-opacity="${0.22 + flexFactor * 0.52}" stroke="var(--accent-crimson)" stroke-width="2.4"/>
      <!-- Shoulder & Hinge Elbow Joint -->
      <circle cx="${sx}" cy="${sy}" r="10" fill="var(--accent-gold)" stroke="var(--ink-primary)" stroke-width="1.8"/>
      <circle cx="${ex}" cy="${ey}" r="11" fill="var(--accent-gold)" stroke="var(--ink-primary)" stroke-width="2"/>
      <circle cx="${wx.toFixed(1)}" cy="${wy.toFixed(1)}" r="8" fill="var(--accent-emerald)" stroke="var(--ink-primary)" stroke-width="1.6"/>
      <!-- Labels -->
      <text x="58" y="96" fill="var(--accent-cerulean)" font-size="10.5" font-weight="700" text-anchor="end">${en ? 'TRICEPS' : 'TRISEP'}</text>
      <text x="58" y="110" fill="var(--ink-secondary)" font-size="9" text-anchor="end">${triLbl}</text>
      <text x="174" y="82" fill="var(--accent-crimson)" font-size="10.5" font-weight="700">${en ? 'BICEPS' : 'BISEP'}</text>
      <text x="174" y="96" fill="var(--ink-secondary)" font-size="9">${biLbl}</text>
      <text x="275" y="34" fill="var(--ink-primary)" font-size="10.5" font-weight="700">${en ? 'Hinge Joint (Elbow)' : 'Sendi Engsel (Siku)'}</text>
      <text x="275" y="50" fill="var(--accent-gold)" font-size="11" font-family="monospace" font-weight="700">θ = ${angle}°</text>
      <text x="210" y="202" fill="var(--ink-muted)" font-size="9.5" font-family="monospace" text-anchor="middle">${en ? 'TENDONS LINK MUSCLE → BONE' : 'TENDON HUBUNGKAN OTOT → TULANG'}</text>
    `;
  }

  function drawReflex() {
    const isRef = pathway === 'reflex';
    const speed = myelinated ? 100 : 10; // m/s
    const dist = isRef ? 1.5 : 2.4; // m (spinal short-cut vs brain loop)
    const synapticMs = isRef ? 15 : 185; // spinal 1 relay vs conscious cortical processing
    const totalMs = Math.round((dist / speed) * 1000 + synapticMs);

    container.querySelector('#nmCenter').textContent = isRef
      ? (en ? 'Spinal Cord' : 'Sumsum T. Belakang')
      : (en ? 'Brain (Cortex)' : 'Otak (Sadar)');
    container.querySelector('#nmDist').textContent = `${dist.toFixed(1)} m`;
    container.querySelector('#nmTime').textContent = `${totalMs} ms`;
    container.querySelector('#nmInsight').innerHTML = isRef
      ? (en
          ? `<strong>Spinal Reflex Arc (${totalMs} ms):</strong> Impulse bypasses conscious brain decisions via a <strong>relay neuron</strong> in the spinal cord (${myelinated ? 'fast myelinated saltatory conduction at 100 m/s' : 'slow unmyelinated axon at 10 m/s'}), protecting your hand instantly!`
          : `<strong>Lengkung Refleks Spinal (${totalMs} ms):</strong> Impuls memotong jalur melalui <strong>interneuron sumsum tulang belakang</strong> tanpa menunggu otak sadar (${myelinated ? 'akson bermielin cepat 100 m/s' : 'akson tanpa mielin lambat 10 m/s'})!`)
      : (en
          ? `<strong>Voluntary Pathway (${totalMs} ms):</strong> Sensory signals ascend to the <strong>cerebral cortex</strong> for conscious evaluation before descending to motor neurons — flexible yet noticeably slower than a reflex!`
          : `<strong>Gerak Sadar (${totalMs} ms):</strong> Sinyal naik ke <strong>otak besar</strong> untuk dipertimbangkan secara sadar sebelum turun ke otot — lebih presisi tetapi jauh lebih lambat daripada refleks!`);

    // Points along path for signal dot
    const pts = isRef
      ? [[54, 148], [134, 108], [210, 118], [290, 152], [362, 148]]
      : [[54, 148], [134, 88], [210, 42], [290, 88], [362, 148]];

    const segCount = pts.length - 1;
    const rawPos = Math.min(0.999, Math.max(0, pulseProgress)) * segCount;
    const segIdx = Math.floor(rawPos);
    const segT = rawPos - segIdx;
    const px = pts[segIdx][0] + (pts[segIdx + 1][0] - pts[segIdx][0]) * segT;
    const py = pts[segIdx][1] + (pts[segIdx + 1][1] - pts[segIdx][1]) * segT;

    const polyStr = pts.map((p) => p.join(',')).join(' ');

    container.querySelector('#nmSvg').innerHTML = `
      <rect width="420" height="215" fill="var(--bg-primary)"/>
      <!-- Brain node -->
      <rect x="158" y="16" width="104" height="44" rx="14" fill="${isRef ? 'var(--bg-elevated)' : 'var(--accent-crimson-soft)'}" stroke="${isRef ? 'var(--border-strong)' : 'var(--accent-crimson)'}" stroke-width="2"/>
      <text x="210" y="37" fill="var(--ink-primary)" font-size="10" font-weight="700" text-anchor="middle">${en ? 'BRAIN' : 'OTAK BESAR'}</text>
      <text x="210" y="50" fill="var(--ink-muted)" font-size="8.5" text-anchor="middle">${en ? 'Conscious' : 'Gerak Sadar'}</text>
      <!-- Spinal Cord node -->
      <rect x="158" y="96" width="104" height="44" rx="12" fill="${isRef ? 'var(--accent-gold-soft)' : 'var(--bg-elevated)'}" stroke="${isRef ? 'var(--accent-gold)' : 'var(--border-strong)'}" stroke-width="2"/>
      <text x="210" y="116" fill="var(--ink-primary)" font-size="9.5" font-weight="700" text-anchor="middle">${en ? 'SPINAL CORD' : 'SUMSUM T.B.'}</text>
      <text x="210" y="130" fill="var(--ink-muted)" font-size="8.5" text-anchor="middle">${en ? 'Relay Neuron' : 'Interneuron'}</text>
      <!-- Receptor & Effector -->
      <rect x="18" y="128" width="72" height="42" rx="8" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" stroke-width="1.8"/>
      <text x="54" y="147" fill="var(--accent-crimson)" font-size="9.5" font-weight="700" text-anchor="middle">${en ? 'RECEPTOR' : 'RESEPTOR'}</text>
      <text x="54" y="160" fill="var(--ink-secondary)" font-size="8" text-anchor="middle">${isRef ? (en ? 'Hot Pan' : 'Panci Panas') : (en ? 'Eye / Skin' : 'Mata / Kulit')}</text>
      <rect x="328" y="128" width="74" height="42" rx="8" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="1.8"/>
      <text x="365" y="147" fill="var(--accent-emerald)" font-size="9.5" font-weight="700" text-anchor="middle">${en ? 'EFFECTOR' : 'EFEKTOR'}</text>
      <text x="365" y="160" fill="var(--ink-secondary)" font-size="8" text-anchor="middle">${en ? 'Arm Muscle' : 'Otot Lengan'}</text>
      <!-- Active Pathway -->
      <polyline points="${polyStr}" fill="none" stroke="${isRef ? 'var(--accent-gold)' : 'var(--accent-cerulean)'}" stroke-width="3" stroke-dasharray="${myelinated ? '8 4' : ''}"/>
      <!-- Impulse Dot -->
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="8" fill="var(--accent-crimson)" stroke="#FFFFFF" stroke-width="2"/>
      <text x="210" y="196" fill="var(--ink-secondary)" font-size="9.5" font-family="monospace" text-anchor="middle">${en ? 'RESPONSE LATENCY' : 'WAKTU TANGGAP'}: ${totalMs} ms · ${speed} m/s</text>
    `;
  }

  function render() {
    container.querySelector('#nmMuscleCtrl').hidden = mode !== 'muscle';
    container.querySelector('#nmReflexCtrl').hidden = mode !== 'reflex';
    if (mode === 'muscle') drawMuscle();
    else drawReflex();
  }

  function triggerPulse() {
    if (rafId) cancelAnimationFrame(rafId);
    pulseProgress = 0;
    const duration = (pathway === 'reflex' ? 520 : 1250) * (myelinated ? 1 : 2.1);
    const start = performance.now();
    function step(now) {
      pulseProgress = Math.min(1, (now - start) / duration);
      if (mode === 'reflex') drawReflex();
      if (pulseProgress < 1) rafId = requestAnimationFrame(step);
      else rafId = null;
    }
    rafId = requestAnimationFrame(step);
  }

  container.querySelectorAll('[data-nm-mode]').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.nmMode;
      container.querySelectorAll('[data-nm-mode]').forEach((x) => x.classList.toggle('active', x === b));
      render();
    });
  });
  container.querySelector('#nmAng').addEventListener('input', (e) => { angle = Number(e.target.value); drawMuscle(); });
  container.querySelectorAll('[data-nm-path]').forEach((b) => {
    b.addEventListener('click', () => {
      pathway = b.dataset.nmPath;
      container.querySelectorAll('[data-nm-path]').forEach((x) => x.classList.toggle('active', x === b));
      triggerPulse();
    });
  });
  container.querySelectorAll('[data-nm-myelin]').forEach((b) => {
    b.addEventListener('click', () => {
      myelinated = b.dataset.nmMyelin === '1';
      container.querySelectorAll('[data-nm-myelin]').forEach((x) => x.classList.toggle('active', x === b));
      triggerPulse();
    });
  });
  container.querySelector('#nmFireBtn').addEventListener('click', triggerPulse);

  render();
  return () => { if (rafId) cancelAnimationFrame(rafId); };
}

/* 10. CHEMISTRY LAB: METAL REACTIVITY SERIES & DISPLACEMENT TEST-TUBE BENCH */
function mountReactivityLab(container) {
  const en = isEn();
  const METALS = [
    { id: 'K',  rank: 6, color: '#D8DCE3', nameId: 'Kalium (K)',     nameEn: 'Potassium (K)' },
    { id: 'Mg', rank: 5, color: '#C5CCD6', nameId: 'Magnesium (Mg)', nameEn: 'Magnesium (Mg)' },
    { id: 'Zn', rank: 4, color: '#9BA8B8', nameId: 'Seng (Zn)',      nameEn: 'Zinc (Zn)' },
    { id: 'Fe', rank: 3, color: '#707B88', nameId: 'Besi (Fe)',      nameEn: 'Iron (Fe)' },
    { id: 'Cu', rank: 2, color: '#C66B3D', nameId: 'Tembaga (Cu)',   nameEn: 'Copper (Cu)' },
    { id: 'Ag', rank: 1, color: '#E2E6EC', nameId: 'Perak (Ag)',     nameEn: 'Silver (Ag)' }
  ];
  const SOLUTIONS = [
    { id: 'H2O',   targetRank: 5.5, baseColor: '#74C0FC', labelId: 'Air Dingin (H₂O)',  labelEn: 'Cold Water (H₂O)' },
    { id: 'HCl',   targetRank: 2.5, baseColor: '#AED9E0', labelId: 'Asam HCl Encer',    labelEn: 'Dilute HCl Acid' },
    { id: 'CuSO4', targetRank: 2,   baseColor: '#228BE6', labelId: 'CuSO₄ (Biru)',      labelEn: 'CuSO₄ (Blue)' },
    { id: 'ZnSO4', targetRank: 4,   baseColor: '#CBD5E1', labelId: 'ZnSO₄ (Bening)',    labelEn: 'ZnSO₄ (Clear)' },
    { id: 'AgNO3', targetRank: 1,   baseColor: '#D8E2EC', labelId: 'AgNO₃ (Bening)',    labelEn: 'AgNO₃ (Clear)' }
  ];

  let selMetal = 'Fe';
  let selSol = 'CuSO4';

  container.innerHTML = `
    <div class="lab-card">
      <div class="lab-header">
        <div>
          <span class="lab-kicker">CHEMISTRY VIRTUAL LAB · 9Cc / REACTIVITY SERIES</span>
          <h4>${en ? 'Metal Reactivity & Displacement Test-Tube Bench' : 'Meja Uji Deret Reaktivitas & Reaksi Pemindahan Logam'}</h4>
        </div>
        <span class="mono-tag">K &gt; Mg &gt; Zn &gt; Fe &gt; [H] &gt; Cu &gt; Ag</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? '1. Choose Metal Strip' : '1. Pilih Batang Logam'}</label>
            <div class="lab-chip-group" style="margin-top:6px">
              ${METALS.map((m) => `<button type="button" class="lab-chip ${m.id === selMetal ? 'active' : ''}" data-rx-m="${m.id}">${m.id}</button>`).join('')}
            </div>
          </div>
          <div class="control-group">
            <label>${en ? '2. Choose Test-Tube Solution' : '2. Pilih Larutan Tabung Uji'}</label>
            <div class="lab-chip-group" style="margin-top:6px">
              ${SOLUTIONS.map((s) => `<button type="button" class="lab-chip ${s.id === selSol ? 'active' : ''}" data-rx-s="${s.id}">${en ? s.labelEn : s.labelId}</button>`).join('')}
            </div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Outcome' : 'Hasil Uji'}</span><strong id="rxOut">-</strong></div>
            <div class="readout-box"><span>${en ? 'Temp. Change' : 'Kenaikan Suhu'}</span><strong id="rxTemp">-</strong></div>
            <div class="readout-box"><span>${en ? 'Visible Sign' : 'Tanda Visual'}</span><strong id="rxSign">-</strong></div>
          </div>
          <div class="lab-insight" id="rxInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="rxSvg" viewBox="0 0 380 215"></svg></div>
        </div>
      </div>
    </div>
  `;

  function evaluate(mId, sId) {
    const m = METALS.find((x) => x.id === mId);
    const s = SOLUTIONS.find((x) => x.id === sId);
    const reacts = m.rank > s.targetRank;
    const gap = Math.max(0, m.rank - s.targetRank);

    if (!reacts) {
      return {
        reacts: false,
        eq: `${mId}(s) + ${sId} → ${en ? 'No reaction' : 'Tidak bereaksi'}`,
        dT: 0,
        finalSolColor: s.baseColor,
        depositColor: null,
        bubbles: 0,
        flame: false,
        sign: en ? 'No change' : 'Tidak berubah',
        note: en
          ? `<strong>No Displacement:</strong> ${m.nameEn} is <em>not more reactive</em> than the metal/hydrogen ion in ${s.labelEn}, so it cannot displace it from solution.`
          : `<strong>Tidak Terjadi Pemindahan:</strong> ${m.nameId} <em>tidak lebih reaktif</em> daripada ion logam/hidrogen dalam ${s.labelId}, sehingga tidak sanggup mendesaknya.`
      };
    }

    if (sId === 'H2O') {
      return {
        reacts: true,
        eq: '2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g)↑',
        dT: 38,
        finalSolColor: '#C0EB75',
        depositColor: null,
        bubbles: 14,
        flame: true,
        sign: en ? 'Lilac flame + H₂ fizz!' : 'Nyala ungu + gas H₂!',
        note: en
          ? '<strong>Vigorous Alkali Reaction:</strong> Potassium (top of Reactivity Series) fizzes violently on cold water, releasing flammable H₂ gas that ignites with a characteristic <strong>lilac flame</strong> and alkaline KOH!'
          : '<strong>Reaksi Dahsyat Logam Alkali:</strong> Kalium (puncak Deret Reaktivitas) bereaksi hebat dengan air dingin melepas gas H₂ yang menyala <strong>ungu (lilac)</strong> serta membentuk larutan basa KOH!'
      };
    }

    if (sId === 'HCl') {
      const saltMap = { K: '2KCl', Mg: 'MgCl₂', Zn: 'ZnCl₂', Fe: 'FeCl₂' };
      const eq = mId === 'K'
        ? '2K(s) + 2HCl(aq) → 2KCl(aq) + H₂(g)↑ (Explosive!)'
        : `${mId}(s) + 2HCl(aq) → ${saltMap[mId]}(aq) + H₂(g)↑`;
      const dT = Math.round(6 + gap * 8);
      return {
        reacts: true,
        eq,
        dT,
        finalSolColor: mId === 'Fe' ? '#A9E34B' : '#CBD5E1',
        depositColor: null,
        bubbles: Math.round(4 + gap * 3),
        flame: mId === 'K',
        sign: en ? 'H₂ bubbles (squeaky pop)' : 'Gelembung H₂ (letupan pop)',
        note: en
          ? `<strong>Acid + Metal (${m.nameEn}):</strong> Because ${mId} sits <em>above Hydrogen</em> in the Reactivity Series, it displaces H⁺ ions to form ${saltMap[mId]} and hydrogen gas (tested by a lighted splint → <em>squeaky pop</em>!).`
          : `<strong>Asam + Logam (${m.nameId}):</strong> Karena ${mId} berada <em>di atas Hidrogen</em> pada Deret Reaktivitas, ${mId} mendesak ion H⁺ membentuk garam ${saltMap[mId]} dan gas H₂ (uji bara → <em>letupan pop</em>!).`
      };
    }

    if (sId === 'CuSO4') {
      const saltMap = { K: 'K₂SO₄', Mg: 'MgSO₄', Zn: 'ZnSO₄', Fe: 'FeSO₄' };
      const eq = mId === 'K'
        ? '2K + CuSO₄ → K₂SO₄ + Cu↓ (+ water fizz)'
        : `${mId}(s) + CuSO₄(aq) → ${saltMap[mId]}(aq) + Cu(s)↓`;
      const dT = Math.round(5 + gap * 6);
      return {
        reacts: true,
        eq,
        dT,
        finalSolColor: mId === 'Fe' ? '#8CE99A' : '#D0EBFF',
        depositColor: '#C65D2E',
        bubbles: mId === 'K' ? 8 : 0,
        flame: false,
        sign: en ? 'Blue fades + Cu coating' : 'Biru pudar + endapan Cu',
        note: en
          ? `<strong>Classic Displacement!</strong> ${m.nameEn} is higher than Copper, so it displaces Cu²⁺ ions: the blue CuSO₄ fades (${mId === 'Fe' ? 'pale green FeSO₄' : 'colourless solution'}) and reddish-brown <strong>solid Copper</strong> coats the strip!`
          : `<strong>Pemindahan Klasik!</strong> ${m.nameId} lebih reaktif daripada Tembaga sehingga mendesak ion Cu²⁺: warna biru CuSO₄ memudar (${mId === 'Fe' ? 'hijau pucat FeSO₄' : 'bening'}) dan muncul lapisan <strong>Tembaga merah bata</strong>!`
      };
    }

    if (sId === 'ZnSO4') {
      const saltMap = { K: 'K₂SO₄', Mg: 'MgSO₄' };
      const eq = mId === 'K' ? '2K + ZnSO₄ → K₂SO₄ + Zn↓' : 'Mg(s) + ZnSO₄(aq) → MgSO₄(aq) + Zn(s)↓';
      const dT = Math.round(4 + gap * 7);
      return {
        reacts: true,
        eq,
        dT,
        finalSolColor: '#DCE4EC',
        depositColor: '#7C8A99',
        bubbles: mId === 'K' ? 6 : 0,
        flame: false,
        sign: en ? 'Grey Zinc deposit' : 'Endapan Seng abu-abu',
        note: en
          ? `<strong>Metal Displacement:</strong> ${m.nameEn} outranks Zinc, displacing Zn²⁺ ions to deposit dull grey <strong>solid Zinc</strong> on the strip (exothermic +${dT} °C).`
          : `<strong>Pemindahan Logam:</strong> ${m.nameId} lebih tinggi dari Seng sehingga mendesak ion Zn²⁺ menghasilkan endapan abu-abu <strong>logam Seng</strong> (eksoterm +${dT} °C).`
      };
    }

    // AgNO3
    const eq = mId === 'K'
      ? 'K + AgNO₃ → KNO₃ + Ag↓'
      : `${mId}(s) + 2AgNO₃(aq) → ${mId}(NO₃)₂(aq) + 2Ag(s)↓`;
    const dT = Math.round(4 + gap * 5);
    return {
      reacts: true,
      eq,
      dT,
      finalSolColor: mId === 'Cu' ? '#4DABF7' : '#DCE4EC',
      depositColor: '#F1F5F9',
      bubbles: mId === 'K' ? 6 : 0,
      flame: false,
      sign: mId === 'Cu'
        ? (en ? 'Blue Cu(NO₃)₂ + Ag crystals' : 'Biru Cu(NO₃)₂ + kristal Ag')
        : (en ? 'Shiny Silver crystals' : 'Kristal Perak berkilau'),
      note: en
        ? `<strong>Silver Tree Displacement:</strong> ${m.nameEn} sits above Silver, displacing Ag⁺ ions into shimmering <strong>metallic Silver crystals</strong>${mId === 'Cu' ? ' while turning the clear solution bright blue due to Cu²⁺ ions' : ''}!`
        : `<strong>Pemindahan Perak:</strong> ${m.nameId} lebih reaktif daripada Perak sehingga mengendapkan <strong>kristal Perak berkilau</strong>${mId === 'Cu' ? ' sambil mengubah larutan bening menjadi biru cerah karena ion Cu²⁺' : ''}!`
    };
  }

  function draw() {
    const m = METALS.find((x) => x.id === selMetal);
    const res = evaluate(selMetal, selSol);
    const tempNow = 24 + res.dT;

    container.querySelector('#rxOut').textContent = res.reacts
      ? (en ? 'Reacts (Displaced)' : 'Bereaksi (Terdesak)')
      : (en ? 'No Reaction' : 'Tidak Bereaksi');
    container.querySelector('#rxTemp').textContent = res.dT > 0 ? `+${res.dT} °C (${tempNow} °C)` : `0 °C (24 °C)`;
    container.querySelector('#rxSign').textContent = res.sign;
    container.querySelector('#rxInsight').innerHTML = `<div style="font-family:var(--font-mono);font-size:0.8rem;font-weight:700;color:var(--accent-gold);margin-bottom:4px">${res.eq}</div>${res.note}`;

    const bubbleSvg = Array.from({ length: res.bubbles }, (_, i) => {
      const bx = 136 + ((i * 19) % 44);
      const by = 166 - ((i * 13) % 72);
      const br = 2.5 + (i % 3);
      return `<circle cx="${bx}" cy="${by}" r="${br}" fill="#FFFFFF" fill-opacity="0.78" stroke="var(--accent-cerulean)" stroke-width="0.8"/>`;
    }).join('');

    const depositSvg = res.depositColor
      ? `<rect x="147" y="102" width="22" height="68" rx="4" fill="${res.depositColor}" opacity="0.92" stroke="var(--ink-primary)" stroke-width="1"/>`
      : '';

    const flameSvg = res.flame
      ? `<path d="M158 72 Q146 54 158 34 Q170 54 158 72 Z" fill="#AE3EC9" opacity="0.85"/><path d="M158 70 Q152 58 158 44 Q164 58 158 70 Z" fill="#F8F0FC"/>`
      : '';

    const thermH = Math.min(115, 26 + res.dT * 2.1);

    container.querySelector('#rxSvg').innerHTML = `
      <rect width="380" height="215" fill="var(--bg-primary)"/>
      <!-- Test Tube -->
      <path d="M122 32 L122 158 A36 36 0 0 0 194 158 L194 32" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="2.4"/>
      <!-- Liquid -->
      <path d="M124 92 L124 158 A34 34 0 0 0 192 158 L192 92 Z" fill="${res.finalSolColor}" fill-opacity="0.62"/>
      <!-- Metal Strip -->
      <rect x="149" y="54" width="18" height="114" rx="3" fill="${m.color}" stroke="var(--ink-primary)" stroke-width="1.5"/>
      ${depositSvg}
      ${bubbleSvg}
      ${flameSvg}
      <text x="158" y="47" fill="var(--ink-primary)" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">${selMetal}</text>
      <!-- Thermometer -->
      <rect x="266" y="34" width="16" height="128" rx="8" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="1.8"/>
      <rect x="270" y="${(158 - thermH).toFixed(1)}" width="8" height="${thermH.toFixed(1)}" rx="4" fill="var(--accent-crimson)"/>
      <circle cx="274" cy="166" r="14" fill="var(--accent-crimson)" stroke="var(--ink-primary)" stroke-width="1.8"/>
      <text x="302" y="102" fill="var(--ink-primary)" font-size="11.5" font-family="monospace" font-weight="700">${tempNow} °C</text>
      <text x="302" y="118" fill="${res.dT > 0 ? 'var(--accent-crimson)' : 'var(--ink-muted)'}" font-size="9.5" font-weight="700">${res.dT > 0 ? `+${res.dT}°C (Exo)` : 'ΔT = 0°C'}</text>
      <!-- Label Footer -->
      <text x="158" y="206" fill="var(--ink-secondary)" font-size="9.5" font-family="monospace" text-anchor="middle">${selMetal}(s) + ${selSol}</text>
    `;
  }

  container.querySelectorAll('[data-rx-m]').forEach((b) => {
    b.addEventListener('click', () => {
      selMetal = b.dataset.rxM;
      container.querySelectorAll('[data-rx-m]').forEach((x) => x.classList.toggle('active', x === b));
      draw();
    });
  });
  container.querySelectorAll('[data-rx-s]').forEach((b) => {
    b.addEventListener('click', () => {
      selSol = b.dataset.rxS;
      container.querySelectorAll('[data-rx-s]').forEach((x) => x.classList.toggle('active', x === b));
      draw();
    });
  });

  draw();
  return () => {};
}
