import { CURRICULUM_UNITS } from './data/curriculum.js';
import { TIERED_QUIZZES } from './data/quizzes.js';
import { mountLabMissions } from './lab-missions.js';
import {
  initSharedChrome,
  store,
  saveStore,
  updateHeaderMastery,
  isEn,
  onLangChange,
  getLocalizedUnit,
  getLocalizedQuiz,
  renderVideoSalon
} from './shared.js';

const unit1 = CURRICULUM_UNITS.find((u) => u.id === 'measurement');
const ch1Questions = TIERED_QUIZZES.filter((q) => q.unitId === 'measurement');

/* ==========================================================================
   DATA: DEEP CHAPTER 01 INTERACTIVE MODULES (100% BILINGUAL ID / EN)
   ========================================================================== */
const CLASSIFIER_ITEMS = [
  {
    id: 'c1',
    label: 'Tinggi menara bendera sekolah',
    labelEn: 'Height of the school flagpole',
    isPhysical: true,
    reason: 'Dapat diukur dengan meteran dan dinyatakan dalam meter (m).',
    reasonEn: 'Can be measured objectively with a measuring tape in metres (m).'
  },
  {
    id: 'c2',
    label: 'Keindahan lukisan di museum',
    labelEn: 'Beauty of a museum painting',
    isPhysical: false,
    reason: 'Subjektif — tidak ada alat ukur atau satuan baku fisika.',
    reasonEn: 'Subjective judgement — no physical measuring instrument or standard SI unit exists.'
  },
  {
    id: 'c3',
    label: 'Suhu es batu yang sedang mencair',
    labelEn: 'Temperature of melting ice cubes',
    isPhysical: true,
    reason: 'Dapat diukur dengan termometer dalam kelvin (K) atau °C.',
    reasonEn: 'Can be measured objectively with a thermometer in kelvin (K) or °C.'
  },
  {
    id: 'c4',
    label: 'Tingkat kemerduan suara penyanyi',
    labelEn: 'How pleasant a singer’s voice sounds',
    isPhysical: false,
    reason: 'Penilaian selera manusia (berbeda dengan frekuensi Hz atau kenyaringan dB).',
    reasonEn: 'Personal taste (unlike objective sound frequency in Hz or loudness in dB).'
  },
  {
    id: 'c5',
    label: 'Kuat arus yang mengalir pada lampu LED',
    labelEn: 'Electric current flowing through an LED lamp',
    isPhysical: true,
    reason: 'Dapat diukur objektif dengan Ammeter dalam ampere (A).',
    reasonEn: 'Can be measured objectively with an ammeter in amperes (A).'
  },
  {
    id: 'c6',
    label: 'Rasa pedas pada semangkuk bakso',
    labelEn: 'Spiciness of a bowl of soup as tasted',
    isPhysical: false,
    reason: 'Persepsi indra subjektif (bukan besaran fisika baku).',
    reasonEn: 'Subjective sensory perception rather than a standard physical quantity.'
  }
];

const BASE_QUANTITIES_DEEP = [
  {
    id: 'length',
    symbol: 'm',
    shortName: 'Panjang',
    shortNameEn: 'Length',
    name: 'Panjang (Length)',
    nameEn: 'Length (Panjang)',
    qtySym: 'l, s, d',
    siUnit: 'meter (m)',
    siUnitEn: 'metre (m)',
    instrument: 'Mistar, Jangka Sorong, Mikrometer Sekrup',
    instrumentEn: 'Metre Rule, Vernier Caliper, Micrometer Screw Gauge',
    modernDef: 'Jarak yang ditempuh cahaya di ruang hampa selama tepat 1 / 299.792.458 detik.',
    modernDefEn: 'Distance travelled by light in a vacuum during exactly 1 / 299,792,458 of a second.',
    scaleRange: 'Atom (~10⁻¹⁰ m) hingga jarak Bumi–Matahari (~1,5 × 10¹¹ m)',
    scaleRangeEn: 'Atoms (~10⁻¹⁰ m) up to Earth–Sun distance (~1.5 × 10¹¹ m)',
    desc: 'Mengukur jarak antara dua titik dalam ruang. Dalam Fisika SMP, panjang menjadi dasar dari lebar, tinggi, jari-jari, keliling, luas (m²), dan volume (m³).',
    descEn: 'Measures the distance between two points in space. In Lower Secondary Physics, length underpins width, height, radius, perimeter, area (m²), and volume (m³).',
    cambridgeNote: 'Selalu ubah satuan cm atau mm ke meter (m) terlebih dahulu sebelum memasukkannya ke dalam rumus fisika SI!',
    cambridgeNoteEn: 'Always convert cm or mm into metres (m) before substituting values into SI physics formulas!'
  },
  {
    id: 'mass',
    symbol: 'kg',
    shortName: 'Massa',
    shortNameEn: 'Mass',
    name: 'Massa (Mass)',
    nameEn: 'Mass (Massa)',
    qtySym: 'm',
    siUnit: 'kilogram (kg)',
    siUnitEn: 'kilogram (kg)',
    instrument: 'Neraca Ohaus, Neraca Lengan, Neraca Digital',
    instrumentEn: 'Triple-Beam Balance, Lever Balance, Digital Balance',
    modernDef: 'Didefinisikan sejak 2019 melalui Konstanta Planck (h) menggunakan timbangan elektromagnetik Kibble Balance.',
    modernDefEn: 'Defined since 2019 via the Planck constant (h) using an electromagnetic Kibble Balance.',
    scaleRange: 'Elektron (~9×10⁻³¹ kg) hingga massa Bumi (~6×10²⁴ kg)',
    scaleRangeEn: 'An electron (~9 × 10⁻³¹ kg) up to Earth’s mass (~6 × 10²⁴ kg)',
    desc: 'Menyatakan banyaknya materi penyusun suatu benda. Massa bersifat tetap di seluruh alam semesta — tidak berubah meski kamu pergi ke Bulan atau Mars.',
    descEn: 'Measures the amount of matter making up an object. Mass remains identical anywhere in the universe — whether on Earth, the Moon, or Mars.',
    cambridgeNote: 'Perhatian khusus: kilogram adalah satu-satunya satuan pokok SI yang sudah memakai awalan “kilo”. Jangan pilih gram (g) sebagai satuan SI dasar!',
    cambridgeNoteEn: 'Examiner alert: kilogram is the ONLY SI base unit with a prefix (“kilo”). Never pick gram (g) as the SI base unit!'
  },
  {
    id: 'time',
    symbol: 's',
    shortName: 'Waktu',
    shortNameEn: 'Time',
    name: 'Waktu (Time)',
    nameEn: 'Time (Waktu)',
    qtySym: 't',
    siUnit: 'sekon / detik (s)',
    siUnitEn: 'second (s)',
    instrument: 'Stopwatch digital, Ticker timer, Jam Atom',
    instrumentEn: 'Digital stopwatch, Ticker timer, Atomic clock',
    modernDef: 'Durasi tepat 9.192.631.770 periode radiasi getaran atom Sesium-133.',
    modernDefEn: 'Duration of exactly 9,192,631,770 radiation cycles of a Caesium-133 atom.',
    scaleRange: 'Kedipan mata (~0,3 s) hingga usia alam semesta (~4,3×10¹⁷ s)',
    scaleRangeEn: 'Blink of an eye (~0.3 s) up to the age of the universe (~4.3 × 10¹⁷ s)',
    desc: 'Mengukur selang terjadinya dua peristiwa. Sangat penting untuk menentukan kelajuan (m/s), frekuensi gelombang (Hz), dan daya (W).',
    descEn: 'Measures the duration between two events. Essential for determining speed (m/s), wave frequency (Hz), and power (W).',
    cambridgeNote: 'Saat mengukur periode bandul yang cepat, ukur waktu 10 ayunan penuh lalu bagi 10 untuk memperkecil kesalahan reaksi tangan.',
    cambridgeNoteEn: 'When timing a fast pendulum, time 10 complete swings and divide by 10 to reduce human reaction-time error.'
  },
  {
    id: 'temp',
    symbol: 'K',
    shortName: 'Suhu',
    shortNameEn: 'Temp.',
    name: 'Suhu (Temperature)',
    nameEn: 'Temperature (Suhu)',
    qtySym: 'T',
    siUnit: 'kelvin (K)',
    siUnitEn: 'kelvin (K)',
    instrument: 'Termometer Raksa/Alkohol, Termometer Digital/Inframerah',
    instrumentEn: 'Liquid-in-glass Thermometer, Digital / Infrared Thermometer',
    modernDef: 'Ditetapkan melalui Konstanta Boltzmann (k<sub>B</sub>) yang mengaitkan suhu dengan energi kinetik rata-rata partikel.',
    modernDefEn: 'Defined via the Boltzmann constant (k<sub>B</sub>), linking temperature to the average kinetic energy of particles.',
    scaleRange: 'Nol mutlak (0 K = −273 °C) hingga permukaan Matahari (~5.800 K)',
    scaleRangeEn: 'Absolute zero (0 K = −273 °C) up to the Sun’s surface (~5,800 K)',
    desc: 'Menyatakan derajat panas atau dinginnya benda (tingkat energi gerak acak partikelnya). Skala SI Kelvin dimulai dari nol mutlak (0 K), titik di mana gerak termal partikel berhenti.',
    descEn: 'Measures how hot or cold an object is (average random kinetic energy of its particles). The SI Kelvin scale starts at absolute zero (0 K).',
    cambridgeNote: 'Tulis “300 K”, BUKAN “300 °K”. Konversi cepat kelas VII: T(K) = t(°C) + 273.',
    cambridgeNoteEn: 'Write “300 K”, NEVER “300 °K”. Quick Grade 7 conversion: T(K) = t(°C) + 273.'
  },
  {
    id: 'current',
    symbol: 'A',
    shortName: 'Arus Listrik',
    shortNameEn: 'Current',
    name: 'Kuat Arus Listrik (Electric Current)',
    nameEn: 'Electric Current (Kuat Arus Listrik)',
    qtySym: 'I',
    siUnit: 'ampere (A)',
    siUnitEn: 'ampere (A)',
    instrument: 'Ammeter / Amperemeter (dipasang seri)',
    instrumentEn: 'Ammeter (connected in series)',
    modernDef: 'Aliran muatan elementer elektron per detik — 1 A setara sekitar 6,24 × 10¹⁸ elektron melewati satu titik tiap detik!',
    modernDefEn: 'Flow of elementary electric charge per second — 1 A equals roughly 6.24 × 10¹⁸ electrons passing a point every second!',
    scaleRange: 'Sinyal saraf otak (~10⁻⁹ A) hingga petir (~30.000 A)',
    scaleRangeEn: 'Human nerve signals (~10⁻⁹ A) up to lightning bolts (~30,000 A)',
    desc: 'Mengukur seberapa deras elektron mengalir melalui penghantar dalam rangkaian listrik tertutup. Akan kita dalami dengan simulasi elektron pada Bab 09.',
    descEn: 'Measures the rate of flow of electric charge through a closed circuit. Explored interactively in the Circuit Lab in Chapter 09.',
    cambridgeNote: 'Nama satuan ditulis huruf kecil “ampere”, namun simbolnya huruf kapital “A” (menghormati ilmuwan André-Marie Ampère).',
    cambridgeNoteEn: 'The unit name is lowercase “ampere”, while its symbol is capital “A” (honouring André-Marie Ampère).'
  },
  {
    id: 'light',
    symbol: 'cd',
    shortName: 'Cahaya',
    shortNameEn: 'Light',
    name: 'Intensitas Cahaya (Luminous Intensity)',
    nameEn: 'Luminous Intensity (Intensitas Cahaya)',
    qtySym: 'I<sub>v</sub>',
    siUnit: 'candela (cd)',
    siUnitEn: 'candela (cd)',
    instrument: 'Fotometer / Luxmeter',
    instrumentEn: 'Photometer / Luxmeter',
    modernDef: 'Pancaran sumber cahaya monokromatik berfrekuensi 540 × 10¹² Hz (cahaya hijau-kuning paling peka bagi mata manusia).',
    modernDefEn: 'Emission of monochromatic light at frequency 540 × 10¹² Hz (yellow-green wavelength where human eyes are most sensitive).',
    scaleRange: '1 lilin standar (~1 cd) hingga mercusuar (~10⁶ cd)',
    scaleRangeEn: '1 standard wax candle (~1 cd) up to a lighthouse beam (~10⁶ cd)',
    desc: 'Menyatakan tingkat kecerahan sumber cahaya yang memancar ke arah tertentu sebagaimana dirasakan oleh mata manusia. Kata “candela” berasal dari bahasa Latin untuk lilin (candle).',
    descEn: 'Measures the perceived brightness emitted by a light source in a specific direction. The word “candela” comes from the Latin for candle.',
    cambridgeNote: 'Sering keluar pada soal klasifikasi 7 Besaran Pokok — ingat simbolnya “cd” (huruf kecil semua).',
    cambridgeNoteEn: 'Frequently tested in SI base-unit classification — remember its symbol “cd” is all lowercase.'
  },
  {
    id: 'mole',
    symbol: 'mol',
    shortName: 'Jumlah Zat',
    shortNameEn: 'Amount',
    name: 'Jumlah Zat (Amount of Substance)',
    nameEn: 'Amount of Substance (Jumlah Zat)',
    qtySym: 'n',
    siUnit: 'mole (mol)',
    siUnitEn: 'mole (mol)',
    instrument: 'Ditentukan secara tak langsung dari pengukuran massa & massa molar',
    instrumentEn: 'Determined indirectly from mass and molar mass (n = m / M)',
    modernDef: 'Tepat mengandung 6,02214076 × 10²³ partikel penyusun (Bilangan Avogadro).',
    modernDefEn: 'Contains exactly 6.02214076 × 10²³ elementary particles (Avogadro constant).',
    scaleRange: '18 gram air (1 sendok makan penuh) mengandung tepat 1 mol molekul H₂O',
    scaleRangeEn: '18 grams of pure water (~1 tablespoon) contains exactly 1 mole of H₂O molecules',
    desc: 'Menghitung banyaknya partikel renik (atom, molekul, atau ion) dalam suatu sampel zat. Sama seperti “1 lusin = 12 buah”, dalam sains “1 mol = 6,02 × 10²³ partikel”.',
    descEn: 'Counts microscopic particles (atoms, molecules, or ions) in a sample. Just like “1 dozen = 12 items”, in science “1 mole = 6.02 × 10²³ particles”.',
    cambridgeNote: 'Menjadi jembatan utama antara Fisika dan Kimia pada jenjang IGCSE/SMA kelak.',
    cambridgeNoteEn: 'Forms the key bridge between Physics and Chemistry in IGCSE and upper secondary science.'
  }
];

const DERIVED_SYNTH = [
  {
    id: 'area',
    tabId: 'Luas',
    tabEn: 'Area',
    name: 'Luas (Area)',
    nameEn: 'Area (Luas)',
    formula: 'A = panjang × lebar',
    formulaEn: 'A = length × width',
    blocks: [{ t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }],
    blocksEn: [{ t: 'Length (m)' }, { op: '×' }, { t: 'Length (m)' }],
    result: 'm² (meter persegi)',
    resultEn: 'm² (square metre)',
    baseBreakdown: 'm²',
    example: 'Meja berukuran 1,5 m × 0,8 m memiliki luas A = 1,2 m². Ingat: 1 m² = 10.000 cm²!',
    exampleEn: 'A desk measuring 1.5 m × 0.8 m has area A = 1.2 m². Remember: 1 m² = 10,000 cm²!'
  },
  {
    id: 'volume',
    tabId: 'Volume',
    tabEn: 'Volume',
    name: 'Volume (Volume)',
    nameEn: 'Volume',
    formula: 'V = panjang × lebar × tinggi',
    formulaEn: 'V = length × width × height',
    blocks: [{ t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }, { op: '×' }, { t: 'Panjang (m)' }],
    blocksEn: [{ t: 'Length (m)' }, { op: '×' }, { t: 'Length (m)' }, { op: '×' }, { t: 'Length (m)' }],
    result: 'm³ (meter kubik)',
    resultEn: 'm³ (cubic metre)',
    baseBreakdown: 'm³',
    example: 'Bak kubus bersisi 0,5 m bervolume V = 0,125 m³ = 125 liter = 125.000 cm³.',
    exampleEn: 'A cube tank of side 0.5 m has volume V = 0.125 m³ = 125 litres = 125,000 cm³.'
  },
  {
    id: 'speed',
    tabId: 'Kelajuan',
    tabEn: 'Speed',
    name: 'Kelajuan (Speed)',
    nameEn: 'Speed (Kelajuan)',
    formula: 'v = jarak / waktu',
    formulaEn: 'v = distance / time',
    blocks: [{ t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu (s)' }],
    blocksEn: [{ t: 'Length (m)' }, { op: '÷' }, { t: 'Time (s)' }],
    result: 'm/s',
    resultEn: 'm/s',
    baseBreakdown: 'm / s',
    example: 'Pelari menempuh 100 m dalam 10 s memiliki kelajuan rata-rata 10 m/s (= 36 km/jam).',
    exampleEn: 'A sprinter covering 100 m in 10 s averages 10 m/s (= 36 km/h).'
  },
  {
    id: 'accel',
    tabId: 'Percepatan',
    tabEn: 'Accel.',
    name: 'Percepatan (Acceleration)',
    nameEn: 'Acceleration (Percepatan)',
    formula: 'a = perubahan kelajuan / waktu',
    formulaEn: 'a = change in speed / time',
    blocks: [{ t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu (s)' }, { op: '÷' }, { t: 'Waktu (s)' }],
    blocksEn: [{ t: 'Length (m)' }, { op: '÷' }, { t: 'Time (s)' }, { op: '÷' }, { t: 'Time (s)' }],
    result: 'm/s²',
    resultEn: 'm/s²',
    baseBreakdown: 'm / s²',
    example: 'Benda jatuh bebas di Bumi bertambah cepat sekitar 9,8 m/s setiap detiknya (g ≈ 9,8 m/s²).',
    exampleEn: 'A freely falling object on Earth gains roughly 9.8 m/s of speed every second (g ≈ 9.8 m/s²).'
  },
  {
    id: 'density',
    tabId: 'Massa Jenis',
    tabEn: 'Density',
    name: 'Massa Jenis (Density)',
    nameEn: 'Density (Massa Jenis)',
    formula: 'ρ = massa / volume',
    formulaEn: 'ρ = mass / volume',
    blocks: [{ t: 'Massa (kg)' }, { op: '÷' }, { t: 'Volume (m³)' }],
    blocksEn: [{ t: 'Mass (kg)' }, { op: '÷' }, { t: 'Volume (m³)' }],
    result: 'kg/m³',
    resultEn: 'kg/m³',
    baseBreakdown: 'kg / m³',
    example: 'Air murni memiliki massa jenis 1.000 kg/m³ (= 1 g/cm³); besi 7.870 kg/m³ sehingga tenggelam di air.',
    exampleEn: 'Pure water has density 1,000 kg/m³ (= 1 g/cm³); iron is 7,870 kg/m³ so it sinks in water.'
  },
  {
    id: 'force',
    tabId: 'Gaya',
    tabEn: 'Force',
    name: 'Gaya & Berat (Force)',
    nameEn: 'Force & Weight (Gaya)',
    formula: 'F = massa × percepatan',
    formulaEn: 'F = mass × acceleration',
    blocks: [{ t: 'Massa (kg)' }, { op: '×' }, { t: 'Panjang (m)' }, { op: '÷' }, { t: 'Waktu² (s²)' }],
    blocksEn: [{ t: 'Mass (kg)' }, { op: '×' }, { t: 'Length (m)' }, { op: '÷' }, { t: 'Time² (s²)' }],
    result: 'N (newton)',
    resultEn: 'N (newton)',
    baseBreakdown: 'kg · m / s²',
    example: 'Apel bermassa 0,1 kg (100 gram) ditarik gravitasi Bumi dengan gaya berat W = 0,1 × 10 = 1 N.',
    exampleEn: 'An apple of mass 0.1 kg (100 g) is pulled by Earth’s gravity with weight W = 0.1 × 10 = 1 N.'
  },
  {
    id: 'energy',
    tabId: 'Energi',
    tabEn: 'Energy',
    name: 'Energi / Usaha (Energy)',
    nameEn: 'Energy / Work (Energi)',
    formula: 'E = Gaya × Jarak',
    formulaEn: 'E = Force × Distance',
    blocks: [{ t: 'Massa (kg)' }, { op: '×' }, { t: 'Panjang² (m²)' }, { op: '÷' }, { t: 'Waktu² (s²)' }],
    blocksEn: [{ t: 'Mass (kg)' }, { op: '×' }, { t: 'Length² (m²)' }, { op: '÷' }, { t: 'Time² (s²)' }],
    result: 'J (joule)',
    resultEn: 'J (joule)',
    baseBreakdown: 'kg · m² / s²',
    example: 'Mengangkat apel 1 N setinggi 1 meter memindahkan tepat 1 Joule energi ke simpanan gravitasi.',
    exampleEn: 'Lifting a 1 N apple vertically by 1 metre transfers exactly 1 Joule into its gravitational potential store.'
  },
  {
    id: 'pressure',
    tabId: 'Tekanan',
    tabEn: 'Pressure',
    name: 'Tekanan (Pressure)',
    nameEn: 'Pressure (Tekanan)',
    formula: 'p = Gaya / Luas',
    formulaEn: 'p = Force / Area',
    blocks: [{ t: 'Gaya (kg·m/s²)' }, { op: '÷' }, { t: 'Luas (m²)' }],
    blocksEn: [{ t: 'Force (kg·m/s²)' }, { op: '÷' }, { t: 'Area (m²)' }],
    result: 'Pa (pascal)',
    resultEn: 'Pa (pascal)',
    baseBreakdown: 'kg / (m · s²)',
    example: 'Ujung paku dibuat lancip (luas A sangat kecil) agar gaya dorong kecil menghasilkan tekanan Pa sangat besar!',
    exampleEn: 'A nail tip is razor-sharp (tiny area A) so even a moderate hammer force creates huge pressure in pascals!'
  }
];

const METRIC_LADDER = [
  { sym: 'G', name: 'Giga', nameEn: 'Giga', pow: '10⁹', dec: '1.000.000.000', decEn: '1,000,000,000', scale: '1,4 Gm ≈ Diameter Matahari; 2,4 GHz = frekuensi Wi-Fi', scaleEn: '1.4 Gm ≈ Sun’s diameter; 2.4 GHz = standard Wi-Fi frequency', tip: '1 Gm = 1 miliar meter', tipEn: '1 Gm = 1 billion metres' },
  { sym: 'M', name: 'Mega', nameEn: 'Mega', pow: '10⁶', dec: '1.000.000', decEn: '1,000,000', scale: '12,7 Mm ≈ Diameter Planet Bumi; 1 MJ = energi 1 porsi makan siang', scaleEn: '12.7 Mm ≈ Earth’s diameter; 1 MJ ≈ energy in a light meal', tip: '1 Mm = 1 juta meter', tipEn: '1 Mm = 1 million metres' },
  { sym: 'k', name: 'kilo', nameEn: 'kilo', pow: '10³', dec: '1.000', decEn: '1,000', scale: '8,85 km = Tinggi Gunung Everest; 1 kg = massa 1 liter air', scaleEn: '8.85 km = Height of Mount Everest; 1 kg = mass of 1 litre of water', tip: 'Turun ke satuan dasar: × 1.000', tipEn: 'Convert down to base unit: × 1,000' },
  { sym: 'h', name: 'hekto', nameEn: 'hecto', pow: '10²', dec: '100', decEn: '100', scale: '1 hm = 100 m (panjang lapangan sepak bola standar)', scaleEn: '1 hm = 100 m (length of a standard football pitch)', tip: 'Turun ke satuan dasar: × 100', tipEn: 'Convert down to base unit: × 100' },
  { sym: 'da', name: 'deka', nameEn: 'deca', pow: '10¹', dec: '10', decEn: '10', scale: '1 dam = 10 m (tinggi bangunan 3 lantai)', scaleEn: '1 dam = 10 m (height of a 3-storey building)', tip: 'Turun ke satuan dasar: × 10', tipEn: 'Convert down to base unit: × 10' },
  { sym: '—', name: 'Satuan Dasar (m, g, s, A)', nameEn: 'Base Unit (m, g, s, A)', pow: '10⁰', dec: '1', decEn: '1', scale: '1,6 m ≈ tinggi manusia dewasa; 1 m ≈ panjang gitar akustik', scaleEn: '1.6 m ≈ average human height; 1 m ≈ length of an acoustic guitar', tip: 'Titik acuan utama (pangkat nol)', tipEn: 'Primary reference point (10⁰ = 1)', isBase: true },
  { sym: 'd', name: 'desi', nameEn: 'deci', pow: '10⁻¹', dec: '0,1', decEn: '0.1', scale: '1 dm = 10 cm (lebar telapak tangan); 1 dm³ = tepat 1 liter!', scaleEn: '1 dm = 10 cm (palm width); 1 dm³ = exactly 1 litre!', tip: 'Naik ke satuan dasar: ÷ 10', tipEn: 'Convert up to base unit: ÷ 10' },
  { sym: 'c', name: 'senti', nameEn: 'centi', pow: '10⁻²', dec: '0,01', decEn: '0.01', scale: '1 cm ≈ lebar kuku jari telunjuk', scaleEn: '1 cm ≈ width of an index fingernail', tip: 'Naik ke satuan dasar: ÷ 100', tipEn: 'Convert up to base unit: ÷ 100' },
  { sym: 'm', name: 'mili', nameEn: 'milli', pow: '10⁻³', dec: '0,001', decEn: '0.001', scale: '1 mm ≈ tebal uang koin logam atau ujung pensil', scaleEn: '1 mm ≈ thickness of a coin or pencil tip', tip: 'Naik ke satuan dasar: ÷ 1.000', tipEn: 'Convert up to base unit: ÷ 1,000' },
  { sym: 'μ', name: 'mikro', nameEn: 'micro', pow: '10⁻⁶', dec: '0,000001', decEn: '0.000001', scale: '7 μm ≈ diameter sel darah merah manusia; 50 μm = tebal rambut', scaleEn: '7 μm ≈ diameter of a red blood cell; 50 μm ≈ thickness of a human hair', tip: '1 m = 1.000.000 μm', tipEn: '1 m = 1,000,000 μm' },
  { sym: 'n', name: 'nano', nameEn: 'nano', pow: '10⁻⁹', dec: '0,000000001', decEn: '0.000000001', scale: '2,5 nm = lebar untai DNA; 100 nm ≈ ukuran virus', scaleEn: '2.5 nm = width of a DNA double helix; 100 nm ≈ typical virus size', tip: '1 m = 1 miliar nanometer!', tipEn: '1 m = 1 billion nanometres!' }
];

const INLINE_CHECKS = {
  'ch1-q1': {
    sectionId: 'sec-1-3',
    badge: 'CEK PEMAHAMAN §1.3',
    badgeEn: 'CONCEPT CHECK §1.3',
    question: 'Di antara 4 pilihan berikut, manakah yang BUKAN termasuk 7 Besaran Pokok Sistem Internasional (SI)?',
    questionEn: 'Which of the following is NOT one of the 7 SI Base Quantities?',
    options: ['Suhu (kelvin)', 'Kuat Arus Listrik (ampere)', 'Berat Benda (newton)', 'Jumlah Zat (mole)'],
    optionsEn: ['Temperature (kelvin)', 'Electric Current (ampere)', 'Weight (newton)', 'Amount of Substance (mole)'],
    answer: 2,
    explanation: 'Tepat! Berat (newton) adalah Besaran Turunan (W = m × g = kg·m/s²), sedangkan Massa (kg), Suhu (K), Kuat Arus (A), dan Jumlah Zat (mol) adalah Besaran Pokok.',
    explanationEn: 'Correct! Weight (newton) is a Derived Quantity (W = m × g = kg·m/s²), whereas Mass (kg), Temperature (K), Current (A), and Amount of Substance (mol) are SI Base Quantities.'
  },
  'ch1-q2': {
    sectionId: 'sec-1-4',
    badge: 'CEK PEMAHAMAN §1.4',
    badgeEn: 'CONCEPT CHECK §1.4',
    question: 'Tekanan didefinisikan sebagai Gaya dibagi Luas (p = F / A). Jika Gaya bersatuan N = kg·m/s² dan Luas bersatuan m², maka uraian satuan SI dasar Tekanan adalah...',
    questionEn: 'Pressure is defined as Force divided by Area (p = F / A). Given Force in N = kg·m/s² and Area in m², what is Pressure expressed in SI base units?',
    options: ['kg · m / s²', 'kg / (m · s²)', 'kg · m³ / s²', 'kg / s'],
    optionsEn: ['kg · m / s²', 'kg / (m · s²)', 'kg · m³ / s²', 'kg / s'],
    answer: 1,
    explanation: 'Benar! (kg · m / s²) ÷ m² = kg / (m · s²), yang diberi nama khusus pascal (Pa).',
    explanationEn: 'Spot on! (kg · m / s²) ÷ m² = kg / (m · s²), given the special SI unit name pascal (Pa).'
  },
  'ch1-q3': {
    sectionId: 'sec-1-6',
    badge: 'CEK PEMAHAMAN §1.6',
    badgeEn: 'CONCEPT CHECK §1.6',
    question: 'Kamu ingin mengukur diameter seutas kawat tembaga tipis (~0,85 mm) dengan sangat teliti. Alat ukur manakah yang paling tepat dipilih?',
    questionEn: 'You want to measure the diameter of a thin copper wire (~0.85 mm) with high precision. Which instrument is best suited?',
    options: ['Mistar kayu (ketelitian 1 mm)', 'Meteran gulung (ketelitian 1 mm)', 'Mikrometer sekrup (ketelitian 0,01 mm)', 'Gelas ukur 100 mL'],
    optionsEn: ['Wooden ruler (1 mm resolution)', 'Tape measure (1 mm resolution)', 'Micrometer screw gauge (0.01 mm resolution)', '100 mL measuring cylinder'],
    answer: 2,
    explanation: 'Sempurna! Karena diameter kawat < 1 mm, mistar biasa tidak bisa membacanya dengan akurat. Mikrometer sekrup (ketelitian 0,01 mm) adalah pilihan ideal.',
    explanationEn: 'Perfect! Because the wire is thinner than 1 mm, an ordinary ruler cannot resolve it accurately. A micrometer screw gauge (0.01 mm resolution) is the right choice.'
  }
};

const WORKED_EXAMPLES = [
  {
    id: 'we1',
    num: 'Worked Example 1.1',
    numEn: 'Worked Example 1.1',
    tag: 'Besaran Turunan & Analisis Satuan',
    tagEn: 'Derived Quantities & Unit Analysis',
    problem: 'Sebuah lampu belajar memiliki Daya (Power) sebesar 12 Watt. Diketahui Daya = Energi ÷ Waktu, dan 1 Joule = kg·m²/s². Uraikan satuan 1 Watt ke dalam satuan Besaran Pokok SI!',
    problemEn: 'A desk lamp has a Power rating of 12 Watts. Given Power = Energy ÷ Time and 1 Joule = kg·m²/s², express 1 Watt in SI base units!',
    steps: [
      '<strong>Langkah 1 — Tuliskan hubungan rumus:</strong> Daya (P) = Energi (E) / Waktu (t), sehingga 1 Watt = 1 Joule / 1 sekon.',
      '<strong>Langkah 2 — Substitusikan satuan pokok Energi:</strong> 1 Joule = kg · m² / s².',
      '<strong>Langkah 3 — Bagi dengan Waktu (s):</strong> (kg · m² / s²) ÷ s = kg · m² / s³.',
      '<strong>Kesimpulan Akhir:</strong> Satuan pokok SI dari 1 Watt adalah <strong>kg · m² / s³</strong> (tersusun atas Besaran Pokok Massa, Panjang, dan Waktu).'
    ],
    stepsEn: [
      '<strong>Step 1 — State the relationship:</strong> Power (P) = Energy (E) / Time (t), so 1 Watt = 1 Joule / 1 second.',
      '<strong>Step 2 — Substitute base units of Energy:</strong> 1 Joule = kg · m² / s².',
      '<strong>Step 3 — Divide by Time (s):</strong> (kg · m² / s²) ÷ s = kg · m² / s³.',
      '<strong>Final Answer:</strong> In SI base units, 1 Watt = <strong>kg · m² / s³</strong> (built from Mass, Length, and Time).'
    ]
  },
  {
    id: 'we2',
    num: 'Worked Example 1.2',
    numEn: 'Worked Example 1.2',
    tag: 'Konversi Kelajuan SI',
    tagEn: 'SI Speed Conversion',
    problem: 'Kereta Whoosh melaju dengan kelajuan 144 km/jam saat melintasi jembatan. Nyatakan kelajuan tersebut dalam satuan SI (m/s)!',
    problemEn: 'A high-speed train travels at 144 km/h across a bridge. Express this speed in SI units (m/s)!',
    steps: [
      '<strong>Langkah 1 — Ubah satuan pembilang (km → m):</strong> 144 km = 144 × 1.000 m = 144.000 m.',
      '<strong>Langkah 2 — Ubah satuan penyebut (jam → s):</strong> 1 jam = 60 menit × 60 detik = 3.600 s.',
      '<strong>Langkah 3 — Bagi keduanya:</strong> v = 144.000 m / 3.600 s = 40 m/s (cara cepat: 144 ÷ 3,6 = 40).',
      '<strong>Jawaban Akhir:</strong> 144 km/jam = <strong>40 m/s</strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Convert the numerator (km → m):</strong> 144 km = 144 × 1,000 m = 144,000 m.',
      '<strong>Step 2 — Convert the denominator (h → s):</strong> 1 h = 60 min × 60 s = 3,600 s.',
      '<strong>Step 3 — Divide distance by time:</strong> v = 144,000 m / 3,600 s = 40 m/s (shortcut: 144 ÷ 3.6 = 40).',
      '<strong>Final Answer:</strong> 144 km/h = <strong>40 m/s</strong>.'
    ]
  },
  {
    id: 'we3',
    num: 'Worked Example 1.3',
    numEn: 'Worked Example 1.3',
    tag: 'Jebakan Konversi Volume 3D',
    tagEn: '3D Volume Conversion Trap',
    problem: 'Sebuah kotak kaca berbentuk kubus memiliki rusuk 40 cm. Hitung volumenya dalam satuan SI (m³) dan dalam liter!',
    problemEn: 'A cubic glass aquarium has sides of 40 cm. Calculate its volume in SI units (m³) and in litres!',
    steps: [
      '<strong>Langkah 1 — Strategi anti-jebakan (ubah panjang ke meter dulu):</strong> s = 40 cm = 40 ÷ 100 = 0,4 m.',
      '<strong>Langkah 2 — Hitung volume SI (m³):</strong> V = s × s × s = 0,4 m × 0,4 m × 0,4 m = 0,064 m³.',
      '<strong>Langkah 3 — Ubah ke liter (1 m³ = 1.000 liter):</strong> 0,064 × 1.000 = 64 liter.',
      '<strong>Jawaban Akhir:</strong> Volume kotak kaca adalah <strong>0,064 m³</strong> atau <strong>64 liter</strong> (64.000 cm³).'
    ],
    stepsEn: [
      '<strong>Step 1 — Trap-proof strategy (convert side length to metres first):</strong> s = 40 cm = 40 ÷ 100 = 0.4 m.',
      '<strong>Step 2 — Compute SI volume (m³):</strong> V = s × s × s = 0.4 m × 0.4 m × 0.4 m = 0.064 m³.',
      '<strong>Step 3 — Convert to litres (1 m³ = 1,000 litres):</strong> 0.064 × 1,000 = 64 litres.',
      '<strong>Final Answer:</strong> Volume = <strong>0.064 m³</strong> or <strong>64 litres</strong> (64,000 cm³).'
    ]
  },
  {
    id: 'we4',
    num: 'Worked Example 1.4',
    numEn: 'Worked Example 1.4',
    tag: 'Massa Jenis (g/cm³ → kg/m³)',
    tagEn: 'Density Conversion (g/cm³ → kg/m³)',
    problem: 'Sebuah balok aluminium bermassa 540 gram memiliki volume 200 cm³. Hitung massa jenis aluminium dalam g/cm³, lalu nyatakan dalam satuan SI (kg/m³)!',
    problemEn: 'An aluminium block has mass 540 g and volume 200 cm³. Calculate its density in g/cm³, then express it in SI units (kg/m³)!',
    steps: [
      '<strong>Langkah 1 — Hitung dalam g/cm³:</strong> ρ = m / V = 540 g / 200 cm³ = 2,7 g/cm³.',
      '<strong>Langkah 2 — Konversi ke SI (ingat: 1 g/cm³ = 1.000 kg/m³):</strong> 540 g = 0,54 kg dan 200 cm³ = 0,0002 m³.',
      '<strong>Langkah 3 — Hitung rasio SI:</strong> ρ = 0,54 kg / 0,0002 m³ = 2.700 kg/m³ (atau langsung 2,7 × 1.000).',
      '<strong>Jawaban Akhir:</strong> Massa jenis aluminium = <strong>2,7 g/cm³ = 2.700 kg/m³</strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Compute in g/cm³:</strong> ρ = m / V = 540 g / 200 cm³ = 2.7 g/cm³.',
      '<strong>Step 2 — Convert to SI (note: 1 g/cm³ = 1,000 kg/m³):</strong> 540 g = 0.54 kg and 200 cm³ = 0.0002 m³.',
      '<strong>Step 3 — Compute SI density:</strong> ρ = 0.54 kg / 0.0002 m³ = 2,700 kg/m³ (shortcut: 2.7 × 1,000).',
      '<strong>Final Answer:</strong> Aluminium density = <strong>2.7 g/cm³ = 2,700 kg/m³</strong>.'
    ]
  },
  {
    id: 'we5',
    num: 'Worked Example 1.5',
    numEn: 'Worked Example 1.5',
    tag: 'Membaca Jangka Sorong',
    tagEn: 'Reading a Vernier Caliper',
    problem: 'Pada pengukuran diameter kelereng menggunakan jangka sorong, angka 0 skala nonius berada tepat di antara 1,8 cm dan 1,9 cm pada skala utama, sedangkan garis skala nonius ke-7 berimpit lurus dengan garis skala utama. Berapakah diameter kelereng?',
    problemEn: 'When measuring a marble with a vernier caliper, the 0 mark on the vernier scale lies between 1.8 cm and 1.9 cm on the main scale, and the 7th vernier mark aligns straight with a main scale division. What is the marble’s diameter?',
    steps: [
      '<strong>Langkah 1 — Baca Skala Utama (SU):</strong> Ambil garis tepat di sebelah kiri angka 0 nonius → SU = <strong>1,8 cm</strong>.',
      '<strong>Langkah 2 — Baca Skala Nonius (SN):</strong> Garis ke-7 berimpit lurus → SN = 7 × 0,01 cm = <strong>0,07 cm</strong>.',
      '<strong>Langkah 3 — Jumlahkan SU + SN:</strong> 1,8 cm + 0,07 cm = 1,87 cm.',
      '<strong>Jawaban Akhir:</strong> Diameter kelereng = <strong>1,87 cm</strong> (atau 18,7 mm).'
    ],
    stepsEn: [
      '<strong>Step 1 — Read the Main Scale (MS):</strong> Take the division just left of vernier 0 → MS = <strong>1.8 cm</strong>.',
      '<strong>Step 2 — Read the Vernier Scale (VS):</strong> The 7th mark aligns → VS = 7 × 0.01 cm = <strong>0.07 cm</strong>.',
      '<strong>Step 3 — Add MS + VS:</strong> 1.8 cm + 0.07 cm = 1.87 cm.',
      '<strong>Final Answer:</strong> Marble diameter = <strong>1.87 cm</strong> (or 18.7 mm).'
    ]
  },
  {
    id: 'we6',
    num: 'Worked Example 1.6',
    numEn: 'Worked Example 1.6',
    tag: 'Mean, Anomalous Result & Zero Error',
    tagEn: 'Mean, Anomalous Result & Period',
    problem: 'Seorang siswa mengukur waktu 10 ayunan bandul 4 kali: 14,2 s; 14,4 s; 19,8 s; dan 14,3 s. Tentukan: (a) waktu rata-rata 10 ayunan, dan (b) periode 1 ayunan bandul!',
    problemEn: 'A student times 10 complete pendulum swings four times: 14.2 s, 14.4 s, 19.8 s, and 14.3 s. Calculate: (a) the mean time for 10 swings, and (b) the period of 1 swing!',
    steps: [
      '<strong>Langkah 1 — Deteksi data anomali:</strong> Angka <strong>19,8 s</strong> menyimpang terlalu jauh dari klaster 14,2–14,4 s, sehingga harus dikeluarkan (anomalous result).',
      '<strong>Langkah 2 — Hitung Mean dari 3 data valid:</strong> (14,2 + 14,4 + 14,3) ÷ 3 = 42,9 ÷ 3 = <strong>14,3 s</strong> (untuk 10 ayunan).',
      '<strong>Langkah 3 — Bagi 10 untuk periode 1 ayunan:</strong> T = 14,3 s ÷ 10 = 1,43 s.',
      '<strong>Jawaban Akhir:</strong> (a) Rata-rata 10 ayunan = <strong>14,3 s</strong>; (b) Periode 1 ayunan = <strong>1,43 s</strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Exclude the anomalous result:</strong> <strong>19.8 s</strong> departs sharply from the 14.2–14.4 s cluster and must be discarded.',
      '<strong>Step 2 — Calculate the Mean of the 3 valid trials:</strong> (14.2 + 14.4 + 14.3) ÷ 3 = 42.9 ÷ 3 = <strong>14.3 s</strong> (for 10 swings).',
      '<strong>Step 3 — Divide by 10 for 1 swing period:</strong> T = 14.3 s ÷ 10 = 1.43 s.',
      '<strong>Final Answer:</strong> (a) Mean for 10 swings = <strong>14.3 s</strong>; (b) Period of 1 swing = <strong>1.43 s</strong>.'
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
  const en = isEn();
  const doneObj = unit1.objectives.filter((_, i) => store.checkedObjectives[`measurement-${i}`]).length;
  const correctQs = ch1Questions.filter((q) => store.quizAnswers[q.id]?.correct).length;
  const pct = Math.round(((doneObj / unit1.objectives.length) * 0.45 + (correctQs / ch1Questions.length) * 0.55) * 100);

  document.getElementById('ch1MasteryHeading').textContent = en ? `${pct}% Complete` : `${pct}% Selesai`;
  document.getElementById('ch1MasteryFill').style.width = `${pct}%`;
  document.getElementById('ch1MasteryDetail').textContent = en
    ? `${doneObj}/${unit1.objectives.length} Objectives · ${correctQs}/${ch1Questions.length} Correct`
    : `${doneObj}/${unit1.objectives.length} Tujuan · ${correctQs}/${ch1Questions.length} Soal Benar`;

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
  const loc = getLocalizedUnit(unit1);
  list.innerHTML = loc.objectives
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
    const en = isEn();
    const correctCount = Object.values(answers).filter(Boolean).length;
    badge.textContent = `${en ? 'Score' : 'Skor'}: ${correctCount} / ${CLASSIFIER_ITEMS.length}`;

    grid.innerHTML = CLASSIFIER_ITEMS.map((item) => {
      const hasAns = item.id in answers;
      const isOk = answers[item.id];
      const cls = hasAns ? (isOk ? 'clf-row ok' : 'clf-row bad') : 'clf-row';
      return `
        <div class="${cls}">
          <div class="clf-title">${en ? item.labelEn : item.label}</div>
          <div class="clf-btns">
            <button type="button" class="lab-chip" data-clf="${item.id}" data-pick="true" ${hasAns ? 'disabled' : ''}>${en ? 'Physical Quantity' : 'Besaran Fisika'}</button>
            <button type="button" class="lab-chip" data-clf="${item.id}" data-pick="false" ${hasAns ? 'disabled' : ''}>${en ? 'Not a Quantity' : 'Bukan Besaran'}</button>
          </div>
          ${hasAns ? `<div class="clf-feedback"><strong>${isOk ? (en ? '✓ Correct!' : '✓ Tepat!') : (en ? '✗ Not quite.' : '✗ Kurang tepat.')}</strong> ${en ? item.reasonEn : item.reason}</div>` : ''}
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
  onLangChange(draw);
  draw();
}

/* --- §1.3 SEVEN BASE QUANTITIES EXPLORER --- */
function initBaseQtyExplorer() {
  const tabs = document.getElementById('baseQtyTabs');
  const detail = document.getElementById('baseQtyDetail');
  let activeId = BASE_QUANTITIES_DEEP[0].id;

  function draw() {
    const en = isEn();
    tabs.innerHTML = BASE_QUANTITIES_DEEP.map(
      (b) => `
        <button type="button" class="bq-btn ${b.id === activeId ? 'active' : ''}" data-bq="${b.id}">
          <span class="bq-symbol">${b.symbol}</span>
          <span class="bq-name">${en ? b.shortNameEn : b.shortName}</span>
        </button>
      `
    ).join('');

    const item = BASE_QUANTITIES_DEEP.find((b) => b.id === activeId);
    detail.innerHTML = `
      <div>
        <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--accent-gold);letter-spacing:0.12em;text-transform:uppercase;margin-bottom:4px">
          ${en ? 'SI BASE QUANTITY · QUANTITY SYMBOL:' : 'SI BASE QUANTITY · SIMBOL BESARAN:'} ${item.qtySym}
        </div>
        <h4>${en ? item.nameEn : item.name}</h4>
        <p style="font-size:0.9rem;color:var(--ink-secondary);margin:10px 0 14px">${en ? item.descEn : item.desc}</p>
        <div class="lab-insight" style="margin:0">
          <strong>${en ? 'Cambridge Examiner’s Note:' : 'Catatan Penguji Cambridge:'}</strong> ${en ? item.cambridgeNoteEn : item.cambridgeNote}
        </div>
      </div>
      <div class="bq-meta-grid">
        <div class="bq-meta-box"><span>${en ? 'Standard SI Unit' : 'Satuan SI Baku'}</span><strong>${en ? item.siUnitEn : item.siUnit}</strong></div>
        <div class="bq-meta-box"><span>${en ? 'Instrument' : 'Alat Ukur'}</span><strong>${en ? item.instrumentEn : item.instrument}</strong></div>
        <div class="bq-meta-box" style="grid-column:1/-1"><span>${en ? 'Modern SI Definition' : 'Definisi Modern (SI)'}</span><strong style="font-weight:500;font-size:0.84rem">${en ? item.modernDefEn : item.modernDef}</strong></div>
        <div class="bq-meta-box" style="grid-column:1/-1"><span>${en ? 'Natural Scale Range' : 'Rentang Skala Alam'}</span><strong style="font-weight:500;font-size:0.84rem">${en ? item.scaleRangeEn : item.scaleRange}</strong></div>
      </div>
    `;

    tabs.querySelectorAll('[data-bq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.bq;
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

/* --- §1.4 DERIVED QUANTITY SYNTHESIZER --- */
function initDerivedSynthesizer() {
  const btns = document.getElementById('synthBtns');
  const stage = document.getElementById('synthStage');
  let activeId = 'force';

  function draw() {
    const en = isEn();
    btns.innerHTML = DERIVED_SYNTH.map(
      (d) => `<button type="button" class="lab-chip ${d.id === activeId ? 'active' : ''}" data-synth="${d.id}">${en ? d.tabEn : d.tabId}</button>`
    ).join('');

    const d = DERIVED_SYNTH.find((x) => x.id === activeId);
    const blocks = en ? d.blocksEn : d.blocks;
    const blocksHtml = blocks
      .map((b) => (b.op ? `<span class="lego-op">${b.op}</span>` : `<span class="lego-block">${b.t}</span>`))
      .join('');

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">
        <div>
          <span class="plaque-kicker" style="margin:0">DERIVED QUANTITY · ${en ? d.formulaEn : d.formula}</span>
          <h4 style="color:#FAF8F4;font-size:1.55rem;margin-top:4px">${en ? d.nameEn : d.name}</h4>
        </div>
        <span class="mono-tag">${en ? 'BASE UNITS:' : 'SATUAN POKOK:'} ${d.baseBreakdown}</span>
      </div>
      <div class="synth-equation-flow">
        ${blocksHtml}
        <span class="lego-op">=</span>
        <span class="lego-result">${en ? d.resultEn : d.result}</span>
      </div>
      <p style="font-size:0.88rem;color:rgba(247,244,237,0.85)">
        <strong style="color:#D4AE66">${en ? 'Real-World Example:' : 'Contoh Nyata:'}</strong> ${en ? d.exampleEn : d.example}
      </p>
    `;

    btns.querySelectorAll('[data-synth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.synth;
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

/* --- §1.5 METRIC PREFIX LADDER --- */
function initMetricLadder() {
  const rungs = document.getElementById('metricLadderRungs');
  const inspector = document.getElementById('metricLadderInspector');
  let activeIdx = 2; // kilo

  function draw() {
    const en = isEn();
    rungs.innerHTML = METRIC_LADDER.map(
      (r, idx) => `
        <button type="button" class="ladder-rung ${idx === activeIdx ? 'active' : ''} ${r.isBase ? 'is-base' : ''}" data-rung="${idx}">
          <span><strong>${en ? r.nameEn : r.name}</strong> (${r.sym})</span>
          <span class="rung-pow">${r.pow}</span>
        </button>
      `
    ).join('');

    const r = METRIC_LADDER[activeIdx];
    inspector.innerHTML = `
      <span class="mono-tag">${en ? 'SCALE' : 'SKALA'} ${r.pow}</span>
      <h4 style="font-size:1.8rem;margin:12px 0 4px">${en ? r.nameEn : r.name} <span style="color:var(--accent-gold);font-family:var(--font-mono);font-size:1.25rem">(${r.sym})</span></h4>
      <div style="font-family:var(--font-mono);font-size:0.9rem;color:var(--ink-muted);margin-bottom:16px">
        ${en ? 'Multiplier:' : 'Faktor Pengali:'} <strong>${r.pow}</strong> = ${en ? r.decEn : r.dec}
      </div>
      <div class="bq-meta-box" style="margin-bottom:12px">
        <span>${en ? 'Objects & Phenomena at This Scale' : 'Contoh Benda & Fenomena di Skala Ini'}</span>
        <strong style="font-weight:500;font-size:0.88rem">${en ? r.scaleEn : r.scale}</strong>
      </div>
      <div class="lab-insight" style="margin:0">
        <strong>${en ? 'Conversion Rule:' : 'Aturan Konversi:'}</strong> ${en ? r.tipEn : r.tip}
      </div>
    `;

    rungs.querySelectorAll('[data-rung]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = parseInt(btn.dataset.rung, 10);
        draw();
      });
    });
  }
  onLangChange(draw);
  draw();
}

/* --- §1.5 STEP-BY-STEP SI UNIT CONVERTER --- */
function initStepConverter() {
  const mount = document.getElementById('mountConverterLab');
  let curCat = 'speed';

  function getCategories(en) {
    return {
      length: {
        tab: en ? 'Length' : 'Panjang',
        name: en ? 'Length' : 'Panjang (Length)',
        kind: en ? 'Base Quantity' : 'Besaran Pokok',
        isBase: true,
        si: 'm',
        units: [
          { id: 'km', label: en ? 'kilometre (km)' : 'kilometer (km)', f: 1000 },
          { id: 'm', label: en ? 'metre (m) — SI' : 'meter (m) — SI', f: 1 },
          { id: 'cm', label: en ? 'centimetre (cm)' : 'sentimeter (cm)', f: 0.01 },
          { id: 'mm', label: en ? 'millimetre (mm)' : 'milimeter (mm)', f: 0.001 }
        ],
        defVal: 3.5, defFrom: 'km', defTo: 'm'
      },
      mass: {
        tab: en ? 'Mass' : 'Massa',
        name: en ? 'Mass' : 'Massa (Mass)',
        kind: en ? 'Base Quantity' : 'Besaran Pokok',
        isBase: true,
        si: 'kg',
        units: [
          { id: 't', label: en ? 'tonne (t)' : 'ton (t)', f: 1000 },
          { id: 'kg', label: 'kilogram (kg) — SI', f: 1 },
          { id: 'g', label: 'gram (g)', f: 0.001 },
          { id: 'mg', label: en ? 'milligram (mg)' : 'miligram (mg)', f: 1e-6 }
        ],
        defVal: 750, defFrom: 'g', defTo: 'kg'
      },
      speed: {
        tab: en ? 'Speed' : 'Kelajuan',
        name: en ? 'Speed' : 'Kelajuan (Speed)',
        kind: en ? 'Derived Quantity (m/s)' : 'Besaran Turunan (m/s)',
        isBase: false,
        si: 'm/s',
        units: [
          { id: 'kmh', disp: en ? 'km/h' : 'km/jam', label: en ? 'km/h' : 'km/jam', f: 1 / 3.6 },
          { id: 'm/s', label: 'm/s — SI', f: 1 },
          { id: 'cm/s', label: 'cm/s', f: 0.01 }
        ],
        defVal: 108, defFrom: 'kmh', defTo: 'm/s'
      },
      volume: {
        tab: 'Volume',
        name: 'Volume',
        kind: en ? 'Derived Quantity (m³)' : 'Besaran Turunan (m³)',
        isBase: false,
        si: 'm³',
        units: [
          { id: 'm³', label: 'm³ — SI', f: 1 },
          { id: 'L', label: en ? 'litre (L / dm³)' : 'liter (L / dm³)', f: 0.001 },
          { id: 'cm³', label: 'cm³ (mL)', f: 1e-6 }
        ],
        defVal: 2500, defFrom: 'cm³', defTo: 'm³'
      },
      density: {
        tab: en ? 'Density' : 'Massa Jenis',
        name: en ? 'Density' : 'Massa Jenis (Density)',
        kind: en ? 'Derived Quantity (kg/m³)' : 'Besaran Turunan (kg/m³)',
        isBase: false,
        si: 'kg/m³',
        units: [
          { id: 'kg/m³', label: 'kg/m³ — SI', f: 1 },
          { id: 'g/cm³', label: 'g/cm³', f: 1000 }
        ],
        defVal: 2.7, defFrom: 'g/cm³', defTo: 'kg/m³'
      },
      temp: {
        tab: en ? 'Temperature' : 'Suhu',
        name: en ? 'Temperature' : 'Suhu (Temperature)',
        kind: en ? 'Base Quantity (K)' : 'Besaran Pokok (K)',
        isBase: true,
        si: 'K',
        isTemp: true,
        units: [
          { id: '°C', label: 'Celsius (°C)' },
          { id: 'K', label: 'Kelvin (K) — SI' },
          { id: '°F', label: 'Fahrenheit (°F)' }
        ],
        defVal: 27, defFrom: '°C', defTo: 'K'
      }
    };
  }

  const fmt = (n) => {
    if (!Number.isFinite(n)) return '—';
    if (n !== 0 && (Math.abs(n) < 0.0001 || Math.abs(n) >= 1e7)) return n.toExponential(3);
    return Number(n.toFixed(6)).toString();
  };

  function build() {
    const en = isEn();
    const categories = getCategories(en);
    const catKeys = Object.keys(categories);

    mount.innerHTML = `
      <div class="lab-bench">
        <div class="lab-header">
          <div class="lab-header-left">
            <span class="lab-badge">${en ? 'INTERACTIVE LAB · STEP-BY-STEP CONVERTER' : 'LABORATORIUM INTERAKTIF · STEP-BY-STEP CONVERTER'}</span>
            <h4>${en ? 'SI Unit Converter with Worked Calculation Steps' : 'Konverter Satuan SI dengan Langkah Perhitungan'}</h4>
          </div>
          <span class="mono-tag">${en ? '6 QUANTITY TYPES' : '6 KATEGORI BESARAN'}</span>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <div class="control-group">
              <div class="control-label-row">
                <span>${en ? 'Choose Quantity' : 'Pilih Besaran'}</span>
                <span class="control-value" id="scKind"></span>
              </div>
              <div class="lab-btn-row">
                ${catKeys
                  .map((k) => `<button type="button" class="lab-chip ${k === curCat ? 'active' : ''}" data-scat="${k}">${categories[k].tab}</button>`)
                  .join('')}
              </div>
            </div>

            <div class="control-group">
              <div class="control-label-row"><span>${en ? 'Value & From → To Units' : 'Nilai & Satuan Asal → Tujuan'}</span></div>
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
              <span class="plaque-kicker" id="scTitle"></span>
              <div class="converter-big-eq" id="scEq"></div>
              <div class="converter-step-line" id="scSiLine"></div>
            </div>
            <div class="lab-readouts">
              <div class="readout-box"><span>${en ? 'Category' : 'Kategori'}</span><strong id="scRKind" style="font-size:0.84rem"></strong></div>
              <div class="readout-box"><span>${en ? 'SI Unit' : 'Satuan SI'}</span><strong id="scRSI"></strong></div>
              <div class="readout-box"><span>${en ? 'In SI' : 'Dalam SI'}</span><strong id="scRSIVal"></strong></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const valEl = mount.querySelector('#scVal');
    const fromEl = mount.querySelector('#scFrom');
    const toEl = mount.querySelector('#scTo');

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
      const fU = c.units.find((u) => u.id === fromEl.value) || c.units[0];
      const tU = c.units.find((u) => u.id === toEl.value) || c.units[0];
      const fDisp = fU.disp || fU.id;
      const tDisp = tU.disp || tU.id;
      let siVal = 0;
      let outVal = 0;
      let stepText = '';

      if (c.isTemp) {
        const toC = fU.id === '°C' ? v : fU.id === 'K' ? v - 273 : ((v - 32) * 5) / 9;
        siVal = toC + 273;
        outVal = tU.id === '°C' ? toC : tU.id === 'K' ? siVal : (toC * 9) / 5 + 32;
        stepText = en
          ? `<strong>Step:</strong> Convert to Celsius (${fmt(toC)} °C), then T(K) = ${fmt(toC)} + 273 = <strong>${fmt(siVal)} K</strong>.`
          : `<strong>Langkah:</strong> Ubah ke Celsius (${fmt(toC)} °C), lalu T(K) = ${fmt(toC)} + 273 = <strong>${fmt(siVal)} K</strong>.`;
      } else {
        siVal = v * fU.f;
        outVal = siVal / tU.f;
        const ratio = fU.f / tU.f;
        stepText =
          ratio >= 1
            ? `<strong>${en ? 'Step:' : 'Langkah:'}</strong> 1 ${fDisp} = ${fmt(ratio)} ${tDisp} → ${v} × ${fmt(ratio)} = <strong>${fmt(outVal)} ${tDisp}</strong>.`
            : `<strong>${en ? 'Step:' : 'Langkah:'}</strong> 1 ${tDisp} = ${fmt(1 / ratio)} ${fDisp} → ${v} ÷ ${fmt(1 / ratio)} = <strong>${fmt(outVal)} ${tDisp}</strong>.`;
      }

      mount.querySelector('#scKind').textContent = c.kind;
      mount.querySelector('#scTitle').textContent = `${c.name.toUpperCase()} · ${c.kind.toUpperCase()}`;
      mount.querySelector('#scEq').textContent = `${v} ${fDisp} = ${fmt(outVal)} ${tDisp}`;
      mount.querySelector('#scSiLine').textContent = `${en ? 'Standard SI Equivalent:' : 'Ekuivalen SI Baku:'} ${fmt(siVal)} ${c.si}`;
      mount.querySelector('#scRKind').textContent = c.isBase ? (en ? 'Base' : 'Pokok') : (en ? 'Derived' : 'Turunan');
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

  onLangChange(build);
  build();
}

/* --- §1.6 INTERACTIVE VIRTUAL VERNIER CALIPER --- */
function initVernierCaliper() {
  const slider = document.getElementById('vernierSlider');
  const svg = document.getElementById('vernierSvg');
  const randBtn = document.getElementById('vernierRandomBtn');

  function render() {
    const en = isEn();
    const val = parseFloat(slider.value);
    const totalHundredths = Math.round(val * 100);
    const mainTenths = Math.floor(totalHundredths / 10);
    const suCm = mainTenths / 10;
    const snIdx = totalHundredths % 10;
    const snCm = snIdx * 0.01;

    document.getElementById('vernierTargetLabel').textContent = `${val.toFixed(2)} cm`;
    document.getElementById('vReadSU').textContent = `${suCm.toFixed(1)} cm`;
    document.getElementById('vReadSN').textContent = `${snIdx} × 0.01 = ${snCm.toFixed(2)} cm`;
    document.getElementById('vReadTotal').textContent = `${val.toFixed(2)} cm`;
    document.getElementById('vernierExplain').innerHTML = en
      ? `<strong>How to Read:</strong> The <strong>0</strong> mark on the Vernier Scale (bottom) sits just past <strong>${suCm.toFixed(1)} cm</strong> on the Main Scale. Vernier mark <strong>#${snIdx}</strong> (green) aligns directly with a Main Scale line → <strong>${suCm.toFixed(1)} + ${snCm.toFixed(2)} = ${val.toFixed(2)} cm</strong>.`
      : `<strong>Cara Baca:</strong> Garis angka <strong>0</strong> pada Skala Nonius (bawah) terletak sedikit di kanan garis <strong>${suCm.toFixed(1)} cm</strong> Skala Utama. Garis Nonius ke-<strong>${snIdx}</strong> (hijau) berimpit lurus dengan Skala Utama → <strong>${suCm.toFixed(1)} + ${snCm.toFixed(2)} = ${val.toFixed(2)} cm</strong>.`;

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
      const stroke = isSuTick ? 'var(--accent-gold)' : 'var(--ink-primary)';
      mainTicks += `<line x1="${x}" y1="${104 - len}" x2="${x}" y2="104" stroke="${stroke}" stroke-width="${isSuTick ? 2.6 : isCm ? 2 : 1.2}"/>`;
      if (isCm) {
        mainTicks += `<text x="${x}" y="58" fill="var(--ink-primary)" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">${mm / 10} cm</text>`;
      }
    }

    const vZeroX = xOfCm(val);
    let vernierTicks = '';
    for (let i = 0; i <= 10; i++) {
      const vx = vZeroX + i * 0.9 * pxPerMm;
      const isAligned = i === snIdx;
      const len = i % 5 === 0 ? 28 : 18;
      const color = isAligned ? 'var(--accent-emerald)' : 'var(--ink-primary)';
      vernierTicks += `<line x1="${vx}" y1="106" x2="${vx}" y2="${106 + len}" stroke="${color}" stroke-width="${isAligned ? 3 : 1.4}"/>`;
      if (i % 2 === 0 || isAligned || i === 5) {
        vernierTicks += `<text x="${vx}" y="152" fill="${color}" font-size="${isAligned ? 12 : 10.5}" font-weight="${isAligned ? 700 : 500}" font-family="monospace" text-anchor="middle">${i}</text>`;
      }
      if (isAligned) {
        vernierTicks += `<line x1="${vx}" y1="68" x2="${vx}" y2="165" stroke="var(--accent-emerald)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        vernierTicks += `<circle cx="${vx}" cy="105" r="5" fill="var(--accent-emerald)" opacity="0.35"/>`;
      }
    }

    svg.innerHTML = `
      <rect width="620" height="210" fill="var(--bg-primary)"/>
      <text x="18" y="24" fill="var(--accent-gold)" font-size="10.5" font-weight="700" font-family="monospace">${en ? 'MAIN SCALE (cm)' : 'SKALA UTAMA (MAIN SCALE · cm)'}</text>
      <rect x="18" y="36" width="584" height="68" rx="4" fill="var(--bg-tinted)" stroke="var(--accent-gold)" stroke-width="1.5"/>
      ${mainTicks}
      <rect x="${vZeroX - 24}" y="106" width="${10 * 0.9 * pxPerMm + 48}" height="64" rx="5" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="1.6"/>
      ${vernierTicks}
      <text x="${vZeroX + 4 * pxPerMm}" y="192" fill="var(--accent-emerald)" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">${en ? `VERNIER SCALE (ALIGNED AT MARK #${snIdx})` : `SKALA NONIUS (BERIMPIT DI GARIS KE-${snIdx})`}</text>
    `;
  }

  slider.addEventListener('input', render);
  randBtn.addEventListener('click', () => {
    const r = (0.7 + Math.random() * 3.8).toFixed(2);
    slider.value = r;
    render();
  });
  onLangChange(render);
  render();
}

/* --- §1.6 ACCURACY VS PRECISION 4-TARGET VISUAL --- */
function initAccuracyTargets() {
  const configs = [
    {
      title: 'Akurat & Presisi',
      titleEn: 'Accurate & Precise',
      desc: 'Semua hasil tepat di pusat dan sangat konsisten (ideal!).',
      descEn: 'All readings hit the bullseye and cluster tightly together (ideal!).',
      dots: [[48,48],[51,49],[49,52],[50,47]],
      color: 'var(--accent-emerald)'
    },
    {
      title: 'Presisi, Tidak Akurat',
      titleEn: 'Precise, Not Accurate',
      desc: 'Sangat konsisten tapi meleset seragam (ciri khas Zero Error!).',
      descEn: 'Tightly clustered yet consistently offset (classic Zero Error!).',
      dots: [[72,30],[75,33],[70,34],[74,29]],
      color: 'var(--accent-gold)'
    },
    {
      title: 'Akurat Rata-rata, Tidak Presisi',
      titleEn: 'Accurate Mean, Not Precise',
      desc: 'Tersebar agak luas, namun nilai rata-ratanya dekat pusat.',
      descEn: 'Widely scattered, though their average falls close to the centre.',
      dots: [[32,42],[66,54],[46,30],[56,68]],
      color: 'var(--accent-cerulean)'
    },
    {
      title: 'Tidak Akurat & Tidak Presisi',
      titleEn: 'Neither Accurate Nor Precise',
      desc: 'Tersebar acak jauh dari target (galat acak & paralaks besar).',
      descEn: 'Scattered randomly far from target (large random & parallax errors).',
      dots: [[20,25],[80,74],[24,78],[74,22]],
      color: 'var(--accent-crimson)'
    }
  ];

  function draw() {
    const en = isEn();
    document.getElementById('accuracyGrid').innerHTML = configs
      .map(
        (c) => `
          <div class="target-card">
            <svg viewBox="0 0 100 100" aria-label="${en ? c.titleEn : c.title}">
              <circle cx="50" cy="50" r="44" fill="var(--bg-primary)" stroke="var(--border-strong)" stroke-width="1.4"/>
              <circle cx="50" cy="50" r="30" fill="none" stroke="var(--border-strong)" stroke-width="1.2"/>
              <circle cx="50" cy="50" r="15" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.4"/>
              <circle cx="50" cy="50" r="3" fill="var(--ink-primary)"/>
              ${c.dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c.color}" stroke="var(--bg-elevated)" stroke-width="1"/>`).join('')}
            </svg>
            <h5>${en ? c.titleEn : c.title}</h5>
            <p>${en ? c.descEn : c.desc}</p>
          </div>
        `
      )
      .join('');
  }

  onLangChange(draw);
  draw();
}

/* --- §1.6 PARALLAX & ZERO ERROR LAB --- */
function initParallaxLab() {
  const container = document.getElementById('mountParallaxLab');
  let trueLength = 5.4;
  let eyeAngle = 0;
  let zeroError = 0;

  function build() {
    const en = isEn();
    container.innerHTML = `
      <div class="lab-bench">
        <div class="lab-header">
          <div class="lab-header-left">
            <span class="lab-badge">${en ? 'INTERACTIVE LAB 1.4 · MEASUREMENT ERRORS' : 'LABORATORIUM INTERAKTIF 1.4 · GALAT PENGUKURAN'}</span>
            <h4>${en ? 'Parallax & Zero Error Simulator' : 'Simulator Kesalahan Paralaks & Zero Error'}</h4>
          </div>
          <span class="mono-tag">${en ? '90° EYE LEVEL' : 'SUDUT MATA 90°'}</span>
        </div>
        <div class="lab-body">
          <div class="lab-controls">
            <div class="control-group">
              <div class="control-label-row"><span>${en ? 'True Block Length' : 'Panjang Sebenarnya Balok'}</span><span class="control-value" id="pTrueVal">${trueLength.toFixed(1)} cm</span></div>
              <input type="range" id="pTrueSlider" min="2.0" max="8.0" step="0.1" value="${trueLength}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>${en ? 'Eye Viewing Angle (0° = Perpendicular)' : 'Sudut Pandang Mata (0° = Tegak Lurus)'}</span><span class="control-value" id="pAngleVal"></span></div>
              <input type="range" id="pAngleSlider" min="-35" max="35" step="1" value="${eyeAngle}" />
            </div>
            <div class="control-group">
              <div class="control-label-row"><span>${en ? 'Instrument Zero Error' : 'Zero Error Alat Ukur'}</span><span class="control-value" id="pZeroVal"></span></div>
              <div class="lab-btn-row">
                <button type="button" class="lab-chip ${zeroError === 0 ? 'active' : ''}" data-pzero="0">${en ? 'Normal (0.0 cm)' : 'Normal (0.0 cm)'}</button>
                <button type="button" class="lab-chip ${zeroError === 0.4 ? 'active' : ''}" data-pzero="0.4">+0.4 cm</button>
                <button type="button" class="lab-chip ${zeroError === -0.3 ? 'active' : ''}" data-pzero="-0.3">−0.3 cm</button>
              </div>
            </div>
            <div class="lab-insight" id="pInsight"></div>
          </div>
          <div class="lab-visual">
            <div class="lab-canvas-wrap"><svg id="pSvg" viewBox="0 0 460 225"></svg></div>
            <div class="lab-readouts">
              <div class="readout-box"><span>${en ? 'True Value' : 'Nilai Sejati'}</span><strong id="pRTrue"></strong></div>
              <div class="readout-box"><span>${en ? 'Observed' : 'Terbaca'}</span><strong id="pRRead"></strong></div>
              <div class="readout-box"><span>${en ? 'Error' : 'Galat'}</span><strong id="pRErr"></strong></div>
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
      container.querySelector('#pAngleVal').textContent = eyeAngle === 0 ? (en ? '0° (Perpendicular)' : '0° (Tegak Lurus)') : `${eyeAngle > 0 ? '+' : ''}${eyeAngle}°`;
      container.querySelector('#pZeroVal').textContent = `${zeroError >= 0 ? '+' : ''}${zeroError.toFixed(1)} cm`;
      container.querySelector('#pRTrue').textContent = `${trueLength.toFixed(2)} cm`;
      container.querySelector('#pRRead').textContent = `${perceived.toFixed(2)} cm`;
      const errEl = container.querySelector('#pRErr');
      errEl.textContent = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm`;
      errEl.style.color = Math.abs(diff) < 0.05 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

      container.querySelector('#pInsight').innerHTML =
        Math.abs(eyeAngle) <= 2 && zeroError === 0
          ? (en ? '<strong>Spot On!</strong> Your line of sight is perpendicular (90°) with zero systematic error.' : '<strong>Sempurna!</strong> Garis pandang tegak lurus (90°) dan bebas zero error.')
          : (en
              ? `<strong>Measurement Error ${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm:</strong> Return eye angle to 0° and align the object edge accurately with the 0 mark.`
              : `<strong>Terjadi Galat ${diff >= 0 ? '+' : ''}${diff.toFixed(2)} cm:</strong> Ubah sudut mata ke 0° dan pastikan titik awal tepat pada angka 0 mistar.`);

      const x0 = 40, px = 38, rulerY = 148, blockY = 112, eyeY = 38;
      const bStart = x0 + zeroError * px;
      const bW = trueLength * px;
      const pX = Math.min(430, Math.max(30, x0 + perceived * px));
      const eyeX = Math.min(425, Math.max(35, bStart + bW + Math.tan((eyeAngle * Math.PI) / 180) * (blockY - eyeY)));
      const sightCol = Math.abs(eyeAngle) <= 2 ? 'var(--accent-emerald)' : 'var(--accent-crimson)';

      let ticks = '';
      for (let i = 0; i <= 100; i++) {
        const tx = x0 + (i / 10) * px;
        const isCm = i % 10 === 0;
        const h = isCm ? 20 : i % 5 === 0 ? 14 : 8;
        ticks += `<line x1="${tx}" y1="${rulerY}" x2="${tx}" y2="${rulerY + h}" stroke="var(--ink-primary)" stroke-width="${isCm ? 1.5 : 0.85}"/>`;
        if (isCm) ticks += `<text x="${tx}" y="${rulerY + 34}" fill="var(--ink-secondary)" font-size="10" font-family="monospace" text-anchor="middle">${i / 10}</text>`;
      }

      svg.innerHTML = `
        <rect width="460" height="225" fill="var(--bg-primary)"/>
        <rect x="26" y="${rulerY}" width="408" height="48" rx="5" fill="var(--bg-tinted)" stroke="var(--accent-gold)" stroke-width="1.5"/>
        ${ticks}
        <rect x="${bStart}" y="${blockY}" width="${bW}" height="34" rx="4" fill="#1E293B" stroke="var(--accent-gold)" stroke-width="1.5"/>
        <text x="${bStart + bW / 2}" y="${blockY + 21}" fill="#FAF8F4" font-size="10.5" font-family="monospace" text-anchor="middle">${en ? 'BLOCK' : 'BALOK'} (${trueLength.toFixed(1)} cm)</text>
        <line x1="${eyeX}" y1="${eyeY}" x2="${pX}" y2="${rulerY + 2}" stroke="${sightCol}" stroke-width="2" stroke-dasharray="5 3"/>
        <polygon points="${pX},${rulerY - 2} ${pX - 5},${rulerY - 10} ${pX + 5},${rulerY - 10}" fill="${sightCol}"/>
        <ellipse cx="${eyeX}" cy="${eyeY}" rx="17" ry="10" fill="var(--bg-elevated)" stroke="${sightCol}" stroke-width="2"/>
        <circle cx="${eyeX}" cy="${eyeY}" r="5" fill="${sightCol}"/>
        <text x="${eyeX}" y="${eyeY - 16}" fill="${sightCol}" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">${en ? 'EYE' : 'MATA'} (${eyeAngle}°)</text>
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

  onLangChange(build);
  build();
}

/* --- INLINE QUICK CONCEPT CHECKS --- */
function initInlineChecks() {
  document.querySelectorAll('[data-inline-check]').forEach((box) => {
    const id = box.dataset.inlineCheck;
    const q = INLINE_CHECKS[id];
    let picked = store.inlineChecks[id] ? q.answer : null;

    function draw() {
      const en = isEn();
      box.innerHTML = `
        <div class="inline-check-head">
          <span class="mono-tag">${en && q.badgeEn ? q.badgeEn : q.badge}</span>
          ${picked !== null ? `<span style="font-size:0.78rem;font-weight:700;color:${picked === q.answer ? 'var(--accent-emerald)' : 'var(--accent-crimson)'}">${picked === q.answer ? (en ? '✓ Mastered' : '✓ Dikuasai') : (en ? 'Review the explanation below' : 'Coba pahami pembahasannya')}</span>` : ''}
        </div>
        <div class="inline-check-q">${en && q.questionEn ? q.questionEn : q.question}</div>
        <div class="inline-check-opts">
          ${(en && q.optionsEn ? q.optionsEn : q.options)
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
        ${picked !== null ? `<div class="inline-check-fb">${en && q.explanationEn ? q.explanationEn : q.explanation}</div>` : ''}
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
    onLangChange(draw);
    draw();
  });
}

/* --- §1.7 STEP-BY-STEP WORKED EXAMPLES --- */
function initWorkedExamples() {
  const container = document.getElementById('workedExamplesList');
  const revealed = {};
  WORKED_EXAMPLES.forEach((w) => { revealed[w.id] = 0; });

  function draw() {
    const en = isEn();
    container.innerHTML = WORKED_EXAMPLES.map((w) => {
      const count = revealed[w.id];
      const stepsArr = en && w.stepsEn ? w.stepsEn : w.steps;
      const shownSteps = stepsArr.slice(0, count);
      const isDone = count >= stepsArr.length;
      return `
        <article class="worked-card">
          <div class="worked-head">
            <div>
              <span class="mono-tag">${en && w.numEn ? w.numEn : w.num}</span>
              <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:8px">${en && w.tagEn ? w.tagEn : w.tag}</span>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold)">
              ${count} / ${stepsArr.length} ${en ? 'Steps' : 'Langkah'}
            </span>
          </div>
          <div class="worked-body">
            <p class="worked-problem">${en && w.problemEn ? w.problemEn : w.problem}</p>
            ${
              shownSteps.length
                ? `<div class="worked-steps">${shownSteps
                    .map((s, idx) => `<div class="worked-step ${idx === stepsArr.length - 1 ? 'final-step' : ''}">${s}</div>`)
                    .join('')}</div>`
                : ''
            }
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              ${
                !isDone
                  ? `<button type="button" class="btn btn-primary btn-sm" data-we-next="${w.id}">${count === 0 ? (en ? 'Reveal Step 1 →' : 'Buka Langkah 1 →') : (en ? `Reveal Step ${count + 1} →` : `Buka Langkah ${count + 1} →`)}</button>
                     <button type="button" class="btn btn-outline btn-sm" data-we-all="${w.id}">${en ? 'Show All Steps' : 'Tampilkan Semua'}</button>`
                  : `<button type="button" class="btn btn-ghost btn-sm" data-we-reset="${w.id}">${en ? '↺ Hide & Repeat' : '↺ Sembunyikan &amp; Ulangi'}</button>`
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
  onLangChange(draw);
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

  onLangChange(render);
  render();
  return render;
}

/* ==================== BOOTSTRAP ==================== */
document.addEventListener('DOMContentLoaded', () => {
  let rerenderQuiz = () => {};
  const mountVideos = () => renderVideoSalon('measurement', document.getElementById('ch1VideoSalonMount'));
  const mountMissions = () => mountLabMissions('measurement', document.getElementById('ch1MissionsMount'), { onChange: updateChapterProgress });

  initSharedChrome({
    onProgressReset: () => {
      renderObjectives();
      initInlineChecks();
      mountMissions();
      rerenderQuiz();
      updateChapterProgress();
    },
    onLangSwitch: () => {
      renderObjectives();
      mountMissions();
      mountVideos();
      updateChapterProgress();
    }
  });

  initFontControls();
  initScrollSpy();
  renderObjectives();
  initClassifier();
  initBaseQtyExplorer();
  initDerivedSynthesizer();
  initMetricLadder();
  initStepConverter();
  initVernierCaliper();
  initAccuracyTargets();
  initParallaxLab();
  mountMissions();
  initInlineChecks();
  initWorkedExamples();
  mountVideos();
  rerenderQuiz = initChapterQuiz();
  updateChapterProgress();
});
