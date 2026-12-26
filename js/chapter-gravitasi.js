import {
  initFontControls,
  initScrollSpy,
  renderObjectives,
  createChapterProgress,
  initInlineChecks,
  initWorkedExamples,
  initChapterQuiz
} from './chapter-kit.js';
import { initSharedChrome, renderVideoSalon, isEn, onLangChange } from './shared.js';
import { mountLab } from './labs.js';
import { mountLabMissions } from './lab-missions.js';

/* ==========================================================================
   DATA: BAB 02 — GAYA, GRAVITASI, BERAT & MASSA (100% BILINGUAL ID / EN)
   ========================================================================== */
const FORCE_ITEMS = [
  {
    id: 'f1',
    label: 'Gesekan sol sepatu dengan lantai saat berjalan',
    labelEn: 'Friction between shoe soles and the floor while walking',
    isContact: true,
    reason: 'Sol sepatu dan lantai saling bersentuhan langsung.',
    reasonEn: 'Shoe soles and the floor physically touch each other.'
  },
  {
    id: 'f2',
    label: 'Magnet tapal kuda menarik paku besi dari jarak 5 cm',
    labelEn: 'A horseshoe magnet pulling iron nails from 5 cm away',
    isContact: false,
    reason: 'Gaya magnet bekerja menembus celah udara tanpa sentuhan fisik.',
    reasonEn: 'Magnetic force acts across an air gap without physical contact.'
  },
  {
    id: 'f3',
    label: 'Gravitasi Bumi menarik buah apel yang terlepas dari ranting',
    labelEn: 'Earth’s gravity pulling an apple falling off a branch',
    isContact: false,
    reason: 'Medan gravitasi menarik apel tanpa ada tali atau kontak langsung ke tanah.',
    reasonEn: 'Gravity acts across space without any string or contact with the ground.'
  },
  {
    id: 'f4',
    label: 'Dorongan tangan siswa saat menggeser troli lab',
    labelEn: 'A student’s hand pushing a lab trolley across the floor',
    isContact: true,
    reason: 'Tangan menyentuh pegangan troli untuk memberikan gaya dorong.',
    reasonEn: 'The hand directly touches the trolley handle to apply the push.'
  },
  {
    id: 'f5',
    label: 'Hambatan udara menahan gerak parasut yang terbuka',
    labelEn: 'Air resistance slowing down an open parachute',
    isContact: true,
    reason: 'Molekul-molekul udara menumbuk dan menyentuh permukaan kain parasut.',
    reasonEn: 'Air molecules physically collide with and push against the canopy.'
  },
  {
    id: 'f6',
    label: 'Balon bermuatan listrik statis menarik helai rambut',
    labelEn: 'A statically charged balloon lifting strands of hair',
    isContact: false,
    reason: 'Gaya elektrostatis bekerja melintasi jarak sebelum balon menyentuh rambut.',
    reasonEn: 'Electrostatic attraction acts across a gap before the balloon touches the hair.'
  }
];

const PLANETS_DATA = [
  { id: 'mercury', name: 'Merkurius', nameEn: 'Mercury', g: 3.7 },
  { id: 'venus', name: 'Venus', nameEn: 'Venus', g: 8.9 },
  { id: 'earth', name: 'Bumi', nameEn: 'Earth', g: 9.8 },
  { id: 'moon', name: 'Bulan', nameEn: 'Moon', g: 1.6 },
  { id: 'mars', name: 'Mars', nameEn: 'Mars', g: 3.7 },
  { id: 'jupiter', name: 'Jupiter', nameEn: 'Jupiter', g: 24.8 },
  { id: 'saturn', name: 'Saturnus', nameEn: 'Saturn', g: 10.4 },
  { id: 'uranus', name: 'Uranus', nameEn: 'Uranus', g: 8.7 },
  { id: 'neptune', name: 'Neptunus', nameEn: 'Neptune', g: 11.2 }
];

const SKYDIVER_STAGES = [
  {
    id: 1,
    tab: '1. Baru Melompat',
    tabEn: '1. Just Jumped',
    title: 'Tahap 1: Tepat Saat Melompat (t = 0 s)',
    titleEn: 'Stage 1: The Instant of Leaving the Plane (t = 0 s)',
    weight: 700,
    drag: 0,
    hasChute: false,
    speed: 'Mulai dari 0 m/s → Bertambah cepat drastis',
    speedEn: 'Starts at 0 m/s → Accelerates rapidly downward',
    explain: 'Kecepatan awal masih 0 m/s sehingga hambatan udara = 0 N. Gaya berat 700 N bekerja sendirian ke bawah (gaya tak seimbang besar) → penerjun dipercepat cepat ke bawah!',
    explainEn: 'Initial speed is 0 m/s so upward air resistance = 0 N. Downward weight (700 N) acts alone (large unbalanced force) → the skydiver accelerates rapidly downward!'
  },
  {
    id: 2,
    tab: '2. Makin Cepat',
    tabEn: '2. Speeding Up',
    title: 'Tahap 2: Kecepatan Meningkat, Udara Mulai Menahan',
    titleEn: 'Stage 2: Speed Increases, Air Resistance Builds',
    weight: 700,
    drag: 350,
    hasChute: false,
    speed: 'Sedang → Masih bertambah cepat (percepatan mengecil)',
    speedEn: 'Medium → Still accelerating (at a smaller rate)',
    explain: 'Semakin laju penerjun bertambah, makin banyak molekul udara yang ditabrak tiap detik. Hambatan udara naik menjadi 350 N ke atas. Resultan = 700 − 350 = 350 N ke bawah (masih dipercepat, tetapi tidak sedrastis tahap 1).',
    explainEn: 'As speed rises, more air particles collide each second. Air resistance grows to 350 N upward. Resultant = 700 − 350 = 350 N downward (still accelerating, though less steeply).'
  },
  {
    id: 3,
    tab: '3. Terminal Velocity',
    tabEn: '3. Terminal Velocity',
    title: 'Tahap 3: Kecepatan Terminal (Terminal Velocity)',
    titleEn: 'Stage 3: First Terminal Velocity Reached',
    weight: 700,
    drag: 700,
    hasChute: false,
    speed: 'Konstan ~55 m/s (~200 km/jam)',
    speedEn: 'Steady ~55 m/s (~200 km/h)',
    explain: 'Hambatan udara akhirnya mencapai 700 N, sama persis dengan berat 700 N! Gaya resultan = 0 N (Gaya Seimbang). Penerjun berhenti bertambah cepat dan meluncur jatuh dengan kecepatan konstan maksimum.',
    explainEn: 'Air resistance reaches 700 N, matching downward weight (700 N) exactly! Resultant force = 0 N (Balanced). Acceleration drops to zero and the skydiver falls at maximum steady speed.'
  },
  {
    id: 4,
    tab: '4. Parasut Terbuka',
    tabEn: '4. Chute Opens',
    title: 'Tahap 4: Parasut Dibuka! (Luas Permukaan Melonjak)',
    titleEn: 'Stage 4: Parachute Opens! (Surface Area Surges)',
    weight: 700,
    drag: 1400,
    hasChute: true,
    speed: 'Melambat tajam (perlambatan cepat)',
    speedEn: 'Rapid deceleration (slows sharply)',
    explain: 'Kain parasut yang lebar menabrak jauh lebih banyak udara sehingga hambatan udara melonjak menjadi 1.400 N ke atas (> berat 700 N). Gaya resultan = 700 N ke ATAS! Ingat: penerjun tidak terbang naik ke langit, melainkan geraknya ke bawah melambat drastis.',
    explainEn: 'The wide canopy catches far more air, spiking upward drag to 1,400 N (> 700 N weight). Resultant = 700 N UPWARD! Note: the skydiver does not shoot upward — downward motion decelerates rapidly.'
  },
  {
    id: 5,
    tab: '5. Mendarat Aman',
    tabEn: '5. Safe Landing',
    title: 'Tahap 5: Kecepatan Terminal Baru yang Lambat & Aman',
    titleEn: 'Stage 5: New Low Terminal Velocity for Safe Landing',
    weight: 700,
    drag: 700,
    hasChute: true,
    speed: 'Konstan lambat ~5 m/s (aman mendarat)',
    speedEn: 'Steady slow ~5 m/s (safe landing speed)',
    explain: 'Karena penerjun kini jauh lebih lambat, hambatan udara parasut kembali turun hingga seimbang dengan beratnya di 700 N. Resultan kembali 0 N → penerjun melayang turun pelan dengan kecepatan konstan dan mendarat selamat.',
    explainEn: 'At lower speed, drag drops back to 700 N until forces balance again (Resultant = 0 N). The skydiver drifts gently downward at a slow steady speed and lands safely.'
  }
];

const INLINE_CHECKS = {
  'ch2-q1': {
    sectionId: 'sec-2-3',
    badge: 'CEK PEMAHAMAN §2.3',
    badgeEn: 'CONCEPT CHECK §2.3',
    question: 'Di dalam Sains Cambridge, apakah satuan Sistem Internasional (SI) yang benar untuk besaran Berat (Weight)?',
    questionEn: 'In Cambridge Science, what is the correct SI unit for Weight?',
    options: ['kilogram (kg)', 'newton (N)', 'gram (g)', 'newton per kilogram (N/kg)'],
    optionsEn: ['kilogram (kg)', 'newton (N)', 'gram (g)', 'newton per kilogram (N/kg)'],
    answer: 1,
    explanation: 'Tepat! Berat adalah gaya tarik gravitasi pada suatu benda, sehingga satuannya adalah newton (N). Kilogram (kg) adalah satuan massa, sedangkan N/kg adalah satuan kuat medan gravitasi (g).',
    explanationEn: 'Spot on! Weight is the gravitational force acting on a mass, so its SI unit is the newton (N). Kilogram (kg) measures mass, while N/kg measures gravitational field strength (g).'
  },
  'ch2-q2': {
    sectionId: 'sec-2-5',
    badge: 'CEK PEMAHAMAN §2.5',
    badgeEn: 'CONCEPT CHECK §2.5',
    question: 'Jika sebuah palu baja (1,3 kg) dan sehelai bulu elang (0,03 kg) dijatuhkan dari ketinggian sama di dalam ruang hampa (vacuum), manakah yang menyentuh lantai terlebih dahulu?',
    questionEn: 'If a steel hammer (1.3 kg) and a falcon feather (0.03 kg) are dropped from the same height in a vacuum, which reaches the ground first?',
    options: [
      'Palu baja karena gravitasinya lebih besar',
      'Bulu elang karena lebih ringan',
      'Keduanya menyentuh lantai pada saat yang bersamaan',
      'Keduanya melayang dan tidak jatuh sama sekali'
    ],
    optionsEn: [
      'The steel hammer because it is heavier',
      'The falcon feather because it is lighter',
      'Both hit the ground at the exact same instant',
      'Both float and do not fall at all'
    ],
    answer: 2,
    explanation: 'Benar! Di ruang hampa tetap ada gravitasi, tetapi tidak ada hambatan udara sama sekali. Karena itu, semua benda jatuh bebas dengan percepatan yang sama persis dan tiba bersamaan.',
    explanationEn: 'Correct! Gravity still acts inside a vacuum, but air resistance is zero. Thus all objects accelerate equally and land simultaneously.'
  },
  'ch2-q3': {
    sectionId: 'sec-2-6',
    badge: 'CEK PEMAHAMAN §2.6',
    badgeEn: 'CONCEPT CHECK §2.6',
    question: 'Sebuah mobil bergerak lurus di jalan datar dengan kecepatan KONSTAN 60 km/jam. Bagaimana keadaan gaya-gaya horizontal yang bekerja pada mobil tersebut?',
    questionEn: 'A car travels straight along a level road at a CONSTANT speed of 60 km/h. What is true about the horizontal forces acting on the car?',
    options: [
      'Gaya mesin jauh lebih besar daripada gaya gesek dan hambatan udara',
      'Gaya-gaya seimbang (balanced) dengan gaya resultan = 0 N',
      'Tidak ada gaya dorong maupun gaya gesek sama sekali',
      'Gaya gesek lebih besar daripada gaya dorong mesin'
    ],
    optionsEn: [
      'Forward engine thrust is much greater than friction and drag',
      'Forces are balanced with a resultant force of 0 N',
      'There is neither engine force nor friction acting',
      'Friction is greater than forward engine thrust'
    ],
    answer: 1,
    explanation: 'Tepat! Kecepatan konstan pada garis lurus berarti percepatan nol → gaya-gaya horizontal berada dalam keadaan seimbang (gaya dorong mesin = total gesekan + hambatan udara, resultan = 0 N).',
    explanationEn: 'Correct! Constant velocity in a straight line means zero acceleration → horizontal forces are balanced (engine thrust = friction + air resistance, resultant = 0 N).'
  }
};

const WORKED_EXAMPLES = [
  {
    id: 'we2-1',
    num: 'Worked Example 2.1',
    numEn: 'Worked Example 2.1',
    tag: 'Massa vs Berat di Bumi',
    tagEn: 'Mass vs Weight on Earth',
    problem: 'Raka memiliki massa 45 kg. Menggunakan kuat medan gravitasi Bumi g = 10 N/kg, hitung berat Raka dan jelaskan mengapa kalimat “berat badan Raka 45 kg” keliru secara Fisika!',
    problemEn: 'Raka has a mass of 45 kg. Taking Earth’s gravitational field strength as g = 10 N/kg, calculate Raka’s weight and explain why saying “Raka’s weight is 45 kg” is scientifically wrong!',
    steps: [
      '<strong>Langkah 1 — Identifikasi data:</strong> Massa m = 45 kg; kuat medan gravitasi Bumi g = 10 N/kg.',
      '<strong>Langkah 2 — Gunakan rumus berat:</strong> W = m × g = 45 kg × 10 N/kg.',
      '<strong>Langkah 3 — Hitung hasil:</strong> W = 450 N (mengarah ke pusat Bumi).',
      '<strong>Kesimpulan Akhir:</strong> Berat Raka adalah <strong>450 N</strong>. Angka 45 kg menyatakan <em>massa</em> (jumlah materi), bukan berat.'
    ],
    stepsEn: [
      '<strong>Step 1 — Identify given values:</strong> Mass m = 45 kg; Earth’s gravitational field strength g = 10 N/kg.',
      '<strong>Step 2 — Apply the weight formula:</strong> W = m × g = 45 kg × 10 N/kg.',
      '<strong>Step 3 — Compute weight:</strong> W = 450 N (directed toward Earth’s centre).',
      '<strong>Final Answer:</strong> Raka’s weight is <strong>450 N</strong>. 45 kg is his <em>mass</em> (amount of matter), not his weight.'
    ]
  },
  {
    id: 'we2-2',
    num: 'Worked Example 2.2',
    numEn: 'Worked Example 2.2',
    tag: 'Perjalanan Bumi ke Bulan',
    tagEn: 'Earth to Moon Journey',
    problem: 'Seorang astronot bermassa 80 kg berangkat dari Bumi (g = 10 N/kg) menuju Bulan (g = 1,6 N/kg). Tentukan beratnya di Bumi, massanya di Bulan, dan beratnya di Bulan!',
    problemEn: 'An 80 kg astronaut travels from Earth (g = 10 N/kg) to the Moon (g = 1.6 N/kg). Find their weight on Earth, mass on the Moon, and weight on the Moon!',
    steps: [
      '<strong>Langkah 1 — Berat di Bumi:</strong> W<sub>Bumi</sub> = 80 kg × 10 N/kg = <strong>800 N</strong>.',
      '<strong>Langkah 2 — Massa di Bulan:</strong> Jumlah materi tubuh tidak berubah saat berpindah lokasi → massa di Bulan tetap <strong>80 kg</strong>.',
      '<strong>Langkah 3 — Berat di Bulan:</strong> W<sub>Bulan</sub> = 80 kg × 1,6 N/kg = 128 N.',
      '<strong>Jawaban Akhir:</strong> Berat di Bumi = <strong>800 N</strong>; Massa di Bulan = <strong>80 kg</strong>; Berat di Bulan = <strong>128 N</strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Weight on Earth:</strong> W<sub>Earth</sub> = 80 kg × 10 N/kg = <strong>800 N</strong>.',
      '<strong>Step 2 — Mass on the Moon:</strong> Amount of matter never changes with location → lunar mass stays <strong>80 kg</strong>.',
      '<strong>Step 3 — Weight on the Moon:</strong> W<sub>Moon</sub> = 80 kg × 1.6 N/kg = 128 N.',
      '<strong>Final Answer:</strong> Weight on Earth = <strong>800 N</strong>; Mass on Moon = <strong>80 kg</strong>; Weight on Moon = <strong>128 N</strong>.'
    ]
  },
  {
    id: 'we2-3',
    num: 'Worked Example 2.3',
    numEn: 'Worked Example 2.3',
    tag: 'Membaca Newtonmeter → Massa',
    tagEn: 'From Newtonmeter Reading to Mass',
    problem: 'Sebuah batu kecil digantung pada newtonmeter di laboratorium sekolah (g = 10 N/kg). Skala newtonmeter menunjukkan 2,5 N. Berapakah massa batu dalam kg dan gram?',
    problemEn: 'A small stone hangs from a newtonmeter in the school lab (g = 10 N/kg), giving a reading of 2.5 N. Find the stone’s mass in kilograms and grams!',
    steps: [
      '<strong>Langkah 1 — Balikkan persamaan berat:</strong> Dari W = m × g, diperoleh m = W ÷ g.',
      '<strong>Langkah 2 — Substitusi nilai:</strong> m = 2,5 N ÷ 10 N/kg = 0,25 kg.',
      '<strong>Langkah 3 — Konversi ke gram (1 kg = 1.000 g):</strong> 0,25 × 1.000 = 250 g.',
      '<strong>Jawaban Akhir:</strong> Massa batu = <strong>0,25 kg</strong> (atau <strong>250 gram</strong>).'
    ],
    stepsEn: [
      '<strong>Step 1 — Rearrange the weight equation:</strong> From W = m × g, we get m = W ÷ g.',
      '<strong>Step 2 — Substitute values:</strong> m = 2.5 N ÷ 10 N/kg = 0.25 kg.',
      '<strong>Step 3 — Convert to grams (1 kg = 1,000 g):</strong> 0.25 × 1,000 = 250 g.',
      '<strong>Final Answer:</strong> Stone mass = <strong>0.25 kg</strong> (or <strong>250 g</strong>).'
    ]
  },
  {
    id: 'we2-4',
    num: 'Worked Example 2.4',
    numEn: 'Worked Example 2.4',
    tag: 'Menentukan Gravitasi Planet',
    tagEn: 'Finding Planetary Gravity (g)',
    problem: 'Robot penjelajah menguji sampel tanah bermassa 4 kg di permukaan Mars. Newtonmeter mencatat berat sampel tersebut adalah 14,8 N. Hitung kuat medan gravitasi (g) di Mars!',
    problemEn: 'A Mars rover tests a 4 kg rock sample on the Martian surface. Its forcemeter records a weight of 14.8 N. Calculate Mars’s gravitational field strength (g)!',
    steps: [
      '<strong>Langkah 1 — Tuliskan persamaan untuk g:</strong> W = m × g → g = W ÷ m.',
      '<strong>Langkah 2 — Masukkan data Mars:</strong> g<sub>Mars</sub> = 14,8 N ÷ 4 kg.',
      '<strong>Langkah 3 — Hitung pembagian:</strong> 14,8 ÷ 4 = 3,7.',
      '<strong>Jawaban Akhir:</strong> Kuat medan gravitasi Mars adalah <strong>3,7 N/kg</strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Rearrange for g:</strong> W = m × g → g = W ÷ m.',
      '<strong>Step 2 — Substitute Martian data:</strong> g<sub>Mars</sub> = 14.8 N ÷ 4 kg.',
      '<strong>Step 3 — Divide:</strong> 14.8 ÷ 4 = 3.7.',
      '<strong>Final Answer:</strong> Mars’s gravitational field strength is <strong>3.7 N/kg</strong>.'
    ]
  },
  {
    id: 'we2-5',
    num: 'Worked Example 2.5',
    numEn: 'Worked Example 2.5',
    tag: 'Gaya Resultan (Tarik Tambang)',
    tagEn: 'Resultant Force (Tug-of-War)',
    problem: 'Dalam lomba tarik tambang, Tim A menarik ke kiri dengan gaya 280 N dan Tim B menarik ke kanan dengan gaya 350 N. Tentukan besar gaya resultan, arahnya, serta jenis gaya yang bekerja!',
    problemEn: 'In a tug-of-war, Team A pulls left with 280 N while Team B pulls right with 350 N. Calculate the resultant force, its direction, and state whether the forces are balanced or unbalanced!',
    steps: [
      '<strong>Langkah 1 — Periksa arah gaya:</strong> Kedua gaya bekerja pada garis yang sama tetapi berlawanan arah (kiri vs kanan).',
      '<strong>Langkah 2 — Hitung selisihnya:</strong> Resultan = 350 N − 280 N = 70 N.',
      '<strong>Langkah 3 — Tentukan arah & status:</strong> Arah mengikuti gaya lebih besar (ke kanan). Karena resultan ≠ 0 N, gaya bersifat tak seimbang (<em>unbalanced</em>).',
      '<strong>Jawaban Akhir:</strong> Gaya resultan = <strong>70 N ke kanan</strong> (tak seimbang; tali bergerak makin cepat ke kanan).'
    ],
    stepsEn: [
      '<strong>Step 1 — Compare directions:</strong> Both forces act along the same line in opposite directions (left vs right).',
      '<strong>Step 2 — Subtract magnitudes:</strong> Resultant = 350 N − 280 N = 70 N.',
      '<strong>Step 3 — State direction & balance:</strong> Direction follows the stronger pull (right). Since resultant ≠ 0 N, the forces are <em>unbalanced</em>.',
      '<strong>Final Answer:</strong> Resultant force = <strong>70 N to the right</strong> (unbalanced; the rope accelerates rightward).'
    ]
  },
  {
    id: 'we2-6',
    num: 'Worked Example 2.6',
    numEn: 'Worked Example 2.6',
    tag: 'Analisis Gerak Penerjun Payung',
    tagEn: 'Skydiver Force Analysis',
    problem: 'Seorang penerjun memiliki berat 700 N. Tentukan gaya resultan dan keadaan geraknya ketika gaya hambatan udara bernilai: (a) 0 N, (b) 400 N, (c) 700 N, dan (d) 1.200 N (saat parasut baru mengembang)!',
    problemEn: 'A skydiver weighs 700 N. Determine the resultant force and describe the motion when upward air resistance is: (a) 0 N, (b) 400 N, (c) 700 N, and (d) 1,200 N (just after opening the chute)!',
    steps: [
      '<strong>Langkah 1 — Saat drag = 0 N dan 400 N:</strong> (a) Resultan = 700 N ke bawah (dipercepat cepat); (b) Resultan = 700 − 400 = 300 N ke bawah (masih dipercepat, laju pertambahannya mengecil).',
      '<strong>Langkah 2 — Saat drag = 700 N:</strong> Resultan = 700 − 700 = 0 N (<em>balanced</em>). Penerjun meluncur pada <strong>kecepatan konstan</strong> (<em>terminal velocity</em>).',
      '<strong>Langkah 3 — Saat drag = 1.200 N:</strong> Resultan = 1.200 − 700 = <strong>500 N ke atas</strong>. Karena resultan berlawanan arah gerak jatuh, penerjun <strong>melambat tajam</strong>.',
      '<strong>Kesimpulan Akhir:</strong> (a) 700 N ke bawah (dipercepat); (b) 300 N ke bawah (dipercepat); (c) 0 N (kecepatan konstan); (d) 500 N ke atas (diperlambat).'
    ],
    stepsEn: [
      '<strong>Step 1 — At drag = 0 N and 400 N:</strong> (a) Resultant = 700 N downward (rapid acceleration); (b) Resultant = 700 − 400 = 300 N downward (still accelerating, less steeply).',
      '<strong>Step 2 — At drag = 700 N:</strong> Resultant = 700 − 700 = 0 N (<em>balanced</em>). The skydiver falls at <strong>constant terminal velocity</strong>.',
      '<strong>Step 3 — At drag = 1,200 N:</strong> Resultant = 1,200 − 700 = <strong>500 N upward</strong>. Opposing downward motion causes rapid <strong>deceleration</strong>.',
      '<strong>Final Answer:</strong> (a) 700 N down (accelerating); (b) 300 N down (accelerating); (c) 0 N (steady speed); (d) 500 N up (slowing down).'
    ]
  }
];

function fmtDec(val, digits, en) {
  const s = val.toFixed(digits);
  return en ? s : s.replace('.', ',');
}

/* ==========================================================================
   WIDGETS & LABS INITIALIZATION
   ========================================================================== */
function initForceClassifier() {
  const grid = document.getElementById('forceClassifierGrid');
  const badge = document.getElementById('fcScoreBadge');
  if (!grid || !badge) return;
  const answers = {};

  function draw() {
    const en = isEn();
    const correctCount = Object.values(answers).filter(Boolean).length;
    badge.textContent = `${en ? 'Score' : 'Skor'}: ${correctCount} / ${FORCE_ITEMS.length}`;

    grid.innerHTML = FORCE_ITEMS.map((item) => {
      const hasAns = item.id in answers;
      const isOk = answers[item.id];
      const cls = hasAns ? (isOk ? 'clf-row ok' : 'clf-row bad') : 'clf-row';
      return `
        <div class="${cls}">
          <div class="clf-title">${en ? item.labelEn : item.label}</div>
          <div class="clf-btns">
            <button type="button" class="lab-chip" data-fclf="${item.id}" data-pick="true" ${hasAns ? 'disabled' : ''}>${en ? 'Contact Force' : 'Gaya Sentuh'}</button>
            <button type="button" class="lab-chip" data-fclf="${item.id}" data-pick="false" ${hasAns ? 'disabled' : ''}>${en ? 'Non-Contact Force' : 'Gaya Tak Sentuh'}</button>
          </div>
          ${hasAns ? `<div class="clf-feedback"><strong>${isOk ? (en ? '✓ Correct!' : '✓ Tepat!') : (en ? '✗ Not quite.' : '✗ Kurang tepat.')}</strong> ${en ? item.reasonEn : item.reason}</div>` : ''}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-fclf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = FORCE_ITEMS.find((x) => x.id === btn.dataset.fclf);
        const pick = btn.dataset.pick === 'true';
        answers[item.id] = pick === item.isContact;
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

function initForcemeter() {
  const svg = document.getElementById('forcemeterSvg');
  if (!svg) return;

  const planetG = {
    earth: { name: 'Bumi', nameEn: 'Earth', g: 10 },
    moon: { name: 'Bulan', nameEn: 'Moon', g: 1.6 },
    mars: { name: 'Mars', nameEn: 'Mars', g: 3.7 },
    jupiter: { name: 'Jupiter', nameEn: 'Jupiter', g: 24.8 }
  };

  let massKg = 0.5;
  let planet = 'earth';

  function draw() {
    const en = isEn();
    const p = planetG[planet];
    const pName = en ? p.nameEn : p.name;
    const weight = massKg * p.g;

    document.getElementById('fmMass').textContent = massKg < 1 ? `${Math.round(massKg * 1000)} g (${massKg} kg)` : '1 kg';
    document.getElementById('fmG').textContent = `${en ? p.g : p.g.toString().replace('.', ',')} N/kg`;
    document.getElementById('fmWeight').textContent = `${fmtDec(weight, 2, en)} N`;

    const insight = document.getElementById('fmInsight');
    insight.innerHTML = en
      ? `<strong>Newtonmeter Reading on ${pName}:</strong> The hanging mass remains <strong>${massKg} kg</strong>, yet the spring stretches according to local gravity so the pointer reads <strong>${fmtDec(weight, 2, true)} N</strong>.`
      : `<strong>Pembacaan Newtonmeter di ${pName}:</strong> Massa gantung tetap <strong>${massKg} kg</strong>, namun pegas meregang sesuai gaya tarik gravitasi sehingga jarum menunjuk <strong>${fmtDec(weight, 2, false)} N</strong>.`;

    const maxScaleN = 25;
    const clampedW = Math.min(maxScaleN, weight);
    const pointerY = 52 + (clampedW / maxScaleN) * 160;

    let ticks = '';
    for (let n = 0; n <= 25; n++) {
      const ty = 52 + (n / maxScaleN) * 160;
      const major = n % 5 === 0;
      ticks += `<line x1="126" y1="${ty}" x2="${major ? 142 : 135}" y2="${ty}" stroke="var(--ink-primary)" stroke-width="${major ? 1.6 : 0.9}" />`;
      if (major) {
        ticks += `<text x="148" y="${ty + 3.5}" fill="var(--ink-primary)" font-size="10" font-family="monospace" font-weight="700">${n} N</text>`;
      }
    }

    const coils = 8;
    let springPath = 'M 105 42';
    const span = Math.max(20, pointerY - 42);
    for (let i = 1; i <= coils; i++) {
      const sy = 42 + (i / (coils + 1)) * span;
      const sx = i % 2 === 1 ? 94 : 116;
      springPath += ` L ${sx} ${sy}`;
    }
    springPath += ` L 105 ${pointerY}`;

    const boxSize = 22 + massKg * 18;
    const boxY = pointerY + 26;

    svg.innerHTML = `
      <rect width="320" height="300" fill="var(--bg-primary)"/>
      <circle cx="105" cy="20" r="10" fill="none" stroke="var(--accent-gold)" stroke-width="3"/>
      <rect x="76" y="34" width="110" height="194" rx="10" fill="var(--bg-elevated)" stroke="var(--accent-gold)" stroke-width="2"/>
      ${ticks}
      <path d="${springPath}" fill="none" stroke="var(--ink-secondary)" stroke-width="2"/>
      <line x1="88" y1="${pointerY}" x2="128" y2="${pointerY}" stroke="var(--accent-crimson)" stroke-width="3"/>
      <polygon points="128,${pointerY} 120,${pointerY - 4} 120,${pointerY + 4}" fill="var(--accent-crimson)"/>
      <line x1="105" y1="${pointerY}" x2="105" y2="${boxY}" stroke="var(--ink-primary)" stroke-width="2.2"/>
      <rect x="${105 - boxSize / 2}" y="${boxY}" width="${boxSize}" height="${boxSize * 0.85}" rx="4" fill="var(--accent-gold)" stroke="var(--ink-primary)" stroke-width="1.5"/>
      <text x="105" y="${boxY + boxSize * 0.5}" fill="#FFFBF2" font-size="10" font-weight="700" font-family="monospace" text-anchor="middle">${massKg} kg</text>
      <line x1="230" y1="${boxY + 4}" x2="230" y2="${Math.min(280, boxY + 20 + weight * 2.2)}" stroke="var(--accent-crimson)" stroke-width="3"/>
      <polygon points="230,${Math.min(288, boxY + 28 + weight * 2.2)} 224,${Math.min(278, boxY + 18 + weight * 2.2)} 236,${Math.min(278, boxY + 18 + weight * 2.2)}" fill="var(--accent-crimson)"/>
      <text x="230" y="${boxY - 4}" fill="var(--accent-crimson)" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">W = ${weight.toFixed(1)} N</text>
    `;
  }

  document.querySelectorAll('[data-fm-mass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-fm-mass]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      massKg = parseFloat(btn.dataset.fmMass);
      draw();
    });
  });

  document.querySelectorAll('[data-fm-planet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-fm-planet]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      planet = btn.dataset.fmPlanet;
      draw();
    });
  });

  onLangChange(draw);
  draw();
}

function initPlanetWeightCalc() {
  const input = document.getElementById('pwMassInput');
  const grid = document.getElementById('pwGrid');
  const note = document.getElementById('pwMassNote');
  if (!input || !grid) return;

  const maxG = 24.8;

  function draw() {
    const en = isEn();
    const m = Math.max(0.1, parseFloat(input.value) || 0);
    if (note) {
      note.textContent = en
        ? `Mass stays ${m} kg on every world — only weight (W = m × g) changes.`
        : `Massa tetap ${m} kg di semua planet — yang berubah hanyalah berat (W = m × g).`;
    }

    grid.innerHTML = PLANETS_DATA.map((p) => {
      const w = m * p.g;
      const pct = Math.round((p.g / maxG) * 100);
      return `
        <div class="pw-row">
          <div class="pw-head">
            <span><strong>${en ? p.nameEn : p.name}</strong> <span style="font-family:var(--font-mono);font-size:0.76rem;color:var(--ink-muted)">(g = ${en ? p.g : p.g.toString().replace('.', ',')} N/kg)</span></span>
            <strong style="font-family:var(--font-mono);color:var(--accent-gold)">${fmtDec(w, 1, en)} N</strong>
          </div>
          <div class="pw-bar-track"><div class="pw-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
  }

  input.addEventListener('input', draw);
  onLangChange(draw);
  draw();
}

function initGravityFactors() {
  const massSlider = document.getElementById('gfMass');
  const distSlider = document.getElementById('gfDist');
  const svg = document.getElementById('gfSvg');
  const readout = document.getElementById('gfReadout');
  if (!massSlider || !distSlider || !svg || !readout) return;

  function draw() {
    const en = isEn();
    const massMult = parseFloat(massSlider.value);
    const distMult = parseFloat(distSlider.value);
    const relForce = massMult / (distMult * distMult);

    document.getElementById('gfMassVal').textContent = `${fmtDec(massMult, 1, en)}×`;
    document.getElementById('gfDistVal').textContent = `${fmtDec(distMult, 1, en)}×`;

    let qual = en ? 'Same as the baseline setting.' : 'Sama seperti kondisi awal.';
    if (relForce > 1.05) {
      qual = en
        ? 'The gravitational pull grows MUCH STRONGER due to greater mass and/or closer separation.'
        : 'Medan gravitasi menjadi JAUH LEBIH KUAT karena massa lebih besar dan/atau jarak lebih dekat.';
    } else if (relForce < 0.95) {
      qual = en
        ? 'The gravitational pull WEAKENS sharply as distance grows (inverse-square law!) or mass decreases.'
        : 'Medan gravitasi MELEMAH karena jarak makin jauh (gaya berkurang kuadrat jarak!) atau massa lebih kecil.';
    }

    readout.innerHTML = en
      ? `<strong>Relative force: ${fmtDec(relForce, 2, true)}× baseline</strong> — ${qual} <span style="color:var(--ink-muted)">(Bonus fact: gravity obeys the inverse-square law 1/d²).</span>`
      : `<strong>Gaya relatif: ${fmtDec(relForce, 2, false)}× dibanding awal</strong> — ${qual} <span style="color:var(--ink-muted)">(Fakta bonus: gravitasi mengikuti hukum kuadrat terbalik 1/d²).</span>`;

    const planetR = 24 + massMult * 12;
    const planetX = 95;
    const cy = 92;
    const gap = 80 + (distMult - 1) * 75;
    const moonX = Math.min(425, planetX + planetR + gap);
    const arrowLen = Math.min(72, Math.max(14, relForce * 28));

    svg.innerHTML = `
      <rect width="460" height="184" fill="#0D1B2A"/>
      <line x1="${planetX}" y1="${cy + 58}" x2="${moonX}" y2="${cy + 58}" stroke="rgba(212,174,102,0.55)" stroke-dasharray="4 3" stroke-width="1.2"/>
      <text x="${(planetX + moonX) / 2}" y="${cy + 74}" fill="#D4AE66" font-size="10" font-family="monospace" text-anchor="middle">${en ? 'Distance' : 'Jarak'} = ${distMult.toFixed(1)}× d₀</text>
      <circle cx="${planetX}" cy="${cy}" r="${planetR}" fill="#2C5D8A" stroke="#FAF8F4" stroke-width="1.6"/>
      <text x="${planetX}" y="${cy + 4}" fill="#FAF8F4" font-size="10" font-family="monospace" text-anchor="middle">${massMult.toFixed(1)}× M</text>
      <circle cx="${moonX}" cy="${cy}" r="14" fill="#CBD4E1" stroke="#FAF8F4" stroke-width="1.4"/>
      <line x1="${planetX + planetR + 6}" y1="${cy - 8}" x2="${planetX + planetR + 6 + arrowLen}" y2="${cy - 8}" stroke="#D4AE66" stroke-width="2.8"/>
      <polygon points="${planetX + planetR + 12 + arrowLen},${cy - 8} ${planetX + planetR + 4 + arrowLen},${cy - 13} ${planetX + planetR + 4 + arrowLen},${cy - 3}" fill="#D4AE66"/>
      <line x1="${moonX - 20}" y1="${cy + 8}" x2="${moonX - 20 - arrowLen}" y2="${cy + 8}" stroke="#5EEAD4" stroke-width="2.8"/>
      <polygon points="${moonX - 26 - arrowLen},${cy + 8} ${moonX - 18 - arrowLen},${cy + 3} ${moonX - 18 - arrowLen},${cy + 13}" fill="#5EEAD4"/>
    `;
  }

  massSlider.addEventListener('input', draw);
  distSlider.addEventListener('input', draw);
  onLangChange(draw);
  draw();
}

function initSkydiverStages() {
  const btns = document.getElementById('sdStages');
  const svg = document.getElementById('sdSvg');
  const detail = document.getElementById('sdDetail');
  if (!btns || !svg || !detail) return;

  let activeStage = 1;

  function draw() {
    const en = isEn();
    btns.innerHTML = SKYDIVER_STAGES.map(
      (s) => `<button type="button" class="lab-chip ${s.id === activeStage ? 'active' : ''}" data-sd="${s.id}">${en ? s.tabEn : s.tab}</button>`
    ).join('');

    const st = SKYDIVER_STAGES.find((x) => x.id === activeStage);
    const resultant = Math.abs(st.weight - st.drag);
    const dir = st.weight > st.drag
      ? (en ? 'Downward' : 'ke Bawah')
      : st.drag > st.weight
      ? (en ? 'Upward' : 'ke Atas')
      : (en ? 'Balanced (0 N)' : 'Seimbang (0 N)');

    detail.innerHTML = `
      <span class="mono-tag">${en ? 'STAGE' : 'TAHAP'} ${st.id} / 5</span>
      <h4 style="font-size:1.38rem;margin:8px 0 4px">${en ? st.titleEn : st.title}</h4>
      <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-gold);margin-bottom:10px">${en ? st.speedEn : st.speed}</div>
      <p style="font-size:0.89rem;color:var(--ink-secondary);margin-bottom:12px">${en ? st.explainEn : st.explain}</p>
      <div class="lab-readouts">
        <div class="readout-box"><span>${en ? 'Weight (Down)' : 'Berat (Ke Bawah)'}</span><strong style="color:var(--accent-crimson)">${st.weight} N</strong></div>
        <div class="readout-box"><span>${en ? 'Air Resistance' : 'Hambatan Udara'}</span><strong style="color:var(--accent-emerald)">${st.drag} N</strong></div>
        <div class="readout-box"><span>${en ? 'Resultant' : 'Resultan'}</span><strong>${resultant} N (${dir})</strong></div>
      </div>
    `;

    const downLen = (st.weight / 700) * 44;
    const upLen = (st.drag / 700) * 44;
    const bodyY = 126;

    svg.innerHTML = `
      <rect width="340" height="260" fill="#EAF2F8"/>
      <ellipse cx="70" cy="215" rx="52" ry="16" fill="#FFFFFF" opacity="0.85"/>
      <ellipse cx="265" cy="60" rx="58" ry="18" fill="#FFFFFF" opacity="0.75"/>
      ${
        st.hasChute
          ? `<path d="M 110 74 Q 170 20 230 74 Z" fill="#B38636" stroke="#0F1F3A" stroke-width="1.8"/>
             <line x1="115" y1="74" x2="162" y2="${bodyY - 6}" stroke="#0F1F3A" stroke-width="1.2"/>
             <line x1="225" y1="74" x2="178" y2="${bodyY - 6}" stroke="#0F1F3A" stroke-width="1.2"/>
             <line x1="170" y1="74" x2="170" y2="${bodyY - 6}" stroke="#0F1F3A" stroke-width="1.2"/>`
          : ''
      }
      <circle cx="170" cy="${bodyY - 12}" r="8" fill="#0F1F3A"/>
      <rect x="160" y="${bodyY - 3}" width="20" height="22" rx="6" fill="#0F1F3A"/>
      <line x1="160" y1="${bodyY + 2}" x2="144" y2="${bodyY - 6}" stroke="#0F1F3A" stroke-width="4" stroke-linecap="round"/>
      <line x1="180" y1="${bodyY + 2}" x2="196" y2="${bodyY - 6}" stroke="#0F1F3A" stroke-width="4" stroke-linecap="round"/>
      ${
        upLen > 0
          ? `<line x1="216" y1="${bodyY + 4}" x2="216" y2="${bodyY + 4 - upLen}" stroke="#215B4C" stroke-width="3.5"/>
             <polygon points="216,${bodyY - 4 - upLen} 210,${bodyY + 6 - upLen} 222,${bodyY + 6 - upLen}" fill="#215B4C"/>
             <text x="228" y="${bodyY - upLen / 2}" fill="#215B4C" font-size="10.5" font-weight="700" font-family="monospace">Drag ${st.drag} N</text>`
          : ''
      }
      <line x1="124" y1="${bodyY + 4}" x2="124" y2="${bodyY + 4 + downLen}" stroke="#9A3F32" stroke-width="3.5"/>
      <polygon points="124,${bodyY + 12 + downLen} 118,${bodyY + 2 + downLen} 130,${bodyY + 2 + downLen}" fill="#9A3F32"/>
      <text x="114" y="${bodyY + 12 + downLen / 2}" fill="#9A3F32" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="end">${en ? 'Weight' : 'Berat'} ${st.weight} N</text>
    `;

    btns.querySelectorAll('[data-sd]').forEach((b) => {
      b.addEventListener('click', () => {
        activeStage = parseInt(b.dataset.sd, 10);
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

function initResultantBuilder() {
  const leftSlider = document.getElementById('rbLeft');
  const rightSlider = document.getElementById('rbRight');
  const svg = document.getElementById('rbSvg');
  if (!leftSlider || !rightSlider || !svg) return;

  function draw() {
    const en = isEn();
    const left = parseInt(leftSlider.value, 10);
    const right = parseInt(rightSlider.value, 10);
    const diff = right - left;
    const absR = Math.abs(diff);

    document.getElementById('rbLeftVal').textContent = `${left} N`;
    document.getElementById('rbRightVal').textContent = `${right} N`;

    const resEl = document.getElementById('rbResultant');
    const stEl = document.getElementById('rbStatus');
    const insight = document.getElementById('rbInsight');

    if (absR === 0) {
      resEl.textContent = '0 N';
      stEl.textContent = en ? 'Balanced' : 'Seimbang (Balanced)';
      stEl.style.color = 'var(--accent-emerald)';
      insight.innerHTML = en
        ? '<strong>Balanced Forces (0 N):</strong> A stationary object <strong>stays at rest</strong>, while a moving object keeps travelling in a straight line at <strong>constant velocity</strong>.'
        : '<strong>Gaya Seimbang (0 N):</strong> Benda yang diam akan <strong>tetap diam</strong>, sedangkan benda yang sudah bergerak akan terus melaju dengan <strong>kecepatan konstan</strong>.';
    } else {
      const dir = diff > 0 ? (en ? 'to the Right' : 'ke Kanan') : (en ? 'to the Left' : 'ke Kiri');
      resEl.textContent = `${absR} N ${dir}`;
      stEl.textContent = en ? 'Unbalanced' : 'Tak Seimbang';
      stEl.style.color = 'var(--accent-crimson)';
      insight.innerHTML = en
        ? `<strong>Unbalanced Forces (${absR} N ${dir}):</strong> The object accelerates (changes speed or direction) toward the larger force (${dir}).`
        : `<strong>Gaya Tak Seimbang (${absR} N ${dir}):</strong> Terjadi percepatan (perubahan kecepatan atau arah gerak) menuju arah gaya yang lebih besar (${dir}).`;
    }

    const maxScale = Math.max(1000, left, right);
    const lLen = left > 0 ? Math.max(18, (left / maxScale) * 115) : 0;
    const rLen = right > 0 ? Math.max(18, (right / maxScale) * 115) : 0;
    const cx = 230, cy = 98;

    const resCaption = absR === 0
      ? (en ? 'RESULTANT = 0 N (BALANCED)' : 'RESULTAN = 0 N (BALANCED)')
      : en
      ? `RESULTANT = ${absR} N ${diff > 0 ? '→ TO RIGHT' : '← TO LEFT'}`
      : `RESULTAN = ${absR} N ${diff > 0 ? '→ KE KANAN' : '← KE KIRI'}`;

    svg.innerHTML = `
      <rect width="460" height="190" fill="var(--bg-primary)"/>
      <rect x="20" y="128" width="420" height="14" rx="4" fill="var(--bg-tinted)" stroke="var(--ink-primary)" stroke-width="1.3"/>
      <rect x="${cx - 38}" y="68" width="76" height="60" rx="6" fill="#1E293B" stroke="var(--accent-gold)" stroke-width="2"/>
      <text x="${cx}" y="102" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">${en ? 'OBJECT' : 'BENDA'}</text>
      ${
        lLen > 0
          ? `<line x1="${cx - 38}" y1="${cy}" x2="${cx - 38 - lLen}" y2="${cy}" stroke="var(--accent-crimson)" stroke-width="4"/>
             <polygon points="${cx - 46 - lLen},${cy} ${cx - 36 - lLen},${cy - 6} ${cx - 36 - lLen},${cy + 6}" fill="var(--accent-crimson)"/>
             <text x="${cx - 42 - lLen / 2}" y="${cy - 12}" fill="var(--accent-crimson)" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">${left} N</text>`
          : ''
      }
      ${
        rLen > 0
          ? `<line x1="${cx + 38}" y1="${cy}" x2="${cx + 38 + rLen}" y2="${cy}" stroke="var(--accent-emerald)" stroke-width="4"/>
             <polygon points="${cx + 46 + rLen},${cy} ${cx + 36 + rLen},${cy - 6} ${cx + 36 + rLen},${cy + 6}" fill="var(--accent-emerald)"/>
             <text x="${cx + 42 + rLen / 2}" y="${cy - 12}" fill="var(--accent-emerald)" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">${right} N</text>`
          : ''
      }
      <text x="${cx}" y="170" fill="var(--ink-primary)" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">${resCaption}</text>
    `;
  }

  leftSlider.addEventListener('input', draw);
  rightSlider.addEventListener('input', draw);

  document.querySelectorAll('[data-rb-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rb-preset]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const [l, r] = btn.dataset.rbPreset.split(',').map((n) => parseInt(n, 10));
      leftSlider.max = Math.max(1000, l, r);
      rightSlider.max = Math.max(1000, l, r);
      leftSlider.value = l;
      rightSlider.value = r;
      draw();
    });
  });

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  let rerenderQuiz = () => {};
  let freeFallCleanup = () => {};
  const updateProgress = createChapterProgress({
    unitId: 'gravity',
    inlineChecks: INLINE_CHECKS,
    finalSectionId: 'sec-2-8'
  });

  const mountVideos = () => renderVideoSalon('gravity', document.getElementById('ch2VideoSalonMount'));
  const mountFreeFall = () => {
    freeFallCleanup();
    freeFallCleanup = mountLab('gravity', document.getElementById('mountFreeFallLab'));
  };
  const mountMissions = () => mountLabMissions('gravity', document.getElementById('ch2MissionsMount'), { onChange: updateProgress });

  initSharedChrome({
    onProgressReset: () => {
      renderObjectives('gravity', updateProgress);
      initInlineChecks(INLINE_CHECKS, updateProgress);
      mountMissions();
      rerenderQuiz();
      updateProgress();
    },
    onLangSwitch: () => {
      renderObjectives('gravity', updateProgress);
      mountFreeFall();
      mountMissions();
      mountVideos();
      updateProgress();
    }
  });

  initFontControls();
  initScrollSpy();
  renderObjectives('gravity', updateProgress);
  initForceClassifier();
  initForcemeter();
  initPlanetWeightCalc();
  initGravityFactors();
  mountFreeFall();
  mountMissions();
  initSkydiverStages();
  initResultantBuilder();
  initInlineChecks(INLINE_CHECKS, updateProgress);
  initWorkedExamples(WORKED_EXAMPLES);
  mountVideos();
  rerenderQuiz = initChapterQuiz('gravity', updateProgress);
  updateProgress();
});
