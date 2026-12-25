/* ==========================================================================
   Scientia SMP — 8 Interactive Biology & Chemistry Virtual Laboratories
   Bilingual (ID / EN) interactive SVG & calculation simulators.
   ========================================================================== */
import { isEn } from './shared.js';

export function mountBioChemLab(labId, container) {
  switch (labId) {
    case 'bio-cells': return mountCellOsmosisLab(container);
    case 'bio-plants': return mountPhotosynthesisLab(container);
    case 'bio-human': return mountHumanEnzymeHeartLab(container);
    case 'bio-genetics': return mountGeneticsLab(container);
    case 'chem-matter': return mountMatterLab(container);
    case 'chem-atoms': return mountBohrAtomLab(container);
    case 'chem-acids': return mountPhLab(container);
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
          <div class="lab-canvas-wrap"><svg id="osmSvg" viewBox="0 0 420 205"></svg></div>
        </div>
      </div>
    </div>
  `;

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
    const shrink = isHypo ? 1.12 : isIso ? 1.0 : Math.max(0.62, 1 - (saltPct - 3) * 0.055);
    if (cellType === 'plant') {
      const mw = 176 * Math.min(1, shrink);
      const mh = 116 * Math.min(1, shrink);
      const vw = 88 * shrink;
      const vh = 56 * shrink;
      svg.innerHTML = `
        <rect width="420" height="205" fill="var(--bg-primary)"/>
        <rect x="92" y="26" width="236" height="152" rx="22" fill="#26604E" fill-opacity="0.16" stroke="var(--accent-emerald)" stroke-width="6"/>
        <rect x="${210 - mw/2}" y="${102 - mh/2}" width="${mw}" height="${mh}" rx="14" fill="var(--bg-elevated)" stroke="var(--accent-crimson)" stroke-width="2.2" stroke-dasharray="${isHypo ? '' : '5 3'}"/>
        <ellipse cx="218" cy="106" rx="${vw/2}" ry="${vh/2}" fill="var(--accent-cerulean)" fill-opacity="0.3" stroke="var(--accent-cerulean)" stroke-width="1.6"/>
        <circle cx="${210 - mw/2 + 28}" cy="${102 - mh/2 + 28}" r="14" fill="var(--accent-crimson)" opacity="0.88"/>
        <ellipse cx="${210 + mw/2 - 24}" cy="${102 - mh/2 + 24}" rx="12" ry="6" fill="var(--accent-emerald)"/>
        <ellipse cx="${210 - mw/2 + 28}" cy="${102 + mh/2 - 22}" rx="12" ry="6" fill="var(--accent-emerald)"/>
        <text x="210" y="196" fill="var(--accent-emerald)" font-size="10.5" font-weight="700" text-anchor="middle">${state}</text>
      `;
    } else {
      const r = isHypo ? 68 : 54 * shrink;
      svg.innerHTML = `
        <rect width="420" height="205" fill="var(--bg-primary)"/>
        <circle cx="210" cy="100" r="${r}" fill="#E5B241" fill-opacity="0.24" stroke="var(--accent-crimson)" stroke-width="3" stroke-dasharray="${isHypo && saltPct === 0 ? '9 5' : ''}"/>
        <circle cx="210" cy="100" r="18" fill="var(--accent-crimson)" opacity="0.88"/>
        <ellipse cx="${210 - r*0.48}" cy="84" rx="10" ry="5" fill="var(--accent-gold)"/>
        <ellipse cx="${210 + r*0.45}" cy="118" rx="10" ry="5" fill="var(--accent-gold)"/>
        <text x="210" y="194" fill="var(--accent-crimson)" font-size="10.5" font-weight="700" text-anchor="middle">${state}</text>
      `;
    }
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
