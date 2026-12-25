/**
 * Scientia SMP — Interactive Science Laboratory Modules (Physics · Biology · Chemistry)
 * Each lab mounts into a container and returns a cleanup() function
 * to cancel requestAnimationFrame loops or AudioContext cleanly.
 */
import { mountBioChemLab } from './labs-biochem.js';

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

/* ==========================================================================
   LAB 1: SI UNIT CONVERTER + VIRTUAL PARALLAX & PRECISION MEASUREMENT BENCH
   ========================================================================== */
function mountMeasurementLab(container) {
  let activeMode = 'converter';
  let trueLength = 5.4;
  let eyeAngle = 0; // degrees (-35 to +35)
  let zeroError = 0; // 0 or +0.4 cm

  const categories = {
    length: {
      name: 'Panjang (Length)',
      kind: 'Besaran Pokok',
      siUnit: 'm',
      baseNote: 'Satuan SI dasar: meter (m)',
      units: [
        { id: 'km', label: 'kilometer (km)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
        { id: 'm', label: 'meter (m) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'cm', label: 'sentimeter (cm)', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
        { id: 'mm', label: 'milimeter (mm)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 }
      ],
      defaultVal: 2.5,
      defaultFrom: 'km',
      defaultTo: 'm'
    },
    mass: {
      name: 'Massa (Mass)',
      kind: 'Besaran Pokok',
      siUnit: 'kg',
      baseNote: 'Satuan SI dasar: kilogram (kg)',
      units: [
        { id: 'ton', label: 'ton (t)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
        { id: 'kg', label: 'kilogram (kg) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'g', label: 'gram (g)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
        { id: 'mg', label: 'miligram (mg)', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 }
      ],
      defaultVal: 450,
      defaultFrom: 'g',
      defaultTo: 'kg'
    },
    temp: {
      name: 'Suhu (Temperature)',
      kind: 'Besaran Pokok',
      siUnit: 'K',
      baseNote: 'Satuan SI dasar: kelvin (K) · T(K) = t(°C) + 273',
      units: [
        { id: 'C', label: 'Celsius (°C)', toBase: (v) => v + 273, fromBase: (v) => v - 273 },
        { id: 'K', label: 'Kelvin (K) — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'F', label: 'Fahrenheit (°F)', toBase: (v) => ((v - 32) * 5) / 9 + 273, fromBase: (v) => ((v - 273) * 9) / 5 + 32 }
      ],
      defaultVal: 27,
      defaultFrom: 'C',
      defaultTo: 'K'
    },
    speed: {
      name: 'Kelajuan (Speed)',
      kind: 'Besaran Turunan (Panjang / Waktu)',
      siUnit: 'm/s',
      baseNote: 'Satuan SI turunan: m/s (1 m/s = 3,6 km/jam)',
      units: [
        { id: 'kmh', label: 'km/jam', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
        { id: 'ms', label: 'm/s — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'cms', label: 'cm/s', toBase: (v) => v / 100, fromBase: (v) => v * 100 }
      ],
      defaultVal: 72,
      defaultFrom: 'kmh',
      defaultTo: 'ms'
    },
    volume: {
      name: 'Volume (Volume)',
      kind: 'Besaran Turunan (Panjang³)',
      siUnit: 'm³',
      baseNote: 'Satuan SI turunan: m³ (1 m³ = 1.000 L = 1.000.000 cm³)',
      units: [
        { id: 'm3', label: 'm³ — SI', toBase: (v) => v, fromBase: (v) => v },
        { id: 'L', label: 'liter (L / dm³)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
        { id: 'cm3', label: 'cm³ (mL)', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 }
      ],
      defaultVal: 500,
      defaultFrom: 'cm3',
      defaultTo: 'm3'
    }
  };

  let convCat = 'speed';

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL 01 · BESARAN, SATUAN &amp; PENGUKURAN</span>
          <h4 id="mLabTitle">Konverter Satuan SI &amp; Simulator Paralaks</h4>
        </div>
        <div class="lab-subtabs">
          <button type="button" class="lab-subtab active" data-mode="converter">Konverter Satuan SI</button>
          <button type="button" class="lab-subtab" data-mode="parallax">Simulator Paralaks</button>
        </div>
      </div>

      <!-- MODE A: SI UNIT CONVERTER -->
      <div class="lab-body" id="mModeConverter">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Pilih Besaran Fisika</span>
              <span class="control-value" id="cKindBadge">Besaran Turunan</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-cat="length">Panjang</button>
              <button type="button" class="lab-chip" data-cat="mass">Massa</button>
              <button type="button" class="lab-chip" data-cat="temp">Suhu</button>
              <button type="button" class="lab-chip active" data-cat="speed">Kelajuan</button>
              <button type="button" class="lab-chip" data-cat="volume">Volume</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Masukkan Nilai &amp; Pilih Satuan</span>
            </div>
            <div class="converter-inputs">
              <input type="number" id="cInputVal" class="editorial-input" value="72" step="any" aria-label="Nilai yang akan dikonversi" />
              <select id="cFromUnit" class="editorial-select" aria-label="Satuan asal"></select>
              <span class="conv-arrow">→</span>
              <select id="cToUnit" class="editorial-select" aria-label="Satuan tujuan"></select>
            </div>
          </div>

          <div class="lab-insight" id="cInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="converter-result-plaque">
            <span class="plaque-kicker" id="cCatTitle">KELAJUAN (SPEED) · BESARAN TURUNAN</span>
            <div class="converter-big-eq" id="cBigResult">72 km/jam = 20 m/s</div>
            <div class="converter-step-line" id="cStepLine">Nilai dalam satuan SI: 20 m/s</div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>Klasifikasi</span>
              <strong id="cReadKind" style="font-size:0.86rem">Turunan</strong>
            </div>
            <div class="readout-box">
              <span>Satuan SI Baku</span>
              <strong id="cReadSI">m/s</strong>
            </div>
            <div class="readout-box">
              <span>Nilai dalam SI</span>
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
              <span>Panjang Sebenarnya Balok</span>
              <span class="control-value" id="mTrueVal">5.4 cm</span>
            </div>
            <input type="range" id="mTrueSlider" min="2.0" max="8.0" step="0.1" value="5.4" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Sudut Pandang Mata (0° = Tegak Lurus)</span>
              <span class="control-value" id="mAngleVal">0° (Tepat)</span>
            </div>
            <input type="range" id="mAngleSlider" min="-35" max="35" step="1" value="0" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Kondisi Alat Ukur (Zero Error)</span>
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
              <span>Nilai Sejati</span>
              <strong id="mReadTrue">5.40 cm</strong>
            </div>
            <div class="readout-box">
              <span>Hasil Terbaca</span>
              <strong id="mReadPerceived">5.40 cm</strong>
            </div>
            <div class="readout-box">
              <span>Selisih Galat</span>
              <strong id="mReadErr">0.00 cm</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Sub-tab switching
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

  // Converter Logic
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

    const siVal = Number.isNaN(val) ? 0 : fromU.toBase(val);
    const outVal = Number.isNaN(val) ? 0 : toU.fromBase(siVal);

    container.querySelector('#cKindBadge').textContent = cat.kind;
    container.querySelector('#cCatTitle').textContent = `${cat.name.toUpperCase()} · ${cat.kind.toUpperCase()}`;
    container.querySelector('#cBigResult').textContent = `${Number.isNaN(val) ? 0 : val} ${fromU.id} = ${formatNum(outVal)} ${toU.id}`;
    container.querySelector('#cStepLine').textContent = `Ekuivalen SI: ${formatNum(siVal)} ${cat.siUnit}`;
    container.querySelector('#cReadKind').textContent = cat.kind.startsWith('Besaran Pokok') ? 'Besaran Pokok' : 'Besaran Turunan';
    container.querySelector('#cReadSI').textContent = cat.siUnit;
    container.querySelector('#cReadSIVal').textContent = `${formatNum(siVal)} ${cat.siUnit}`;
    container.querySelector('#cInsight').innerHTML = `<strong>Catatan SI:</strong> ${cat.baseNote}.`;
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
    angleVal.textContent = eyeAngle === 0 ? '0° (Tegak Lurus)' : `${eyeAngle > 0 ? '+' : ''}${eyeAngle}°`;
    zeroVal.textContent = `${zeroError >= 0 ? '+' : ''}${zeroError.toFixed(1)} cm`;

    readTrue.textContent = `${trueLength.toFixed(2)} cm`;
    readPerceived.textContent = `${perceived.toFixed(2)} cm`;
    readErr.textContent = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm`;
    readErr.style.color = Math.abs(diff) < 0.05 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

    if (Math.abs(eyeAngle) <= 2 && zeroError === 0) {
      insight.innerHTML = '<strong>Pengukuran Akurat!</strong> Garis pandang tegak lurus (90°) dan alat bebas zero error sehingga pembacaan sesuai nilai sejati.';
    } else if (zeroError !== 0 && Math.abs(eyeAngle) <= 2) {
      insight.innerHTML = `<strong>Terdeteksi Zero Error (${zeroError > 0 ? '+' : ''}${zeroError.toFixed(1)} cm):</strong> Walau mata sudah tegak lurus, seluruh hasil bergeser sistematis. Koreksi dengan mengurangi ${zeroError.toFixed(1)} cm.`;
    } else {
      insight.innerHTML = `<strong>Terjadi Kesalahan Paralaks!</strong> Karena mata miring ${eyeAngle}°, ujung balok tampak bergeser ke <strong>${perceived.toFixed(2)} cm</strong>. Geser sudut mata kembali ke 0°.`;
    }

    // Draw SVG ruler (0..10 cm maps to x = 40..420 -> 38 px per cm)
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
      ticks += `<line x1="${tx}" y1="${rulerTopY}" x2="${tx}" y2="${rulerTopY + h}" stroke="#0F1F3A" stroke-width="${isCm ? 1.5 : 0.85}" />`;
      if (isCm) {
        ticks += `<text x="${tx}" y="${rulerTopY + 34}" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">${i / 10}</text>`;
      }
    }

    const sightColor = Math.abs(eyeAngle) <= 2 ? '#215B4C' : '#9A3F32';

    svg.innerHTML = `
      <rect width="460" height="225" fill="#FAF8F4"/>
      <!-- Ruler body -->
      <rect x="26" y="${rulerTopY}" width="408" height="48" rx="5" fill="#F2EDE4" stroke="#B38636" stroke-width="1.5"/>
      ${ticks}
      <text x="424" y="${rulerTopY + 34}" fill="#707D91" font-size="9" font-family="monospace">cm</text>
      <!-- Object block -->
      <rect x="${blockStart}" y="${blockTopY}" width="${blockWidth}" height="34" rx="4" fill="#0F1F3A" stroke="#B38636" stroke-width="1.5"/>
      <text x="${blockStart + blockWidth / 2}" y="${blockTopY + 21}" fill="#FAF8F4" font-size="10.5" font-family="monospace" text-anchor="middle">BALOK (${trueLength.toFixed(1)} cm)</text>
      <!-- Sightline -->
      <line x1="${eyeX}" y1="${eyeY}" x2="${perceivedX}" y2="${rulerTopY + 2}" stroke="${sightColor}" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Perceived indicator triangle -->
      <polygon points="${perceivedX},${rulerTopY - 2} ${perceivedX - 5},${rulerTopY - 10} ${perceivedX + 5},${rulerTopY - 10}" fill="${sightColor}"/>
      <!-- Eye graphic -->
      <ellipse cx="${eyeX}" cy="${eyeY}" rx="17" ry="10" fill="#FFFFFF" stroke="${sightColor}" stroke-width="2"/>
      <circle cx="${eyeX}" cy="${eyeY}" r="5" fill="${sightColor}"/>
      <text x="${eyeX}" y="${eyeY - 16}" fill="${sightColor}" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">MATA (${eyeAngle}°)</text>
    `;
  }

  trueSlider.addEventListener('input', (e) => {
    trueLength = parseFloat(e.target.value);
    render();
  });

  angleSlider.addEventListener('input', (e) => {
    eyeAngle = parseInt(e.target.value, 10);
    render();
  });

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
  const planets = {
    earth: { name: 'Bumi', g: 9.8, color: '#2C5D8A', sky: '#EAF2F8', ground: '#D8CFC0' },
    moon: { name: 'Bulan', g: 1.6, color: '#7D8796', sky: '#111A2B', ground: '#5E6674', dark: true },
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
          <span class="lab-badge">LABORATORIUM VIRTUAL 02 · FORCES &amp; SPACE</span>
          <h4>Eksplorasi Gravitasi Planet &amp; Tabung Jatuh Bebas</h4>
        </div>
        <span class="mono-tag">W = m × g</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Pilih Planet / Benda Langit</span>
              <span class="control-value" id="gPlanetLabel">Bumi (9.8 N/kg)</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-planet="earth">Bumi (9.8)</button>
              <button type="button" class="lab-chip" data-planet="moon">Bulan (1.6)</button>
              <button type="button" class="lab-chip" data-planet="mars">Mars (3.7)</button>
              <button type="button" class="lab-chip" data-planet="jupiter">Jupiter (24.8)</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Massa Benda (Mass, m)</span>
              <span class="control-value" id="gMassVal">50 kg</span>
            </div>
            <input type="range" id="gMassSlider" min="5" max="120" step="1" value="50" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Kondisi Tabung Uji</span>
              <span class="control-value" id="gEnvVal">Ada Udara</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-vac="false">Dengan Udara (Air Resistance)</button>
              <button type="button" class="lab-chip" data-vac="true">Ruang Hampa (Vacuum)</button>
            </div>
          </div>

          <div class="lab-btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="gDropBtn">Jatuhkan Bola &amp; Bulu</button>
            <button type="button" class="btn btn-outline btn-sm" id="gResetBtn">Reset Posisi</button>
          </div>

          <div class="lab-insight" id="gInsight"></div>
        </div>

        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <canvas id="gCanvas" width="460" height="245"></canvas>
          </div>
          <div class="lab-readouts">
            <div class="readout-box">
              <span>Massa (Tetap)</span>
              <strong id="gReadMass">50 kg</strong>
            </div>
            <div class="readout-box">
              <span>Gravitasi (g)</span>
              <strong id="gReadG">9.8 N/kg</strong>
            </div>
            <div class="readout-box">
              <span>Berat (W = m×g)</span>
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
    container.querySelector('#gEnvVal').textContent = isVacuum ? 'Ruang Hampa (0 udara)' : 'Atmosfer (Ada hambatan)';
    container.querySelector('#gReadMass').textContent = `${mass} kg`;
    container.querySelector('#gReadG').textContent = `${p.g} N/kg`;
    container.querySelector('#gReadW').textContent = `${weight.toFixed(1)} N`;

    const insight = container.querySelector('#gInsight');
    if (isVacuum || currentPlanet === 'moon') {
      insight.innerHTML = `<strong>Mode Hampa Udara:</strong> Tanpa hambatan udara, bola kuningan dan bulu jatuh dengan percepatan sama persis (${p.g} m/s²) dan tiba bersamaan!`;
    } else {
      insight.innerHTML = `<strong>Di ${p.name}:</strong> Massa tetap <strong>${mass} kg</strong>, namun berat menjadi <strong>${weight.toFixed(1)} N</strong>. Udara menahan bulu lebih kuat daripada bola padat.`;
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

    // Subtle stars on Moon
    if (p.dark) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      [[42,35],[118,52],[380,44],[410,92],[75,112],[340,28]].forEach(([sx,sy]) => {
        ctx.beginPath(); ctx.arc(sx, sy, 1.3, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Chamber frame
    ctx.strokeStyle = p.dark ? 'rgba(212,174,102,0.45)' : 'rgba(15,31,58,0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(84, 14, 292, floorY - 14);

    // Ground
    ctx.fillStyle = p.ground;
    ctx.fillRect(0, floorY, w, h - floorY);

    // Labels
    ctx.fillStyle = p.dark ? '#F3EFE6' : '#0F1F3A';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.fillText(`PLANET: ${p.name.toUpperCase()}`, 14, 24);
    ctx.fillText(isVacuum || currentPlanet === 'moon' ? 'VACUUM (NO AIR)' : 'AIR PRESENT', 14, 40);
    ctx.fillText(`t = ${elapsed.toFixed(2)} s`, w - 82, 24);

    // Brass Ball (x = 175)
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

    // Feather (x = 285)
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

    // Foot captions
    ctx.fillStyle = '#0F1F3A';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Bola Kuningan', 175, floorY + 20);
    ctx.fillText('Bulu Burung', 285, floorY + 20);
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
    const scale = 28; // pixels per meter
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
  let totalInput = 200;
  let efficiency = 75;
  let deviceName = 'Lampu LED Modern';
  let usefulLabel = 'Cahaya Berguna';

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL 03 · ENERGY &amp; EFFICIENCY</span>
          <h4>Studio Diagram Sankey Interaktif</h4>
        </div>
        <span class="mono-tag">CONSERVATION OF ENERGY</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Pilih Perangkat Contoh</span>
              <span class="control-value" id="eDevLabel">Lampu LED Modern</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-eff="10" data-name="Lampu Pijar Klasik" data-use="Cahaya Berguna">Lampu Pijar (10%)</button>
              <button type="button" class="lab-chip" data-eff="28" data-name="Mesin Mobil Bensin" data-use="Energi Kinetik">Mesin Mobil (28%)</button>
              <button type="button" class="lab-chip active" data-eff="75" data-name="Lampu LED Modern" data-use="Cahaya Berguna">Lampu LED (75%)</button>
              <button type="button" class="lab-chip" data-eff="88" data-name="Motor Listrik Modern" data-use="Energi Kinetik">Motor Listrik (88%)</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Total Energi Masuk (Input)</span>
              <span class="control-value" id="eInVal">200 J</span>
            </div>
            <input type="range" id="eInSlider" min="100" max="1000" step="20" value="200" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Efisiensi Energi (η)</span>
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
              <span>Input Total</span>
              <strong id="eReadIn">200 J</strong>
            </div>
            <div class="readout-box">
              <span>Useful Output</span>
              <strong id="eReadUse" style="color:var(--accent-emerald)">150 J</strong>
            </div>
            <div class="readout-box">
              <span>Wasted (Panas)</span>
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

    container.querySelector('#eInsight').innerHTML =
      `<strong>Hukum Kekekalan Energi:</strong> ${useful} J + ${wasted} J = <strong>${totalInput} J</strong>. Tidak ada energi yang hilang; ${100 - efficiency}% terdisipasi sebagai panas ke lingkungan.`;

    const totalH = 100;
    const topY = 34;
    const useH = Math.max(8, (efficiency / 100) * totalH);
    const wasteH = Math.max(8, totalH - useH);
    const splitY = topY + useH;

    svg.innerHTML = `
      <rect width="460" height="230" fill="#FAF8F4"/>
      <!-- Input Bar -->
      <rect x="24" y="${topY}" width="115" height="${totalH}" fill="#0F1F3A"/>
      <text x="81" y="${topY + totalH / 2 - 6}" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">INPUT ENERGI</text>
      <text x="81" y="${topY + totalH / 2 + 12}" fill="#D4AE66" font-size="12" font-family="monospace" text-anchor="middle">${totalInput} J</text>

      <!-- Useful Arrow -->
      <path d="M139 ${topY} H346 V${topY - 12} L394 ${topY + useH / 2} L346 ${splitY + 12} V${splitY} H139 Z" fill="#215B4C"/>
      <text x="248" y="${topY + useH / 2 + 4}" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">${usefulLabel}: ${useful} J (${efficiency}%)</text>

      <!-- Wasted Curve -->
      <path d="M139 ${splitY} C200 ${splitY}, 212 ${splitY + 26}, 212 184 L226 184 L202 216 L178 184 L192 184 C192 ${splitY + wasteH + 8}, 182 ${topY + totalH}, 139 ${topY + totalH} Z" fill="#9A3F32"/>
      <text x="246" y="192" fill="#9A3F32" font-size="11" font-weight="700" font-family="sans-serif">Terdisipasi (Panas &amp; Bunyi)</text>
      <text x="246" y="209" fill="#48566B" font-size="11" font-family="monospace">${wasted} J (${100 - efficiency}% Wasted)</text>
    `;
  }

  inSlider.addEventListener('input', (e) => {
    totalInput = parseInt(e.target.value, 10);
    render();
  });

  effSlider.addEventListener('input', (e) => {
    efficiency = parseInt(e.target.value, 10);
    deviceName = 'Perangkat Kustom';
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
          <span class="lab-badge">LABORATORIUM VIRTUAL 04 · WAVES &amp; SOUND</span>
          <h4>Osiloskop Gelombang Bunyi &amp; Generator Nada</h4>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="sAudioBtn" style="color:#FAF8F4;border-color:rgba(212,174,102,0.55)">▶ Dengarkan Nada</button>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Frekuensi (Pitch / Tinggi Nada)</span>
              <span class="control-value" id="sFreqVal">440 Hz (Nada A4)</span>
            </div>
            <input type="range" id="sFreqSlider" min="180" max="880" step="10" value="440" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Amplitudo (Loudness / Kenyaringan)</span>
              <span class="control-value" id="sAmpVal">65%</span>
            </div>
            <input type="range" id="sAmpSlider" min="15" max="100" step="1" value="65" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Preset Nada Musik</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-f="260">Rendah (260 Hz)</button>
              <button type="button" class="lab-chip active" data-f="440">Standar A4 (440 Hz)</button>
              <button type="button" class="lab-chip" data-f="780">Tinggi (780 Hz)</button>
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
              <span>Frekuensi (f)</span>
              <strong id="sReadF">440 Hz</strong>
            </div>
            <div class="readout-box">
              <span>Kenyaringan</span>
              <strong id="sReadLoud">Sedang–Keras</strong>
            </div>
            <div class="readout-box">
              <span>Panjang Gel. (Udara)</span>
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
      try {
        osc.stop();
        osc.disconnect();
      } catch (_) {}
      osc = null;
    }
    if (audioCtx) {
      try {
        audioCtx.close();
      } catch (_) {}
      audioCtx = null;
    }
    playing = false;
    audioBtn.textContent = '▶ Dengarkan Nada';
  }

  function startAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    osc = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gainNode.gain.value = (amp / 100) * 0.14; // safe comfortable volume
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    osc.start();
    playing = true;
    audioBtn.textContent = '■ Hentikan Suara';
  }

  audioBtn.addEventListener('click', () => {
    if (playing) stopAudio();
    else startAudio();
  });

  function updateReadouts() {
    const lambda = 340 / freq;
    const pitchDesc = freq < 320 ? 'Nada Rendah' : freq < 580 ? 'Nada Menengah' : 'Nada Tinggi';
    const loudDesc = amp < 35 ? 'Pelan' : amp < 75 ? 'Sedang' : 'Keras';

    container.querySelector('#sFreqVal').textContent = `${freq} Hz (${pitchDesc})`;
    container.querySelector('#sAmpVal').textContent = `${amp}% (${loudDesc})`;
    container.querySelector('#sReadF').textContent = `${freq} Hz`;
    container.querySelector('#sReadLoud').textContent = loudDesc;
    container.querySelector('#sReadLambda').textContent = `${lambda.toFixed(2)} m`;

    container.querySelector('#sInsight').innerHTML =
      `<strong>Analisis Osiloskop:</strong> Frekuensi <strong>${freq} Hz</strong> menghasilkan <em>${pitchDesc.toLowerCase()}</em> (gelombang ${freq > 520 ? 'rapat' : 'renggang'}). Amplitudo <strong>${amp}%</strong> menghasilkan bunyi <em>${loudDesc.toLowerCase()}</em>.`;

    if (playing && osc && gainNode && audioCtx) {
      osc.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.03);
      gainNode.gain.setTargetAtTime((amp / 100) * 0.14, audioCtx.currentTime, 0.03);
    }
  }

  function animate() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Dark oscilloscope display
    ctx.fillStyle = '#0D1B2A';
    ctx.fillRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(212, 174, 102, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 38) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y <= h; y += 38) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Top band: Longitudinal air particles
    ctx.fillStyle = 'rgba(247,244,237,0.65)';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText('PARTIKEL UDARA (RAPATAN & REGANGAN)', 14, 18);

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

    // Equilibrium line
    const midY = 148;
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sine wave trace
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
  let cells = 2; // 1..3 cells (1.5V each)
  let lamps = 2; // 1..3 lamps (3 ohms each)
  let switchClosed = true;
  let electronOffset = 0;
  let rafId = null;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL 05 · ELECTRICITY</span>
          <h4>Meja Uji Rangkaian Seri &amp; Aliran Elektron</h4>
        </div>
        <span class="mono-tag">I₁ = I₂ (SERIES LAW)</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Jumlah Sel Baterai (1,5 V / sel)</span>
              <span class="control-value" id="elCellVal">2 Sel (3.0 V)</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-cells="1">1 Sel (1.5 V)</button>
              <button type="button" class="lab-chip active" data-cells="2">2 Sel (3.0 V)</button>
              <button type="button" class="lab-chip" data-cells="3">3 Sel (4.5 V)</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Jumlah Lampu Seri Identik</span>
              <span class="control-value" id="elLampVal">2 Lampu</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-lamps="1">1 Lampu</button>
              <button type="button" class="lab-chip active" data-lamps="2">2 Lampu</button>
              <button type="button" class="lab-chip" data-lamps="3">3 Lampu</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Sakelar Utama (Switch)</span>
              <span class="control-value" id="elSwitchVal">Tertutup (ON)</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-sw="true">Tertutup (Closed)</button>
              <button type="button" class="lab-chip" data-sw="false">Terbuka (Open)</button>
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
              <span>Ammeter A₁ (Kiri)</span>
              <strong id="elReadA1">0.50 A</strong>
            </div>
            <div class="readout-box">
              <span>Ammeter A₂ (Kanan)</span>
              <strong id="elReadA2">0.50 A</strong>
            </div>
            <div class="readout-box">
              <span>Kecerahan Lampu</span>
              <strong id="elReadBright">Sedang</strong>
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
    const brightText =
      current === 0 ? 'Padam' : current < 0.35 ? 'Redup' : current < 0.75 ? 'Sedang' : 'Sangat Terang';

    container.querySelector('#elCellVal').textContent = `${cells} Sel (${voltage.toFixed(1)} V)`;
    container.querySelector('#elLampVal').textContent = `${lamps} Lampu`;
    container.querySelector('#elSwitchVal').textContent = switchClosed ? 'Tertutup (ON)' : 'Terbuka (OFF)';
    container.querySelector('#elReadA1').textContent = `${current.toFixed(2)} A`;
    container.querySelector('#elReadA2').textContent = `${current.toFixed(2)} A`;
    container.querySelector('#elReadBright').textContent = brightText;

    const insight = container.querySelector('#elInsight');
    if (!switchClosed) {
      insight.innerHTML = '<strong>Rangkaian Terbuka!</strong> Jalur kawat terputus di sakelar, sehingga seluruh elektron berhenti mengalir serentak (A₁ = A₂ = 0.00 A).';
    } else {
      insight.innerHTML = `<strong>Perhatikan A₁ &amp; A₂:</strong> Keduanya membaca <strong>${current.toFixed(2)} A</strong>! Arus tidak habis setelah melewati lampu — elektron mengalir dengan laju sama di seluruh rangkaian seri.`;
    }
  }

  function drawCircuit() {
    const w = canvas.width;
    const h = canvas.height;
    const current = getCurrent();

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#FAF8F4';
    ctx.fillRect(0, 0, w, h);

    // Circuit loop rectangle: x=68..392, y=46..190
    const left = 68, right = 392, top = 46, bottom = 190;
    ctx.strokeStyle = '#0F1F3A';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.rect(left, top, right - left, bottom - top);
    ctx.stroke();

    // Animated electrons along perimeter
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

    // Top: Battery pack (center x=230)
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

    // Left: Ammeter A1 (x=68, y=118)
    drawAmmeter(ctx, left, 118, 'A₁', current);
    // Right: Ammeter A2 (x=392, y=118)
    drawAmmeter(ctx, right, 118, 'A₂', current);

    // Switch on top-right gap (x=320..356)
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

    // Bottom: Lamps spaced evenly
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
    ctx.fillText('Titik biru = Elektron mengalir (kutub − ke +)', 230, h - 10);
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
  let angleDeg = 180; // 180 = between Sun (left) and Earth (right) -> Solar Eclipse!
  let autoOrbit = false;
  let rafId = null;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL 06 · EARTH IN SPACE</span>
          <h4>Simulator Orbit Bulan &amp; Geometri Gerhana</h4>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="spAutoBtn" style="color:#FAF8F4;border-color:rgba(212,174,102,0.55)">▶ Putar Orbit</button>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Sudut Orbit Bulan</span>
              <span class="control-value" id="spAngleVal">180°</span>
            </div>
            <input type="range" id="spAngleSlider" min="0" max="360" step="1" value="180" />
          </div>

          <div class="control-group">
            <div class="control-label-row">
              <span>Posisi Kunci Astronomi</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-deg="180">Gerhana Matahari (180°)</button>
              <button type="button" class="lab-chip" data-deg="90">Kuartir Pertama (90°)</button>
              <button type="button" class="lab-chip" data-deg="0">Gerhana Bulan (0°)</button>
              <button type="button" class="lab-chip" data-deg="270">Kuartir Akhir (270°)</button>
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
              <span>Fase Bulan</span>
              <strong id="spReadPhase">Bulan Baru</strong>
            </div>
            <div class="readout-box">
              <span>Status Gerhana</span>
              <strong id="spReadEclipse" style="color:var(--accent-gold)">Gerhana Matahari!</strong>
            </div>
            <div class="readout-box">
              <span>Susunan Benda</span>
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
        phase: 'Bulan Baru',
        eclipse: 'Gerhana Matahari!',
        align: 'S — M — E',
        insight: '<strong>Gerhana Matahari (Solar Eclipse):</strong> Bulan tepat di antara Matahari dan Bumi. Bayangan Umbra Bulan jatuh ke permukaan Bumi!'
      };
    }
    if (a <= 12 || a >= 348) {
      return {
        phase: 'Bulan Purnama',
        eclipse: 'Gerhana Bulan!',
        align: 'S — E — M',
        insight: '<strong>Gerhana Bulan (Lunar Eclipse):</strong> Bumi berada tepat di antara Matahari dan Bulan, sehingga Bulan masuk ke kerucut bayangan Umbra Bumi.'
      };
    }
    if (a > 12 && a < 168) {
      return {
        phase: a < 75 ? 'Cembung (Gibbous)' : a < 110 ? 'Kuartir Pertama' : 'Sabit (Crescent)',
        eclipse: 'Tidak Ada Gerhana',
        align: 'Tidak Segaris',
        insight: 'Karena Matahari, Bumi, dan Bulan tidak berada dalam satu garis lurus, bayangan meleset dan tidak terjadi gerhana.'
      };
    }
    return {
      phase: a > 285 ? 'Cembung (Gibbous)' : a > 250 ? 'Kuartir Akhir' : 'Sabit (Crescent)',
      eclipse: 'Tidak Ada Gerhana',
      align: 'Tidak Segaris',
      insight: 'Kita melihat sebagian sisi Bulan yang diterangi Matahari sesuai sudut pandang dari Bumi.'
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

    // Deep space background
    ctx.fillStyle = '#091426';
    ctx.fillRect(0, 0, w, h);

    // Subtle stars
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    [[110,24],[165,195],[220,30],[410,45],[430,180],[360,210],[140,85]].forEach(([sx,sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 1.2, 0, Math.PI * 2); ctx.fill();
    });

    // Sun on left
    const sunGrad = ctx.createRadialGradient(26, earthY, 8, 26, earthY, 62);
    sunGrad.addColorStop(0, '#FFF1C1');
    sunGrad.addColorStop(0.55, '#D4AE66');
    sunGrad.addColorStop(1, 'rgba(212,174,102,0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath(); ctx.arc(26, earthY, 62, 0, Math.PI * 2); ctx.fill();

    // Earth's shadow cone extending right
    ctx.fillStyle = 'rgba(3, 8, 16, 0.72)';
    ctx.beginPath();
    ctx.moveTo(earthX, earthY - 22);
    ctx.lineTo(w, earthY - 8);
    ctx.lineTo(w, earthY + 8);
    ctx.lineTo(earthX, earthY + 22);
    ctx.closePath();
    ctx.fill();

    // Moon's shadow cone extending right
    ctx.fillStyle = 'rgba(3, 8, 16, 0.78)';
    ctx.beginPath();
    ctx.moveTo(moonX, moonY - 9);
    ctx.lineTo(moonX + 120, moonY - 2);
    ctx.lineTo(moonX + 120, moonY + 2);
    ctx.lineTo(moonX, moonY + 9);
    ctx.closePath();
    ctx.fill();

    // Moon orbit dashed circle
    ctx.strokeStyle = 'rgba(212,174,102,0.35)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(earthX, earthY, orbitR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Earth (half lit left, half dark right)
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

    // Moon
    const isLunar = info.eclipse === 'Gerhana Bulan!';
    ctx.beginPath();
    ctx.arc(moonX, moonY, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = isLunar ? '#A34839' : '#CBD4E1';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(moonX, moonY, 9.5, -Math.PI / 2, Math.PI / 2);
    ctx.fillStyle = 'rgba(9, 20, 38, 0.75)';
    ctx.fill();

    // Labels
    ctx.fillStyle = '#FAF8F4';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText('MATAHARI', 10, earthY + 75);
    ctx.textAlign = 'center';
    ctx.fillText('BUMI', earthX, earthY + 38);
    ctx.fillStyle = '#D4AE66';
    ctx.fillText('BULAN', moonX, moonY - 15);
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
      autoBtn.textContent = '▶ Putar Orbit';
      presetBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      angleDeg = parseFloat(btn.dataset.deg);
      slider.value = angleDeg;
      draw();
    });
  });

  autoBtn.addEventListener('click', () => {
    autoOrbit = !autoOrbit;
    autoBtn.textContent = autoOrbit ? '❚❚ Jeda Orbit' : '▶ Putar Orbit';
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
  const metals = {
    al: { name: 'Aluminium', c: 0.90 },
    fe: { name: 'Besi', c: 0.45 },
    cu: { name: 'Tembaga', c: 0.39 }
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
          <span class="lab-badge">LABORATORIUM VIRTUAL · ASAS BLACK (REF. OSN FINAL 2025)</span>
          <h4>Simulator Kalorimeter &amp; Kesetimbangan Termal</h4>
        </div>
        <span class="mono-tag">Q_lepas = Q_terima</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>Jenis Logam Panas</span><span class="control-value" id="thMetalLbl">Aluminium (0,90 kJ/kg°C)</span></div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-th-m="al">Aluminium (0,90)</button>
              <button type="button" class="lab-chip" data-th-m="fe">Besi (0,45)</button>
              <button type="button" class="lab-chip" data-th-m="cu">Tembaga (0,39)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Massa Air (c = 4,2 kJ/kg°C)</span><span class="control-value" id="thMwVal">1,8 kg</span></div>
            <input type="range" id="thMw" min="0.5" max="4.0" step="0.1" value="1.8" />
            <div class="control-label-row" style="margin-top:8px"><span>Suhu Awal Air</span><span class="control-value" id="thTwVal">25 °C</span></div>
            <input type="range" id="thTw" min="5" max="50" step="1" value="25" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Massa Logam</span><span class="control-value" id="thMmVal">2,8 kg</span></div>
            <input type="range" id="thMm" min="0.5" max="5.0" step="0.1" value="2.8" />
            <div class="control-label-row" style="margin-top:8px"><span>Suhu Awal Logam</span><span class="control-value" id="thTmVal">165 °C</span></div>
            <input type="range" id="thTm" min="60" max="300" step="5" value="165" />
          </div>
          <div class="lab-insight" id="thInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="converter-result-plaque">
            <span class="plaque-kicker">SUHU KESETIMBANGAN TERMAL (T_camp)</span>
            <div class="converter-big-eq" id="thEq">T_c = 60,0 °C</div>
            <div class="converter-step-line" id="thQLine">Q_lepas = Q_terima = 264,6 kJ</div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Suhu Akhir (SI)</span><strong id="thRK">333,0 K</strong></div>
            <div class="readout-box"><span>ΔT Air</span><strong id="thRda" style="color:var(--accent-emerald)">+35,0 °C</strong></div>
            <div class="readout-box"><span>ΔT Logam</span><strong id="thRdm" style="color:var(--accent-crimson)">−105,0 °C</strong></div>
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

    container.querySelector('#thMetalLbl').textContent = `${met.name} (${met.c.toFixed(2).replace('.', ',')} kJ/kg°C)`;
    container.querySelector('#thMwVal').textContent = `${mWater.toFixed(1).replace('.', ',')} kg`;
    container.querySelector('#thTwVal').textContent = `${tWater} °C`;
    container.querySelector('#thMmVal').textContent = `${mMetal.toFixed(1).replace('.', ',')} kg`;
    container.querySelector('#thTmVal').textContent = `${tMetal} °C`;
    container.querySelector('#thEq').textContent = `T_c = ${tc.toFixed(1).replace('.', ',')} °C`;
    container.querySelector('#thQLine').textContent = `Q_lepas = Q_terima = ${q.toFixed(1).replace('.', ',')} kJ`;
    container.querySelector('#thRK').textContent = `${(tc + 273).toFixed(1).replace('.', ',')} K`;
    container.querySelector('#thRda').textContent = `+${(tc - tWater).toFixed(1).replace('.', ',')} °C`;
    container.querySelector('#thRdm').textContent = `−${(tMetal - tc).toFixed(1).replace('.', ',')} °C`;
    container.querySelector('#thInsight').innerHTML = `<strong>Asas Black:</strong> Logam ${met.name} melepas <strong>${q.toFixed(1).replace('.', ',')} kJ</strong> dan air menyerap jumlah kalor yang persis sama hingga keduanya seimbang di <strong>${tc.toFixed(1).replace('.', ',')} °C</strong>.`;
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
  let d0 = 28; // cm
  let v1 = 6;  // cm/s (front)
  let v2 = 8;  // cm/s (back)

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL · KINEMATIKA GLB (REF. OSN-P 2025)</span>
          <h4>Simulator Gerak Susul-Menyusul (S₁ &amp; S₂)</h4>
        </div>
        <span class="mono-tag">t = Δs₀ / (v₂ − v₁)</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>Jarak Awal (S₁ di depan S₂)</span><span class="control-value" id="knD0Val">28 cm</span></div>
            <input type="range" id="knD0" min="10" max="80" step="2" value="28" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Kelajuan Benda Depan (v₁)</span><span class="control-value" id="knV1Val">6 cm/s</span></div>
            <input type="range" id="knV1" min="2" max="14" step="1" value="6" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Kelajuan Benda Belakang (v₂)</span><span class="control-value" id="knV2Val">8 cm/s</span></div>
            <input type="range" id="knV2" min="3" max="18" step="1" value="8" />
          </div>
          <div class="lab-insight" id="knInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="knSvg" viewBox="0 0 460 190"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Waktu Susul</span><strong id="knRT">14,0 s</strong></div>
            <div class="readout-box"><span>Jarak S₁</span><strong id="knRS1">84,0 cm</strong></div>
            <div class="readout-box"><span>Jarak S₂</span><strong id="knRS2">112,0 cm</strong></div>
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
      container.querySelector('#knRT').textContent = 'Tak Tersusul';
      container.querySelector('#knRS1').textContent = '—';
      container.querySelector('#knRS2').textContent = '—';
      container.querySelector('#knInsight').innerHTML = '<strong>Tidak Pernah Menyusul!</strong> Karena v₂ ≤ v₁, benda belakang tidak akan pernah mengejar benda depan.';
      svg.innerHTML = `<rect width="460" height="190" fill="#FAF8F4"/><text x="230" y="98" fill="#9A3F32" font-size="13" font-weight="700" text-anchor="middle">Perbesar v₂ &gt; v₁ agar benda S₂ dapat menyusul S₁!</text>`;
      return;
    }

    const tCatch = d0 / (v2 - v1);
    const s1 = v1 * tCatch;
    const s2 = v2 * tCatch;

    container.querySelector('#knRT').textContent = `${tCatch.toFixed(1).replace('.', ',')} s`;
    container.querySelector('#knRS1').textContent = `${s1.toFixed(1).replace('.', ',')} cm`;
    container.querySelector('#knRS2').textContent = `${s2.toFixed(1).replace('.', ',')} cm`;
    container.querySelector('#knInsight').innerHTML = `<strong>Solusi Kecepatan Relatif:</strong> Benda S₂ mendekat sebesar <strong>${v2 - v1} cm/s</strong>, sehingga butuh <strong>${tCatch.toFixed(1).replace('.', ',')} s</strong> untuk menutup jarak ${d0} cm. S₁ berpindah <strong>${s1.toFixed(1).replace('.', ',')} cm</strong>.`;

    // Plot s-t graph showing intersection
    const x0 = 50, y0 = 156, xMax = 410, yMax = 28;
    const yD0 = y0 - (d0 / s2) * (y0 - yMax);
    svg.innerHTML = `
      <rect width="460" height="190" fill="#FAF8F4"/>
      <line x1="${x0}" y1="${y0}" x2="430" y2="${y0}" stroke="#0F1F3A" stroke-width="1.5"/>
      <line x1="${x0}" y1="${y0}" x2="${x0}" y2="18" stroke="#0F1F3A" stroke-width="1.5"/>
      <!-- S2 line from origin to intersection -->
      <line x1="${x0}" y1="${y0}" x2="${xMax}" y2="${yMax}" stroke="#215B4C" stroke-width="2.6"/>
      <!-- S1 line from d0 to intersection -->
      <line x1="${x0}" y1="${yD0}" x2="${xMax}" y2="${yMax}" stroke="#B38636" stroke-width="2.6"/>
      <!-- Intersection point -->
      <circle cx="${xMax}" cy="${yMax}" r="5.5" fill="#9A3F32"/>
      <line x1="${xMax}" y1="${yMax}" x2="${xMax}" y2="${y0}" stroke="#9A3F32" stroke-dasharray="4 3"/>
      <text x="${xMax}" y="${y0 + 16}" fill="#9A3F32" font-size="10" font-weight="700" font-family="monospace" text-anchor="middle">t = ${tCatch.toFixed(1)} s</text>
      <text x="${x0 - 6}" y="${yD0 + 4}" fill="#B38636" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="end">${d0}</text>
      <text x="${x0 - 6}" y="${yMax + 4}" fill="#9A3F32" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="end">${s2.toFixed(0)}</text>
      <text x="150" y="${(yD0 + yMax) / 2 - 8}" fill="#B38636" font-size="10" font-weight="700">S₁ (depan, ${v1} cm/s)</text>
      <text x="230" y="${(y0 + yMax) / 2 + 16}" fill="#215B4C" font-size="10" font-weight="700">S₂ (mengejar, ${v2} cm/s)</text>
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
  let rhoObj = 800; // kg/m3
  let rhoFluid = 1000; // kg/m3 (water)

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL · HUKUM ARCHIMEDES (REF. OSN 2025)</span>
          <h4>Simulator Terapung, Melayang &amp; Tenggelam</h4>
        </div>
        <span class="mono-tag">V_celup / V = ρ_b / ρ_f</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>Pilih Fluida Bejana</span><span class="control-value" id="flFluidLbl">Air (1.000 kg/m³)</span></div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-fl-f="800">Minyak (800)</button>
              <button type="button" class="lab-chip active" data-fl-f="1000">Air Murni (1.000)</button>
              <button type="button" class="lab-chip" data-fl-f="1030">Air Laut (1.030)</button>
            </div>
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Massa Jenis Balok (ρ_benda)</span><span class="control-value" id="flObjVal">800 kg/m³</span></div>
            <input type="range" id="flObj" min="300" max="1500" step="25" value="800" />
          </div>
          <div class="lab-insight" id="flInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="flSvg" viewBox="0 0 420 205"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Status</span><strong id="flStatus">Terapung</strong></div>
            <div class="readout-box"><span>Bagian Tercelup</span><strong id="flSub">80%</strong></div>
            <div class="readout-box"><span>Bagian Muncul</span><strong id="flEmerg">20%</strong></div>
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

    let status = 'Terapung';
    let insightText = `Karena ρ_benda (${rhoObj}) < ρ_fluida (${rhoFluid}), balok <strong>terapung</strong> dengan <strong>${subPct}% tercelup</strong> dan <strong>${emergPct}% muncul</strong> di permukaan.`;
    if (rhoObj === rhoFluid) {
      status = 'Melayang';
      insightText = 'Karena ρ_benda = ρ_fluida, gaya apung persis sama dengan berat saat seluruh balok tercelup (100%) → <strong>melayang</strong>.';
    } else if (rhoObj > rhoFluid) {
      status = 'Tenggelam';
      insightText = `Karena ρ_benda (${rhoObj}) > ρ_fluida (${rhoFluid}), berat balok mengalahkan gaya apung maksimum → balok <strong>tenggelam ke dasar</strong>.`;
    }

    container.querySelector('#flStatus').textContent = status;
    container.querySelector('#flSub').textContent = `${subPct}%`;
    container.querySelector('#flEmerg').textContent = `${emergPct}%`;
    container.querySelector('#flInsight').innerHTML = insightText;

    const waterY = 74;
    const blockH = 60;
    const blockY = rhoObj > rhoFluid ? 128 : rhoObj === rhoFluid ? 98 : waterY - blockH * (1 - subRatio);
    const fluidCol = rhoFluid === 800 ? '#D4AE66' : '#2C5D8A';

    container.querySelector('#flSvg').innerHTML = `
      <rect width="420" height="205" fill="#FAF8F4"/>
      <!-- Beaker fluid -->
      <rect x="70" y="${waterY}" width="280" height="114" fill="${fluidCol}" opacity="0.24"/>
      <line x1="70" y1="${waterY}" x2="350" y2="${waterY}" stroke="${fluidCol}" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Block -->
      <rect x="165" y="${blockY}" width="90" height="${blockH}" rx="6" fill="#0F1F3A" stroke="#B38636" stroke-width="2"/>
      <text x="210" y="${blockY + 34}" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">${rhoObj} kg/m³</text>
      <!-- Beaker walls -->
      <polyline points="70,32 70,188 350,188 350,32" fill="none" stroke="#0F1F3A" stroke-width="2.4"/>
      <text x="342" y="${waterY - 8}" fill="${fluidCol}" font-size="10" font-weight="700" font-family="monospace" text-anchor="end">ρ_f = ${rhoFluid} kg/m³</text>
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
  let f = 15; // cm
  let s = 30; // cm

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM VIRTUAL · OPTIKA GEOMETRI (REF. OSN 2025)</span>
          <h4>Simulator Sinar Istimewa Lensa Cembung (Konvergen)</h4>
        </div>
        <span class="mono-tag">1/f = 1/s + 1/s′</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>Jarak Fokus Lensa (+f)</span><span class="control-value" id="opFVal">15 cm</span></div>
            <input type="range" id="opF" min="10" max="25" step="1" value="15" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Jarak Benda (s)</span><span class="control-value" id="opSVal">30 cm</span></div>
            <input type="range" id="opS" min="6" max="50" step="1" value="30" />
          </div>
          <div class="lab-insight" id="opInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="opSvg" viewBox="0 0 460 195"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Jarak Bayangan (s′)</span><strong id="opRSp">30,0 cm</strong></div>
            <div class="readout-box"><span>Perbesaran (M)</span><strong id="opRM">1,0×</strong></div>
            <div class="readout-box"><span>Sifat Bayangan</span><strong id="opRKind" style="font-size:0.8rem">Nyata, Terbalik</strong></div>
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
      container.querySelector('#opRSp').textContent = '∞ (Tak Hingga)';
      container.querySelector('#opRM').textContent = '∞';
      container.querySelector('#opRKind').textContent = 'Sinar Sejajar';
      container.querySelector('#opInsight').innerHTML = '<strong>Benda tepat di titik fokus (s = f):</strong> Sinar bias keluar sejajar sehingga bayangan terbentuk di tempat tak berhingga!';
      svg.innerHTML = `<rect width="460" height="195" fill="#FAF8F4"/><line x1="12" y1="${cy}" x2="448" y2="${cy}" stroke="#707D91" stroke-dasharray="4 4"/><ellipse cx="${cx}" cy="${cy}" rx="10" ry="74" fill="#2C5D8A" opacity="0.2" stroke="#0F1F3A" stroke-width="1.8"/><text x="230" y="34" fill="#B38636" font-size="11" font-weight="700" text-anchor="middle">s = f → Bayangan di Tak Hingga (∞)</text>`;
      return;
    }

    const sp = (f * s) / (s - f);
    const M = Math.abs(sp / s);
    const isReal = sp > 0;
    const sizeDesc = Math.abs(M - 1) < 0.05 ? 'Sama Besar' : M > 1 ? 'Diperbesar' : 'Diperkecil';
    const kind = isReal ? `Nyata, Terbalik, ${sizeDesc}` : `Maya, Tegak, ${sizeDesc}`;

    container.querySelector('#opRSp').textContent = `${sp.toFixed(1).replace('.', ',')} cm`;
    container.querySelector('#opRM').textContent = `${M.toFixed(2).replace('.', ',')}×`;
    container.querySelector('#opRKind').textContent = kind;
    container.querySelector('#opInsight').innerHTML = isReal
      ? `<strong>Bayangan Nyata (s′ = +${sp.toFixed(1).replace('.', ',')} cm):</strong> Terbentuk di belakang lensa (dapat ditangkap layar), terbalik, perbesaran <strong>${M.toFixed(2).replace('.', ',')}×</strong>.`
      : `<strong>Bayangan Maya / Prinsip Lup (s′ = ${sp.toFixed(1).replace('.', ',')} cm):</strong> Karena benda di ruang I (s < f), bayangan tegak dan diperbesar <strong>${M.toFixed(2).replace('.', ',')}×</strong> di depan lensa!`;

    const objX = Math.max(24, cx - s * px);
    const objH = 38;
    const imgX = Math.min(436, Math.max(24, cx + sp * px));
    const imgH = Math.min(68, objH * M);

    svg.innerHTML = `
      <rect width="460" height="195" fill="#FAF8F4"/>
      <line x1="12" y1="${cy}" x2="448" y2="${cy}" stroke="#707D91" stroke-dasharray="4 4"/>
      <ellipse cx="${cx}" cy="${cy}" rx="9" ry="76" fill="#2C5D8A" opacity="0.2" stroke="#0F1F3A" stroke-width="1.8"/>
      <circle cx="${cx - f * px}" cy="${cy}" r="3" fill="#B38636"/>
      <text x="${cx - f * px}" y="${cy + 14}" fill="#B38636" font-size="9.5" font-weight="700" text-anchor="middle">F</text>
      <circle cx="${cx + f * px}" cy="${cy}" r="3" fill="#B38636"/>
      <text x="${cx + f * px}" y="${cy + 14}" fill="#B38636" font-size="9.5" font-weight="700" text-anchor="middle">F′</text>
      <!-- Object -->
      <line x1="${objX}" y1="${cy}" x2="${objX}" y2="${cy - objH}" stroke="#0F1F3A" stroke-width="3"/>
      <polygon points="${objX},${cy - objH - 6} ${objX - 4},${cy - objH + 2} ${objX + 4},${cy - objH + 2}" fill="#0F1F3A"/>
      <!-- Principal Rays -->
      <polyline points="${objX},${cy - objH} ${cx},${cy - objH} ${isReal ? `${imgX},${cy + imgH}` : `${cx + f * px},${cy}`}" stroke="#B38636" stroke-width="1.6" fill="none"/>
      <line x1="${objX}" y1="${cy - objH}" x2="${isReal ? imgX : cx + 80}" y2="${isReal ? cy + imgH : cy + 80 * (objH / (cx - objX))}" stroke="#215B4C" stroke-width="1.5"/>
      <!-- Image -->
      <line x1="${imgX}" y1="${cy}" x2="${imgX}" y2="${isReal ? cy + imgH : cy - imgH}" stroke="#9A3F32" stroke-width="3" ${isReal ? '' : 'stroke-dasharray="4 2"'}/>
      <text x="${imgX}" y="${isReal ? cy + imgH + 14 : cy - imgH - 8}" fill="#9A3F32" font-size="9.5" font-weight="700" text-anchor="middle">${isReal ? 'Nyata' : 'Maya'}</text>
    `;
  }

  container.querySelector('#opF').addEventListener('input', (e) => { f = parseInt(e.target.value, 10); render(); });
  container.querySelector('#opS').addEventListener('input', (e) => { s = parseInt(e.target.value, 10); render(); });
  render();
  return () => {};
}
