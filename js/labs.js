/**
 * Scientia SMP — Interactive Science Laboratory Modules (Physics · Biology · Chemistry)
 * 100% Bilingual (ID / EN). Each lab mounts into a container and returns a cleanup()
 * function to cancel requestAnimationFrame loops or AudioContext cleanly.
 */
import { mountBioChemLab } from './labs-biochem.js';
import { isEn } from './shared.js';

export function mountLab(labId, container) {
  switch (labId) {
    case 'measurement':
      return mountMeasurementLab(container);
    case 'gravity':
      return mountGravityLab(container);
    case 'energy':
      return mountEnergyLab(container);
    case 'thermal':
      return mountThermalLab(container);
    case 'kinematics':
      return mountKinematicsLab(container);
    case 'fluids':
      return mountFluidsLab(container);
    case 'sound':
      return mountSoundLab(container);
    case 'optics':
      return mountOpticsLab(container);
    case 'electricity':
      return mountElectricityLab(container);
    case 'space':
      return mountSpaceLab(container);
    default:
      return mountBioChemLab(labId, container);
  }
}

function fmtLocale(val, digits, en) {
  const s = val.toFixed(digits);
  return en ? s : s.replace('.', ',');
}

/* ==========================================================================
   LAB 1: SI UNIT CONVERTER + VIRTUAL PARALLAX & PRECISION MEASUREMENT BENCH
   ========================================================================== */
function mountMeasurementLab(container) {
  const en = isEn();
  let activeMode = 'converter';
  let trueLength = 5.4;
  let eyeAngle = 0;
  let zeroError = 0;

  const categories = {
    length: {
      name: en ? 'Length' : 'Panjang (Length)',
      kind: en ? 'Base Quantity' : 'Besaran Pokok',
      isBase: true,
      siUnit: 'm',
      baseNote: en ? 'SI base unit: metre (m)' : 'Satuan SI dasar: meter (m)',
      units: [
        { id: 'km', label: en ? 'kilometre (km)' : 'kilometer (km)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
        { id: 'm', label: en ? 'metre (m) — SI' : 'meter (m) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'cm', label: en ? 'centimetre (cm)' : 'sentimeter (cm)', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
        { id: 'mm', label: en ? 'millimetre (mm)' : 'milimeter (mm)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 }
      ],
      defaultVal: 2.5,
      defaultFrom: 'km',
      defaultTo: 'm'
    },
    mass: {
      name: en ? 'Mass' : 'Massa (Mass)',
      kind: en ? 'Base Quantity' : 'Besaran Pokok',
      isBase: true,
      siUnit: 'kg',
      baseNote: en ? 'SI base unit: kilogram (kg)' : 'Satuan SI dasar: kilogram (kg)',
      units: [
        { id: 't', label: en ? 'tonne (t)' : 'ton (t)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
        { id: 'kg', label: 'kilogram (kg) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'g', label: 'gram (g)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
        { id: 'mg', label: en ? 'milligram (mg)' : 'miligram (mg)', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 }
      ],
      defaultVal: 450,
      defaultFrom: 'g',
      defaultTo: 'kg'
    },
    temp: {
      name: en ? 'Temperature' : 'Suhu (Temperature)',
      kind: en ? 'Base Quantity' : 'Besaran Pokok',
      isBase: true,
      siUnit: 'K',
      baseNote: en ? 'SI base unit: kelvin (K) · T(K) = t(°C) + 273' : 'Satuan SI dasar: kelvin (K) · T(K) = t(°C) + 273',
      units: [
        { id: '°C', label: 'Celsius (°C)', toBase: (v) => v + 273, fromBase: (v) => v - 273 },
        { id: 'K', label: 'Kelvin (K) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: '°F', label: 'Fahrenheit (°F)', toBase: (v) => ((v - 32) * 5) / 9 + 273, fromBase: (v) => ((v - 273) * 9) / 5 + 32 }
      ],
      defaultVal: 27,
      defaultFrom: '°C',
      defaultTo: 'K'
    },
    speed: {
      name: en ? 'Speed' : 'Kelajuan (Speed)',
      kind: en ? 'Derived Quantity (Length / Time)' : 'Besaran Turunan (Panjang / Waktu)',
      isBase: false,
      siUnit: 'm/s',
      baseNote: en ? 'SI derived unit: m/s (1 m/s = 3.6 km/h)' : 'Satuan SI turunan: m/s (1 m/s = 3,6 km/jam)',
      units: [
        { id: 'kmh', disp: en ? 'km/h' : 'km/jam', label: en ? 'km/h' : 'km/jam', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
        { id: 'm/s', label: 'm/s — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'cm/s', label: 'cm/s', toBase: (v) => v / 100, fromBase: (v) => v * 100 }
      ],
      defaultVal: 72,
      defaultFrom: 'kmh',
      defaultTo: 'm/s'
    },
    volume: {
      name: 'Volume',
      kind: en ? 'Derived Quantity (Length³)' : 'Besaran Turunan (Panjang³)',
      isBase: false,
      siUnit: 'm³',
      baseNote: en ? 'SI derived unit: m³ (1 m³ = 1,000 L = 1,000,000 cm³)' : 'Satuan SI turunan: m³ (1 m³ = 1.000 L = 1.000.000 cm³)',
      units: [
        { id: 'm³', label: 'm³ — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'L', label: en ? 'litre (L / dm³)' : 'liter (L / dm³)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
        { id: 'cm³', label: 'cm³ (mL)', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 }
      ],
      defaultVal: 500,
      defaultFrom: 'cm³',
      defaultTo: 'm³'
    }
  };

  let convCat = 'speed';

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 01 · QUANTITIES, SI UNITS & MEASUREMENT' : 'LABORATORIUM VIRTUAL 01 · BESARAN, SATUAN & PENGUKURAN'}</span>
          <h4 id="mLabTitle">${en ? 'SI Unit Converter & Parallax Error Simulator' : 'Konverter Satuan SI & Simulator Paralaks'}</h4>
        </div>
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab active" data-mode="converter">${en ? 'SI Unit Converter' : 'Konverter Satuan SI'}</button>
          <button type="button" class="lab-subtab" data-mode="parallax">${en ? 'Parallax Simulator' : 'Simulator Paralaks'}</button>
        </div>
      </div>

      <!-- MODE A: SI UNIT CONVERTER -->
      <div class="lab-body" id="mModeConverter">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Select Physical Quantity' : 'Pilih Besaran Fisika'}</span>
              <span class="control-value" id="cKindBadge">${en ? 'Derived Quantity' : 'Besaran Turunan'}</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-cat="length">${en ? 'Length' : 'Panjang'}</button>
              <button type="button" class="lab-chip" data-cat="mass">${en ? 'Mass' : 'Massa'}</button>
              <button type="button" class="lab-chip" data-cat="temp">${en ? 'Temperature' : 'Suhu'}</button>
              <button type="button" class="lab-chip active" data-cat="speed">${en ? 'Speed' : 'Kelajuan'}</button>
              <button type="button" class="lab-chip" data-cat="volume">Volume</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Enter Value & Choose Units' : 'Masukkan Nilai & Pilih Satuan'}</span>
            </div>
            <div class="converter-inputs">
              <input type="number" id="cInputVal" class="editorial-input" value="72" step="any" aria-label="${en ? 'Value to convert' : 'Nilai yang akan dikonversi'}" />
              <select id="cFromUnit" class="editorial-select" aria-label="${en ? 'Source unit' : 'Satuan asal'}"></select>
              <span class="conv-arrow">→</span>
              <select id="cToUnit" class="editorial-select" aria-label="${en ? 'Target unit' : 'Satuan tujuan'}"></select>
            </div>
          </div>

          <div class="lab-insight" id="cInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="converter-result-plaque">
            <span class="plaque-kicker" id="cCatTitle"></span>
            <div class="converter-big-eq" id="cBigResult"></div>
            <div class="converter-step-line" id="cStepLine"></div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Classification' : 'Klasifikasi'}</span>
              <strong id="cReadKind" style="font-size:0.86rem"></strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'SI Unit' : 'Satuan SI Baku'}</span>
              <strong id="cReadSI">m/s</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Value in SI' : 'Nilai dalam SI'}</span>
              <strong id="cReadSIVal">20 m/s</strong>
            </div>
          </div>
        </div>
      </div>

      <!-- MODE B: PARALLAX SIMULATOR -->
      <div class="lab-body" id="mModeParallax" hidden>
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'True Block Length' : 'Panjang Sebenarnya Balok'}</span>
              <span class="control-value" id="mTrueVal">5.4 cm</span>
            </div>
            <input type="range" id="mTrueSlider" min="2.0" max="8.0" step="0.1" value="5.4" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Eye Viewing Angle (0° = Perpendicular)' : 'Sudut Pandang Mata (0° = Tegak Lurus)'}</span>
              <span class="control-value" id="mAngleVal">0°</span>
            </div>
            <input type="range" id="mAngleSlider" min="-35" max="35" step="1" value="0" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Instrument Condition (Zero Error)' : 'Kondisi Alat Ukur (Zero Error)'}</span>
              <span class="control-value" id="mZeroVal">0.0 cm</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-zero="0">Normal (0.0 cm)</button>
              <button type="button" class="lab-chip" data-zero="0.4">Zero Error (+0.4 cm)</button>
              <button type="button" class="lab-chip" data-zero="-0.3">Zero Error (−0.3 cm)</button>
            </div>
          </div>

          <div class="lab-insight" id="mInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <svg id="mSvg" viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg"></svg>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'True Value' : 'Nilai Sejati'}</span>
              <strong id="mReadTrue">5.40 cm</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Observed' : 'Hasil Terbaca'}</span>
              <strong id="mReadPerceived">5.40 cm</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Error' : 'Selisih Galat'}</span>
              <strong id="mReadErr">0.00 cm</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const modeConv = container.querySelector('#mModeConverter');
  const modePar = container.querySelector('#mModeParallax');
  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = btn.dataset.mode;
      container.querySelectorAll('[data-mode]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      modeConv.hidden = activeMode !== 'converter';
      modePar.hidden = activeMode !== 'parallax';
    });
  });

  const cInput = container.querySelector('#cInputVal');
  const cFrom = container.querySelector('#cFromUnit');
  const cTo = container.querySelector('#cToUnit');

  function formatNum(n) {
    if (!Number.isFinite(n)) return '—';
    if (Math.abs(n) !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e7)) {
      return n.toExponential(3).replace('e+', ' × 10^').replace('e', ' × 10^');
    }
    return Number(n.toFixed(6)).toString();
  }

  function populateConverterCategory(catKey) {
    convCat = catKey;
    const cat = categories[catKey];
    cFrom.innerHTML = cat.units.map((u) => `<option value="${u.id}">${u.label}</option>`).join('');
    cTo.innerHTML = cat.units.map((u) => `<option value="${u.id}">${u.label}</option>`).join('');
    cInput.value = cat.defaultVal;
    cFrom.value = cat.defaultFrom;
    cTo.value = cat.defaultTo;
    renderConverter();
  }

  function renderConverter() {
    const cat = categories[convCat];
    const val = parseFloat(cInput.value);
    const fromU = cat.units.find((u) => u.id === cFrom.value) || cat.units[0];
    const toU = cat.units.find((u) => u.id === cTo.value) || cat.units[0];
    const fDisp = fromU.disp || fromU.id;
    const tDisp = toU.disp || toU.id;

    const siVal = Number.isNaN(val) ? 0 : fromU.toBase(val);
    const outVal = Number.isNaN(val) ? 0 : toU.fromBase(siVal);

    container.querySelector('#cKindBadge').textContent = cat.kind;
    container.querySelector('#cCatTitle').textContent = `${cat.name.toUpperCase()} · ${cat.kind.toUpperCase()}`;
    container.querySelector('#cBigResult').textContent = `${Number.isNaN(val) ? 0 : val} ${fDisp} = ${formatNum(outVal)} ${tDisp}`;
    container.querySelector('#cStepLine').textContent = `${en ? 'SI Equivalent:' : 'Ekuivalen SI:'} ${formatNum(siVal)} ${cat.siUnit}`;
    container.querySelector('#cReadKind').textContent = cat.isBase ? (en ? 'Base Quantity' : 'Besaran Pokok') : (en ? 'Derived Quantity' : 'Besaran Turunan');
    container.querySelector('#cReadSI').textContent = cat.siUnit;
    container.querySelector('#cReadSIVal').textContent = `${formatNum(siVal)} ${cat.siUnit}`;
    container.querySelector('#cInsight').innerHTML = `<strong>${en ? 'SI Note:' : 'Catatan SI:'}</strong> ${cat.baseNote}.`;
  }

  container.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      populateConverterCategory(btn.dataset.cat);
    });
  });

  cInput.addEventListener('input', renderConverter);
  cFrom.addEventListener('change', renderConverter);
  cTo.addEventListener('change', renderConverter);
  populateConverterCategory(convCat);

  const svg = container.querySelector('#mSvg');
  const trueSlider = container.querySelector('#mTrueSlider');
  const angleSlider = container.querySelector('#mAngleSlider');
  const trueVal = container.querySelector('#mTrueVal');
  const angleVal = container.querySelector('#mAngleVal');
  const zeroVal = container.querySelector('#mZeroVal');
  const readTrue = container.querySelector('#mReadTrue');
  const readPerceived = container.querySelector('#mReadPerceived');
  const readErr = container.querySelector('#mReadErr');
  const insight = container.querySelector('#mInsight');
  const zeroBtns = container.querySelectorAll('[data-zero]');

  function render() {
    const parallaxOffset = -Math.tan((eyeAngle * Math.PI) / 180) * 0.72;
    const perceived = Math.max(0, trueLength + parallaxOffset + zeroError);
    const diff = perceived - trueLength;

    trueVal.textContent = `${trueLength.toFixed(1)} cm`;
    angleVal.textContent = eyeAngle === 0 ? (en ? '0° (Perpendicular)' : '0° (Tegak Lurus)') : `${eyeAngle > 0 ? '+' : ''}${eyeAngle}°`;
    zeroVal.textContent = `${zeroError >= 0 ? '+' : ''}${zeroError.toFixed(1)} cm`;

    readTrue.textContent = `${trueLength.toFixed(2)} cm`;
    readPerceived.textContent = `${perceived.toFixed(2)} cm`;
    readErr.textContent = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm`;
    readErr.style.color = Math.abs(diff) < 0.05 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

    if (Math.abs(eyeAngle) <= 2 && zeroError === 0) {
      insight.innerHTML = en
        ? '<strong>Accurate Reading!</strong> Your line of sight is perpendicular (90°) with no zero error, matching the true length.'
        : '<strong>Pengukuran Akurat!</strong> Garis pandang tegak lurus (90°) dan alat bebas zero error sehingga pembacaan sesuai nilai sejati.';
    } else if (zeroError !== 0 && Math.abs(eyeAngle) <= 2) {
      insight.innerHTML = en
        ? `<strong>Zero Error Detected (${zeroError > 0 ? '+' : ''}${zeroError.toFixed(1)} cm):</strong> Even at 90°, every reading shifts systematically. Subtract ${zeroError.toFixed(1)} cm to correct.`
        : `<strong>Terdeteksi Zero Error (${zeroError > 0 ? '+' : ''}${zeroError.toFixed(1)} cm):</strong> Walau mata sudah tegak lurus, seluruh hasil bergeser sistematis. Koreksi dengan mengurangi ${zeroError.toFixed(1)} cm.`;
    } else {
      insight.innerHTML = en
        ? `<strong>Parallax Error!</strong> Viewing from ${eyeAngle}° shifts the apparent reading to <strong>${perceived.toFixed(2)} cm</strong>. Move your eye back to 0°.`
        : `<strong>Terjadi Kesalahan Paralaks!</strong> Karena mata miring ${eyeAngle}°, ujung balok tampak bergeser ke <strong>${perceived.toFixed(2)} cm</strong>. Geser sudut mata kembali ke 0°.`;
    }

    const x0 = 40;
    const pxPerCm = 38;
    const blockStart = x0 + zeroError * pxPerCm;
    const blockWidth = trueLength * pxPerCm;
    const blockRightX = blockStart + blockWidth;
    const perceivedX = Math.min(430, Math.max(30, x0 + perceived * pxPerCm));

    const eyeY = 38;
    const blockTopY = 112;
    const rulerTopY = 148;
    const eyeX = Math.min(425, Math.max(35, blockRightX + Math.tan((eyeAngle * Math.PI) / 180) * (blockTopY - eyeY)));

    let ticks = '';
    for (let i = 0; i <= 100; i++) {
      const tx = x0 + (i / 10) * pxPerCm;
      const isCm = i % 10 === 0;
      const isHalf = i % 5 === 0 && !isCm;
      const h = isCm ? 20 : isHalf ? 14 : 8;
      ticks += `<line x1="${tx}" y1="${rulerTopY}" x2="${tx}" y2="${rulerTopY + h}" stroke="var(--ink-primary)" stroke-width="${isCm ? 1.5 : 0.85}" />`;
      if (isCm) {
        ticks += `<text x="${tx}" y="${rulerTopY + 34}" fill="var(--ink-secondary)" font-size="10" font-family="monospace" text-anchor="middle">${i / 10}</text>`;
      }
    }

    const sightColor = Math.abs(eyeAngle) <= 2 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

    svg.innerHTML = `
      <rect width="460" height="225" fill="var(--bg-primary)"/>
      <rect x="26" y="${rulerTopY}" width="408" height="48" rx="5" fill="var(--bg-tinted)" stroke="var(--accent-gold)" stroke-width="1.5"/>
      ${ticks}
      <text x="424" y="${rulerTopY + 34}" fill="var(--ink-muted)" font-size="9" font-family="monospace">cm</text>
      <rect x="${blockStart}" y="${blockTopY}" width="${blockWidth}" height="34" rx="4" fill="#1E293B" stroke="var(--accent-gold)" stroke-width="1.5"/>
      <text x="${blockStart + blockWidth / 2}" y="${blockTopY + 21}" fill="#FAF8F4" font-size="10.5" font-family="monospace" text-anchor="middle">${en ? 'BLOCK' : 'BALOK'} (${trueLength.toFixed(1)} cm)</text>
      <line x1="${eyeX}" y1="${eyeY}" x2="${perceivedX}" y2="${rulerTopY + 2}" stroke="${sightColor}" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="${perceivedX},${rulerTopY - 2} ${perceivedX - 5},${rulerTopY - 10} ${perceivedX + 5},${rulerTopY - 10}" fill="${sightColor}"/>
      <ellipse cx="${eyeX}" cy="${eyeY}" rx="17" ry="10" fill="var(--bg-elevated)" stroke="${sightColor}" stroke-width="2"/>
      <circle cx="${eyeX}" cy="${eyeY}" r="5" fill="${sightColor}"/>
      <text x="${eyeX}" y="${eyeY - 16}" fill="${sightColor}" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">${en ? 'EYE' : 'MATA'} (${eyeAngle}°)</text>
    `;
  }

  trueSlider.addEventListener('input', (e) => { trueLength = parseFloat(e.target.value); render(); });
  angleSlider.addEventListener('input', (e) => { eyeAngle = parseInt(e.target.value, 10); render(); });
  zeroBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      zeroBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      zeroError = parseFloat(btn.dataset.zero);
      render();
    });
  });

  render();
  return () => {};
}

/* ==========================================================================
   LAB 2: PLANETARY GRAVITY & VACUUM FREE-FALL SIMULATOR
   ========================================================================== */
function mountGravityLab(container) {
  const en = isEn();
  const planets = {
    earth: { name: en ? 'Earth' : 'Bumi', g: 9.8, color: '#2C5D8A', sky: '#EAF2F8', ground: '#D8CFC0' },
    moon: { name: en ? 'Moon' : 'Bulan', g: 1.6, color: '#7D8796', sky: '#111A2B', ground: '#5E6674', dark: true },
    mars: { name: 'Mars', g: 3.7, color: '#B4563B', sky: '#F7E7DF', ground: '#C87659' },
    jupiter: { name: 'Jupiter', g: 24.8, color: '#B38636', sky: '#F4ECDD', ground: '#A67C46' }
  };

  let currentPlanet = 'earth';
  let mass = 50;
  let isVacuum = false;
  let rafId = null;

  let ballY = 30;
  let featherY = 30;
  let ballV = 0;
  let featherV = 0;
  let dropping = false;
  let elapsed = 0;
  let lastTime = 0;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 02 · FORCES & SPACE' : 'LABORATORIUM VIRTUAL 02 · FORCES & SPACE'}</span>
          <h4>${en ? 'Planetary Gravity & Vacuum Free-Fall Tube' : 'Eksplorasi Gravitasi Planet & Tabung Jatuh Bebas'}</h4>
        </div>
        <span class="mono-tag">W = m × g</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Select Planet / World' : 'Pilih Planet / Benda Langit'}</span>
              <span class="control-value" id="gPlanetLabel">${planets.earth.name} (9.8 N/kg)</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-planet="earth">${en ? 'Earth (9.8)' : 'Bumi (9.8)'}</button>
              <button type="button" class="lab-chip" data-planet="moon">${en ? 'Moon (1.6)' : 'Bulan (1.6)'}</button>
              <button type="button" class="lab-chip" data-planet="mars">Mars (3.7)</button>
              <button type="button" class="lab-chip" data-planet="jupiter">Jupiter (24.8)</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Object Mass (m)' : 'Massa Benda (Mass, m)'}</span>
              <span class="control-value" id="gMassVal">50 kg</span>
            </div>
            <input type="range" id="gMassSlider" min="5" max="120" step="1" value="50" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Test Chamber Condition' : 'Kondisi Tabung Uji'}</span>
              <span class="control-value" id="gEnvVal"></span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-vac="false">${en ? 'With Air (Air Resistance)' : 'Dengan Udara (Air Resistance)'}</button>
              <button type="button" class="lab-chip" data-vac="true">${en ? 'Vacuum (No Air)' : 'Ruang Hampa (Vacuum)'}</button>
            </div>
          </div>

          <div class="lab-btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="gDropBtn">${en ? 'Drop Ball & Feather' : 'Jatuhkan Bola & Bulu'}</button>
            <button type="button" class="btn btn-outline btn-sm" id="gResetBtn">${en ? 'Reset Position' : 'Reset Posisi'}</button>
          </div>

          <div class="lab-insight" id="gInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <canvas id="gCanvas" width="460" height="245"></canvas>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Mass (Constant)' : 'Massa (Tetap)'}</span>
              <strong id="gReadMass">50 kg</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Gravity (g)' : 'Gravitasi (g)'}</span>
              <strong id="gReadG">9.8 N/kg</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Weight (W = m×g)' : 'Berat (W = m×g)'}</span>
              <strong id="gReadW">490 N</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#gCanvas');
  const ctx = canvas.getContext('2d');
  const planetBtns = container.querySelectorAll('[data-planet]');
  const vacBtns = container.querySelectorAll('[data-vac]');
  const massSlider = container.querySelector('#gMassSlider');
  const dropBtn = container.querySelector('#gDropBtn');
  const resetBtn = container.querySelector('#gResetBtn');

  function updateStats() {
    const p = planets[currentPlanet];
    const weight = mass * p.g;
    container.querySelector('#gPlanetLabel').textContent = `${p.name} (${p.g} N/kg)`;
    container.querySelector('#gMassVal').textContent = `${mass} kg`;
    container.querySelector('#gEnvVal').textContent = isVacuum
      ? (en ? 'Vacuum (0 air)' : 'Ruang Hampa (0 udara)')
      : (en ? 'Atmosphere (Air drag)' : 'Atmosfer (Ada hambatan)');
    container.querySelector('#gReadMass').textContent = `${mass} kg`;
    container.querySelector('#gReadG').textContent = `${p.g} N/kg`;
    container.querySelector('#gReadW').textContent = `${weight.toFixed(1)} N`;

    const insight = container.querySelector('#gInsight');
    if (isVacuum || currentPlanet === 'moon') {
      insight.innerHTML = en
        ? `<strong>Vacuum Mode:</strong> With zero air resistance, the brass ball and feather accelerate equally (${p.g} m/s²) and hit the floor together!`
        : `<strong>Mode Hampa Udara:</strong> Tanpa hambatan udara, bola kuningan dan bulu jatuh dengan percepatan sama persis (${p.g} m/s²) dan tiba bersamaan!`;
    } else {
      insight.innerHTML = en
        ? `<strong>On ${p.name}:</strong> Mass stays <strong>${mass} kg</strong>, while weight becomes <strong>${weight.toFixed(1)} N</strong>. Air resistance slows the feather far more than the dense brass ball.`
        : `<strong>Di ${p.name}:</strong> Massa tetap <strong>${mass} kg</strong>, namun berat menjadi <strong>${weight.toFixed(1)} N</strong>. Udara menahan bulu lebih kuat daripada bola padat.`;
    }
  }

  function drawScene() {
    const p = planets[currentPlanet];
    const w = canvas.width;
    const h = canvas.height;
    const floorY = h - 32;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = p.sky;
    ctx.fillRect(0, 0, w, h);

    if (p.dark) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      [[42,35],[118,52],[380,44],[410,92],[75,112],[340,28]].forEach(([sx,sy]) => {
        ctx.beginPath(); ctx.arc(sx, sy, 1.3, 0, Math.PI * 2); ctx.fill();
      });
    }

    ctx.strokeStyle = p.dark ? 'rgba(212,174,102,0.45)' : 'rgba(15,31,58,0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(84, 14, 292, floorY - 14);

    ctx.fillStyle = p.ground;
    ctx.fillRect(0, floorY, w, h - floorY);

    ctx.fillStyle = p.dark ? '#F3EFE6' : '#0F1F3A';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(`WORLD: ${p.name.toUpperCase()}`, 14, 24);
    ctx.fillText(isVacuum || currentPlanet === 'moon' ? 'VACUUM (NO AIR)' : 'AIR PRESENT', 14, 40);
    ctx.fillText(`t = ${elapsed.toFixed(2)} s`, w - 82, 24);

    ctx.beginPath();
    ctx.arc(175, ballY, 13, 0, Math.PI * 2);
    const grad = ctx.createRadialGradient(171, ballY - 4, 2, 175, ballY, 13);
    grad.addColorStop(0, '#E7C883');
    grad.addColorStop(1, '#8C6220');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = '#0F1F3A';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.save();
    ctx.translate(285, featherY);
    ctx.rotate(-0.28);
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = p.dark ? '#FAF8F4' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#B38636';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(18, 0);
    ctx.strokeStyle = '#0F1F3A';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#0F1F3A';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(en ? 'Brass Ball' : 'Bola Kuningan', 175, floorY + 20);
    ctx.fillText(en ? 'Bird Feather' : 'Bulu Burung', 285, floorY + 20);
    ctx.textAlign = 'left';
  }

  function resetDrop() {
    if (rafId) cancelAnimationFrame(rafId);
    dropping = false;
    ballY = 34;
    featherY = 34;
    ballV = 0;
    featherV = 0;
    elapsed = 0;
    drawScene();
  }

  function step(ts) {
    if (!lastTime) lastTime = ts;
    const dt = Math.min(0.04, (ts - lastTime) / 1000);
    lastTime = ts;

    const p = planets[currentPlanet];
    const floorY = canvas.height - 32;
    const scale = 28;
    const noAir = isVacuum || currentPlanet === 'moon';

    let stillFalling = false;

    if (ballY < floorY - 13) {
      ballV += p.g * dt;
      ballY = Math.min(floorY - 13, ballY + ballV * scale * dt);
      stillFalling = true;
    }

    if (featherY < floorY - 9) {
      if (noAir) {
        featherV += p.g * dt;
      } else {
        const terminalV = Math.sqrt(p.g) * 0.55;
        featherV += (p.g * 0.35 - (featherV / terminalV) * p.g * 0.33) * dt;
        featherV = Math.min(featherV, terminalV);
      }
      featherY = Math.min(floorY - 9, featherY + featherV * scale * dt);
      stillFalling = true;
    }

    if (stillFalling) {
      elapsed += dt;
      drawScene();
      rafId = requestAnimationFrame(step);
    } else {
      dropping = false;
      drawScene();
    }
  }

  dropBtn.addEventListener('click', () => {
    resetDrop();
    dropping = true;
    lastTime = 0;
    rafId = requestAnimationFrame(step);
  });

  resetBtn.addEventListener('click', resetDrop);

  planetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      planetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentPlanet = btn.dataset.planet;
      updateStats();
      resetDrop();
    });
  });

  vacBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      vacBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      isVacuum = btn.dataset.vac === 'true';
      updateStats();
      resetDrop();
    });
  });

  massSlider.addEventListener('input', (e) => {
    mass = parseInt(e.target.value, 10);
    updateStats();
  });

  updateStats();
  drawScene();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}

/* ==========================================================================
   LAB 3: INTERACTIVE SANKEY EFFICIENCY STUDIO
   ========================================================================== */
function mountEnergyLab(container) {
  const en = isEn();
  let totalInput = 200;
  let efficiency = 75;
  let deviceName = en ? 'Modern LED Lamp' : 'Lampu LED Modern';
  let usefulLabel = en ? 'Useful Light' : 'Cahaya Berguna';

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 03 · ENERGY & EFFICIENCY' : 'LABORATORIUM VIRTUAL 03 · ENERGY & EFFICIENCY'}</span>
          <h4>${en ? 'Interactive Sankey Efficiency Studio' : 'Studio Diagram Sankey Interaktif'}</h4>
        </div>
        <span class="mono-tag">CONSERVATION OF ENERGY</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Choose Example Device' : 'Pilih Perangkat Contoh'}</span>
              <span class="control-value" id="eDevLabel">${deviceName}</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-eff="10" data-name="${en ? 'Filament Bulb' : 'Lampu Pijar Klasik'}" data-use="${en ? 'Useful Light' : 'Cahaya Berguna'}">${en ? 'Filament Bulb (10%)' : 'Lampu Pijar (10%)'}</button>
              <button type="button" class="lab-chip" data-eff="28" data-name="${en ? 'Petrol Car Engine' : 'Mesin Mobil Bensin'}" data-use="${en ? 'Kinetic Energy' : 'Energi Kinetik'}">${en ? 'Car Engine (28%)' : 'Mesin Mobil (28%)'}</button>
              <button type="button" class="lab-chip active" data-eff="75" data-name="${en ? 'Modern LED Lamp' : 'Lampu LED Modern'}" data-use="${en ? 'Useful Light' : 'Cahaya Berguna'}">${en ? 'LED Lamp (75%)' : 'Lampu LED (75%)'}</button>
              <button type="button" class="lab-chip" data-eff="88" data-name="${en ? 'Electric Motor' : 'Motor Listrik Modern'}" data-use="${en ? 'Kinetic Energy' : 'Energi Kinetik'}">${en ? 'Electric Motor (88%)' : 'Motor Listrik (88%)'}</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Total Energy Input' : 'Total Energi Masuk (Input)'}</span>
              <span class="control-value" id="eInVal">200 J</span>
            </div>
            <input type="range" id="eInSlider" min="100" max="1000" step="20" value="200" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Energy Efficiency (η)' : 'Efisiensi Energi (η)'}</span>
              <span class="control-value" id="eEffVal">75%</span>
            </div>
            <input type="range" id="eEffSlider" min="5" max="95" step="1" value="75" />
          </div>

          <div class="lab-insight" id="eInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <svg id="eSvg" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg"></svg>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Total Input' : 'Input Total'}</span>
              <strong id="eReadIn">200 J</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Useful Output' : 'Useful Output'}</span>
              <strong id="eReadUse" style="color:var(--accent-emerald)">150 J</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Wasted (Thermal)' : 'Wasted (Panas)'}</span>
              <strong id="eReadWaste" style="color:var(--accent-crimson)">50 J</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const svg = container.querySelector('#eSvg');
  const inSlider = container.querySelector('#eInSlider');
  const effSlider = container.querySelector('#eEffSlider');
  const presets = container.querySelectorAll('[data-eff]');

  function render() {
    const useful = Math.round((totalInput * efficiency) / 100);
    const wasted = totalInput - useful;

    container.querySelector('#eDevLabel').textContent = deviceName;
    container.querySelector('#eInVal').textContent = `${totalInput} J`;
    container.querySelector('#eEffVal').textContent = `${efficiency}%`;
    container.querySelector('#eReadIn').textContent = `${totalInput} J`;
    container.querySelector('#eReadUse').textContent = `${useful} J`;
    container.querySelector('#eReadWaste').textContent = `${wasted} J`;

    container.querySelector('#eInsight').innerHTML = en
      ? `<strong>Conservation of Energy:</strong> ${useful} J + ${wasted} J = <strong>${totalInput} J</strong>. No energy is destroyed; ${100 - efficiency}% dissipates into the surroundings as wasted heat.`
      : `<strong>Hukum Kekekalan Energi:</strong> ${useful} J + ${wasted} J = <strong>${totalInput} J</strong>. Tidak ada energi yang hilang; ${100 - efficiency}% terdisipasi sebagai panas ke lingkungan.`;

    const totalH = 100;
    const topY = 34;
    const useH = Math.max(8, (efficiency / 100) * totalH);
    const wasteH = Math.max(8, totalH - useH);
    const splitY = topY + useH;

    svg.innerHTML = `
      <rect width="460" height="230" fill="var(--bg-primary)"/>
      <rect x="24" y="${topY}" width="115" height="${totalH}" fill="#1E293B"/>
      <text x="81" y="${topY + totalH / 2 - 6}" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">${en ? 'ENERGY INPUT' : 'INPUT ENERGI'}</text>
      <text x="81" y="${topY + totalH / 2 + 12}" fill="#F6CC63" font-size="12" font-family="monospace" text-anchor="middle">${totalInput} J</text>

      <path d="M139 ${topY} H346 V${topY - 12} L394 ${topY + useH / 2} L346 ${splitY + 12} V${splitY} H139 Z" fill="#26604E"/>
      <text x="248" y="${topY + useH / 2 + 4}" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">${usefulLabel}: ${useful} J (${efficiency}%)</text>

      <path d="M139 ${splitY} C200 ${splitY}, 212 ${splitY + 26}, 212 184 L226 184 L202 216 L178 184 L192 184 C192 ${splitY + wasteH + 8}, 182 ${topY + totalH}, 139 ${topY + totalH} Z" fill="#B74126"/>
      <text x="246" y="192" fill="var(--accent-crimson)" font-size="11" font-weight="700" font-family="sans-serif">${en ? 'Dissipated (Thermal & Sound)' : 'Terdisipasi (Panas & Bunyi)'}</text>
      <text x="246" y="209" fill="var(--ink-secondary)" font-size="11" font-family="monospace">${wasted} J (${100 - efficiency}% Wasted)</text>
    `;
  }

  inSlider.addEventListener('input', (e) => { totalInput = parseInt(e.target.value, 10); render(); });
  effSlider.addEventListener('input', (e) => {
    efficiency = parseInt(e.target.value, 10);
    deviceName = en ? 'Custom Device' : 'Perangkat Kustom';
    presets.forEach((b) => b.classList.remove('active'));
    render();
  });

  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      presets.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      efficiency = parseInt(btn.dataset.eff, 10);
      deviceName = btn.dataset.name;
      usefulLabel = btn.dataset.use;
      effSlider.value = efficiency;
      render();
    });
  });

  render();
  return () => {};
}

/* ==========================================================================
   LAB 4: LIVE ACOUSTIC OSCILLOSCOPE & WEB AUDIO TONE SYNTHESIZER
   ========================================================================== */
function mountSoundLab(container) {
  const en = isEn();
  let freq = 440;
  let amp = 65;
  let phase = 0;
  let rafId = null;

  let audioCtx = null;
  let osc = null;
  let gainNode = null;
  let playing = false;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 04 · WAVES & SOUND' : 'LABORATORIUM VIRTUAL 04 · WAVES & SOUND'}</span>
          <h4>${en ? 'Acoustic Oscilloscope & Live Tone Generator' : 'Osiloskop Gelombang Bunyi & Generator Nada'}</h4>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="sAudioBtn" style="color:#FAF8F4;border-color:rgba(212,174,102,0.55)">${en ? '▶ Play Tone' : '▶ Dengarkan Nada'}</button>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Frequency (Pitch)' : 'Frekuensi (Pitch / Tinggi Nada)'}</span>
              <span class="control-value" id="sFreqVal">440 Hz</span>
            </div>
            <input type="range" id="sFreqSlider" min="180" max="880" step="10" value="440" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Amplitude (Loudness)' : 'Amplitudo (Loudness / Kenyaringan)'}</span>
              <span class="control-value" id="sAmpVal">65%</span>
            </div>
            <input type="range" id="sAmpSlider" min="15" max="100" step="1" value="65" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Musical Pitch Presets' : 'Preset Nada Musik'}</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-f="260">${en ? 'Low (260 Hz)' : 'Rendah (260 Hz)'}</button>
              <button type="button" class="lab-chip active" data-f="440">${en ? 'Concert A4 (440 Hz)' : 'Standar A4 (440 Hz)'}</button>
              <button type="button" class="lab-chip" data-f="780">${en ? 'High (780 Hz)' : 'Tinggi (780 Hz)'}</button>
            </div>
          </div>

          <div class="lab-insight" id="sInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <canvas id="sCanvas" width="460" height="235"></canvas>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Frequency (f)' : 'Frekuensi (f)'}</span>
              <strong id="sReadF">440 Hz</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Loudness' : 'Kenyaringan'}</span>
              <strong id="sReadLoud"></strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Wavelength (Air)' : 'Panjang Gel. (Udara)'}</span>
              <strong id="sReadLambda">0.77 m</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#sCanvas');
  const ctx = canvas.getContext('2d');
  const freqSlider = container.querySelector('#sFreqSlider');
  const ampSlider = container.querySelector('#sAmpSlider');
  const audioBtn = container.querySelector('#sAudioBtn');
  const presets = container.querySelectorAll('[data-f]');

  function stopAudio() {
    if (osc) {
      try { osc.stop(); osc.disconnect(); } catch (_) {}
      osc = null;
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch (_) {}
      audioCtx = null;
    }
    playing = false;
    audioBtn.textContent = en ? '▶ Play Tone' : '▶ Dengarkan Nada';
  }

  function startAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    osc = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gainNode.gain.value = (amp / 100) * 0.14;
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    osc.start();
    playing = true;
    audioBtn.textContent = en ? '■ Stop Tone' : '■ Hentikan Suara';
  }

  audioBtn.addEventListener('click', () => {
    if (playing) stopAudio();
    else startAudio();
  });

  function updateReadouts() {
    const lambda = 340 / freq;
    const pitchDesc = freq < 320
      ? (en ? 'Low Pitch' : 'Nada Rendah')
      : freq < 580
      ? (en ? 'Mid Pitch' : 'Nada Menengah')
      : (en ? 'High Pitch' : 'Nada Tinggi');
    const loudDesc = amp < 35
      ? (en ? 'Quiet' : 'Pelan')
      : amp < 75
      ? (en ? 'Medium' : 'Sedang')
      : (en ? 'Loud' : 'Keras');

    container.querySelector('#sFreqVal').textContent = `${freq} Hz (${pitchDesc})`;
    container.querySelector('#sAmpVal').textContent = `${amp}% (${loudDesc})`;
    container.querySelector('#sReadF').textContent = `${freq} Hz`;
    container.querySelector('#sReadLoud').textContent = loudDesc;
    container.querySelector('#sReadLambda').textContent = `${lambda.toFixed(2)} m`;

    container.querySelector('#sInsight').innerHTML = en
      ? `<strong>Oscilloscope Analysis:</strong> Frequency <strong>${freq} Hz</strong> produces a <em>${pitchDesc.toLowerCase()}</em> (${freq > 520 ? 'closely packed' : 'wider'} waves). Amplitude <strong>${amp}%</strong> creates a <em>${loudDesc.toLowerCase()}</em> sound.`
      : `<strong>Analisis Osiloskop:</strong> Frekuensi <strong>${freq} Hz</strong> menghasilkan <em>${pitchDesc.toLowerCase()}</em> (gelombang ${freq > 520 ? 'rapat' : 'renggang'}). Amplitudo <strong>${amp}%</strong> menghasilkan bunyi <em>${loudDesc.toLowerCase()}</em>.`;

    if (playing && osc && gainNode && audioCtx) {
      osc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.03);
      gainNode.gain.setTargetAtTime((amp / 100) * 0.14, audioCtx.currentTime, 0.03);
    }
  }

  function animate() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#0D1B2A';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(212, 174, 102, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 38) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += 38) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    ctx.fillStyle = 'rgba(247,244,237,0.65)';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText(en ? 'AIR PARTICLES (COMPRESSIONS & RAREFACTIONS)' : 'PARTIKEL UDARA (RAPATAN & REGANGAN)', 14, 18);

    const k = (freq / 145) * 0.045;
    const maxDisp = (amp / 100) * 14;
    ctx.fillStyle = '#D4AE66';
    for (let row = 0; row < 2; row++) {
      const py = 36 + row * 16;
      for (let i = 0; i < 34; i++) {
        const baseX = 16 + i * 13;
        const dx = Math.sin(baseX * k - phase) * maxDisp;
        ctx.beginPath();
        ctx.arc(baseX + dx, py, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const midY = 148;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();
    ctx.setLineDash([]);

    const waveAmp = (amp / 100) * 62;
    ctx.strokeStyle = '#5EEAD4';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      const y = midY - Math.sin(x * k - phase) * waveAmp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    phase += 0.085;
    rafId = requestAnimationFrame(animate);
  }

  freqSlider.addEventListener('input', (e) => {
    freq = parseInt(e.target.value, 10);
    presets.forEach((b) => b.classList.remove('active'));
    updateReadouts();
  });

  ampSlider.addEventListener('input', (e) => {
    amp = parseInt(e.target.value, 10);
    updateReadouts();
  });

  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      presets.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      freq = parseInt(btn.dataset.f, 10);
      freqSlider.value = freq;
      updateReadouts();
    });
  });

  updateReadouts();
  rafId = requestAnimationFrame(animate);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    stopAudio();
  };
}

/* ==========================================================================
   LAB 5: VIRTUAL SERIES CIRCUIT BENCH
   ========================================================================== */
function mountElectricityLab(container) {
  const en = isEn();
  let cells = 2;
  let lamps = 2;
  let switchClosed = true;
  let electronOffset = 0;
  let rafId = null;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 05 · ELECTRICITY' : 'LABORATORIUM VIRTUAL 05 · ELECTRICITY'}</span>
          <h4>${en ? 'Series Circuit Bench & Electron Flow Model' : 'Meja Uji Rangkaian Seri & Aliran Elektron'}</h4>
        </div>
        <span class="mono-tag">I₁ = I₂ (SERIES LAW)</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Number of Cells (1.5 V each)' : 'Jumlah Sel Baterai (1,5 V / sel)'}</span>
              <span class="control-value" id="elCellVal"></span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-cells="1">${en ? '1 Cell (1.5 V)' : '1 Sel (1.5 V)'}</button>
              <button type="button" class="lab-chip active" data-cells="2">${en ? '2 Cells (3.0 V)' : '2 Sel (3.0 V)'}</button>
              <button type="button" class="lab-chip" data-cells="3">${en ? '3 Cells (4.5 V)' : '3 Sel (4.5 V)'}</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Identical Series Lamps' : 'Jumlah Lampu Seri Identik'}</span>
              <span class="control-value" id="elLampVal"></span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-lamps="1">${en ? '1 Lamp' : '1 Lampu'}</button>
              <button type="button" class="lab-chip active" data-lamps="2">${en ? '2 Lamps' : '2 Lampu'}</button>
              <button type="button" class="lab-chip" data-lamps="3">${en ? '3 Lamps' : '3 Lampu'}</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Main Switch' : 'Sakelar Utama (Switch)'}</span>
              <span class="control-value" id="elSwitchVal"></span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-sw="true">${en ? 'Closed (ON)' : 'Tertutup (Closed)'}</button>
              <button type="button" class="lab-chip" data-sw="false">${en ? 'Open (OFF)' : 'Terbuka (Open)'}</button>
            </div>
          </div>

          <div class="lab-insight" id="elInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <canvas id="elCanvas" width="460" height="235"></canvas>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Ammeter A₁ (Left)' : 'Ammeter A₁ (Kiri)'}</span>
              <strong id="elReadA1">0.50 A</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Ammeter A₂ (Right)' : 'Ammeter A₂ (Kanan)'}</span>
              <strong id="elReadA2">0.50 A</strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Lamp Brightness' : 'Kecerahan Lampu'}</span>
              <strong id="elReadBright"></strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#elCanvas');
  const ctx = canvas.getContext('2d');

  function getCurrent() {
    if (!switchClosed) return 0;
    const voltage = cells * 1.5;
    const resistance = lamps * 3.0;
    return voltage / resistance;
  }

  function updateUI() {
    const current = getCurrent();
    const voltage = cells * 1.5;
    const brightText = current === 0
      ? (en ? 'Off' : 'Padam')
      : current < 0.35
      ? (en ? 'Dim' : 'Redup')
      : current < 0.75
      ? (en ? 'Normal' : 'Sedang')
      : (en ? 'Very Bright' : 'Sangat Terang');

    container.querySelector('#elCellVal').textContent = `${cells} ${en ? (cells === 1 ? 'Cell' : 'Cells') : 'Sel'} (${voltage.toFixed(1)} V)`;
    container.querySelector('#elLampVal').textContent = `${lamps} ${en ? (lamps === 1 ? 'Lamp' : 'Lamps') : 'Lampu'}`;
    container.querySelector('#elSwitchVal').textContent = switchClosed ? (en ? 'Closed (ON)' : 'Tertutup (ON)') : (en ? 'Open (OFF)' : 'Terbuka (OFF)');
    container.querySelector('#elReadA1').textContent = `${current.toFixed(2)} A`;
    container.querySelector('#elReadA2').textContent = `${current.toFixed(2)} A`;
    container.querySelector('#elReadBright').textContent = brightText;

    const insight = container.querySelector('#elInsight');
    if (!switchClosed) {
      insight.innerHTML = en
        ? '<strong>Open Circuit!</strong> The break at the switch stops electron flow everywhere around the loop simultaneously (A₁ = A₂ = 0.00 A).'
        : '<strong>Rangkaian Terbuka!</strong> Jalur kawat terputus di sakelar, sehingga seluruh elektron berhenti mengalir serentak (A₁ = A₂ = 0.00 A).';
    } else {
      insight.innerHTML = en
        ? `<strong>Compare A₁ &amp; A₂:</strong> Both read <strong>${current.toFixed(2)} A</strong>! Current is never “used up” by lamps — electrons flow at the exact same rate everywhere in a series loop.`
        : `<strong>Perhatikan A₁ &amp; A₂:</strong> Keduanya membaca <strong>${current.toFixed(2)} A</strong>! Arus tidak habis setelah melewati lampu — elektron mengalir dengan laju sama di seluruh rangkaian seri.`;
    }
  }

  function drawCircuit() {
    const w = canvas.width;
    const h = canvas.height;
    const current = getCurrent();

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(0, 0, w, h);

    const left = 68, right = 392, top = 46, bottom = 190;
    ctx.strokeStyle = '#0F1F3A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.stroke();

    const perimeter = 2 * ((right - left) + (bottom - top));
    const count = 22;
    if (switchClosed) {
      electronOffset = (electronOffset + current * 1.9) % perimeter;
    }
    ctx.fillStyle = '#2C5D8A';
    for (let i = 0; i < count; i++) {
      let d = (i * (perimeter / count) + electronOffset) % perimeter;
      let ex, ey;
      const topLen = right - left;
      const sideLen = bottom - top;
      if (d < topLen) { ex = left + d; ey = top; }
      else if (d < topLen + sideLen) { ex = right; ey = top + (d - topLen); }
      else if (d < 2 * topLen + sideLen) { ex = right - (d - topLen - sideLen); ey = bottom; }
      else { ex = left; ey = bottom - (d - 2 * topLen - sideLen); }

      ctx.beginPath();
      ctx.arc(ex, ey, 3.3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(184, top - 16, 92, 32);
    for (let c = 0; c < cells; c++) {
      const cx = 200 + c * 24;
      ctx.strokeStyle = '#0F1F3A';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, top - 14); ctx.lineTo(cx, top + 14); ctx.stroke();
      ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(cx + 9, top - 8); ctx.lineTo(cx + 9, top + 8); ctx.stroke();
    }
    ctx.fillStyle = '#0F1F3A';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`BATTERY (${(cells * 1.5).toFixed(1)}V)`, 230, top - 22);

    drawAmmeter(ctx, left, 118, 'A₁', current);
    drawAmmeter(ctx, right, 118, 'A₂', current);

    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(318, top - 14, 42, 26);
    ctx.fillStyle = '#0F1F3A';
    ctx.beginPath(); ctx.arc(322, top, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(356, top, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = switchClosed ? '#215B4C' : '#9A3F32';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(322, top);
    ctx.lineTo(356, switchClosed ? top : top - 16);
    ctx.stroke();

    const glowAlpha = Math.min(0.85, current * 0.65);
    for (let i = 0; i < lamps; i++) {
      const lx = left + ((i + 1) / (lamps + 1)) * (right - left);
      if (current > 0) {
        const g = ctx.createRadialGradient(lx, bottom, 4, lx, bottom, 28 + current * 14);
        g.addColorStop(0, `rgba(235, 184, 66, ${glowAlpha})`);
        g.addColorStop(1, 'rgba(235, 184, 66, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(lx, bottom, 28 + current * 14, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = current > 0 ? '#FFF6D6' : '#FAF8F4';
      ctx.strokeStyle = '#B38636';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(lx, bottom, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx - 9, bottom - 9); ctx.lineTo(lx + 9, bottom + 9);
      ctx.moveTo(lx + 9, bottom - 9); ctx.lineTo(lx - 9, bottom + 9);
      ctx.stroke();
    }

    ctx.fillStyle = '#48566B';
    ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(en ? 'Blue dots = Electrons flowing (− to + terminal)' : 'Titik biru = Elektron mengalir (kutub − ke +)', 230, h - 10);
    ctx.textAlign = 'left';

    rafId = requestAnimationFrame(drawCircuit);
  }

  function drawAmmeter(c, x, y, label, val) {
    c.fillStyle = '#FFFFFF';
    c.strokeStyle = '#215B4C';
    c.lineWidth = 2;
    c.beginPath(); c.arc(x, y, 20, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#215B4C';
    c.font = '700 10px "JetBrains Mono", monospace';
    c.textAlign = 'center';
    c.fillText(label, x, y - 3);
    c.fillStyle = '#0F1F3A';
    c.font = '600 9.5px "JetBrains Mono", monospace';
    c.fillText(`${val.toFixed(2)}A`, x, y + 10);
  }

  container.querySelectorAll('[data-cells]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-cells]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      cells = parseInt(btn.dataset.cells, 10);
      updateUI();
    });
  });

  container.querySelectorAll('[data-lamps]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-lamps]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      lamps = parseInt(btn.dataset.lamps, 10);
      updateUI();
    });
  });

  container.querySelectorAll('[data-sw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-sw]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      switchClosed = btn.dataset.sw === 'true';
      updateUI();
    });
  });

  updateUI();
  rafId = requestAnimationFrame(drawCircuit);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}

/* ==========================================================================
   LAB 6: SOLAR SYSTEM ECLIPSE & LUNAR PHASE SIMULATOR
   ========================================================================== */
function mountSpaceLab(container) {
  const en = isEn();
  let angleDeg = 180;
  let autoOrbit = false;
  let rafId = null;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB 06 · EARTH IN SPACE' : 'LABORATORIUM VIRTUAL 06 · EARTH IN SPACE'}</span>
          <h4>${en ? 'Lunar Orbit & Eclipse Geometry Simulator' : 'Simulator Orbit Bulan & Geometri Gerhana'}</h4>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="spAutoBtn" style="color:#FAF8F4;border-color:rgba(212,174,102,0.55)">${en ? '▶ Animate Orbit' : '▶ Putar Orbit'}</button>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Moon Orbital Angle' : 'Sudut Orbit Bulan'}</span>
              <span class="control-value" id="spAngleVal">180°</span>
            </div>
            <input type="range" id="spAngleSlider" min="0" max="360" step="1" value="180" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>${en ? 'Key Astronomical Alignments' : 'Posisi Kunci Astronomi'}</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-deg="180">${en ? 'Solar Eclipse (180°)' : 'Gerhana Matahari (180°)'}</button>
              <button type="button" class="lab-chip" data-deg="90">${en ? 'First Quarter (90°)' : 'Kuartir Pertama (90°)'}</button>
              <button type="button" class="lab-chip" data-deg="0">${en ? 'Lunar Eclipse (0°)' : 'Gerhana Bulan (0°)'}</button>
              <button type="button" class="lab-chip" data-deg="270">${en ? 'Last Quarter (270°)' : 'Kuartir Akhir (270°)'}</button>
            </div>
          </div>

          <div class="lab-insight" id="spInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <canvas id="spCanvas" width="460" height="235"></canvas>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>${en ? 'Lunar Phase' : 'Fase Bulan'}</span>
              <strong id="spReadPhase"></strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Eclipse Status' : 'Status Gerhana'}</span>
              <strong id="spReadEclipse" style="color:var(--accent-gold)"></strong>
            </div>
            <div class="readout-box">
              <span>${en ? 'Alignment' : 'Susunan Benda'}</span>
              <strong id="spReadAlign">S — M — E</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#spCanvas');
  const ctx = canvas.getContext('2d');
  const slider = container.querySelector('#spAngleSlider');
  const autoBtn = container.querySelector('#spAutoBtn');
  const presetBtns = container.querySelectorAll('[data-deg]');

  function describeState(deg) {
    const a = ((deg % 360) + 360) % 360;
    if (a >= 168 && a <= 192) {
      return {
        isLunar: false,
        phase: en ? 'New Moon' : 'Bulan Baru',
        eclipse: en ? 'Solar Eclipse!' : 'Gerhana Matahari!',
        align: 'S — M — E',
        insight: en
          ? '<strong>Solar Eclipse:</strong> The Moon sits directly between the Sun and Earth, casting its dark Umbra shadow onto Earth’s surface!'
          : '<strong>Gerhana Matahari (Solar Eclipse):</strong> Bulan tepat di antara Matahari dan Bumi. Bayangan Umbra Bulan jatuh ke permukaan Bumi!'
      };
    }
    if (a <= 12 || a >= 348) {
      return {
        isLunar: true,
        phase: en ? 'Full Moon' : 'Bulan Purnama',
        eclipse: en ? 'Lunar Eclipse!' : 'Gerhana Bulan!',
        align: 'S — E — M',
        insight: en
          ? '<strong>Lunar Eclipse:</strong> Earth lies directly between the Sun and Moon, plunging the Moon into Earth’s dark Umbra cone (turning copper-red).'
          : '<strong>Gerhana Bulan (Lunar Eclipse):</strong> Bumi berada tepat di antara Matahari dan Bulan, sehingga Bulan masuk ke kerucut bayangan Umbra Bumi.'
      };
    }
    if (a > 12 && a < 168) {
      return {
        isLunar: false,
        phase: a < 75 ? (en ? 'Gibbous' : 'Cembung (Gibbous)') : a < 110 ? (en ? 'First Quarter' : 'Kuartir Pertama') : (en ? 'Crescent' : 'Sabit (Crescent)'),
        eclipse: en ? 'No Eclipse' : 'Tidak Ada Gerhana',
        align: en ? 'Not Aligned' : 'Tidak Segaris',
        insight: en
          ? 'Because the Sun, Earth, and Moon do not lie on a straight line, shadows miss and no eclipse occurs.'
          : 'Karena Matahari, Bumi, dan Bulan tidak berada dalam satu garis lurus, bayangan meleset dan tidak terjadi gerhana.'
      };
    }
    return {
      isLunar: false,
      phase: a > 285 ? (en ? 'Gibbous' : 'Cembung (Gibbous)') : a > 250 ? (en ? 'Last Quarter' : 'Kuartir Akhir') : (en ? 'Crescent' : 'Sabit (Crescent)'),
      eclipse: en ? 'No Eclipse' : 'Tidak Ada Gerhana',
      align: en ? 'Not Aligned' : 'Tidak Segaris',
      insight: en
        ? 'From Earth we see only the illuminated fraction of the Moon facing us at this orbital angle.'
        : 'Kita melihat sebagian sisi Bulan yang diterangi Matahari sesuai sudut pandang dari Bumi.'
    };
  }

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    const earthX = 286;
    const earthY = 118;
    const orbitR = 78;

    const rad = (angleDeg * Math.PI) / 180;
    const moonX = earthX + Math.cos(rad) * orbitR;
    const moonY = earthY - Math.sin(rad) * orbitR;

    const info = describeState(angleDeg);
    container.querySelector('#spAngleVal').textContent = `${Math.round(angleDeg)}°`;
    container.querySelector('#spReadPhase').textContent = info.phase;
    container.querySelector('#spReadEclipse').textContent = info.eclipse;
    container.querySelector('#spReadAlign').textContent = info.align;
    container.querySelector('#spInsight').innerHTML = info.insight;

    ctx.fillStyle = '#091426';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    [[110,24],[165,195],[220,30],[410,45],[430,180],[360,210],[140,85]].forEach(([sx,sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 1.2, 0, Math.PI * 2); ctx.fill();
    });

    const sunGrad = ctx.createRadialGradient(26, earthY, 8, 26, earthY, 62);
    sunGrad.addColorStop(0, '#FFF1C1');
    sunGrad.addColorStop(0.55, '#D4AE66');
    sunGrad.addColorStop(1, 'rgba(212,174,102,0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath(); ctx.arc(26, earthY, 62, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = 'rgba(3, 8, 16, 0.72)';
    ctx.beginPath();
    ctx.moveTo(earthX, earthY - 22);
    ctx.lineTo(w, earthY - 8);
    ctx.lineTo(w, earthY + 8);
    ctx.lineTo(earthX, earthY + 22);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(3, 8, 16, 0.78)';
    ctx.beginPath();
    ctx.moveTo(moonX, moonY - 9);
    ctx.lineTo(moonX + 120, moonY - 2);
    ctx.lineTo(moonX + 120, moonY + 2);
    ctx.lineTo(moonX, moonY + 9);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(212,174,102,0.35)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(earthX, earthY, orbitR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(earthX, earthY, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#2C5D8A';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(earthX, earthY, 22, -Math.PI / 2, Math.PI / 2);
    ctx.fillStyle = 'rgba(7, 15, 29, 0.65)';
    ctx.fill();
    ctx.strokeStyle = '#FAF8F4';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(earthX, earthY, 22, 0, Math.PI * 2); ctx.stroke();

    ctx.beginPath();
    ctx.arc(moonX, moonY, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = info.isLunar ? '#A34839' : '#CBD4E1';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(moonX, moonY, 9.5, -Math.PI / 2, Math.PI / 2);
    ctx.fillStyle = 'rgba(9, 20, 38, 0.75)';
    ctx.fill();

    ctx.fillStyle = '#FAF8F4';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText(en ? 'SUN' : 'MATAHARI', 10, earthY + 75);
    ctx.textAlign = 'center';
    ctx.fillText(en ? 'EARTH' : 'BUMI', earthX, earthY + 38);
    ctx.fillStyle = '#D4AE66';
    ctx.fillText(en ? 'MOON' : 'BULAN', moonX, moonY - 15);
    ctx.textAlign = 'left';
  }

  function tick() {
    if (!autoOrbit) return;
    angleDeg = (angleDeg + 0.65) % 360;
    slider.value = Math.round(angleDeg);
    draw();
    rafId = requestAnimationFrame(tick);
  }

  slider.addEventListener('input', (e) => {
    angleDeg = parseFloat(e.target.value);
    presetBtns.forEach((b) => b.classList.remove('active'));
    draw();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      autoOrbit = false;
      autoBtn.textContent = en ? '▶ Animate Orbit' : '▶ Putar Orbit';
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      angleDeg = parseFloat(btn.dataset.deg);
      slider.value = angleDeg;
      draw();
    });
  });

  autoBtn.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    autoBtn.textContent = autoOrbit ? (en ? '❚❚ Pause Orbit' : '❚❚ Jeda Orbit') : (en ? '▶ Animate Orbit' : '▶ Putar Orbit');
    if (autoOrbit) rafId = requestAnimationFrame(tick);
    else if (rafId) cancelAnimationFrame(rafId);
  });

  draw();

  return () => {
    autoOrbit = false;
    if (rafId) cancelAnimationFrame(rafId);
  };
}

/* ==========================================================================
   LAB 7: THERMAL & ASAS BLACK CALORIMETRY LAB (BAB 04 · OSN)
   ========================================================================== */
function mountThermalLab(container) {
  const en = isEn();
  const metals = {
    al: { name: en ? 'Aluminium' : 'Aluminium', c: 0.90 },
    fe: { name: en ? 'Iron' : 'Besi', c: 0.45 },
    cu: { name: en ? 'Copper' : 'Tembaga', c: 0.39 }
  };
  let metalKey = 'al';
  let mWater = 1.8;
  let tWater = 25;
  let mMetal = 2.8;
  let tMetal = 165;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB · BLACK’S PRINCIPLE (OSN FINAL 2025 REF.)' : 'LABORATORIUM VIRTUAL · ASAS BLACK (REF. OSN FINAL 2025)'}</span>
          <h4>${en ? 'Calorimeter & Thermal Equilibrium Simulator' : 'Simulator Kalorimeter & Kesetimbangan Termal'}</h4>
        </div>
        <span class="mono-tag">${en ? 'Q<sub>lost</sub> = Q<sub>gained</sub>' : 'Q<sub>lepas</sub> = Q<sub>terima</sub>'}</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Hot Metal Block' : 'Jenis Logam Panas'}</span><span class="control-value" id="thMetalLbl"></span></div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-th-m="al">${en ? 'Aluminium (0.90)' : 'Aluminium (0,90)'}</button>
              <button type="button" class="lab-chip" data-th-m="fe">${en ? 'Iron (0.45)' : 'Besi (0,45)'}</button>
              <button type="button" class="lab-chip" data-th-m="cu">${en ? 'Copper (0.39)' : 'Tembaga (0,39)'}</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Water Mass (c = 4.2 kJ/kg°C)' : 'Massa Air (c = 4,2 kJ/kg°C)'}</span><span class="control-value" id="thMwVal"></span></div>
            <input type="range" id="thMw" min="0.5" max="4.0" step="0.1" value="1.8" />
            <div class="control-label-row" style="margin-top:8px"><span>${en ? 'Initial Water Temp.' : 'Suhu Awal Air'}</span><span class="control-value" id="thTwVal">25 °C</span></div>
            <input type="range" id="thTw" min="5" max="50" step="1" value="25" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Metal Mass' : 'Massa Logam'}</span><span class="control-value" id="thMmVal"></span></div>
            <input type="range" id="thMm" min="0.5" max="5.0" step="0.1" value="2.8" />
            <div class="control-label-row" style="margin-top:8px"><span>${en ? 'Initial Metal Temp.' : 'Suhu Awal Logam'}</span><span class="control-value" id="thTmVal">165 °C</span></div>
            <input type="range" id="thTm" min="60" max="300" step="5" value="165" />
          </div>
          <div class="lab-insight" id="thInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="converter-result-plaque">
            <span class="plaque-kicker">${en ? 'THERMAL EQUILIBRIUM TEMPERATURE (T<sub>eq</sub>)' : 'SUHU KESETIMBANGAN TERMAL (T<sub>camp</sub>)'}</span>
            <div class="converter-big-eq" id="thEq"></div>
            <div class="converter-step-line" id="thQLine"></div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Final Temp (SI)' : 'Suhu Akhir (SI)'}</span><strong id="thRK"></strong></div>
            <div class="readout-box"><span>${en ? 'ΔT Water' : 'ΔT Air'}</span><strong id="thRda" style="color:var(--accent-emerald)"></strong></div>
            <div class="readout-box"><span>${en ? 'ΔT Metal' : 'ΔT Logam'}</span><strong id="thRdm" style="color:var(--accent-crimson)"></strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  function render() {
    const met = metals[metalKey];
    const cw = 4.2;
    const tc = (mWater * cw * tWater + mMetal * met.c * tMetal) / (mWater * cw + mMetal * met.c);
    const q = mWater * cw * (tc - tWater);

    container.querySelector('#thMetalLbl').textContent = `${met.name} (${fmtLocale(met.c, 2, en)} kJ/kg°C)`;
    container.querySelector('#thMwVal').textContent = `${fmtLocale(mWater, 1, en)} kg`;
    container.querySelector('#thTwVal').textContent = `${tWater} °C`;
    container.querySelector('#thMmVal').textContent = `${fmtLocale(mMetal, 1, en)} kg`;
    container.querySelector('#thTmVal').textContent = `${tMetal} °C`;
    container.querySelector('#thEq').innerHTML = en ? `T<sub>eq</sub> = ${fmtLocale(tc, 1, true)} °C` : `T<sub>c</sub> = ${fmtLocale(tc, 1, false)} °C`;
    container.querySelector('#thQLine').innerHTML = en
      ? `Q<sub>lost</sub> = Q<sub>gained</sub> = ${fmtLocale(q, 1, true)} kJ`
      : `Q<sub>lepas</sub> = Q<sub>terima</sub> = ${fmtLocale(q, 1, false)} kJ`;
    container.querySelector('#thRK').textContent = `${fmtLocale(tc + 273, 1, en)} K`;
    container.querySelector('#thRda').textContent = `+${fmtLocale(tc - tWater, 1, en)} °C`;
    container.querySelector('#thRdm').textContent = `−${fmtLocale(tMetal - tc, 1, en)} °C`;
    container.querySelector('#thInsight').innerHTML = en
      ? `<strong>Black’s Principle:</strong> The hot ${met.name} releases <strong>${fmtLocale(q, 1, true)} kJ</strong> and the water absorbs the exact same thermal energy until both equilibrate at <strong>${fmtLocale(tc, 1, true)} °C</strong>.`
      : `<strong>Asas Black:</strong> Logam ${met.name} melepas <strong>${fmtLocale(q, 1, false)} kJ</strong> dan air menyerap jumlah kalor yang persis sama hingga keduanya seimbang di <strong>${fmtLocale(tc, 1, false)} °C</strong>.`;
  }

  container.querySelectorAll('[data-th-m]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-th-m]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      metalKey = b.dataset.thM;
      render();
    });
  });
  container.querySelector('#thMw').addEventListener('input', (e) => { mWater = parseFloat(e.target.value); render(); });
  container.querySelector('#thTw').addEventListener('input', (e) => { tWater = parseInt(e.target.value, 10); render(); });
  container.querySelector('#thMm').addEventListener('input', (e) => { mMetal = parseFloat(e.target.value); render(); });
  container.querySelector('#thTm').addEventListener('input', (e) => { tMetal = parseInt(e.target.value, 10); render(); });

  render();
  return () => {};
}

/* ==========================================================================
   LAB 8: KINEMATICS CHASE LAB (GLB SUSUL-MENYUSUL — REF. OSN-P 2025)
   ========================================================================== */
function mountKinematicsLab(container) {
  const en = isEn();
  let d0 = 28;
  let v1 = 6;
  let v2 = 8;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB · UNIFORM MOTION KINEMATICS (OSN-P 2025 REF.)' : 'LABORATORIUM VIRTUAL · KINEMATIKA GLB (REF. OSN-P 2025)'}</span>
          <h4>${en ? 'Chase Motion & Interception Simulator (S₁ & S₂)' : 'Simulator Gerak Susul-Menyusul (S₁ & S₂)'}</h4>
        </div>
        <span class="mono-tag">t = Δs₀ / (v₂ − v₁)</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Initial Gap (S₁ ahead of S₂)' : 'Jarak Awal (S₁ di depan S₂)'}</span><span class="control-value" id="knD0Val">28 cm</span></div>
            <input type="range" id="knD0" min="10" max="80" step="2" value="28" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Leading Object Speed (v₁)' : 'Kelajuan Benda Depan (v₁)'}</span><span class="control-value" id="knV1Val">6 cm/s</span></div>
            <input type="range" id="knV1" min="2" max="14" step="1" value="6" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Chasing Object Speed (v₂)' : 'Kelajuan Benda Belakang (v₂)'}</span><span class="control-value" id="knV2Val">8 cm/s</span></div>
            <input type="range" id="knV2" min="3" max="18" step="1" value="8" />
          </div>
          <div class="lab-insight" id="knInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="knSvg" viewBox="0 0 460 190"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Catch-Up Time' : 'Waktu Susul'}</span><strong id="knRT"></strong></div>
            <div class="readout-box"><span>${en ? 'S₁ Distance' : 'Jarak S₁'}</span><strong id="knRS1"></strong></div>
            <div class="readout-box"><span>${en ? 'S₂ Distance' : 'Jarak S₂'}</span><strong id="knRS2"></strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  function render() {
    container.querySelector('#knD0Val').textContent = `${d0} cm`;
    container.querySelector('#knV1Val').textContent = `${v1} cm/s`;
    container.querySelector('#knV2Val').textContent = `${v2} cm/s`;

    const svg = container.querySelector('#knSvg');
    if (v2 <= v1) {
      container.querySelector('#knRT').textContent = en ? 'Never' : 'Tak Tersusul';
      container.querySelector('#knRS1').textContent = '—';
      container.querySelector('#knRS2').textContent = '—';
      container.querySelector('#knInsight').innerHTML = en
        ? '<strong>Never Catches Up!</strong> Because v₂ ≤ v₁, the chasing object can never close the gap.'
        : '<strong>Tidak Pernah Menyusul!</strong> Karena v₂ ≤ v₁, benda belakang tidak akan pernah mengejar benda depan.';
      svg.innerHTML = `<rect width="460" height="190" fill="var(--bg-primary)"/><text x="230" y="98" fill="var(--accent-crimson)" font-size="12.5" font-weight="700" text-anchor="middle">${en ? 'Increase v₂ &gt; v₁ so S₂ can catch up to S₁!' : 'Perbesar v₂ &gt; v₁ agar benda S₂ dapat menyusul S₁!'}</text>`;
      return;
    }

    const tCatch = d0 / (v2 - v1);
    const s1 = v1 * tCatch;
    const s2 = v2 * tCatch;

    container.querySelector('#knRT').textContent = `${fmtLocale(tCatch, 1, en)} s`;
    container.querySelector('#knRS1').textContent = `${fmtLocale(s1, 1, en)} cm`;
    container.querySelector('#knRS2').textContent = `${fmtLocale(s2, 1, en)} cm`;
    container.querySelector('#knInsight').innerHTML = en
      ? `<strong>Relative Speed Solution:</strong> S₂ closes the gap at <strong>${v2 - v1} cm/s</strong>, taking <strong>${fmtLocale(tCatch, 1, true)} s</strong> to cover ${d0} cm. Meanwhile S₁ moves <strong>${fmtLocale(s1, 1, true)} cm</strong>.`
      : `<strong>Solusi Kecepatan Relatif:</strong> Benda S₂ mendekat sebesar <strong>${v2 - v1} cm/s</strong>, sehingga butuh <strong>${fmtLocale(tCatch, 1, false)} s</strong> untuk menutup jarak ${d0} cm. S₁ berpindah <strong>${fmtLocale(s1, 1, false)} cm</strong>.`;

    const x0 = 50, y0 = 156, xMax = 410, yMax = 28;
    const yD0 = y0 - (d0 / s2) * (y0 - yMax);
    svg.innerHTML = `
      <rect width="460" height="190" fill="var(--bg-primary)"/>
      <line x1="${x0}" y1="${y0}" x2="430" y2="${y0}" stroke="var(--ink-primary)" stroke-width="1.5"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="18" stroke="var(--ink-primary)" stroke-width="1.5"/>
      <line x1="${x0}" y1="${y0}" x2="${xMax}" y2="${yMax}" stroke="var(--accent-emerald)" stroke-width="2.6"/>
      <line x1="${x0}" y1="${yD0}" x2="${xMax}" y2="${yMax}" stroke="var(--accent-gold)" stroke-width="2.6"/>
      <circle cx="${xMax}" cy="${yMax}" r="5.5" fill="var(--accent-crimson)"/>
      <line x1="${xMax}" y1="${yMax}" x2="${xMax}" y2="${y0}" stroke="var(--accent-crimson)" stroke-dasharray="4 3"/>
      <text x="${xMax}" y="${y0 + 16}" fill="var(--accent-crimson)" font-size="10" font-weight="700" font-family="monospace" text-anchor="middle">t = ${tCatch.toFixed(1)} s</text>
      <text x="${x0 - 6}" y="${yD0 + 4}" fill="var(--accent-gold)" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="end">${d0}</text>
      <text x="${x0 - 6}" y="${yMax + 4}" fill="var(--accent-crimson)" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="end">${s2.toFixed(0)}</text>
      <text x="150" y="${(yD0 + yMax) / 2 - 8}" fill="var(--accent-gold)" font-size="10" font-weight="700">S₁ (${en ? 'leading' : 'depan'}, ${v1} cm/s)</text>
      <text x="230" y="${(y0 + yMax) / 2 + 16}" fill="var(--accent-emerald)" font-size="10" font-weight="700">S₂ (${en ? 'chasing' : 'mengejar'}, ${v2} cm/s)</text>
    `;
  }

  container.querySelector('#knD0').addEventListener('input', (e) => { d0 = parseInt(e.target.value, 10); render(); });
  container.querySelector('#knV1').addEventListener('input', (e) => { v1 = parseInt(e.target.value, 10); render(); });
  container.querySelector('#knV2').addEventListener('input', (e) => { v2 = parseInt(e.target.value, 10); render(); });

  render();
  return () => {};
}

/* ==========================================================================
   LAB 9: ARCHIMEDES BUOYANCY LAB (BAB 06 · FLUIDA STATIS)
   ========================================================================== */
function mountFluidsLab(container) {
  const en = isEn();
  let rhoObj = 800;
  let rhoFluid = 1000;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB · ARCHIMEDES’ PRINCIPLE (OSN 2025 REF.)' : 'LABORATORIUM VIRTUAL · HUKUM ARCHIMEDES (REF. OSN 2025)'}</span>
          <h4>${en ? 'Floating, Neutral Buoyancy & Sinking Simulator' : 'Simulator Terapung, Melayang & Tenggelam'}</h4>
        </div>
        <span class="mono-tag">${en ? 'V<sub>sub</sub> / V = ρ<sub>obj</sub> / ρ<sub>f</sub>' : 'V<sub>celup</sub> / V = ρ<sub>b</sub> / ρ<sub>f</sub>'}</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Beaker Fluid' : 'Pilih Fluida Bejana'}</span><span class="control-value" id="flFluidLbl">${en ? 'Pure Water (1,000 kg/m³)' : 'Air Murni (1.000 kg/m³)'}</span></div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-fl-f="800">${en ? 'Oil (800)' : 'Minyak (800)'}</button>
              <button type="button" class="lab-chip active" data-fl-f="1000">${en ? 'Pure Water (1,000)' : 'Air Murni (1.000)'}</button>
              <button type="button" class="lab-chip" data-fl-f="1030">${en ? 'Seawater (1,030)' : 'Air Laut (1.030)'}</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Block Density (ρ<sub>obj</sub>)' : 'Massa Jenis Balok (ρ<sub>benda</sub>)'}</span><span class="control-value" id="flObjVal">800 kg/m³</span></div>
            <input type="range" id="flObj" min="300" max="1500" step="25" value="800" />
          </div>
          <div class="lab-insight" id="flInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="flSvg" viewBox="0 0 420 205"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Status</span><strong id="flStatus"></strong></div>
            <div class="readout-box"><span>${en ? 'Submerged' : 'Bagian Tercelup'}</span><strong id="flSub">80%</strong></div>
            <div class="readout-box"><span>${en ? 'Above Surface' : 'Bagian Muncul'}</span><strong id="flEmerg">20%</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  function render() {
    container.querySelector('#flObjVal').textContent = `${rhoObj} kg/m³`;
    const subRatio = Math.min(1, rhoObj / rhoFluid);
    const subPct = Math.round(subRatio * 100);
    const emergPct = 100 - subPct;

    let status = en ? 'Floating' : 'Terapung';
    let insightText = en
      ? `Because ρ<sub>obj</sub> (${rhoObj}) &lt; ρ<sub>fluid</sub> (${rhoFluid}), the block <strong>floats</strong> with <strong>${subPct}% submerged</strong> and <strong>${emergPct}% above</strong> the surface.`
      : `Karena ρ<sub>benda</sub> (${rhoObj}) &lt; ρ<sub>fluida</sub> (${rhoFluid}), balok <strong>terapung</strong> dengan <strong>${subPct}% tercelup</strong> dan <strong>${emergPct}% muncul</strong> di permukaan.`;
    if (rhoObj === rhoFluid) {
      status = en ? 'Suspended' : 'Melayang';
      insightText = en
        ? 'Because ρ<sub>obj</sub> = ρ<sub>fluid</sub>, upward buoyancy equals weight when 100% submerged → <strong>neutrally suspended</strong>.'
        : 'Karena ρ<sub>benda</sub> = ρ<sub>fluida</sub>, gaya apung persis sama dengan berat saat seluruh balok tercelup (100%) → <strong>melayang</strong>.';
    } else if (rhoObj > rhoFluid) {
      status = en ? 'Sinking' : 'Tenggelam';
      insightText = en
        ? `Because ρ<sub>obj</sub> (${rhoObj}) &gt; ρ<sub>fluid</sub> (${rhoFluid}), downward weight exceeds maximum upthrust → the block <strong>sinks to the bottom</strong>.`
        : `Karena ρ<sub>benda</sub> (${rhoObj}) &gt; ρ<sub>fluida</sub> (${rhoFluid}), berat balok mengalahkan gaya apung maksimum → balok <strong>tenggelam ke dasar</strong>.`;
    }

    container.querySelector('#flStatus').textContent = status;
    container.querySelector('#flSub').textContent = `${subPct}%`;
    container.querySelector('#flEmerg').textContent = `${emergPct}%`;
    container.querySelector('#flInsight').innerHTML = insightText;

    const waterY = 74;
    const blockH = 60;
    const blockY = rhoObj > rhoFluid ? 128 : rhoObj === rhoFluid ? 98 : waterY - blockH * (1 - subRatio);
    const fluidCol = rhoFluid === 800 ? 'var(--accent-gold)' : 'var(--accent-cerulean)';

    container.querySelector('#flSvg').innerHTML = `
      <rect width="420" height="205" fill="var(--bg-primary)"/>
      <rect x="70" y="${waterY}" width="280" height="114" fill="${fluidCol}" opacity="0.24"/>
      <line x1="70" y1="${waterY}" x2="350" y2="${waterY}" stroke="${fluidCol}" stroke-width="2" stroke-dasharray="5 3"/>
      <rect x="165" y="${blockY}" width="90" height="${blockH}" rx="6" fill="#1E293B" stroke="var(--accent-gold)" stroke-width="2"/>
      <text x="210" y="${blockY + 34}" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">${rhoObj} kg/m³</text>
      <polyline points="70,32 70,188 350,188 350,32" fill="none" stroke="var(--ink-primary)" stroke-width="2.4"/>
      <text x="342" y="${waterY - 8}" fill="${fluidCol}" font-size="10" font-weight="700" font-family="monospace" text-anchor="end">ρf = ${rhoFluid} kg/m³</text>
    `;
  }

  container.querySelectorAll('[data-fl-f]').forEach((b) => {
    b.addEventListener('click', () => {
      container.querySelectorAll('[data-fl-f]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      rhoFluid = parseInt(b.dataset.flF, 10);
      container.querySelector('#flFluidLbl').textContent = `${b.textContent} kg/m³`;
      render();
    });
  });
  container.querySelector('#flObj').addEventListener('input', (e) => { rhoObj = parseInt(e.target.value, 10); render(); });
  render();
  return () => {};
}

/* ==========================================================================
   LAB 10: CONVERGING LENS RAY DIAGRAM SIMULATOR (BAB 08 · OPTIKA)
   ========================================================================== */
function mountOpticsLab(container) {
  const en = isEn();
  let f = 15;
  let s = 30;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">${en ? 'VIRTUAL LAB · GEOMETRICAL OPTICS (OSN 2025 REF.)' : 'LABORATORIUM VIRTUAL · OPTIKA GEOMETRI (REF. OSN 2025)'}</span>
          <h4>${en ? 'Converging (Convex) Lens Ray Diagram Simulator' : 'Simulator Sinar Istimewa Lensa Cembung (Konvergen)'}</h4>
        </div>
        <span class="mono-tag">1/f = 1/s + 1/s′</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Lens Focal Length (+f)' : 'Jarak Fokus Lensa (+f)'}</span><span class="control-value" id="opFVal">15 cm</span></div>
            <input type="range" id="opF" min="10" max="25" step="1" value="15" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>${en ? 'Object Distance (s)' : 'Jarak Benda (s)'}</span><span class="control-value" id="opSVal">30 cm</span></div>
            <input type="range" id="opS" min="6" max="50" step="1" value="30" />
          </div>
          <div class="lab-insight" id="opInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="opSvg" viewBox="0 0 460 195"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Image Distance (s′)' : 'Jarak Bayangan (s′)'}</span><strong id="opRSp"></strong></div>
            <div class="readout-box"><span>${en ? 'Magnification (M)' : 'Perbesaran (M)'}</span><strong id="opRM"></strong></div>
            <div class="readout-box"><span>${en ? 'Image Nature' : 'Sifat Bayangan'}</span><strong id="opRKind" style="font-size:0.8rem"></strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  function render() {
    container.querySelector('#opFVal').textContent = `${f} cm`;
    container.querySelector('#opSVal').textContent = `${s} cm`;

    const svg = container.querySelector('#opSvg');
    const cx = 230, cy = 98, px = 3.6;

    if (s === f) {
      container.querySelector('#opRSp').textContent = en ? '∞ (Infinity)' : '∞ (Tak Hingga)';
      container.querySelector('#opRM').textContent = '∞';
      container.querySelector('#opRKind').textContent = en ? 'Parallel Rays' : 'Sinar Sejajar';
      container.querySelector('#opInsight').innerHTML = en
        ? '<strong>Object at focal point (s = f):</strong> Refracted rays emerge parallel, forming the image at infinity!'
        : '<strong>Benda tepat di titik fokus (s = f):</strong> Sinar bias keluar sejajar sehingga bayangan terbentuk di tempat tak berhingga!';
      svg.innerHTML = `<rect width="460" height="195" fill="var(--bg-primary)"/><line x1="12" y1="${cy}" x2="448" y2="${cy}" stroke="var(--ink-muted)" stroke-dasharray="4 4"/><ellipse cx="${cx}" cy="${cy}" rx="10" ry="74" fill="var(--accent-cerulean)" opacity="0.22" stroke="var(--ink-primary)" stroke-width="1.8"/><text x="230" y="34" fill="var(--accent-gold)" font-size="11" font-weight="700" text-anchor="middle">${en ? 's = f → Image at Infinity (∞)' : 's = f → Bayangan di Tak Hingga (∞)'}</text>`;
      return;
    }

    const sp = (f * s) / (s - f);
    const M = Math.abs(sp / s);
    const isReal = sp > 0;
    const sizeDesc = Math.abs(M - 1) < 0.05
      ? (en ? 'Same Size' : 'Sama Besar')
      : M > 1
      ? (en ? 'Magnified' : 'Diperbesar')
      : (en ? 'Diminished' : 'Diperkecil');
    const kind = isReal
      ? (en ? `Real, Inverted, ${sizeDesc}` : `Nyata, Terbalik, ${sizeDesc}`)
      : (en ? `Virtual, Upright, ${sizeDesc}` : `Maya, Tegak, ${sizeDesc}`);

    container.querySelector('#opRSp').textContent = `${fmtLocale(sp, 1, en)} cm`;
    container.querySelector('#opRM').textContent = `${fmtLocale(M, 2, en)}×`;
    container.querySelector('#opRKind').textContent = kind;
    container.querySelector('#opInsight').innerHTML = isReal
      ? (en
          ? `<strong>Real Image (s′ = +${fmtLocale(sp, 1, true)} cm):</strong> Formed behind the lens (can be projected onto a screen), inverted, with magnification <strong>${fmtLocale(M, 2, true)}×</strong>.`
          : `<strong>Bayangan Nyata (s′ = +${fmtLocale(sp, 1, false)} cm):</strong> Terbentuk di belakang lensa (dapat ditangkap layar), terbalik, perbesaran <strong>${fmtLocale(M, 2, false)}×</strong>.`)
      : (en
          ? `<strong>Virtual Image / Magnifying Glass (s′ = ${fmtLocale(sp, 1, true)} cm):</strong> With the object inside F (s &lt; f), the image is upright and magnified <strong>${fmtLocale(M, 2, true)}×</strong> on the same side!`
          : `<strong>Bayangan Maya / Prinsip Lup (s′ = ${fmtLocale(sp, 1, false)} cm):</strong> Karena benda di ruang I (s &lt; f), bayangan tegak dan diperbesar <strong>${fmtLocale(M, 2, false)}×</strong> di depan lensa!`);

    const objX = Math.max(24, cx - s * px);
    const objH = 38;
    const imgX = Math.min(436, Math.max(24, cx + sp * px));
    const imgH = Math.min(68, objH * M);

    svg.innerHTML = `
      <rect width="460" height="195" fill="var(--bg-primary)"/>
      <line x1="12" y1="${cy}" x2="448" y2="${cy}" stroke="var(--ink-muted)" stroke-dasharray="4 4"/>
      <ellipse cx="${cx}" cy="${cy}" rx="9" ry="76" fill="var(--accent-cerulean)" opacity="0.22" stroke="var(--ink-primary)" stroke-width="1.8"/>
      <circle cx="${cx - f * px}" cy="${cy}" r="3" fill="var(--accent-gold)"/>
      <text x="${cx - f * px}" y="${cy + 14}" fill="var(--accent-gold)" font-size="9.5" font-weight="700" text-anchor="middle">F</text>
      <circle cx="${cx + f * px}" cy="${cy}" r="3" fill="var(--accent-gold)"/>
      <text x="${cx + f * px}" y="${cy + 14}" fill="var(--accent-gold)" font-size="9.5" font-weight="700" text-anchor="middle">F′</text>
      <line x1="${objX}" y1="${cy}" x2="${objX}" y2="${cy - objH}" stroke="var(--ink-primary)" stroke-width="3"/>
      <polygon points="${objX},${cy - objH - 6} ${objX - 4},${cy - objH + 2} ${objX + 4},${cy - objH + 2}" fill="var(--ink-primary)"/>
      <polyline points="${objX},${cy - objH} ${cx},${cy - objH} ${isReal ? `${imgX},${cy + imgH}` : `${cx + f * px},${cy}`}" stroke="var(--accent-gold)" stroke-width="1.6" fill="none"/>
      <line x1="${objX}" y1="${cy - objH}" x2="${isReal ? imgX : cx + 80}" y2="${isReal ? cy + imgH : cy + 80 * (objH / (cx - objX))}" stroke="var(--accent-emerald)" stroke-width="1.5"/>
      <line x1="${imgX}" y1="${cy}" x2="${imgX}" y2="${isReal ? cy + imgH : cy - imgH}" stroke="var(--accent-crimson)" stroke-width="3" ${isReal ? '' : 'stroke-dasharray="4 2"'}/>
      <text x="${imgX}" y="${isReal ? cy + imgH + 14 : cy - imgH - 8}" fill="var(--accent-crimson)" font-size="9.5" font-weight="700" text-anchor="middle">${isReal ? (en ? 'Real' : 'Nyata') : (en ? 'Virtual' : 'Maya')}</text>
    `;
  }

  container.querySelector('#opF').addEventListener('input', (e) => { f = parseInt(e.target.value, 10); render(); });
  container.querySelector('#opS').addEventListener('input', (e) => { s = parseInt(e.target.value, 10); render(); });
  render();
  return () => {};
}
