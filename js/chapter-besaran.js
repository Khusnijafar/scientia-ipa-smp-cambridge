import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import {
  initSharedChrome,
  store,
  saveStore,
  updateHeaderMastery,
  isEn,
  getLocalizedUnit,
  getLocalizedQuiz,
  renderVideoSalon
} from './shared.js';

const unit1 = CURRICULUM_UNITS.find((u) => u.id === 'measurement');
const ch1Questions = TIERED_QUIZZES.filter((q) => q.unitId === 'measurement');

/* ==========================================================================
   DATA: DEEP CHAPTER 01 INTERACTIVE MODULES
   ========================================================================== */
const CLASSIFIER_ITEMS = [
  { id: 'c1', label: 'Tinggi menara bendera sekolah', isPhysical: true, reason: 'Dapat diukur dengan meteran dan dinyatakan dalam meter (m).' },
  { id: 'c2', label: 'Keindahan lukisan di museum', isPhysical: false, reason: 'Subjektif — tidak ada alat ukur atau satuan baku fisika.' },
  { id: 'c3', label: 'Suhu es batu yang sedang mencair', isPhysical: true, reason: 'Dapat diukur dengan termometer dalam kelvin (K) atau °C.' },
  { id: 'c4', label: 'Tingkat kemerduan suara penyanyi', isPhysical: false, reason: 'Penilaian selera manusia (berbeda dengan frekuensi Hz atau kenyaringan dB).' },
  { id: 'c5', label: 'Kuat arus yang mengalir pada lampu LED', isPhysical: true, reason: 'Dapat diukur objektif dengan Ammeter dalam ampere (A).' },
  { id: 'c6', label: 'Rasa pedas pada semangkuk bakso', isPhysical: false, reason: 'Persepsi indra subjektif (bukan besaran fisika baku).' }
];

const BASE_QUANTITIES_DEEP = [
  {
    id: 'length',
    symbol: 'm',
    shortName: 'Panjang',
    name: 'Panjang (Length)',
    qtySym: 'l, s, d',
    siUnit: 'meter (m)',
    instrument: 'Mistar, Jangka Sorong, Mikrometer Sekrup',
    modernDef: 'Jarak yang ditempuh cahaya di ruang hampa selama tepat 1 / 299.792.458 detik.',
    scaleRange: 'Atom (~10⁻¹⁰ m) hingga jarak Bumi–Matahari (~1,5 × 10¹¹ m)',
    desc: 'Mengukur jarak antara dua titik dalam ruang. Dalam Fisika SMP, panjang menjadi dasar dari lebar, tinggi, jari-jari, keliling, luas (m²), dan volume (m³).',
    cambridgeNote: 'Selalu ubah satuan cm atau mm ke meter (m) terlebih dahulu sebelum memasukkannya ke dalam rumus fisika SI!'
  },
  {
    id: 'mass',
    symbol: 'kg',
    shortName: 'Massa',
    name: 'Massa (Mass)',
    qtySym: 'm',
    siUnit: 'kilogram (kg)',
    instrument: 'Neraca Ohaus, Neraca Lengan, Neraca Digital',
    modernDef: 'Didefinisikan sejak 2019 melalui Konstanta Planck (h) menggunakan timbangan elektromagnetik Kibble Balance.',
    scaleRange: 'Elektron (~9×10⁻³¹ kg) hingga massa Bumi (~6×10²⁴ kg)',
    desc: 'Menyatakan banyaknya materi penyusun suatu benda. Massa bersifat tetap di seluruh alam semesta — tidak berubah meski kamu pergi ke Bulan atau Mars.',
    cambridgeNote: 'Perhatian khusus: kilogram adalah satu-satunya satuan pokok SI yang sudah memakai awalan “kilo”. Jangan pilih gram (g) sebagai satuan SI dasar!'
  },
  {
    id: 'time',
    symbol: 's',
    shortName: 'Waktu',
    name: 'Waktu (Time)',
    qtySym: 't',
    siUnit: 'sekon / detik (s)',
    instrument: 'Stopwatch digital, Ticker timer, Jam Atom',
    modernDef: 'Durasi tepat 9.192.631.770 periode radiasi getaran atom Sesium-133.',
    scaleRange: 'Kedipan mata (~0,3 s) hingga usia alam semesta (~4,3×10¹⁷ s)',
    desc: 'Mengukur selang terjadinya dua peristiwa. Sangat penting untuk menentukan kelajuan (m/s), frekuensi gelombang (Hz), dan daya (W).',
    cambridgeNote: 'Saat mengukur periode bandul yang cepat, ukur waktu 10 ayunan penuh lalu bagi 10 untuk memperkecil kesalahan reaksi tangan.'
  },
  {
    id: 'temp',
    symbol: 'K',
    shortName: 'Suhu',
    name: 'Suhu (Temperature)',
    qtySym: 'T',
    siUnit: 'kelvin (K)',
    instrument: 'Termometer Raksa/Alkohol, Termometer Digital/Inframerah',
    modernDef: 'Ditetapkan melalui Konstanta Boltzmann (k_B) yang mengaitkan suhu dengan energi kinetik rata-rata partikel.',
    scaleRange: 'Nol mutlak (0 K = −273 °C) hingga permukaan Matahari (~5.800 K)',
    desc: 'Menyatakan derajat panas atau dinginnya benda (tingkat energi gerak acak partikelnya). Skala SI Kelvin dimulai dari nol mutlak (0 K), titik di mana gerak termal partikel berhenti.',
    cambridgeNote: 'Tulis “300 K”, BUKAN “300 °K”. Konversi cepat kelas VII: T(K) = t(°C) + 273.'
  },
  {
    id: 'current',
    symbol: 'A',
    shortName: 'Arus Listrik',
    name: 'Kuat Arus Listrik (Electric Current)',
    qtySym: 'I',
    siUnit: 'ampere (A)',
    instrument: 'Ammeter / Amperemeter (dipasang seri)',
    modernDef: 'Aliran muatan elementer elektron per detik — 1 A setara sekitar 6,24 × 10¹⁸ elektron melewati satu titik tiap detik!',
    scaleRange: 'Sinyal saraf otak (~10⁻⁹ A) hingga petir (~30.000 A)',
    desc: 'Mengukur seberapa deras elektron mengalir melalui penghantar dalam rangkaian listrik tertutup. Akan kita dalami dengan simulasi elektron pada Bab 05.',
    cambridgeNote: 'Nama satuan ditulis huruf kecil “ampere”, namun simbolnya huruf kapital “A” (menghormati ilmuwan André-Marie Ampère).'
  },
  {
    id: 'light',
    symbol: 'cd',
    shortName: 'Cahaya',
    name: 'Intensitas Cahaya (Luminous Intensity)',
    qtySym: 'Iᵥ',
    siUnit: 'candela (cd)',
    instrument: 'Fotometer / Luxmeter',
    modernDef: 'Pancaran sumber cahaya monokromatik berfrekuensi 540 × 10¹² Hz (cahaya hijau-kuning paling peka bagi mata manusia).',
    scaleRange: '1 lilin standar (~1 cd) hingga mercusuar (~10⁶ cd)',
    desc: 'Menyatakan tingkat kecerahan sumber cahaya yang memancar ke arah tertentu sebagaimana dirasakan oleh mata manusia. Kata “candela” berasal dari bahasa Latin untuk lilin (candle).',
    cambridgeNote: 'Sering keluar pada soal klasifikasi 7 Besaran Pokok — ingat simbolnya “cd” (huruf kecil semua).'
  },
  {
    id: 'mole',
    symbol: 'mol',
    shortName: 'Jumlah Zat',
    name: 'Jumlah Zat (Amount of Substance)',
    qtySym: 'n',
    siUnit: 'mole (mol)',
    instrument: 'Ditentukan secara tak langsung dari pengukuran massa & massa molar',
    modernDef: 'Tepat mengandung 6,02214076 × 10²³ partikel penyusun (Bilangan Avogadro).',
    scaleRange: '18 gram air (1 sendok makan penuh) mengandung tepat 1 mol molekul H₂O',
    desc: 'Menghitung banyaknya partikel renik (atom, molekul, atau ion) dalam suatu sampel zat. Sama seperti “1 lusin = 12 buah”, dalam sains “1 mol = 6,02 × 10²³ partikel”.',
    cambridgeNote: 'Menjadi jembatan utama antara Fisika dan Kimia pada jenjang IGCSE/SMA kelak.'
  }
];

const DERIVED_SYNTH = [
  {
    id: 'area',
    name: 'Luas (Area)',
    formula: 'A = panjang × lebar',
    blocks: [{ t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }],
    result: 'm² (meter persegi)',
    baseBreakdown: 'm²',
    example: 'Meja berukuran 1,5 m × 0,8 m memiliki luas A = 1,2 m². Ingat: 1 m² = 10.000 cm²!'
  },
  {
    id: 'volume',
    name: 'Volume (Volume)',
    formula: 'V = panjang × lebar × tinggi',
    blocks: [{ t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }],
    result: 'm³ (meter kubik)',
    baseBreakdown: 'm³',
    example: 'Bak kubus bersisi 0,5 m bervolume V = 0,125 m³ = 125 liter = 125.000 cm³.'
  },
  {
    id: 'speed',
    name: 'Kelajuan (Speed)',
    formula: 'v = jarak / waktu',
    blocks: [{ t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu (s)' }],
    result: 'm/s',
    baseBreakdown: 'm / s',
    example: 'Pelari menempuh 100 m dalam 10 s memiliki kelajuan rata-rata 10 m/s (= 36 km/jam).'
  },
  {
    id: 'accel',
    name: 'Percepatan (Acceleration)',
    formula: 'a = perubahan kelajuan / waktu',
    blocks: [{ t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu (s)' }, { op: '÷' }, { t: 'Waktu (s)' }],
    result: 'm/s²',
    baseBreakdown: 'm / s²',
    example: 'Benda jatuh bebas di Bumi bertambah cepat sekitar 9,8 m/s setiap detiknya (g ≈ 9,8 m/s²).'
  },
  {
    id: 'density',
    name: 'Massa Jenis (Density)',
    formula: 'ρ = massa / volume',
    blocks: [{ t: 'Massa (kg)' }, { op: '÷' }, { t: 'Volume (m³)' }],
    result: 'kg/m³',
    baseBreakdown: 'kg / m³',
    example: 'Air murni memiliki massa jenis 1.000 kg/m³ (= 1 g/cm³); besi 7.870 kg/m³ sehingga tenggelam di air.'
  },
  {
    id: 'force',
    name: 'Gaya & Berat (Force)',
    formula: 'F = massa × percepatan',
    blocks: [{ t: 'Massa (kg)' }, { op: '×' }, { t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu² (s²)' }],
    result: 'N (newton)',
    baseBreakdown: 'kg · m / s²',
    example: 'Apel bermassa 0,1 kg (100 gram) ditarik gravitasi Bumi dengan gaya berat W = 0,1 × 10 = 1 N.'
  },
  {
    id: 'energy',
    name: 'Energi / Usaha (Energy)',
    formula: 'E = Gaya × Jarak',
    blocks: [{ t: 'Massa (kg)' }, { op: '×' }, { t: 'Panjang² (m²)' }, { op: '÷' }, { t: 'Waktu² (s²)' }],
    result: 'J (joule)',
    baseBreakdown: 'kg · m² / s²',
    example: 'Mengangkat apel 1 N setinggi 1 meter memindahkan tepat 1 Joule energi ke simpanan gravitasi.'
  },
  {
    id: 'pressure',
    name: 'Tekanan (Pressure)',
    formula: 'p = Gaya / Luas',
    blocks: [{ t: 'Gaya (kg·m/s²)' }, { op: '÷' }, { t: 'Luas (m²)' }],
    result: 'Pa (pascal)',
    baseBreakdown: 'kg / (m · s²)',
    example: 'Ujung paku dibuat lancip (luas A sangat kecil) agar gaya dorong kecil menghasilkan tekanan Pa sangat besar!'
  }
];

const METRIC_LADDER = [
  { sym: 'G', name: 'Giga', pow: '10⁹', dec: '1.000.000.000', scale: '1,4 Gm ≈ Diameter Matahari; 2,4 GHz = frekuensi Wi-Fi', tip: '1 Gm = 1 miliar meter' },
  { sym: 'M', name: 'Mega', pow: '10⁶', dec: '1.000.000', scale: '12,7 Mm ≈ Diameter Planet Bumi; 1 MJ = energi 1 porsi makan siang', tip: '1 Mm = 1 juta meter' },
  { sym: 'k', name: 'kilo', pow: '10³', dec: '1.000', scale: '8,85 km = Tinggi Gunung Everest; 1 kg = massa 1 liter air', tip: 'Turun ke satuan dasar: × 1.000' },
  { sym: 'h', name: 'hekto', pow: '10²', dec: '100', scale: '1 hm = 100 m (panjang lapangan sepak bola standar)', tip: 'Turun ke satuan dasar: × 100' },
  { sym: 'da', name: 'deka', pow: '10¹', dec: '10', scale: '1 dam = 10 m (tinggi bangunan 3 lantai)', tip: 'Turun ke satuan dasar: × 10' },
  { sym: '—', name: 'Satuan Dasar (m, g, s, A)', pow: '10⁰', dec: '1', scale: '1,6 m ≈ tinggi manusia dewasa; 1 m ≈ panjang gitar akustik', tip: 'Titik acuan utama (pangkat nol)', isBase: true },
  { sym: 'd', name: 'desi', pow: '10⁻¹', dec: '0,1', scale: '1 dm = 10 cm (lebar telapak tangan); 1 dm³ = tepat 1 liter!', tip: 'Naik ke satuan dasar: ÷ 10' },
  { sym: 'c', name: 'senti', pow: '10⁻²', dec: '0,01', scale: '1 cm ≈ lebar kuku jari telunjuk', tip: 'Naik ke satuan dasar: ÷ 100' },
  { sym: 'm', name: 'mili', pow: '10⁻³', dec: '0,001', scale: '1 mm ≈ tebal uang koin logam atau ujung pensil', tip: 'Naik ke satuan dasar: ÷ 1.000' },
  { sym: 'μ', name: 'mikro', pow: '10⁻⁶', dec: '0,000001', scale: '7 μm ≈ diameter sel darah merah manusia; 50 μm = tebal rambut', tip: '1 m = 1.000.000 μm' },
  { sym: 'n', name: 'nano', pow: '10⁻⁹', dec: '0,000000001', scale: '2,5 nm = lebar untai DNA; 100 nm ≈ ukuran virus', tip: '1 m = 1 miliar nanometer!' }
];

const INLINE_CHECKS = {
  'ch1-q1': {
    sectionId: 'sec-1-3',
    badge: 'CEK PEMAHAMAN §1.3',
    question: 'Di antara 4 pilihan berikut, manakah yang BUKAN termasuk 7 Besaran Pokok Sistem Internasional (SI)?',
    options: ['Suhu (kelvin)', 'Kuat Arus Listrik (ampere)', 'Berat Benda (newton)', 'Jumlah Zat (mole)'],
    answer: 2,
    explanation: 'Tepat! Berat (newton) adalah Besaran Turunan (W = m × g = kg·m/s²), sedangkan Massa (kg), Suhu (K), Kuat Arus (A), dan Jumlah Zat (mol) adalah Besaran Pokok.'
  },
  'ch1-q2': {
    sectionId: 'sec-1-4',
    badge: 'CEK PEMAHAMAN §1.4',
    question: 'Tekanan didefinisikan sebagai Gaya dibagi Luas (p = F / A). Jika Gaya bersatuan N = kg·m/s² dan Luas bersatuan m², maka uraian satuan SI dasar Tekanan adalah...',
    options: ['kg · m / s²', 'kg / (m · s²)', 'kg · m³ / s²', 'kg / s'],
    answer: 1,
    explanation: 'Benar! (kg · m / s²) ÷ m² = kg / (m · s²), yang diberi nama khusus pascal (Pa).'
  },
  'ch1-q3': {
    sectionId: 'sec-1-6',
    badge: 'CEK PEMAHAMAN §1.6',
    question: 'Kamu ingin mengukur diameter seutas kawat tembaga tipis (~0,85 mm) dengan sangat teliti. Alat ukur manakah yang paling tepat dipilih?',
    options: ['Mistar kayu (ketelitian 1 mm)', 'Meteran gulung (ketelitian 1 mm)', 'Mikrometer sekrup (ketelitian 0,01 mm)', 'Gelas ukur 100 mL'],
    answer: 2,
    explanation: 'Sempurna! Karena diameter kawat < 1 mm, mistar biasa tidak bisa membacanya dengan akurat. Mikrometer sekrup (ketelitian 0,01 mm) adalah pilihan ideal.'
  }
};

const WORKED_EXAMPLES = [
  {
    id: 'we1',
    num: 'Worked Example 1.1',
    tag: 'Besaran Turunan & Analisis Satuan',
    problem: 'Sebuah lampu belajar memiliki Daya (Power) sebesar 12 Watt. Diketahui Daya = Energi ÷ Waktu, dan 1 Joule = kg·m²/s². Uraikan satuan 1 Watt ke dalam satuan Besaran Pokok SI!',
    steps: [
      '<strong>Langkah 1 — Tuliskan hubungan rumus:</strong> Daya (P) = Energi (E) / Waktu (t), sehingga 1 Watt = 1 Joule / 1 sekon.',
      '<strong>Langkah 2 — Substitusikan satuan pokok Energi:</strong> 1 Joule = kg · m² / s².',
      '<strong>Langkah 3 — Bagi dengan Waktu (s):</strong> (kg · m² / s²) ÷ s = kg · m² / s³.',
      '<strong>Kesimpulan Akhir:</strong> Satuan pokok SI dari 1 Watt adalah <strong>kg · m² / s³</strong> (tersusun atas Besaran Pokok Massa, Panjang, dan Waktu).'
    ]
  },
  {
    id: 'we2',
    num: 'Worked Example 1.2',
    tag: 'Konversi Kelajuan SI',
    problem: 'Kereta Whoosh melaju dengan kelajuan 144 km/jam saat melintasi jembatan. Nyatakan kelajuan tersebut dalam satuan SI (m/s)!',
    steps: [
      '<strong>Langkah 1 — Ubah satuan pembilang (km → m):</strong> 144 km = 144 × 1.000 m = 144.000 m.',
      '<strong>Langkah 2 — Ubah satuan penyebut (jam → s):</strong> 1 jam = 60 menit × 60 detik = 3.600 s.',
      '<strong>Langkah 3 — Bagi keduanya:</strong> v = 144.000 m / 3.600 s = 40 m/s (cara cepat: 144 ÷ 3,6 = 40).',
      '<strong>Jawaban Akhir:</strong> 144 km/jam = <strong>40 m/s</strong>.'
    ]
  },
  {
    id: 'we3',
    num: 'Worked Example 1.3',
    tag: 'Jebakan Konversi Volume 3D',
    problem: 'Sebuah kotak kaca berbentuk kubus memiliki rusuk 40 cm. Hitung volumenya dalam satuan SI (m³) dan dalam liter!',
    steps: [
      '<strong>Langkah 1 — Strategi anti-jebakan (ubah panjang ke meter dulu):</strong> s = 40 cm = 40 ÷ 100 = 0,4 m.',
      '<strong>Langkah 2 — Hitung volume SI (m³):</strong> V = s × s × s = 0,4 m × 0,4 m × 0,4 m = 0,064 m³.',
      '<strong>Langkah 3 — Ubah ke liter (1 m³ = 1.000 liter):</strong> 0,064 × 1.000 = 64 liter.',
      '<strong>Jawaban Akhir:</strong> Volume kotak kaca adalah <strong>0,064 m³</strong> atau <strong>64 liter</strong> (64.000 cm³).'
    ]
  },
  {
    id: 'we4',
    num: 'Worked Example 1.4',
    tag: 'Massa Jenis (g/cm³ → kg/m³)',
    problem: 'Sebuah balok aluminium bermassa 540 gram memiliki volume 200 cm³. Hitung massa jenis aluminium dalam g/cm³, lalu nyatakan dalam satuan SI (kg/m³)!',
    steps: [
      '<strong>Langkah 1 — Hitung dalam g/cm³:</strong> ρ = m / V = 540 g / 200 cm³ = 2,7 g/cm³.',
      '<strong>Langkah 2 — Konversi ke SI (ingat: 1 g/cm³ = 1.000 kg/m³):</strong> 540 g = 0,54 kg dan 200 cm³ = 0,0002 m³.',
      '<strong>Langkah 3 — Hitung rasio SI:</strong> ρ = 0,54 kg / 0,0002 m³ = 2.700 kg/m³ (atau langsung 2,7 × 1.000).',
      '<strong>Jawaban Akhir:</strong> Massa jenis aluminium = <strong>2,7 g/cm³ = 2.700 kg/m³</strong>.'
    ]
  },
  {
    id: 'we5',
    num: 'Worked Example 1.5',
    tag: 'Membaca Jangka Sorong',
    problem: 'Pada pengukuran diameter kelereng menggunakan jangka sorong, angka 0 skala nonius berada tepat di antara 1,8 cm dan 1,9 cm pada skala utama, sedangkan garis skala nonius ke-7 berimpit lurus dengan garis skala utama. Berapakah diameter kelereng?',
    steps: [
      '<strong>Langkah 1 — Baca Skala Utama (SU):</strong> Ambil garis tepat di sebelah kiri angka 0 nonius → SU = <strong>1,8 cm</strong>.',
      '<strong>Langkah 2 — Baca Skala Nonius (SN):</strong> Garis ke-7 berimpit lurus → SN = 7 × 0,01 cm = <strong>0,07 cm</strong>.',
      '<strong>Langkah 3 — Jumlahkan SU + SN:</strong> 1,8 cm + 0,07 cm = 1,87 cm.',
      '<strong>Jawaban Akhir:</strong> Diameter kelereng = <strong>1,87 cm</strong> (atau 18,7 mm).'
    ]
  },
  {
    id: 'we6',
    num: 'Worked Example 1.6',
    tag: 'Mean, Anomalous Result & Zero Error',
    problem: 'Seorang siswa mengukur waktu 10 ayunan bandul 4 kali: 14,2 s; 14,4 s; 19,8 s; dan 14,3 s. Tentukan: (a) waktu rata-rata 10 ayunan, dan (b) periode 1 ayunan bandul!',
    steps: [
      '<strong>Langkah 1 — Deteksi data anomali:</strong> Angka <strong>19,8 s</strong> menyimpang terlalu jauh dari klaster 14,2–14,4 s, sehingga harus dikeluarkan (anomalous result).',
      '<strong>Langkah 2 — Hitung Mean dari 3 data valid:</strong> (14,2 + 14,4 + 14,3) ÷ 3 = 42,9 ÷ 3 = <strong>14,3 s</strong> (untuk 10 ayunan).',
      '<strong>Langkah 3 — Bagi 10 untuk periode 1 ayunan:</strong> T = 14,3 s ÷ 10 = 1,43 s.',
      '<strong>Jawaban Akhir:</strong> (a) Rata-rata 10 ayunan = <strong>14,3 s</strong>; (b) Periode 1 ayunan = <strong>1,43 s</strong>.'
    ]
  }
];

/* ==========================================================================
   RENDER FUNCTIONS
   ========================================================================== */
function initFontControls() {
  const article = document.getElementById('chapterArticle');
  const resetBtn = document.getElementById('fontResetBtn');

  function applyScale() {
    article.style.setProperty('--reading-scale', store.fontScale);
    resetBtn.textContent = `${Math.round(store.fontScale * 100)}%`;
  }

  document.getElementById('fontDownBtn').addEventListener('click', () => {
    store.fontScale = Math.max(0.9, Number((store.fontScale - 0.08).toFixed(2)));
    applyScale();
    saveStore();
  });

  document.getElementById('fontUpBtn').addEventListener('click', () => {
    store.fontScale = Math.min(1.24, Number((store.fontScale + 0.08).toFixed(2)));
    applyScale();
    saveStore();
  });

  resetBtn.addEventListener('click', () => {
    store.fontScale = 1;
    applyScale();
    saveStore();
  });

  applyScale();
}

function initScrollSpy() {
  const sections = [...document.querySelectorAll('.prose-section')];
  const links = [...document.querySelectorAll('#tocList .toc-link')];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => l.classList.toggle('active', l.dataset.sec === id));
        }
      });
    },
    { rootMargin: '-18% 0px -65% 0px' }
  );

  sections.forEach((s) => observer.observe(s));

  const pctEl = document.getElementById('tocReadPct');
  window.addEventListener(
    'scroll',
    () => {
      const top = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      pctEl.textContent = `${h > 0 ? Math.min(100, Math.round((top / h) * 100)) : 0}%`;
    },
    { passive: true }
  );
}

function updateChapterProgress() {
  const doneObj = unit1.objectives.filter((_, i) => store.checkedObjectives[`measurement-${i}`]).length;
  const correctQs = ch1Questions.filter((q) => store.quizAnswers[q.id]?.correct).length;
  const pct = Math.round(((doneObj / unit1.objectives.length) * 0.45 + (correctQs / ch1Questions.length) * 0.55) * 100);

  document.getElementById('ch1MasteryHeading').textContent = `${pct}% Selesai`;
  document.getElementById('ch1MasteryFill').style.width = `${pct}%`;
  document.getElementById('ch1MasteryDetail').textContent = `${doneObj}/${unit1.objectives.length} Tujuan · ${correctQs}/${ch1Questions.length} Soal Benar`;

  // Update green checkmarks in TOC for completed inline checks
  Object.entries(INLINE_CHECKS).forEach(([qId, cfg]) => {
    const mark = document.querySelector(`[data-done="${cfg.sectionId}"]`);
    if (mark) mark.textContent = store.inlineChecks[qId] ? '✓' : '';
  });

  if (correctQs === ch1Questions.length) {
    const m8 = document.querySelector('[data-done="sec-1-8"]');
    if (m8) m8.textContent = '✓';
  }
  updateHeaderMastery();
}

function renderObjectives() {
  const list = document.getElementById('ch1ObjectivesList');
  list.innerHTML = unit1.objectives
    .map((obj, idx) => {
      const key = `measurement-${idx}`;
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

  list.querySelectorAll('[data-obj-key]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      store.checkedObjectives[e.target.dataset.objKey] = e.target.checked;
      e.target.closest('.objective-item').classList.toggle('checked', e.target.checked);
      saveStore();
      updateChapterProgress();
    });
  });
}

/* --- §1.1 CLASSIFIER GAME --- */
function initClassifier() {
  const grid = document.getElementById('classifierGrid');
  const badge = document.getElementById('clfScoreBadge');
  const answers = {};

  function draw() {
    const correctCount = Object.values(answers).filter(Boolean).length;
    badge.textContent = `Skor: ${correctCount} / ${CLASSIFIER_ITEMS.length}`;

    grid.innerHTML = CLASSIFIER_ITEMS.map((item) => {
      const hasAns = item.id in answers;
      const isOk = answers[item.id];
      const cls = hasAns ? (isOk ? 'clf-row ok' : 'clf-row bad') : 'clf-row';
      return `
        <div class="${cls}">
          <div class="clf-title">${item.label}</div>
          <div class="clf-btns">
            <button type="button" class="lab-chip" data-clf="${item.id}" data-pick="true" ${hasAns ? 'disabled' : ''}>Besaran Fisika</button>
            <button type="button" class="lab-chip" data-clf="${item.id}" data-pick="false" ${hasAns ? 'disabled' : ''}>Bukan Besaran</button>
          </div>
          ${hasAns ? `<div class="clf-feedback"><strong>${isOk ? '✓ Tepat!' : '✗ Kurang tepat.'}</strong> ${item.reason}</div>` : ''}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-clf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CLASSIFIER_ITEMS.find((x) => x.id === btn.dataset.clf);
        const pick = btn.dataset.pick === 'true';
        answers[item.id] = pick === item.isPhysical;
        draw();
      });
    });
  }
  draw();
}

/* --- §1.3 SEVEN BASE QUANTITIES EXPLORER --- */
function initBaseQtyExplorer() {
  const tabs = document.getElementById('baseQtyTabs');
  const detail = document.getElementById('baseQtyDetail');
  let activeId = BASE_QUANTITIES_DEEP[0].id;

  function draw() {
    tabs.innerHTML = BASE_QUANTITIES_DEEP.map(
      (b) => `
        <button type="button" class="bq-btn ${b.id === activeId ? 'active' : ''}" data-bq="${b.id}">
          <span class="bq-symbol">${b.symbol}</span>
          <span class="bq-name">${b.shortName}</span>
        </button>
      `
    ).join('');

    const item = BASE_QUANTITIES_DEEP.find((b) => b.id === activeId);
    detail.innerHTML = `
      <div>
        <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--accent-gold);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:4px">
          SI BASE QUANTITY · SIMBOL BESARAN: ${item.qtySym}
        </div>
        <h4>${item.name}</h4>
        <p style="font-size:0.9rem;color:var(--ink-secondary);margin:10px 0 14px">${item.desc}</p>
        <div class="lab-insight" style="margin:0">
          <strong>Catatan Penguji Cambridge:</strong> ${item.cambridgeNote}
        </div>
      </div>
      <div class="bq-meta-grid">
        <div class="bq-meta-box"><span>Satuan SI Baku</span><strong>${item.siUnit}</strong></div>
        <div class="bq-meta-box"><span>Alat Ukur</span><strong>${item.instrument}</strong></div>
        <div class="bq-meta-box" style="grid-column:1/-1"><span>Definisi Modern (SI)</span><strong style="font-weight:500;font-size:0.84rem">${item.modernDef}</strong></div>
        <div class="bq-meta-box" style="grid-column:1/-1"><span>Rentang Skala Alam</span><strong style="font-weight:500;font-size:0.84rem">${item.scaleRange}</strong></div>
      </div>
    `;

    tabs.querySelectorAll('[data-bq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.bq;
        draw();
      });
    });
  }
  draw();
}

/* --- §1.4 DERIVED QUANTITY SYNTHESIZER --- */
function initDerivedSynthesizer() {
  const btns = document.getElementById('synthBtns');
  const stage = document.getElementById('synthStage');
  let activeId = 'force';

  function draw() {
    btns.innerHTML = DERIVED_SYNTH.map(
      (d) => `<button type="button" class="lab-chip ${d.id === activeId ? 'active' : ''}" data-synth="${d.id}">${d.name.split(' ')[0]}</button>`
    ).join('');

    const d = DERIVED_SYNTH.find((x) => x.id === activeId);
    const blocksHtml = d.blocks
      .map((b) => (b.op ? `<span class="lego-op">${b.op}</span>` : `<span class="lego-block">${b.t}</span>`))
      .join('');

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">
        <div>
          <span class="plaque-kicker" style="margin:0">DERIVED QUANTITY · ${d.formula}</span>
          <h4 style="color:#FAF8F4;font-size:1.55rem;margin-top:4px">${d.name}</h4>
        </div>
        <span class="mono-tag">SATUAN POKOK: ${d.baseBreakdown}</span>
      </div>
      <div class="synth-equation-flow">
        ${blocksHtml}
        <span class="lego-op">=</span>
        <span class="lego-result">${d.result}</span>
      </div>
      <p style="font-size:0.88rem;color:rgba(247,244,237,0.85)">
        <strong style="color:#D4AE66">Contoh Nyata:</strong> ${d.example}
      </p>
    `;

    btns.querySelectorAll('[data-synth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.synth;
        draw();
      });
    });
  }
  draw();
}

/* --- §1.5 METRIC PREFIX LADDER --- */
function initMetricLadder() {
  const rungs = document.getElementById('metricLadderRungs');
  const inspector = document.getElementById('metricLadderInspector');
  let activeIdx = 2; // kilo

  function draw() {
    rungs.innerHTML = METRIC_LADDER.map(
      (r, idx) => `
        <button type="button" class="ladder-rung ${idx === activeIdx ? 'active' : ''} ${r.isBase ? 'is-base' : ''}" data-rung="${idx}">
          <span><strong>${r.name}</strong> (${r.sym})</span>
          <span class="rung-pow">${r.pow}</span>
        </button>
      `
    ).join('');

    const r = METRIC_LADDER[activeIdx];
    inspector.innerHTML = `
      <span class="mono-tag">SKALA ${r.pow}</span>
      <h4 style="font-size:1.8rem;margin:12px 0 4px">${r.name} <span style="color:var(--accent-gold);font-family:var(--font-mono);font-size:1.25rem">(${r.sym})</span></h4>
      <div style="font-family:var(--font-mono);font-size:0.9rem;color:var(--ink-muted);margin-bottom:16px">
        Faktor Pengali: <strong>${r.pow}</strong> = ${r.dec}
      </div>
      <div class="bq-meta-box" style="margin-bottom:12px">
        <span>Contoh Benda &amp; Fenomena di Skala Ini</span>
        <strong style="font-weight:500;font-size:0.88rem">${r.scale}</strong>
      </div>
      <div class="lab-insight" style="margin:0">
        <strong>Aturan Konversi:</strong> ${r.tip}
      </div>
    `;

    rungs.querySelectorAll('[data-rung]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = parseInt(btn.dataset.rung, 10);
        draw();
      });
    });
  }
  draw();
}

/* --- §1.5 STEP-BY-STEP SI UNIT CONVERTER --- */
function initStepConverter() {
  const mount = document.getElementById('mountConverterLab');
  const categories = {
    length: {
      name: 'Panjang (Length)', kind: 'Besaran Pokok', si: 'm',
      units: [
        { id: 'km', label: 'kilometer (km)', f: 1000 },
        { id: 'm', label: 'meter (m) — SI', f: 1 },
        { id: 'cm', label: 'sentimeter (cm)', f: 0.01 },
        { id: 'mm', label: 'milimeter (mm)', f: 0.001 }
      ],
      defVal: 3.5, defFrom: 'km', defTo: 'm'
    },
    mass: {
      name: 'Massa (Mass)', kind: 'Besaran Pokok', si: 'kg',
      units: [
        { id: 'ton', label: 'ton (t)', f: 1000 },
        { id: 'kg', label: 'kilogram (kg) — SI', f: 1 },
        { id: 'g', label: 'gram (g)', f: 0.001 },
        { id: 'mg', label: 'miligram (mg)', f: 1e-6 }
      ],
      defVal: 750, defFrom: 'g', defTo: 'kg'
    },
    speed: {
      name: 'Kelajuan (Speed)', kind: 'Besaran Turunan (m/s)', si: 'm/s',
      units: [
        { id: 'km/jam', label: 'km/jam', f: 1 / 3.6 },
        { id: 'm/s', label: 'm/s — SI', f: 1 },
        { id: 'cm/s', label: 'cm/s', f: 0.01 }
      ],
      defVal: 108, defFrom: 'km/jam', defTo: 'm/s'
    },
    volume: {
      name: 'Volume (Volume)', kind: 'Besaran Turunan (m³)', si: 'm³',
      units: [
        { id: 'm³', label: 'm³ — SI', f: 1 },
        { id: 'L', label: 'liter (L / dm³)', f: 0.001 },
        { id: 'cm³', label: 'cm³ (mL)', f: 1e-6 }
      ],
      defVal: 2500, defFrom: 'cm³', defTo: 'm³'
    },
    density: {
      name: 'Massa Jenis (Density)', kind: 'Besaran Turunan (kg/m³)', si: 'kg/m³',
      units: [
        { id: 'kg/m³', label: 'kg/m³ — SI', f: 1 },
        { id: 'g/cm³', label: 'g/cm³', f: 1000 }
      ],
      defVal: 2.7, defFrom: 'g/cm³', defTo: 'kg/m³'
    },
    temp: {
      name: 'Suhu (Temperature)', kind: 'Besaran Pokok (K)', si: 'K', isTemp: true,
      units: [
        { id: '°C', label: 'Celsius (°C)' },
        { id: 'K', label: 'Kelvin (K) — SI' },
        { id: '°F', label: 'Fahrenheit (°F)' }
      ],
      defVal: 27, defFrom: '°C', defTo: 'K'
    }
  };

  let curCat = 'speed';

  mount.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM INTERAKTIF · STEP-BY-STEP CONVERTER</span>
          <h4>Konverter Satuan SI dengan Langkah Perhitungan</h4>
        </div>
        <span class="mono-tag">6 KATEGORI BESARAN</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row">
              <span>Pilih Besaran</span>
              <span class="control-value" id="scKind">Besaran Turunan</span>
            </div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip" data-scat="length">Panjang</button>
              <button type="button" class="lab-chip" data-scat="mass">Massa</button>
              <button type="button" class="lab-chip active" data-scat="speed">Kelajuan</button>
              <button type="button" class="lab-chip" data-scat="volume">Volume</button>
              <button type="button" class="lab-chip" data-scat="density">Massa Jenis</button>
              <button type="button" class="lab-chip" data-scat="temp">Suhu</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-label-row"><span>Nilai &amp; Satuan Asal → Tujuan</span></div>
            <div class="converter-inputs">
              <input type="number" id="scVal" class="editorial-input" value="108" step="any" />
              <select id="scFrom" class="editorial-select"></select>
              <span class="conv-arrow">→</span>
              <select id="scTo" class="editorial-select"></select>
            </div>
          </div>

          <div class="lab-insight" id="scSteps"></div>
        </div>

        <div class="lab-visual">
          <div class="converter-result-plaque">
            <span class="plaque-kicker" id="scTitle">KELAJUAN · BESARAN TURUNAN</span>
            <div class="converter-big-eq" id="scEq">108 km/jam = 30 m/s</div>
            <div class="converter-step-line" id="scSiLine">Nilai SI Baku: 30 m/s</div>
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Kategori</span><strong id="scRKind" style="font-size:0.84rem">Turunan</strong></div>
            <div class="readout-box"><span>Satuan SI</span><strong id="scRSI">m/s</strong></div>
            <div class="readout-box"><span>Dalam SI</span><strong id="scRSIVal">30 m/s</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const valEl = mount.querySelector('#scVal');
  const fromEl = mount.querySelector('#scFrom');
  const toEl = mount.querySelector('#scTo');

  const fmt = (n) => {
    if (!Number.isFinite(n)) return '—';
    if (n !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e7)) return n.toExponential(3);
    return Number(n.toFixed(6)).toString();
  };

  function selectCat(key) {
    curCat = key;
    const c = categories[key];
    fromEl.innerHTML = c.units.map((u) => `<option value="${u.id}">${u.label}</option>`).join('');
    toEl.innerHTML = c.units.map((u) => `<option value="${u.id}">${u.label}</option>`).join('');
    valEl.value = c.defVal;
    fromEl.value = c.defFrom;
    toEl.value = c.defTo;
    compute();
  }

  function compute() {
    const c = categories[curCat];
    const v = parseFloat(valEl.value) || 0;
    const fId = fromEl.value;
    const tId = toEl.value;
    let siVal = 0;
    let outVal = 0;
    let stepText = '';

    if (c.isTemp) {
      const toC = fId === '°C' ? v : fId === 'K' ? v - 273 : ((v - 32) * 5) / 9;
      siVal = toC + 273;
      outVal = tId === '°C' ? toC : tId === 'K' ? siVal : (toC * 9) / 5 + 32;
      stepText = `<strong>Langkah:</strong> Ubah ke Celsius (${fmt(toC)} °C), lalu T(K) = ${fmt(toC)} + 273 = <strong>${fmt(siVal)} K</strong>.`;
    } else {
      const fU = c.units.find((u) => u.id === fId);
      const tU = c.units.find((u) => u.id === tId);
      siVal = v * fU.f;
      outVal = siVal / tU.f;
      const ratio = fU.f / tU.f;
      stepText =
        ratio >= 1
          ? `<strong>Langkah:</strong> 1 ${fId} = ${fmt(ratio)} ${tId} → ${v} × ${fmt(ratio)} = <strong>${fmt(outVal)} ${tId}</strong>.`
          : `<strong>Langkah:</strong> 1 ${tId} = ${fmt(1 / ratio)} ${fId} → ${v} ÷ ${fmt(1 / ratio)} = <strong>${fmt(outVal)} ${tId}</strong>.`;
    }

    mount.querySelector('#scKind').textContent = c.kind;
    mount.querySelector('#scTitle').textContent = `${c.name.toUpperCase()} · ${c.kind.toUpperCase()}`;
    mount.querySelector('#scEq').textContent = `${v} ${fId} = ${fmt(outVal)} ${tId}`;
    mount.querySelector('#scSiLine').textContent = `Ekuivalen SI Baku: ${fmt(siVal)} ${c.si}`;
    mount.querySelector('#scRKind').textContent = c.kind.startsWith('Besaran Pokok') ? 'Pokok' : 'Turunan';
    mount.querySelector('#scRSI').textContent = c.si;
    mount.querySelector('#scRSIVal').textContent = `${fmt(siVal)} ${c.si}`;
    mount.querySelector('#scSteps').innerHTML = stepText;
  }

  mount.querySelectorAll('[data-scat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mount.querySelectorAll('[data-scat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectCat(btn.dataset.scat);
    });
  });

  valEl.addEventListener('input', compute);
  fromEl.addEventListener('change', compute);
  toEl.addEventListener('change', compute);
  selectCat(curCat);
}

/* --- §1.6 INTERACTIVE VIRTUAL VERNIER CALIPER --- */
function initVernierCaliper() {
  const slider = document.getElementById('vernierSlider');
  const svg = document.getElementById('vernierSvg');
  const randBtn = document.getElementById('vernierRandomBtn');

  function render() {
    const val = parseFloat(slider.value);
    const totalHundredths = Math.round(val * 100);
    const mainTenths = Math.floor(totalHundredths / 10);
    const suCm = mainTenths / 10;
    const snIdx = totalHundredths % 10; // 0..9 aligned vernier mark
    const snCm = snIdx * 0.01;

    document.getElementById('vernierTargetLabel').textContent = `${val.toFixed(2)} cm`;
    document.getElementById('vReadSU').textContent = `${suCm.toFixed(1)} cm`;
    document.getElementById('vReadSN').textContent = `${snIdx} × 0.01 = ${snCm.toFixed(2)} cm`;
    document.getElementById('vReadTotal').textContent = `${val.toFixed(2)} cm`;
    document.getElementById('vernierExplain').innerHTML =
      `<strong>Cara Baca:</strong> Garis angka <strong>0</strong> pada Skala Nonius (bawah) terletak sedikit di kanan garis <strong>${suCm.toFixed(1)} cm</strong> Skala Utama. Garis Nonius ke-<strong>${snIdx}</strong> (hijau) berimpit lurus dengan Skala Utama → <strong>${suCm.toFixed(1)} + ${snCm.toFixed(2)} = ${val.toFixed(2)} cm</strong>.`;

    // Zoomed view centered around the measurement (pxPerMm = 26)
    const pxPerMm = 28;
    const windowStartCm = Math.max(0, Math.floor(val * 2) / 2 - 0.5);
    const xOfCm = (cm) => 60 + (cm - windowStartCm) * 10 * pxPerMm;

    let mainTicks = '';
    const startMm = Math.round(windowStartCm * 10);
    for (let mm = startMm; mm <= startMm + 20; mm++) {
      const x = 60 + (mm - startMm) * pxPerMm;
      if (x > 590) break;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const len = isCm ? 34 : isHalf ? 24 : 16;
      const isSuTick = mm === mainTenths;
      const stroke = isSuTick ? '#B38636' : '#0F1F3A';
      mainTicks += `<line x1="${x}" y1="${104 - len}" x2="${x}" y2="104" stroke="${stroke}" stroke-width="${isSuTick ? 2.6 : isCm ? 2 : 1.2}"/>`;
      if (isCm) {
        mainTicks += `<text x="${x}" y="58" fill="#0F1F3A" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">${mm / 10} cm</text>`;
      }
    }

    // Vernier sliding scale: 10 divisions spanning 9 mm (each division = 0.9 mm)
    const vZeroX = xOfCm(val);
    let vernierTicks = '';
    for (let i = 0; i <= 10; i++) {
      const vx = vZeroX + i * 0.9 * pxPerMm;
      const isAligned = i === snIdx;
      const len = i % 5 === 0 ? 28 : 18;
      const color = isAligned ? '#215B4C' : '#0F1F3A';
      vernierTicks += `<line x1="${vx}" y1="106" x2="${vx}" y2="${106 + len}" stroke="${color}" stroke-width="${isAligned ? 3 : 1.4}"/>`;
      if (i % 2 === 0 || isAligned || i === 5) {
        vernierTicks += `<text x="${vx}" y="152" fill="${color}" font-size="${isAligned ? 12 : 10.5}" font-weight="${isAligned ? 700 : 500}" font-family="monospace" text-anchor="middle">${i}</text>`;
      }
      if (isAligned) {
        // Highlight vertical coincidence beam
        vernierTicks += `<line x1="${vx}" y1="68" x2="${vx}" y2="165" stroke="#215B4C" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        vernierTicks += `<circle cx="${vx}" cy="105" r="5" fill="#215B4C" opacity="0.35"/>`;
      }
    }

    svg.innerHTML = `
      <rect width="620" height="210" fill="#FAF8F4"/>
      <text x="18" y="24" fill="#B38636" font-size="10.5" font-weight="700" font-family="monospace">SKALA UTAMA (MAIN SCALE · cm)</text>
      <!-- Main beam -->
      <rect x="18" y="36" width="584" height="68" rx="4" fill="#F2EDE4" stroke="#B38636" stroke-width="1.5"/>
      ${mainTicks}
      <!-- Sliding Vernier Jaw -->
      <rect x="${vZeroX - 24}" y="106" width="${10 * 0.9 * pxPerMm + 48}" height="64" rx="5" fill="#FFFFFF" stroke="#0F1F3A" stroke-width="1.6"/>
      ${vernierTicks}
      <text x="${vZeroX + 4 * pxPerMm}" y="192" fill="#215B4C" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">SKALA NONIUS (BERIMPIT DI GARIS KE-${snIdx})</text>
    `;
  }

  slider.addEventListener('input', render);
  randBtn.addEventListener('click', () => {
    const r = (0.7 + Math.random() * 3.8).toFixed(2);
    slider.value = r;
    render();
  });
  render();
}

/* --- §1.6 ACCURACY VS PRECISION 4-TARGET VISUAL --- */
function initAccuracyTargets() {
  const configs = [
    {
      title: 'Akurat & Presisi',
      desc: 'Semua hasil tepat di pusat dan sangat konsisten (ideal!).',
      dots: [[48,48],[51,49],[49,52],[50,47]],
      color: '#215B4C'
    },
    {
      title: 'Presisi, Tidak Akurat',
      desc: 'Sangat konsisten tapi meleset seragam (ciri khas Zero Error!).',
      dots: [[72,30],[75,33],[70,34],[74,29]],
      color: '#B38636'
    },
    {
      title: 'Akurat Rata-rata, Tidak Presisi',
      desc: 'Tersebar agak luas, namun nilai rata-ratanya dekat pusat.',
      dots: [[32,42],[66,54],[46,30],[56,68]],
      color: '#2C5D8A'
    },
    {
      title: 'Tidak Akurat & Tidak Presisi',
      desc: 'Tersebar acak jauh dari target (galat acak & paralaks besar).',
      dots: [[20,25],[80,74],[24,78],[74,22]],
      color: '#9A3F32'
    }
  ];

  document.getElementById('accuracyGrid').innerHTML = configs
    .map(
      (c) => `
        <div class="target-card">
          <svg viewBox="0 0 100 100" aria-label="${c.title}">
            <circle cx="50" cy="50" r="44" fill="#FAF8F4" stroke="#CBD4E1" stroke-width="1.4"/>
            <circle cx="50" cy="50" r="30" fill="none" stroke="#CBD4E1" stroke-width="1.2"/>
            <circle cx="50" cy="50" r="15" fill="rgba(179,134,54,0.14)" stroke="#B38636" stroke-width="1.4"/>
            <circle cx="50" cy="50" r="3" fill="#0F1F3A"/>
            ${c.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c.color}" stroke="#FFFFFF" stroke-width="1"/>`).join('')}
          </svg>
          <h5>${c.title}</h5>
          <p>${c.desc}</p>
        </div>
      `
    )
    .join('');
}

/* --- §1.6 PARALLAX & ZERO ERROR LAB --- */
function initParallaxLab() {
  const container = document.getElementById('mountParallaxLab');
  let trueLength = 5.4;
  let eyeAngle = 0;
  let zeroError = 0;

  container.innerHTML = `
    <div class="lab-bench">
      <div class="lab-header">
        <div class="lab-header-left">
          <span class="lab-badge">LABORATORIUM INTERAKTIF 1.4 · GALAT PENGUKURAN</span>
          <h4>Simulator Kesalahan Paralaks &amp; Zero Error</h4>
        </div>
        <span class="mono-tag">SUDUT MATA 90°</span>
      </div>
      <div class="lab-body">
        <div class="lab-controls">
          <div class="control-group">
            <div class="control-label-row"><span>Panjang Sebenarnya Balok</span><span class="control-value" id="pTrueVal">5.4 cm</span></div>
            <input type="range" id="pTrueSlider" min="2.0" max="8.0" step="0.1" value="5.4" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Sudut Pandang Mata (0° = Tegak Lurus)</span><span class="control-value" id="pAngleVal">0° (Tepat)</span></div>
            <input type="range" id="pAngleSlider" min="-35" max="35" step="1" value="0" />
          </div>
          <div class="control-group">
            <div class="control-label-row"><span>Zero Error Alat Ukur</span><span class="control-value" id="pZeroVal">0.0 cm</span></div>
            <div class="lab-btn-row">
              <button type="button" class="lab-chip active" data-pzero="0">Normal (0.0 cm)</button>
              <button type="button" class="lab-chip" data-pzero="0.4">+0.4 cm</button>
              <button type="button" class="lab-chip" data-pzero="-0.3">−0.3 cm</button>
            </div>
          </div>
          <div class="lab-insight" id="pInsight"></div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap"><svg id="pSvg" viewBox="0 0 460 225"></svg></div>
          <div class="lab-readouts">
            <div class="readout-box"><span>Nilai Sejati</span><strong id="pRTrue">5.40 cm</strong></div>
            <div class="readout-box"><span>Terbaca</span><strong id="pRRead">5.40 cm</strong></div>
            <div class="readout-box"><span>Galat</span><strong id="pRErr">0.00 cm</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const svg = container.querySelector('#pSvg');
  function draw() {
    const offset = -Math.tan((eyeAngle * Math.PI) / 180) * 0.72;
    const perceived = Math.max(0, trueLength + offset + zeroError);
    const diff = perceived - trueLength;

    container.querySelector('#pTrueVal').textContent = `${trueLength.toFixed(1)} cm`;
    container.querySelector('#pAngleVal').textContent = eyeAngle === 0 ? '0° (Tegak Lurus)' : `${eyeAngle > 0 ? '+' : ''}${eyeAngle}°`;
    container.querySelector('#pZeroVal').textContent = `${zeroError >= 0 ? '+' : ''}${zeroError.toFixed(1)} cm`;
    container.querySelector('#pRTrue').textContent = `${trueLength.toFixed(2)} cm`;
    container.querySelector('#pRRead').textContent = `${perceived.toFixed(2)} cm`;
    const errEl = container.querySelector('#pRErr');
    errEl.textContent = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm`;
    errEl.style.color = Math.abs(diff) < 0.05 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

    container.querySelector('#pInsight').innerHTML =
      Math.abs(eyeAngle) <= 2 && zeroError === 0
        ? '<strong>Sempurna!</strong> Garis pandang tegak lurus (90°) dan bebas zero error.'
        : `<strong>Terjadi Galat ${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm:</strong> Ubah sudut mata ke 0° dan pastikan titik awal tepat pada angka 0 mistar.`;

    const x0 = 40, px = 38, rulerY = 148, blockY = 112, eyeY = 38;
    const bStart = x0 + zeroError * px;
    const bW = trueLength * px;
    const pX = Math.min(430, Math.max(30, x0 + perceived * px));
    const eyeX = Math.min(425, Math.max(35, bStart + bW + Math.tan((eyeAngle * Math.PI) / 180) * (blockY - eyeY)));
    const sightCol = Math.abs(eyeAngle) <= 2 ? '#215B4C' : '#9A3F32';

    let ticks = '';
    for (let i = 0; i <= 100; i++) {
      const tx = x0 + (i / 10) * px;
      const isCm = i % 10 === 0;
      const h = isCm ? 20 : i % 5 === 0 ? 14 : 8;
      ticks += `<line x1="${tx}" y1="${rulerY}" x2="${tx}" y2="${rulerY + h}" stroke="#0F1F3A" stroke-width="${isCm ? 1.5 : 0.85}"/>`;
      if (isCm) ticks += `<text x="${tx}" y="${rulerY + 34}" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">${i / 10}</text>`;
    }

    svg.innerHTML = `
      <rect width="460" height="225" fill="#FAF8F4"/>
      <rect x="26" y="${rulerY}" width="408" height="48" rx="5" fill="#F2EDE4" stroke="#B38636" stroke-width="1.5"/>
      ${ticks}
      <rect x="${bStart}" y="${blockY}" width="${bW}" height="34" rx="4" fill="#0F1F3A" stroke="#B38636" stroke-width="1.5"/>
      <text x="${bStart + bW / 2}" y="${blockY + 21}" fill="#FAF8F4" font-size="10.5" font-family="monospace" text-anchor="middle">BALOK (${trueLength.toFixed(1)} cm)</text>
      <line x1="${eyeX}" y1="${eyeY}" x2="${pX}" y2="${rulerY + 2}" stroke="${sightCol}" stroke-width="2" stroke-dasharray="5 3"/>
      <polygon points="${pX},${rulerY - 2} ${pX - 5},${rulerY - 10} ${pX + 5},${rulerY - 10}" fill="${sightCol}"/>
      <ellipse cx="${eyeX}" cy="${eyeY}" rx="17" ry="10" fill="#FFFFFF" stroke="${sightCol}" stroke-width="2"/>
      <circle cx="${eyeX}" cy="${eyeY}" r="5" fill="${sightCol}"/>
      <text x="${eyeX}" y="${eyeY - 16}" fill="${sightCol}" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">MATA (${eyeAngle}°)</text>
    `;
  }

  container.querySelector('#pTrueSlider').addEventListener('input', (e) => { trueLength = parseFloat(e.target.value); draw(); });
  container.querySelector('#pAngleSlider').addEventListener('input', (e) => { eyeAngle = parseInt(e.target.value, 10); draw(); });
  container.querySelectorAll('[data-pzero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-pzero]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      zeroError = parseFloat(btn.dataset.pzero);
      draw();
    });
  });
  draw();
}

/* --- INLINE QUICK CONCEPT CHECKS --- */
function initInlineChecks() {
  document.querySelectorAll('[data-inline-check]').forEach((box) => {
    const id = box.dataset.inlineCheck;
    const q = INLINE_CHECKS[id];
    let picked = store.inlineChecks[id] ? q.answer : null;

    function draw() {
      box.innerHTML = `
        <div class="inline-check-head">
          <span class="mono-tag">${q.badge}</span>
          ${picked !== null ? `<span style="font-size:0.78rem;font-weight:700;color:${picked === q.answer ? 'var(--accent-emerald)' : 'var(--accent-crimson)'}">${picked === q.answer ? '✓ Dikuasai' : 'Coba pahami pembahasannya'}</span>` : ''}
        </div>
        <div class="inline-check-q">${q.question}</div>
        <div class="inline-check-opts">
          ${q.options
            .map((opt, idx) => {
              let cls = 'inline-opt';
              if (picked !== null) {
                if (idx === q.answer) cls += ' correct';
                else if (idx === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-iopt="${idx}" ${picked !== null ? 'disabled' : ''}>${opt}</button>`;
            })
            .join('')}
        </div>
        ${picked !== null ? `<div class="inline-check-fb">${q.explanation}</div>` : ''}
      `;

      box.querySelectorAll('[data-iopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          picked = parseInt(btn.dataset.iopt, 10);
          if (picked === q.answer) {
            store.inlineChecks[id] = true;
            saveStore();
            updateChapterProgress();
          }
          draw();
        });
      });
    }
    draw();
  });
}

/* --- §1.7 STEP-BY-STEP WORKED EXAMPLES --- */
function initWorkedExamples() {
  const container = document.getElementById('workedExamplesList');
  const revealed = {};
  WORKED_EXAMPLES.forEach((w) => { revealed[w.id] = 0; });

  function draw() {
    container.innerHTML = WORKED_EXAMPLES.map((w) => {
      const count = revealed[w.id];
      const shownSteps = w.steps.slice(0, count);
      const isDone = count >= w.steps.length;
      return `
        <article class="worked-card">
          <div class="worked-head">
            <div>
              <span class="mono-tag">${w.num}</span>
              <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:8px">${w.tag}</span>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold)">
              ${count} / ${w.steps.length} Langkah
            </span>
          </div>
          <div class="worked-body">
            <p class="worked-problem">${w.problem}</p>
            ${
              shownSteps.length
                ? `<div class="worked-steps">${shownSteps
                    .map((s, idx) => `<div class="worked-step ${idx === w.steps.length - 1 ? 'final-step' : ''}">${s}</div>`)
                    .join('')}</div>`
                : ''
            }
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${
                !isDone
                  ? `<button type="button" class="btn btn-primary btn-sm" data-we-next="${w.id}">${count === 0 ? 'Buka Langkah 1 →' : `Buka Langkah ${count + 1} →`}</button>
                     <button type="button" class="btn btn-outline btn-sm" data-we-all="${w.id}">Tampilkan Semua</button>`
                  : `<button type="button" class="btn btn-ghost btn-sm" data-we-reset="${w.id}">↺ Sembunyikan &amp; Ulangi</button>`
              }
            </div>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('[data-we-next]').forEach((b) => {
      b.addEventListener('click', () => { revealed[b.dataset.weNext]++; draw(); });
    });
    container.querySelectorAll('[data-we-all]').forEach((b) => {
      b.addEventListener('click', () => {
        const w = WORKED_EXAMPLES.find((x) => x.id === b.dataset.weAll);
        revealed[w.id] = w.steps.length;
        draw();
      });
    });
    container.querySelectorAll('[data-we-reset]').forEach((b) => {
      b.addEventListener('click', () => { revealed[b.dataset.weReset] = 0; draw(); });
    });
  }
  draw();
}

/* --- §1.8 CHAPTER 01 TIERED QUIZ ARENA --- */
function initChapterQuiz() {
  let tier = 'all';
  let idx = 0;
  let showHint = false;

  const pills = document.querySelectorAll('#ch1QuizTierPills [data-tier]');
  const arena = document.getElementById('ch1QuizArena');

  function filtered() {
    return tier === 'all' ? ch1Questions : ch1Questions.filter((q) => q.tier === tier);
  }

  function render() {
    const list = filtered();
    const answered = list.filter((q) => store.quizAnswers[q.id]);
    const correct = answered.filter((q) => store.quizAnswers[q.id].correct);
    document.getElementById('ch1QCorrect').textContent = correct.length;
    document.getElementById('ch1QAttempted').textContent = `${answered.length}/${list.length}`;
    document.getElementById('ch1QAcc').textContent = `${answered.length ? Math.round((correct.length / answered.length) * 100) : 0}%`;

    if (idx >= list.length) idx = 0;
    const en = isEn();
    const q = getLocalizedQuiz(list[idx]);
    const rec = store.quizAnswers[q.id];
    const letters = ['A', 'B', 'C', 'D'];
    const tierMap = {
      core: { t: 'Level I · Core', c: 'tier-core' },
      extended: { t: 'Level II · Extended', c: 'tier-extended' },
      challenge: { t: 'Level III · Challenge', c: 'tier-challenge' }
    };
    const ti = tierMap[q.tier];

    arena.innerHTML = `
      <div class="quiz-progress-track">
        <span class="mono-tag">${en ? 'QUESTION' : 'SOAL'} ${idx + 1} / ${list.length}</span>
        <div class="quiz-bar-outer"><div class="quiz-bar-inner" style="width:${Math.round(((idx + 1) / list.length) * 100)}%"></div></div>
        <span class="mono-tag">${q.marks}</span>
      </div>
      <div class="quiz-q-meta">
        <span class="tier-badge ${ti.c}">${ti.t}</span>
        <span class="mono-tag">REF · ${q.syllabusRef}</span>
      </div>
      <div class="quiz-question-text">${q.question}</div>
      ${q.context ? `<div class="quiz-context-box"><strong>${en ? 'Data / Context:' : 'Data / Konteks:'}</strong> ${q.context}</div>` : ''}
      <div class="quiz-options">
        ${q.options
          .map((opt, i) => {
            let cls = 'quiz-option';
            if (rec) {
              if (i === q.answer) cls += ' correct';
              else if (i === rec.selected) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" data-qopt="${i}" ${rec ? 'disabled' : ''}><span class="option-letter">${letters[i]}</span><span>${opt}</span></button>`;
          })
          .join('')}
      </div>
      ${showHint && !rec ? `<div class="hint-box"><strong>Hint:</strong> ${q.hint}</div>` : ''}
      ${
        rec
          ? `<div class="explanation-box ${rec.correct ? 'is-correct' : 'is-wrong'}">
               <div class="explanation-title">${rec.correct ? (en ? '✓ Correct Answer! (Full Marks)' : '✓ Jawaban Tepat! (Full Marks)') : (en ? `✗ Not Quite — Correct Answer: ${letters[q.answer]}` : `✗ Belum Tepat — Jawaban Benar: ${letters[q.answer]}`)}</div>
               <p><strong>Cambridge Mark Scheme:</strong> ${q.explanation}</p>
               <div class="examiner-tip"><strong>Examiner’s Tip:</strong> ${q.examinerTip}</div>
             </div>`
          : ''
      }
      <div class="quiz-actions-bar">
        <div>${!rec ? `<button type="button" class="btn btn-outline btn-sm" id="ch1HintBtn">${showHint ? (en ? 'Hide Hint' : 'Sembunyikan Hint') : (en ? 'Need a Hint?' : 'Butuh Hint?')}</button>` : `<span style="font-size:0.83rem;color:var(--ink-muted)">${en ? 'Saved automatically.' : 'Tersimpan otomatis.'}</span>`}</div>
        <div style="display:flex;gap:10px">
          <button type="button" class="btn btn-ghost btn-sm" id="ch1PrevBtn" ${idx === 0 ? 'disabled' : ''}>${en ? '← Previous' : '← Sebelumnya'}</button>
          <button type="button" class="btn btn-primary btn-sm" id="ch1NextBtn">${idx === list.length - 1 ? (en ? 'Back to Q1' : 'Kembali ke Soal 1') : (en ? 'Next →' : 'Berikutnya →')}</button>
        </div>
      </div>
      <div class="quiz-question-dots">
        ${list
          .map((item, i) => {
            const r = store.quizAnswers[item.id];
            let c = 'q-dot' + (i === idx ? ' current' : '');
            if (r) c += r.correct ? ' dot-correct' : ' dot-wrong';
            return `<button type="button" class="${c}" data-qdot="${i}">${i + 1}</button>`;
          })
          .join('')}
      </div>
    `;

    arena.querySelectorAll('[data-qopt]').forEach((b) => {
      b.addEventListener('click', () => {
        const sel = parseInt(b.dataset.qopt, 10);
        store.quizAnswers[q.id] = { selected: sel, correct: sel === q.answer };
        showHint = false;
        saveStore();
        updateChapterProgress();
        render();
      });
    });

    const hb = arena.querySelector('#ch1HintBtn');
    if (hb) hb.addEventListener('click', () => { showHint = !showHint; render(); });
    arena.querySelector('#ch1PrevBtn').addEventListener('click', () => { if (idx > 0) { idx--; showHint = false; render(); } });
    arena.querySelector('#ch1NextBtn').addEventListener('click', () => { idx = (idx + 1) % list.length; showHint = false; render(); });
    arena.querySelectorAll('[data-qdot]').forEach((d) => {
      d.addEventListener('click', () => { idx = parseInt(d.dataset.qdot, 10); showHint = false; render(); });
    });
  }

  pills.forEach((p) => {
    p.addEventListener('click', () => {
      pills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      tier = p.dataset.tier;
      idx = 0;
      showHint = false;
      render();
    });
  });

  document.getElementById('ch1ResetQuizBtn').addEventListener('click', () => {
    filtered().forEach((q) => delete store.quizAnswers[q.id]);
    idx = 0;
    showHint = false;
    saveStore();
    updateChapterProgress();
    render();
  });

  render();
  return render;
}

/* ==================== BOOTSTRAP ==================== */
document.addEventListener('DOMContentLoaded', () => {
  let rerenderQuiz = () => {};
  const mountVideos = () => renderVideoSalon('measurement', document.getElementById('ch1VideoSalonMount'));
  initSharedChrome({
    onProgressReset: () => {
      renderObjectives();
      initInlineChecks();
      rerenderQuiz();
      updateChapterProgress();
    },
    onLangSwitch: () => {
      const list = document.getElementById('ch1ObjectivesList');
      if (list) {
        const u = getLocalizedUnit(unit1);
        list.querySelectorAll('li span').forEach((sp, i) => {
          if (u.objectives[i]) sp.textContent = u.objectives[i];
        });
      }
      mountVideos();
      rerenderQuiz();
    }
  });
  initFontControls();
  initScrollSpy();
  renderObjectives();
  if (isEn()) {
    const list = document.getElementById('ch1ObjectivesList');
    const u = getLocalizedUnit(unit1);
    if (list) list.querySelectorAll('li span').forEach((sp, i) => { if (u.objectives[i]) sp.textContent = u.objectives[i]; });
  }
  initClassifier();
  initBaseQtyExplorer();
  initDerivedSynthesizer();
  initMetricLadder();
  initStepConverter();
  initVernierCaliper();
  initAccuracyTargets();
  initParallaxLab();
  initInlineChecks();
  initWorkedExamples();
  mountVideos();
  rerenderQuiz = initChapterQuiz();
  updateChapterProgress();
});
