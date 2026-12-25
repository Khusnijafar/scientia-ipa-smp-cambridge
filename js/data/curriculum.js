import { BIOCHEM_UNITS } from './curriculum-biochem.js';

const PHYSICS_UNITS = [
  {
    id: 'measurement',
    number: 'Bab 01',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7',
    osnDomain: 'Pengukuran & Zat',
    shortTitle: 'Besaran, Satuan & Pengukuran',
    title: 'Besaran Pokok, Besaran Turunan, Satuan & Pengukuran',
    enTitle: 'Physical Quantities, SI Units & Scientific Enquiry',
    syllabusCode: '7TW.01 – 7TW.05',
    strand: 'Thinking & Working Scientifically',
    image: 'assets/images/unit-measurement.jpg',
    plateCaption: 'Instrumen ukur klasik: jangka sorong kuningan, anak timbangan standar, dan kronometer presisi.',
    summary: 'Menguasai 7 Besaran Pokok SI, Besaran Turunan, sistem satuan baku & awalan metrik, membaca jangka sorong/mikrometer, kesalahan paralaks, serta metode ilmiah.',
    overview: 'Fondasi seluruh IPA Fisika SMP dan Olimpiade Sains Nasional: memahami 7 Besaran Pokok, analisis satuan Besaran Turunan, konversi SI tanpa terjebak pangkat 2D/3D, serta ketelitian pengukuran ilmiah.',
    objectives: [
      'Menyebutkan 7 Besaran Pokok (SI Base Quantities) beserta simbol, satuan internasional, dan alat ukurnya.',
      'Membedakan Besaran Pokok dengan Besaran Turunan (Derived Quantities) serta menuliskan penurunan satuannya.',
      'Mengonversi satuan SI menggunakan awalan metrik (kilo-, centi-, milli-, micro-) dan satuan baku vs tak baku.',
      'Membedakan ketepatan (accuracy) dan ketelitian (precision) serta menghindari kesalahan paralaks (parallax error).',
      'Menentukan variabel bebas (independent), terikat (dependent), dan kontrol (control) pada suatu fair test.'
    ],
    concepts: [
      {
        index: 'Konsep 1.1',
        title: '7 Besaran Pokok & Satuan SI (Base Quantities)',
        body: 'Besaran Pokok adalah besaran fundamental yang satuannya ditetapkan secara internasional (SI) dan tidak diturunkan dari besaran lain.',
        bullets: [
          '<strong>Panjang (l):</strong> meter (m) — <strong>Massa (m):</strong> kilogram (kg) — <strong>Waktu (t):</strong> sekon (s).',
          '<strong>Suhu (T):</strong> kelvin (K) — <strong>Arus Listrik (I):</strong> ampere (A).',
          '<strong>Intensitas Cahaya:</strong> candela (cd) — <strong>Jumlah Zat (n):</strong> mole (mol).'
        ]
      },
      {
        index: 'Konsep 1.2',
        title: 'Besaran Turunan (Derived Quantities)',
        body: 'Besaran Turunan dibentuk dari perkalian atau pembagian Besaran Pokok — sering muncul di OSN untuk analisis satuan.',
        bullets: [
          '<strong>Luas (m²), Volume (m³), Kelajuan (m/s), Massa Jenis (kg/m³).</strong>',
          '<strong>Gaya (N = kg·m/s²), Energi (J = kg·m²/s²), Daya (W = kg·m²/s³).</strong>'
        ]
      }
    ],
    formula: {
      title: 'Konversi Satuan & Massa Jenis',
      equation: 'ρ = m / V   |   1 km/jam = 1/3,6 m/s',
      variables: [
        { symbol: 'ρ (rho)', desc: 'Massa jenis (kg/m³) — 1 g/cm³ = 1.000 kg/m³' },
        { symbol: 'T (K)', desc: 'Suhu SI Kelvin: T(K) = t(°C) + 273' },
        { symbol: '1 m³', desc: '1.000 liter (dm³) = 1.000.000 cm³' }
      ],
      example: 'Contoh OSN: Daya (Watt) diturunkan dari besaran pokok panjang, massa, dan waktu (kg·m²/s³).'
    },
    diagramTitle: 'Fig. 1.1 — Menghindari Kesalahan Paralaks',
    diagramSvg: `<svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="122" width="380" height="38" rx="6" fill="#F3EFE7" stroke="#B38636" stroke-width="1.5"/><rect x="60" y="96" width="160" height="24" rx="4" fill="#0F1F3A"/><line x1="220" y1="30" x2="220" y2="122" stroke="#215B4C" stroke-width="2" stroke-dasharray="4 3"/><circle cx="220" cy="24" r="9" fill="#215B4C" opacity="0.2" stroke="#215B4C" stroke-width="1.8"/><text x="220" y="12" fill="#215B4C" font-size="10" font-weight="700" text-anchor="middle">TEPAT (90°)</text></svg>`,
    misconception: {
      myth: '“Hasil yang selalu sama (konsisten) pasti sudah akurat.”',
      truth: 'Konsisten berarti <strong>presisi</strong>, belum tentu <strong>akurat</strong> jika alat memiliki <em>zero error</em>.'
    },
    curiosity: {
      title: '1 Meter Kini Diukur dari Cahaya!',
      body: 'Sejak 1983, 1 meter didefinisikan dari jarak tempuh cahaya di ruang hampa selama 1/299.792.458 detik — standar abadi yang tidak pernah memuai.'
    },
    vocab: [
      { en: 'Base Quantity', id: 'Besaran Pokok' },
      { en: 'Derived Quantity', id: 'Besaran Turunan' },
      { en: 'SI Units', id: 'Satuan Internasional' },
      { en: 'Parallax Error', id: 'Kesalahan Paralaks' }
    ],
    labId: 'measurement'
  },

  {
    id: 'gravity',
    number: 'Bab 02',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7',
    osnDomain: 'Mekanika & Gaya',
    shortTitle: 'Gaya, Gravitasi & Massa',
    title: 'Gaya, Gravitasi, Berat & Massa',
    enTitle: 'Forces, Gravity, Weight & Mass',
    syllabusCode: '7Pf.01 – 7Pf.04',
    strand: 'Forces & Space',
    image: 'assets/images/unit-gravity.jpg',
    plateCaption: 'Interaksi medan gravitasi Bumi–Bulan, neraca lengan kuningan, dan eksperimen jatuh bebas ruang hampa.',
    summary: 'Membedah perbedaan fundamental Massa (kg) dan Berat (N), medan gravitasi planet (g), gerak jatuh bebas di ruang hampa, serta gaya seimbang dan tak seimbang.',
    overview: 'Menguasai konsep gaya sentuh vs tak sentuh, pembacaan newtonmeter, persamaan W = m × g, hambatan udara & kecepatan terminal, hingga resultan gaya seimbang dan tak seimbang.',
    objectives: [
      'Membedakan massa (mass, kg) sebagai jumlah materi dengan berat (weight, N) sebagai gaya tarik gravitasi.',
      'Menghitung berat benda di berbagai planet menggunakan persamaan W = m × g.',
      'Menjelaskan pengaruh hambatan udara (air resistance) dan jatuh bebas di ruang hampa (vacuum).',
      'Menggambarkan diagram panah gaya untuk gaya seimbang (balanced) dan tak seimbang (unbalanced).'
    ],
    concepts: [
      {
        index: 'Konsep 2.1',
        title: 'Massa (kg) vs Berat (N)',
        body: 'Massa tetap sama di seluruh semesta, sedangkan berat berubah mengikuti kuat medan gravitasi g.',
        bullets: [
          '<strong>Massa (m):</strong> jumlah materi dalam kilogram (kg).',
          '<strong>Berat (W):</strong> gaya gravitasi W = m × g dalam newton (N).'
        ]
      },
      {
        index: 'Konsep 2.2',
        title: 'Gaya Seimbang & Hukum Gravitasi',
        body: 'Gaya seimbang (ΣF = 0) mempertahankan benda diam atau melaju dengan kecepatan konstan.',
        bullets: [
          '<strong>OSN Insight:</strong> Gaya gravitasi berbanding terbalik dengan kuadrat jarak (F ∝ 1/r²). Jika jarak menjadi 3×, gaya menjadi 1/9×!'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Berat & Gravitasi Universal',
      equation: 'W = m × g   |   F ∝ 1 / r²',
      variables: [
        { symbol: 'W', desc: 'Berat benda dalam newton (N)' },
        { symbol: 'm', desc: 'Massa benda dalam kilogram (kg)' },
        { symbol: 'g', desc: 'Kuat medan gravitasi (Bumi ≈ 9,8–10 N/kg; Bulan ≈ 1,6 N/kg)' }
      ],
      example: 'Contoh OSN Semi Final 2025: Jika jarak antar planet menjadi 3 kali semula, gaya gravitasinya menyusut menjadi 1/9 kali semula.'
    },
    diagramTitle: 'Fig. 2.1 — Diagram Gaya Seimbang',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="124" width="340" height="12" rx="4" fill="#EAE4D8" stroke="#0F1F3A" stroke-width="1.4"/><rect x="155" y="92" width="110" height="32" rx="4" fill="#0F1F3A" stroke="#B38636" stroke-width="1.6"/><text x="210" y="112" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">m = 2 kg</text><line x1="210" y1="92" x2="210" y2="28" stroke="#215B4C" stroke-width="3"/><polygon points="210,18 203,32 217,32" fill="#215B4C"/><text x="224" y="44" fill="#215B4C" font-size="11" font-weight="700">Contact Force = 20 N</text><line x1="210" y1="124" x2="210" y2="176" stroke="#9A3F32" stroke-width="3"/><polygon points="210,186 203,172 217,172" fill="#9A3F32"/><text x="224" y="166" fill="#9A3F32" font-size="11" font-weight="700">Weight = 20 N</text></svg>`,
    misconception: {
      myth: '“Di orbit ISS tidak ada gravitasi sehingga astronot melayang.”',
      truth: 'Gravitasi di ISS masih ~90%! Astronot melayang karena terus jatuh bebas melingkari Bumi.'
    },
    curiosity: {
      title: 'Eksperimen Palu & Bulu Elang di Bulan (1971)',
      body: 'Astronot Apollo 15 David Scott menjatuhkan palu dan bulu elang bersamaan di Bulan yang hampa udara — keduanya mendarat pada detik yang persis sama.'
    },
    vocab: [
      { en: 'Mass (kg)', id: 'Massa' },
      { en: 'Weight (N)', id: 'Berat' },
      { en: 'Air Resistance', id: 'Hambatan Udara' },
      { en: 'Balanced Forces', id: 'Gaya Seimbang' }
    ],
    labId: 'gravity'
  },

  {
    id: 'energy',
    number: 'Bab 03',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7',
    osnDomain: 'Usaha & Energi',
    shortTitle: 'Energi, Usaha & Diagram Sankey',
    title: 'Simpanan Energi, Transfer, Kekekalan & Efisiensi',
    enTitle: 'Energy Stores, Transfers, Work & Efficiency',
    syllabusCode: '7Pe.01 – 7Pe.03 · 8Pf',
    strand: 'Energy & Efficiency',
    image: 'assets/images/unit-energy.jpg',
    plateCaption: 'Transformasi energi lintas sistem: radiasi surya, turbin angin, ayunan Newton, dan filamen pijar.',
    summary: 'Menguasai model Cambridge 8 Simpanan Energi, Hukum Kekekalan Energi Mekanik (Ek + Ep), Diagram Sankey, Efisiensi, dan konsep Usaha–Daya untuk SMP & OSN.',
    overview: 'Dari model simpanan energi Cambridge Stage 7 hingga perhitungan energi mekanik (Ep = mgh, Ek = ½mv²) dan perbandingan Ek/Ep yang sangat sering diujikan pada OSN Provinsi & Final SMP.',
    objectives: [
      'Menyebutkan 8 simpanan energi utama dan 4 jalur transfer energi dalam kerangka Cambridge.',
      'Menerapkan Hukum Kekekalan Energi dan menghitung efisiensi dari Diagram Sankey.',
      'Menghitung Usaha (W = F × s), Energi Potensial (Ep = mgh), Energi Kinetik (Ek = ½mv²), dan Daya (P = E / t).',
      'Menganalisis rasio Ek/Ep pada benda jatuh bebas tanpa gesekan (gaya soal OSN Final).'
    ],
    concepts: [
      {
        index: 'Konsep 3.1',
        title: '8 Simpanan Energi & Diagram Sankey',
        body: 'Energi tersimpan dalam Chemical, Kinetic, Gravitational Potential, Elastic Potential, Thermal, Electrostatic, Magnetic, dan Nuclear.',
        bullets: [
          '<strong>Diagram Sankey:</strong> lebar panah sebanding dengan besar energi input, berguna (<em>useful</em>), dan terdisipasi (<em>wasted</em>).',
          '<strong>Efisiensi:</strong> η = (E_useful / E_total) × 100%.'
        ]
      },
      {
        index: 'Konsep 3.2',
        title: 'Kekekalan Energi Mekanik (Target OSN)',
        body: 'Saat benda jatuh tanpa hambatan udara, berkurangnya Energi Potensial berubah seutuhnya menjadi Energi Kinetik.',
        bullets: [
          '<strong>Ep = m · g · h</strong> dan <strong>Ek = ½ · m · v²</strong>.',
          '<strong>Trik Cepat OSN:</strong> Jika benda dilepas dari ketinggian h₀, pada ketinggian h maka <strong>Ek / Ep = (h₀ − h) / h</strong> (tidak bergantung pada massa!).'
        ]
      }
    ],
    formula: {
      title: 'Energi Mekanik, Usaha & Efisiensi',
      equation: 'Ep = mgh  |  Ek = ½mv²  |  η = (E_out/E_in)×100%',
      variables: [
        { symbol: 'Ep, Ek', desc: 'Energi potensial & kinetik dalam Joule (J)' },
        { symbol: 'W = F·s', desc: 'Usaha mekanik (J) = Gaya (N) × Perpindahan searah (m)' },
        { symbol: 'P = E/t', desc: 'Daya dalam Watt (W = J/s)' }
      ],
      example: 'Contoh OSN Final 2025: Bola dilepas dari 3,5 m; pada ketinggian 2 m maka Ek/Ep = (3,5 − 2) / 2 = 1,5 / 2 = 3/4!'
    },
    diagramTitle: 'Fig. 3.1 — Diagram Sankey Lampu LED (100 J)',
    diagramSvg: `<svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="24" y="45" width="120" height="80" fill="#0F1F3A"/><text x="84" y="81" fill="#FAF8F4" font-size="11" font-weight="700" text-anchor="middle">Input 100 J</text><path d="M144 45 H315 V33 L360 75 L315 117 V105 H144 Z" fill="#215B4C"/><text x="236" y="79" fill="#FAF8F4" font-size="11" font-weight="700" text-anchor="middle">Useful Light: 75 J (75%)</text><path d="M144 105 C195 105 210 125 210 156 L220 156 L200 182 L180 156 L190 156 C190 135 178 125 144 125 Z" fill="#9A3F32"/><text x="246" y="166" fill="#9A3F32" font-size="11" font-weight="700">Wasted Thermal: 25 J</text></svg>`,
    misconception: {
      myth: '“Energi habis dan musnah ketika benda berhenti bergerak.”',
      truth: 'Energi tidak pernah musnah; energi mekaniknya terdisipasi ke lingkungan menjadi energi termal dan bunyi.'
    },
    curiosity: {
      title: 'Tubuhmu Memancarkan Panas Setara Lampu 100 Watt!',
      body: 'Saat duduk tenang pun metabolisme tubuh melepaskan ~100 Joule energi panas per detik (100 W).'
    },
    vocab: [
      { en: 'Energy Store', id: 'Simpanan Energi' },
      { en: 'Dissipation', id: 'Disipasi Energi' },
      { en: 'Mechanical Energy', id: 'Energi Mekanik' },
      { en: 'Efficiency', id: 'Efisiensi' }
    ],
    labId: 'energy'
  },

  {
    id: 'thermal',
    number: 'Bab 04',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7–8',
    osnDomain: 'Suhu, Pemuaian & Kalor',
    shortTitle: 'Suhu, Pemuaian & Kalor',
    title: 'Suhu, Skala Termometer, Pemuaian & Asas Black',
    enTitle: 'Temperature, Thermal Expansion, Heat & Calorimetry',
    syllabusCode: '7Cp · 9Pe.01 · OSN Core',
    strand: 'Thermal Physics',
    image: 'assets/images/unit-energy.jpg',
    plateCaption: 'Termometri, pemuaian bimetal, dan kesetimbangan kalor campuran (Asas Black).',
    summary: 'Bab andalan Kelas VII & OSN SMP: konversi skala termometer kustom (°C/°R/°F/K/°X), pemuaian panjang & bimetal, kalor jenis & kalor laten, serta Asas Black.',
    overview: 'Suhu dan Kalor muncul di setiap jenjang OSN SMP 2025 (Kabupaten, Provinsi, Semi Final, hingga Final)! Di sini kamu mempelajari perbedaan suhu vs energi termal, merancang skala termometer sendiri, cara kerja bimetal sakelar panas, hingga menghitung suhu akhir campuran dengan Asas Black.',
    objectives: [
      'Mengonversi suhu antar skala Celsius, Reamur, Fahrenheit, Kelvin, dan skala termometer buatan (°X).',
      'Menjelaskan pemuaian panjang/luas/volume zat padat (termasuk pembesaran lubang logam dan pembengkokan bimetal).',
      'Menghitung kalor untuk menaikkan suhu (Q = m·c·ΔT) dan mengubah wujud zat (Q = m·L).',
      'Menerapkan Asas Black (Q_lepas = Q_terima) untuk menentukan suhu kesetimbangan atau kalor jenis logam.'
    ],
    concepts: [
      {
        index: 'Konsep 4.1',
        title: 'Perbandingan Skala Termometer & Skala Kustom',
        body: 'Semua termometer linear menggunakan rasio tetap terhadap titik tetap bawah (es mencair) dan titik tetap atas (air mendidih pada 1 atm).',
        bullets: [
          '<strong>Rasio Baku:</strong> C : R : (F − 32) : (K − 273) = <strong>5 : 4 : 9 : 5</strong>.',
          '<strong>Rumus Termometer Kustom (°A):</strong> (T_A − T_bawah) / (T_atas − T_bawah) = (T_C − 0) / 100.'
        ]
      },
      {
        index: 'Konsep 4.2',
        title: 'Pemuaian & Keping Bimetal',
        body: 'Saat dipanaskan, partikel zat bergetar lebih kuat sehingga jarak rata-ratanya membesar — termasuk diameter LUBANG pada pelat logam ikut membesar!',
        bullets: [
          '<strong>Pemuaian Panjang:</strong> ΔL = L₀ · α · ΔT.',
          '<strong>Bimetal:</strong> dua logam berbeda α direkatkan; saat <em>dipanaskan</em> melengkung ke arah logam ber-α <strong>lebih kecil</strong> (yang memuai lebih sedikit); saat <em>didinginkan</em> melengkung ke arah α lebih besar.'
        ]
      },
      {
        index: 'Konsep 4.3',
        title: 'Kalor Sensibel, Kalor Laten & Daya Pemanas',
        body: 'Kalor adalah energi termal yang berpindah dari benda bersuhu tinggi ke rendah hingga mencapai kesetimbangan termal.',
        bullets: [
          '<strong>Mengubah suhu:</strong> Q = m · c · ΔT (c air = 4.200 J/kg°C = 4,2 kJ/kg°C).',
          '<strong>Mengubah wujud (suhu tetap!):</strong> Q = m · L (es mencair di 0 °C suhu tetap 0 °C selama masih ada es!).',
          '<strong>Pemanas listrik:</strong> Q = P · t = m · c · ΔT.'
        ]
      },
      {
        index: 'Konsep 4.4',
        title: 'Asas Black & Kesetimbangan Termal',
        body: 'Dalam sistem terisolasi, kalor yang dilepas benda panas sama persis dengan kalor yang diserap benda dingin.',
        bullets: [
          '<strong>Q_lepas = Q_terima</strong> → m₁·c₁·(T₁ − T_c) = m₂·c₂·(T_c − T₂).',
          'Jika 500 g air 0 °C dicampur 500 g es 0 °C pada 1 atm, karena ΔT = 0 tidak ada perpindahan kalor → komposisi tetap 500 g air & 500 g es!'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Kalor & Asas Black',
      equation: 'Q = m·c·ΔT   |   Q_lepas = Q_terima',
      variables: [
        { symbol: 'Q', desc: 'Kalor dalam Joule (J) atau kilojoule (kJ)' },
        { symbol: 'c', desc: 'Kalor jenis zat (J/kg°C); air = 4.200 J/kg°C' },
        { symbol: 'α', desc: 'Koefisien muai panjang (/°C); ΔL = L₀·α·ΔT' }
      ],
      example: 'Contoh OSN Final 2025: 1,8 kg air 25 °C dicampur 2,8 kg logam 165 °C mencapai 60 °C → c_logam = [1,8×4,2×(60−25)] / [2,8×(165−60)] = 0,90 kJ/kg°C.'
    },
    diagramTitle: 'Fig. 4.1 — Grafik Pemanasan Es menjadi Uap & Bimetal',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="42" y1="162" x2="395" y2="162" stroke="#0F1F3A" stroke-width="1.6"/><line x1="42" y1="162" x2="42" y2="20" stroke="#0F1F3A" stroke-width="1.6"/><polyline points="50,152 95,122 175,122 270,48 345,48 385,26" stroke="#9A3F32" stroke-width="2.8" fill="none"/><text x="135" y="114" fill="#215B4C" font-size="9.5" font-weight="700" text-anchor="middle">Melebur (0°C · Q=mL)</text><text x="308" y="41" fill="#215B4C" font-size="9.5" font-weight="700" text-anchor="middle">Mendidih (100°C)</text><text x="228" y="100" fill="#0F1F3A" font-size="9.5" font-weight="700">Q = m·c·ΔT</text><text x="215" y="180" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">KALOR DIBERIKAN (Q) →</text></svg>`,
    misconception: {
      myth: '“Pada tengah malam, tiang besi bersuhu lebih dingin daripada tiang kayu karena terasa lebih dingin saat disentuh.”',
      truth: 'Keduanya memiliki <strong>suhu yang sama</strong> dengan udara malam! Besi terasa lebih dingin karena merupakan <strong>konduktor kalor yang baik</strong> sehingga menyedot panas dari tanganmu jauh lebih cepat (Soal OSN-K 2025!).'
    },
    curiosity: {
      title: 'Mengapa Lubang pada Cincin Logam Membesar Saat Dipanaskan?',
      body: 'Banyak siswa mengira lubang akan mengecil saat pelat logam memuai. Faktanya, seluruh dimensi pelat memuai seperti foto yang diperbesar (zoom-in) — jari-jari pelat DAN luas lubang sama-sama membesar!'
    },
    vocab: [
      { en: 'Thermal Equilibrium', id: 'Kesetimbangan Termal' },
      { en: 'Specific Heat Capacity', id: 'Kalor Jenis' },
      { en: 'Latent Heat', id: 'Kalor Laten' },
      { en: 'Bimetallic Strip', id: 'Keping Bimetal' }
    ],
    labId: 'thermal'
  },

  {
    id: 'kinematics',
    number: 'Bab 05',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 8',
    osnDomain: 'Kinematika & Dinamika',
    shortTitle: 'Kinematika & Hukum Newton',
    title: 'Kinematika Gerak (GLB/GLBB) & Hukum Newton I–III',
    enTitle: 'Kinematics, Motion Graphs & Newton’s Laws of Motion',
    syllabusCode: '8Pf.01 – 8Pf.04 · OSN Core',
    strand: 'Motion & Dynamics',
    image: 'assets/images/unit-gravity.jpg',
    plateCaption: 'Analisis gerak lurus beraturan, percepatan seragam, grafik kecepatan-waktu, dan dinamika gaya Newton.',
    summary: 'Menguasai GLB, GLBB, membaca grafik jarak-waktu & kecepatan-waktu, soal susul-menyusul, gerak jatuh vertikal, bidang miring licin, dan Hukum Newton I–III.',
    overview: 'Memasuki Kelas VIII (Cambridge Stage 8) dan OSN SMP, gerak tidak lagi sekadar deskriptif — kita menganalisis kelajuan, percepatan, luas di bawah grafik v–t sebagai perpindahan, serta Hukum II Newton (ΣF = m·a) pada bidang datar maupun bidang miring.',
    objectives: [
      'Menghitung kelajuan rata-rata, jarak, waktu, dan memecahkan soal gerak lurus beraturan (GLB) susul-menyusul.',
      'Menafsirkan grafik jarak–waktu (s–t) dan kecepatan–waktu (v–t), termasuk menghitung perpindahan dari luas kurva v–t.',
      'Menerapkan persamaan GLBB (v = v₀ + a·t, s = v₀·t + ½·a·t², v² = v₀² + 2·a·s) pada gerak vertikal dan bidang miring.',
      'Menerapkan Hukum Newton I (inersia), II (ΣF = m·a), dan III (aksi–reaksi) termasuk gesekan statis vs kinetis.'
    ],
    concepts: [
      {
        index: 'Konsep 5.1',
        title: 'GLB, Kecepatan Relatif & Susul-Menyusul',
        body: 'Pada Gerak Lurus Beraturan (GLB), kecepatan tetap konstan sehingga jarak s = v × t.',
        bullets: [
          '<strong>Soal Kejar-Kejaran (OSN-P 2025):</strong> Benda belakang menyusul benda depan dalam waktu <strong>t = Δs₀ / (v_belakang − v_depan)</strong>.',
          '<strong>Grafik s–t:</strong> kemiringan garis (gradien) menyatakan kecepatan benda.'
        ]
      },
      {
        index: 'Konsep 5.2',
        title: 'GLBB & Membaca Grafik Kecepatan–Waktu (v–t)',
        body: 'Ketika gaya resultan konstan bekerja, benda mengalami percepatan tetap (a = Δv / t).',
        bullets: [
          '<strong>Kemiringan grafik v–t</strong> = Percepatan (a).',
          '<strong>Luas daerah di bawah grafik v–t</strong> = Perpindahan (s)! Kunci emas menyelesaikan soal grafik OSN Final!',
          '<strong>3 Persamaan GLBB:</strong> v = v₀ + at; s = v₀t + ½at²; v² = v₀² + 2as.'
        ]
      },
      {
        index: 'Konsep 5.3',
        title: 'Hukum Newton I, II & III',
        body: 'Tiga hukum gerak Isaac Newton menyatukan seluruh mekanika klasik.',
        bullets: [
          '<strong>Hukum I (Inersia):</strong> Jika ΣF = 0, benda diam tetap diam atau bergerak GLB.',
          '<strong>Hukum II:</strong> Percepatan sebanding dengan resultan gaya dan berbanding terbalik dengan massa: <strong>ΣF = m · a</strong>.',
          '<strong>Hukum III (Aksi–Reaksi):</strong> F_aksi = −F_reaksi, bekerja pada <strong>dua benda berbeda</strong> (bukan saling meniadakan pada satu benda!).'
        ]
      },
      {
        index: 'Konsep 5.4',
        title: 'Bidang Miring Licin & Gesekan Statis',
        body: 'Pada bidang miring licin bersudut θ, hanya komponen gaya berat sejajar bidang yang mempercepat benda.',
        bullets: [
          '<strong>Percepatan bidang miring licin:</strong> a = g · sin θ (tidak bergantung massa!).',
          '<strong>Gesekan Statis:</strong> selama benda masih diam, besar gaya gesek statis <em>tepat sama</em> dengan gaya dorong luar (bukan lebih besar!).'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Kinematika GLBB & Newton II',
      equation: 'ΣF = m · a   |   s = v₀t + ½at²   |   v² = v₀² + 2as',
      variables: [
        { symbol: 'a', desc: 'Percepatan (m/s²); bidang miring licin: a = g·sin θ' },
        { symbol: 's', desc: 'Perpindahan (m) = luas daerah di bawah kurva v–t' },
        { symbol: 'ΣF', desc: 'Resultan gaya total bekerja pada benda (N)' }
      ],
      example: 'Contoh OSN-P 2025: Balok 0,3 kg ditarik 0,8 N + 0,4 N ke kanan dan 0,6 N ke kiri → ΣF = 0,6 N → a = 0,6/0,3 = 2 m/s² → saat s = 4 m, v = √(2×2×4) = 4 m/s!'
    },
    diagramTitle: 'Fig. 5.1 — Luas Kurva Grafik v–t = Perpindahan (s)',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="45" y1="152" x2="390" y2="152" stroke="#0F1F3A" stroke-width="1.6"/><line x1="45" y1="152" x2="45" y2="20" stroke="#0F1F3A" stroke-width="1.6"/><polygon points="45,152 220,42 360,42 360,152" fill="#215B4C" opacity="0.16"/><polyline points="45,152 220,42 360,42" stroke="#0F1F3A" stroke-width="2.6" fill="none"/><text x="150" y="120" fill="#215B4C" font-size="11" font-weight="700">Luas = Perpindahan (s)</text><text x="115" y="75" fill="#B38636" font-size="10" font-weight="700">GLBB (a = gradien)</text><text x="290" y="34" fill="#0F1F3A" font-size="10" font-weight="700">GLB (a = 0)</text><text x="215" y="174" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">WAKTU (t, sekon)</text></svg>`,
    misconception: {
      myth: '“Ketika mendorong lemari berat namun lemari tetap diam, gaya gesek lantai pasti lebih besar daripada gaya dorong tangan kita.”',
      truth: 'Salah! Karena lemari diam (ΣF = 0), gaya gesek statis lantai <strong>sama persis besarnya</strong> dengan gaya dorongmu (OSN Semi Final 2025 #6!).'
    },
    curiosity: {
      title: 'Mengapa Kamu Terdorong ke Depan Saat Bus Direm Mendadak?',
      body: 'Bukan ada gaya misterius yang mendorongmu ke depan — tubuhmu sekadar mempertahankan gerak lurusnya (Hukum I Newton / Inersia) saat lantai bus berhenti mendadak!'
    },
    vocab: [
      { en: 'Velocity', id: 'Kecepatan' },
      { en: 'Acceleration', id: 'Percepatan' },
      { en: 'Inertia', id: 'Inersia / Kelembaman' },
      { en: 'Gradient', id: 'Kemiringan Grafik' }
    ],
    labId: 'kinematics'
  },

  {
    id: 'fluids',
    number: 'Bab 06',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 8',
    osnDomain: 'Tekanan & Fluida Statis',
    shortTitle: 'Tekanan & Fluida Statis',
    title: 'Tekanan Zat Padat, Hidrostatis & Hukum Archimedes',
    enTitle: 'Pressure, Hydrostatic Pressure & Buoyancy (Archimedes)',
    syllabusCode: '8Pf.05 – 8Pf.06 · OSN Core',
    strand: 'Pressure & Fluids',
    image: 'assets/images/unit-measurement.jpg',
    plateCaption: 'Tekanan fluida, bejana berhubungan Pipa U, dan gaya apung Archimedes pada benda terapung.',
    summary: 'Menguasai tekanan zat padat (P = F/A), tekanan hidrostatis & Pipa U (P = ρgh), Hukum Pascal, serta Hukum Archimedes dan persentase bagian benda terapung.',
    overview: 'Mengapa kapal baja ribuan ton bisa mengapung sementara paku besi kecil langsung tenggelam? Bab Fluida Statis Cambridge Stage 8 & OSN SMP membedah tekanan di kedalaman laut, keseimbangan Pipa U, hingga dinamika balok tercelup yang muncul pada Uraian Final OSN 2025.',
    objectives: [
      'Menghitung tekanan pada zat padat (P = F / A) dan menjelaskan aplikasi luas penampang (pisau, ban traktor, paku).',
      'Menghitung tekanan hidrostatis (P_h = ρ · g · h) dan memecahkan kesetimbangan fluida pada Pipa U.',
      'Menerapkan Hukum Archimedes (F_a = ρ_f · g · V_celup) untuk menentukan syarat terapung, melayang, dan tenggelam.',
      'Menghitung fraksi volume tercelup/muncul di permukaan fluida serta percepatan benda bermassa jenis lebih kecil dari air.'
    ],
    concepts: [
      {
        index: 'Konsep 6.1',
        title: 'Tekanan Zat Padat & Tekanan Hidrostatis',
        body: 'Tekanan adalah gaya yang bekerja tegak lurus per satuan luas permukaan (1 Pa = 1 N/m²).',
        bullets: [
          '<strong>Tekanan Padat:</strong> P = F / A — makin kecil luas sentuh A, makin besar tekanan.',
          '<strong>Tekanan Hidrostatis:</strong> P_h = ρ · g · h — hanya bergantung pada massa jenis fluida dan <strong>kedalaman vertikal h</strong>, tidak bergantung bentuk wadah!'
        ]
      },
      {
        index: 'Konsep 6.2',
        title: 'Bejana Berhubungan Pipa U & Hukum Pascal',
        body: 'Pada fluida statis sejenis yang terhubung, titik-titik pada garis mendatar yang sama memiliki tekanan total yang sama.',
        bullets: [
          '<strong>Pipa U dua cairan:</strong> ρ₁ · h₁ = ρ₂ · h₂.',
          '<strong>Hukum Pascal (Dongkrak Hidrolik):</strong> F₁ / A₁ = F₂ / A₂.'
        ]
      },
      {
        index: 'Konsep 6.3',
        title: 'Hukum Archimedes & Gaya Apung (Buoyancy)',
        body: 'Setiap benda yang tercelup sebagian atau seluruhnya dalam fluida menerima gaya dorong ke atas sebesar berat fluida yang dipindahkan.',
        bullets: [
          '<strong>Rumus Gaya Apung:</strong> F_a = ρ_fluida · g · V_tercelup.',
          '<strong>Benda Terapung (Setimbang):</strong> F_a = W_benda → <strong>V_celup / V_total = ρ_benda / ρ_fluida</strong>!',
          '<strong>Persen muncul di permukaan:</strong> (1 − ρ_benda / ρ_fluida) × 100%.'
        ]
      },
      {
        index: 'Konsep 6.4',
        title: 'Analisis Soal OSN: Akuarium & Balok Dilepas',
        body: 'Dua pola soal favorit OSN SMP 2025 tentang Hukum Archimedes:',
        bullets: [
          '<strong>Kenaikan permukaan air akuarium:</strong> V_tercelup = Luas alas akuarium × Δh → massa benda terapung = ρ_air × V_tercelup.',
          '<strong>Balok ditahan di dasar lalu dilepas:</strong> percepatan naik a = (F_a − W) / m = [(ρ_f − ρ_b) / ρ_b] · g!'
        ]
      }
    ],
    formula: {
      title: 'Tekanan Hidrostatis & Hukum Archimedes',
      equation: 'P = ρ · g · h   |   F_a = ρ_f · g · V_celup',
      variables: [
        { symbol: 'P', desc: 'Tekanan dalam pascal (Pa = N/m²)' },
        { symbol: 'ρ_f', desc: 'Massa jenis fluida (air = 1.000 kg/m³ = 1 g/cm³)' },
        { symbol: 'V_celup', desc: 'Volume bagian benda yang berada di bawah permukaan fluida (m³)' }
      ],
      example: 'Contoh OSN Final 2025: Balok 96 g bervolume 120 cm³ (ρ = 0,8 g/cm³) mengapung di air (1,0 g/cm³) → tercelup 80%, bagian muncul di atas permukaan = 20%!'
    },
    diagramTitle: 'Fig. 6.1 — Gaya Apung Archimedes pada Benda Terapung',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="65" y="74" width="290" height="98" rx="6" fill="#2C5D8A" opacity="0.18" stroke="#2C5D8A" stroke-width="1.6"/><line x1="65" y1="74" x2="355" y2="74" stroke="#2C5D8A" stroke-width="2" stroke-dasharray="5 3"/><rect x="165" y="54" width="90" height="72" rx="5" fill="#B38636" opacity="0.85" stroke="#0F1F3A" stroke-width="1.6"/><line x1="210" y1="90" x2="210" y2="24" stroke="#215B4C" stroke-width="3"/><polygon points="210,14 204,27 216,27" fill="#215B4C"/><text x="224" y="34" fill="#215B4C" font-size="10.5" font-weight="700">F_a = ρ_f · g · V_celup</text><line x1="210" y1="96" x2="210" y2="156" stroke="#9A3F32" stroke-width="3"/><polygon points="210,166 204,153 216,153" fill="#9A3F32"/><text x="224" y="152" fill="#9A3F32" font-size="10.5" font-weight="700">W = m · g</text></svg>`,
    misconception: {
      myth: '“Kapal besi terapung karena mesinnya mendorong ke atas atau karena air laut terlalu padat untuk besi.”',
      truth: 'Kapal besi terapung karena bentuk lambungnya <strong>berongga penuh udara</strong> sehingga massa jenis RATA-RATA seluruh kapal lebih kecil daripada massa jenis air laut!'
    },
    curiosity: {
      title: 'Teriakan “Eureka!” Archimedes di Kota Syracuse',
      body: 'Raja Hiero II meminta Archimedes menguji apakah mahkota emasnya dicampur perak tanpa merusaknya. Saat berendam di bak mandi yang airnya meluap, ia menemukan prinsip volume benda tercelup dan gaya apung!'
    },
    vocab: [
      { en: 'Hydrostatic Pressure', id: 'Tekanan Hidrostatis' },
      { en: 'Buoyancy / Upthrust', id: 'Gaya Apung' },
      { en: 'Density', id: 'Massa Jenis' },
      { en: 'Pascal’s Principle', id: 'Hukum Pascal' }
    ],
    labId: 'fluids'
  },

  {
    id: 'sound',
    number: 'Bab 07',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 7–9',
    osnDomain: 'Getaran, Gelombang & Bunyi',
    shortTitle: 'Getaran, Gelombang & Bunyi',
    title: 'Getaran Harmonis, Gelombang, Bunyi & Efek Doppler',
    enTitle: 'Oscillations, Waves, Sound Intensity & Doppler Effect',
    syllabusCode: '7Ps.01 – 7Ps.02 · 9Ps · OSN Core',
    strand: 'Waves & Sound',
    image: 'assets/images/unit-sound.jpg',
    plateCaption: 'Garpu tala kuningan yang bergetar memancarkan gelombang akustik rapatan dan regangan di udara.',
    summary: 'Dari gelombang longitudinal, amplitudo–frekuensi, dan gema (Stage 7) hingga periode bandul/pegas, beda fase gelombang, taraf intensitas dB, dan Efek Doppler OSN.',
    overview: 'Getaran, Gelombang, dan Bunyi adalah salah satu penyumbang soal terbanyak pada OSN IPA SMP 2025! Selain memahami model partikel bunyi dan osiloskop, kamu akan menguasai rumus v = λ·f, periode bandul sederhana, taraf intensitas desibel (TI), hingga Efek Doppler.',
    objectives: [
      'Menjelaskan perambatan bunyi longitudinal melalui medium (padat > cair > gas; tidak merambat di ruang hampa).',
      'Menghubungkan amplitudo dengan kenyaringan (dB) dan frekuensi (Hz) dengan tinggi nada pada osiloskop.',
      'Menghitung cepat rambat gelombang (v = λ·f), jarak gema/sonar, serta periode bandul sederhana T = 2π√(L/g).',
      'Menghitung taraf intensitas gabungan n sumber identik dan memahami Efek Doppler pada sumber/pengamat bergerak.'
    ],
    concepts: [
      {
        index: 'Konsep 7.1',
        title: 'Getaran Harmonis (Bandul & Pegas — OSN)',
        body: 'Getaran bolak-balik di sekitar titik setimbang dinyatakan dengan periode (T) dan frekuensi (f = 1/T).',
        bullets: [
          '<strong>Bandul Sederhana:</strong> T = 2π√(L/g) — periode hanya bergantung panjang tali L & gravitasi g (TIDAK bergantung massa beban!).',
          '<strong>Persamaan Simpangan GHS:</strong> y = A · sin(ωt ± φ₀), dengan ω = 2πf = 2π/T.'
        ]
      },
      {
        index: 'Konsep 7.2',
        title: 'Gelombang Berjalan, Beda Fase & Bunyi',
        body: 'Gelombang merambatkan energi dengan cepat rambat v = λ × f = λ / T.',
        bullets: [
          '<strong>Beda fase π rad (180°):</strong> jarak dua titik = ½ λ; satu gelombang penuh (2π rad) = 1 λ.',
          '<strong>Gema & Sonar:</strong> d = (v × t) / 2 (perjalanan pulang-pergi).',
          '<strong>Taraf Intensitas (dB):</strong> TI_n = TI₁ + 10·log(n) — 100 mesin 80 dB menjadi 80 + 10·log(100) = 100 dB!'
        ]
      }
    ],
    formula: {
      title: 'Gelombang, Bandul, Desibel & Efek Doppler',
      equation: 'v = λ·f  |  T = 2π√(L/g)  |  TI = TI₁ + 10 log n',
      variables: [
        { symbol: 'λ, f', desc: 'Panjang gelombang (m) dan frekuensi (Hz)' },
        { symbol: 'd = vt/2', desc: 'Jarak pemantulan gema / kedalaman sonar (m)' },
        { symbol: 'f_p', desc: 'Efek Doppler: f_p = f_s · (v ± v_p) / (v ∓ v_s)' }
      ],
      example: 'Contoh OSN-P 2025: 1 mesin = 80 dB → 100 mesin identik menghasilkan TI = 80 + 10·log(100) = 80 + 20 = 100 dB!'
    },
    diagramTitle: 'Fig. 7.1 — Rapatan, Regangan & Jejak Osiloskop',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="24" y1="115" x2="396" y2="115" stroke="#707D91" stroke-dasharray="4 4"/><path d="M24 115 C44 65, 84 65, 104 115 C124 165, 164 165, 184 115 C204 65, 244 65, 264 115 C284 165, 324 165, 344 115 C364 65, 384 65, 396 115" stroke="#215B4C" stroke-width="2.6" fill="none"/><line x1="64" y1="115" x2="64" y2="78" stroke="#9A3F32" stroke-width="2"/><text x="72" y="100" fill="#9A3F32" font-size="10" font-weight="700">Amplitude</text><line x1="64" y1="54" x2="224" y2="54" stroke="#0F1F3A" stroke-width="1.5"/><text x="144" y="47" fill="#0F1F3A" font-size="10" font-weight="700" font-family="monospace" text-anchor="middle">1 Wavelength (λ)</text></svg>`,
    misconception: {
      myth: '“Jika 1 mesin bersuara 80 dB, maka 100 mesin bersuara 8.000 dB.”',
      truth: 'Skala desibel bersifat <strong>logaritmik</strong>! Menambah sumber 10× hanya menambah +10 dB; 100× (10²) menambah +20 dB menjadi 100 dB.'
    },
    curiosity: {
      title: 'Nyanyian Paus Biru Menembus 800 Kilometer',
      body: 'Karena air laut jauh lebih rapat dari udara (~1.500 m/s), suara frekuensi rendah paus biru dapat merambat melintasi samudra ratusan kilometer.'
    },
    vocab: [
      { en: 'Wavelength (λ)', id: 'Panjang Gelombang' },
      { en: 'Frequency (Hz)', id: 'Frekuensi' },
      { en: 'Doppler Effect', id: 'Efek Doppler' },
      { en: 'Sound Intensity Level', id: 'Taraf Intensitas (dB)' }
    ],
    labId: 'sound'
  },

  {
    id: 'optics',
    number: 'Bab 08',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 8',
    osnDomain: 'Cahaya & Optika Geometri',
    shortTitle: 'Cahaya, Cermin & Lensa',
    title: 'Cahaya, Pemantulan, Pembiasan, Cermin, Lensa & Alat Optik',
    enTitle: 'Light, Reflection, Refraction, Mirrors, Lenses & Optical Instruments',
    syllabusCode: '8Ps.01 – 8Ps.04 · OSN Core',
    strand: 'Light & Optics',
    image: 'assets/images/hero-physics.jpg',
    plateCaption: 'Pembiasan prisma optik, sinar istimewa cermin konvergen, lensa cembung-cekung, dan alat optik.',
    summary: 'Bab strategis Kelas VIII & primadona OSN: cermin datar bersudut, persamaan Gauss cermin & lensa (1/f = 1/s + 1/s′), indeks bias & dispersi, cacat mata, dan lup.',
    overview: 'Hampir seperempat soal Fisika di OSN SMP 2025 berasal dari Optika! Mulai dari cermin datar bersudut, sinar istimewa cermin cekung, kombinasi lensa + cermin, kekuatan lensa kacamata (dioptri), hingga perbesaran lup.',
    objectives: [
      'Menghitung jumlah bayangan pada dua cermin datar yang membentuk sudut θ menggunakan n = (360°/θ) − 1.',
      'Menentukan posisi, perbesaran, dan sifat bayangan pada cermin lengkung & lensa menggunakan 1/f = 1/s + 1/s′.',
      'Menjelaskan pembiasan (n = c/v) dan dispersi cahaya putih menjadi spektrum pelangi (merah tercepat di air/kaca).',
      'Menghitung kekuatan lensa kacamata miopi/hipermetropi (P = 100/f cm) serta perbesaran lup (Sn/f dan Sn/f + 1).'
    ],
    concepts: [
      {
        index: 'Konsep 8.1',
        title: 'Pemantulan Cermin Datar & Pembiasan Cahaya',
        body: 'Cahaya merambat paling cepat di ruang hampa (c = 3 × 10⁸ m/s) dan melambat saat memasuki medium berindeks bias n > 1.',
        bullets: [
          '<strong>Dua cermin datar bersudut θ:</strong> jumlah bayangan n = (360° / θ) − 1.',
          '<strong>Indeks Bias & Dispersi:</strong> v = c / n. Di dalam air/kaca, cahaya <strong>merah</strong> dibiaskan paling kecil (merambat lebih cepat), sedangkan <strong>ungu</strong> dibiaskan paling besar (paling lambat).'
        ]
      },
      {
        index: 'Konsep 8.2',
        title: 'Persamaan Cermin Lengkung & Lensa Tipis',
        body: 'Satu persamaan universal berlaku untuk cermin cekung/cembung dan lensa cembung/cekung dengan aturan tanda yang ketat:',
        bullets: [
          '<strong>1/f = 1/s + 1/s′</strong> dan Perbesaran <strong>M = |s′ / s|</strong>.',
          '<strong>Konvergen (f positif +):</strong> Cermin Cekung & Lensa Cembung.',
          '<strong>Divergen (f negatif −):</strong> Cermin Cembung & Lensa Cekung (bayangan selalu maya, tegak, diperkecil, s′ negatif!).'
        ]
      },
      {
        index: 'Konsep 8.3',
        title: 'Cacat Mata (Miopi & Hipermetropi)',
        body: 'Cacat mata terjadi bila bayangan lensa mata tidak jatuh tepat pada retina.',
        bullets: [
          '<strong>Miopi (Rabun Jauh):</strong> bayangan jatuh di <em>depan</em> retina → dibantu lensa <strong>cekung/divergen (−)</strong>, P = −100 / PR(cm).',
          '<strong>Hipermetropi (Rabun Dekat):</strong> bayangan jatuh di <em>belakang</em> retina → dibantu lensa <strong>cembung/konvergen (+)</strong>, P = 100/Sn − 100/PP.'
        ]
      },
      {
        index: 'Konsep 8.4',
        title: 'Perbesaran Lup & Sistem Optik Gabungan (OSN)',
        body: 'Pada sistem 2 lensa atau lensa + cermin, bayangan dari elemen pertama menjadi BENDA bagi elemen kedua.',
        bullets: [
          '<strong>Lup mata tak berakomodasi:</strong> M = Sn / f.',
          '<strong>Lup mata berakomodasi maksimum:</strong> M = (Sn / f) + 1.'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Gauss Optik, Cacat Mata & Lup',
      equation: '1/f = 1/s + 1/s′  |  M = |s′/s|  |  P = 100/f(cm)',
      variables: [
        { symbol: 'f', desc: 'Jarak fokus (+ konvergen, − divergen)' },
        { symbol: 's, s′', desc: 'Jarak benda & jarak bayangan (+ nyata, − maya)' },
        { symbol: 'n = c/v', desc: 'Indeks bias medium; c = 3 × 10⁸ m/s' }
      ],
      example: 'Contoh OSN-K 2025: Penderita hipermetropi titik dekat 50 cm (normal 30 cm) membutuhkan kacamata P = 100/30 − 100/50 = 3,33 − 2 = +1,33 Dioptri!'
    },
    diagramTitle: 'Fig. 8.1 — Pembentukan Bayangan Lensa Cembung (Konvergen)',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="95" x2="404" y2="95" stroke="#707D91" stroke-dasharray="4 4"/><ellipse cx="210" cy="95" rx="12" ry="72" fill="#2C5D8A" opacity="0.2" stroke="#0F1F3A" stroke-width="1.8"/><circle cx="140" cy="95" r="3" fill="#B38636"/><text x="140" y="112" fill="#B38636" font-size="10" font-weight="700" text-anchor="middle">F</text><circle cx="280" cy="95" r="3" fill="#B38636"/><text x="280" y="112" fill="#B38636" font-size="10" font-weight="700" text-anchor="middle">F′</text><line x1="88" y1="95" x2="88" y2="48" stroke="#0F1F3A" stroke-width="3"/><polygon points="88,42 83,52 93,52" fill="#0F1F3A"/><polyline points="88,48 210,48 355,148" stroke="#B38636" stroke-width="1.8"/><line x1="88" y1="48" x2="355" y2="148" stroke="#215B4C" stroke-width="1.8"/><line x1="355" y1="95" x2="355" y2="144" stroke="#9A3F32" stroke-width="3"/><polygon points="355,150 350,140 360,140" fill="#9A3F32"/><text x="88" y="34" fill="#0F1F3A" font-size="9.5" text-anchor="middle">Benda (s)</text><text x="355" y="168" fill="#9A3F32" font-size="9.5" text-anchor="middle">Bayangan (s′)</text></svg>`,
    misconception: {
      myth: '“Bayangan yang dibentuk cermin cekung (konvergen) selalu bersifat nyata dan terbalik.”',
      truth: 'Jika benda diletakkan di antara cermin dan titik fokus (s < f), cermin cekung membentuk bayangan <strong>maya, tegak, dan diperbesar</strong> (prinsip cermin rias & cermin dokter gigi!).'
    },
    curiosity: {
      title: 'Mengapa Pelangi Selalu Berurutan Merah di Atas & Ungu di Bawah?',
      body: 'Di dalam tetesan air hujan, cahaya merah dibelokkan sedikit lebih kecil (indeks bias lebih rendah) dibanding ungu, sehingga sudut keluar merah (42°) selalu berada di atas ungu (40°)!'
    },
    vocab: [
      { en: 'Converging Lens', id: 'Lensa Cembung / Konvergen' },
      { en: 'Diverging Lens', id: 'Lensa Cekung / Divergen' },
      { en: 'Refractive Index', id: 'Indeks Bias' },
      { en: 'Virtual Image', id: 'Bayangan Maya' }
    ],
    labId: 'optics'
  },

  {
    id: 'electricity',
    number: 'Bab 09',
    stage: '9',
    gradeLabel: 'Kelas IX · Stage 7 & 9',
    osnDomain: 'Listrik Statis & Dinamis',
    shortTitle: 'Listrik Statis, Rangkaian & Daya',
    title: 'Listrik Statis (Coulomb), Rangkaian Seri–Paralel, Hukum Ohm & Daya',
    enTitle: 'Electrostatics, Series & Parallel Circuits, Ohm’s Law & Power',
    syllabusCode: '7Pe.01 – 7Pe.07 · 9Pe.01 – 9Pe.04 · OSN',
    strand: 'Electricity',
    image: 'assets/images/unit-electricity.jpg',
    plateCaption: 'Lampu pijar kaca antik, kawat tembaga tertutup, terminal kuningan, dan ammeter presisi.',
    summary: 'Lengkap dari aliran elektron & rangkaian seri (Stage 7) hingga Hukum Coulomb, medan listrik, Hukum Ohm (V = I·R), rangkaian paralel, daya/kWh, dan kapasitor (Stage 9 & OSN).',
    overview: 'Mengintegrasikan pondasi rangkaian seri Kelas VII dengan seluruh materi Listrik Kelas IX & OSN SMP: penggosokan muatan, Hukum Coulomb kuadrat terbalik, hambatan pengganti, hambatan dalam baterai, biaya listrik kWh, serta energi kapasitor.',
    objectives: [
      'Menjelaskan perpindahan elektron pada listrik statis dan menghitung gaya Coulomb (F = k·q₁q₂ / r²) serta titik medan listrik nol.',
      'Menerapkan Hukum Ohm (V = I·R) serta menghitung hambatan pengganti rangkaian seri dan paralel.',
      'Menganalisis rangkaian dengan GGL & hambatan dalam baterai (I = E / (R + r_total)).',
      'Menghitung daya listrik (P = V·I = V²/R), biaya energi kWh, dan energi tersimpan kapasitor (E = ½Q²/C).'
    ],
    concepts: [
      {
        index: 'Konsep 9.1',
        title: 'Listrik Statis, Hukum Coulomb & Medan Listrik',
        body: 'Saat penggaris plastik digosok kain wol, <strong>elektron berpindah dari wol ke plastik</strong> sehingga plastik bermuatan negatif (−) dan wol positif (+).',
        bullets: [
          '<strong>Hukum Coulomb:</strong> F = k · q₁ · q₂ / r² (k = 9 × 10⁹ N·m²/C²). Jika jarak jadi 3×, gaya jadi 1/9×!',
          '<strong>Titik Medan Nol (2 muatan sejenis):</strong> terletak di antara keduanya, lebih dekat ke muatan yang lebih kecil: x / (d − x) = √(q₁ / q₂).'
        ]
      },
      {
        index: 'Konsep 9.2',
        title: 'Hukum Ohm, Rangkaian Seri–Paralel & Hambatan Dalam',
        body: 'Arus listrik adalah aliran elektron bebas. Besar arus sebanding tegangan dan berbanding terbalik dengan hambatan total.',
        bullets: [
          '<strong>Rangkaian Seri:</strong> I sama di semua titik; R_s = R₁ + R₂ + ...',
          '<strong>Rangkaian Paralel:</strong> V sama di semua cabang; 1/R_p = 1/R₁ + 1/R₂ + ...',
          '<strong>n Baterai identik paralel:</strong> GGL tetap E, hambatan dalam mengecil r_total = r / n!'
        ]
      },
      {
        index: 'Konsep 9.3',
        title: 'Daya Listrik, Lampu Tak Nominal & Tarif kWh',
        body: 'Energi listrik yang dibayar ke PLN diukur dalam satuan kilowatt-jam (kWh).',
        bullets: [
          '<strong>Daya:</strong> P = V · I = I² · R = V² / R.',
          '<strong>Lampu dipasang pada tegangan V_baru:</strong> P_baru = (V_baru / V_spesifikasi)² × P_spesifikasi.',
          '<strong>Energi (kWh):</strong> Daya (kW) × Waktu (jam).'
        ]
      },
      {
        index: 'Konsep 9.4',
        title: 'Kapasitor (Pengayaan OSN SMP)',
        body: 'Kapasitor menyimpan muatan Q dan energi listrik di antara dua keping sejajar.',
        bullets: [
          '<strong>Kapasitansi:</strong> C = Q / V (satuan Farad, F; 1 μF = 10⁻⁶ F).',
          '<strong>Energi Kapasitor:</strong> E = ½ · C · V² = ½ · Q² / C.'
        ]
      }
    ],
    formula: {
      title: 'Hukum Ohm, Coulomb, Daya & Kapasitor',
      equation: 'V = I·R  |  P = V²/R  |  F = k·q₁q₂/r²',
      variables: [
        { symbol: 'V, I, R', desc: 'Tegangan (V), Arus (A), Hambatan (Ω)' },
        { symbol: 'E_cap', desc: 'Energi kapasitor: E = ½·Q²/C (Joule)' },
        { symbol: '1 kWh', desc: '1.000 W × 3.600 s = 3,6 × 10⁶ Joule' }
      ],
      example: 'Contoh OSN Final 2025: Kapasitor 10 μF bermuatan 200 μC menyimpan energi E = (200×10⁻⁶)² / (2 × 10×10⁻⁶) = 0,002 Joule!'
    },
    diagramTitle: 'Fig. 9.1 — Simbol Rangkaian Standar Cambridge',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="64" y="34" width="292" height="116" rx="6" stroke="#0F1F3A" stroke-width="2" fill="none"/><circle cx="155" cy="34" r="13" fill="#FAF8F4" stroke="#215B4C" stroke-width="1.8"/><text x="155" y="38" fill="#215B4C" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">A₁</text><circle cx="265" cy="34" r="13" fill="#FAF8F4" stroke="#B38636" stroke-width="1.8"/><line x1="257" y1="26" x2="273" y2="42" stroke="#B38636" stroke-width="1.6"/><line x1="273" y1="26" x2="257" y2="42" stroke="#B38636" stroke-width="1.6"/><circle cx="210" cy="150" r="13" fill="#FAF8F4" stroke="#215B4C" stroke-width="1.8"/><text x="210" y="154" fill="#215B4C" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">A₂</text><text x="210" y="96" fill="#0F1F3A" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">V = I · R   |   Seri: A₁ = A₂</text></svg>`,
    misconception: {
      myth: '“Arus listrik berkurang setelah melewati lampu, dan saat plastik digosok wol, muatan positif berpindah.”',
      truth: 'Arus seri sama di semua titik; dalam benda padat hanya <strong>elektron (−)</strong> yang berpindah (proton tetap terikat di inti atom!).'
    },
    curiosity: {
      title: 'Elektron Bergerak Lebih Lambat dari Siput!',
      body: 'Kecepatan hanyut elektron di kabel tembaga hanya ~0,1 mm/detik, namun dorongan medan listrik merambat sepanjang kabel nyaris secepat cahaya.'
    },
    vocab: [
      { en: 'Ohm’s Law', id: 'Hukum Ohm' },
      { en: 'Electric Field', id: 'Medan Listrik' },
      { en: 'Electrical Power', id: 'Daya Listrik (W)' },
      { en: 'Capacitor', id: 'Kapasitor' }
    ],
    labId: 'electricity'
  },

  {
    id: 'space',
    number: 'Bab 10',
    stage: '9',
    gradeLabel: 'Kelas IX · Stage 7–9',
    osnDomain: 'Elektromagnetisme & IPBA',
    shortTitle: 'Magnet, Induksi & Antariksa',
    title: 'Kemagnetan, Induksi Elektromagnetik, Kebumian & Antariksa',
    enTitle: 'Electromagnetism, Faraday Induction, Earth Science & Astronomy',
    syllabusCode: '7ESs · 8Pe · 9ESs · OSN Core',
    strand: 'Electromagnetism & Earth in Space',
    image: 'assets/images/unit-space.jpg',
    plateCaption: 'Observatorium antariksa: gerhana Blood Moon, orbit planet, serta prinsip medan magnet dan induksi elektromagnetik.',
    summary: 'Menggabungkan Kemagnetan & Induksi (Medan kawat, Gaya Lorentz, GGL Faraday, Generator, Trafo) bersama IPBA (Lapisan Bumi, Megathrust, Revolusi Bumi, & Blood Moon).',
    overview: 'Menutup rangkaian IPA Fisika SMP Kelas IX & OSN: bagaimana listrik menciptakan magnet (Oersted & Lorentz), bagaimana magnet menghasilkan listrik (Faraday, Generator, Transformator), serta fenomena Bumi dan Tata Surya (Lapisan Bumi, Megathrust, Asteroid, dan Gerhana Bulan Total Blood Moon).',
    objectives: [
      'Menentukan arah medan magnet kawat berarus (kaidah tangan kanan) dan menghitung Gaya Lorentz (F = B·I·L).',
      'Menghitung GGL induksi Faraday (ε = N·ΔΦ/Δt) dan menganalisis efisiensi transformator (η = (Vs·Is)/(Vp·Ip)).',
      'Mengurutkan lapisan struktur Bumi dari luar ke dalam serta menjelaskan gempa tektonik & zona subduksi megathrust.',
      'Menjelaskan akibat rotasi vs revolusi Bumi, sabuk asteroid (Mars–Jupiter), atmosfer Jupiter (H₂), dan fenomena Blood Moon.'
    ],
    concepts: [
      {
        index: 'Konsep 10.1',
        title: 'Medan Magnet Kawat & Gaya Lorentz (OSN)',
        body: 'Arus listrik yang mengalir di kawat menghasilkan medan magnet melingkar (Kaidah Tangan Kanan: ibu jari = arus I, 4 jari = arah medan B).',
        bullets: [
          '<strong>Medan magnet kawat lurus panjang:</strong> B = μ₀·I / (2π·a), dengan μ₀ = 4π × 10⁻⁷ T·m/A.',
          '<strong>Gaya Lorentz:</strong> F = B · I · L (untuk kawat sejajar berarus: searah tarik-menarik, berlawanan tolak-menolak).'
        ]
      },
      {
        index: 'Konsep 10.2',
        title: 'Induksi Faraday, Generator & Transformator',
        body: 'Perubahan fluks magnetik di dalam kumparan memunculkan tegangan listrik induksi (prinsip pembangkit listrik di seluruh dunia!).',
        bullets: [
          '<strong>Hukum Faraday:</strong> ε = −N · (ΔΦ / Δt) dan generator berputar ε_maks = N · B · A · ω.',
          '<strong>Transformator:</strong> Vp/Vs = Np/Ns; efisiensi <strong>η = (Vs · Is) / (Vp · Ip)</strong>.'
        ]
      },
      {
        index: 'Konsep 10.3',
        title: 'Struktur Bumi & Megathrust (IPBA OSN)',
        body: 'Bumi tersusun atas lapisan konsentris yang dinamis karena arus konveksi mantel.',
        bullets: [
          '<strong>Lapisan Bumi:</strong> Litosfer (kerak + mantel teratas kaku) → Astenosfer → Mesosfer / Mantel bawah → Inti luar (cair) → Inti dalam (padat).',
          '<strong>Megathrust:</strong> zona subduksi dangkal dan sangat panjang tempat lempeng samudra menunjam di bawah lempeng benua — pemicu gempa tektonik besar.'
        ]
      },
      {
        index: 'Konsep 10.4',
        title: 'Tata Surya, Revolusi Bumi & Blood Moon',
        body: 'Gerak planet, sabuk asteroid di antara Mars & Jupiter, serta mekanika gerhana.',
        bullets: [
          '<strong>Akibat Revolusi Bumi (365,25 hari + kemiringan 23,5°):</strong> pergantian musim, gerak semu tahunan Matahari, perubahan rasi bintang, dan perbedaan lama siang–malam.',
          '<strong>Blood Moon (OSN Final 2025):</strong> saat Gerhana Bulan Total, atmosfer Bumi membiaskan sinar Matahari dan hanya meloloskan spektrum merah-oranye ke permukaan Bulan!'
        ]
      }
    ],
    formula: {
      title: 'Faraday, Transformator & Medan Magnet',
      equation: 'ε = N·ΔΦ/Δt  |  η = (Vs·Is)/(Vp·Ip)  |  B = μ₀I/(2πa)',
      variables: [
        { symbol: 'N, ΔΦ', desc: 'Jumlah lilitan & perubahan fluks magnetik (Weber, Wb)' },
        { symbol: 'η', desc: 'Efisiensi transformator (fraksi atau persen)' },
        { symbol: 'μ₀', desc: 'Permeabilitas vakum = 4π × 10⁻⁷ T·m/A' }
      ],
      example: 'Contoh OSN-K 2025: Kumparan 400 lilitan, fluks berubah dari 0,6 Wb ke 1,0 Wb dalam 0,2 s → ε = 400 × (0,4 / 0,2) = 800 Volt!'
    },
    diagramTitle: 'Fig. 10.1 — Geometri Gerhana Matahari & Bulan (Umbra/Penumbra)',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="190" rx="8" fill="#0D1B2A"/><circle cx="48" cy="95" r="32" fill="#D4AE66"/><polygon points="48,63 218,82 355,60 355,130 218,108 48,127" fill="#FAF8F4" opacity="0.08"/><polygon points="218,82 336,95 218,108" fill="#050B14" stroke="#D4AE66" stroke-dasharray="3 3"/><circle cx="218" cy="95" r="13" fill="#8C99AD" stroke="#FAF8F4"/><circle cx="352" cy="95" r="24" fill="#2C5D8A" stroke="#FAF8F4"/><text x="275" y="98" fill="#D4AE66" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">UMBRA</text><text x="48" y="150" fill="#FAF8F4" font-size="9.5" font-family="monospace" text-anchor="middle">MATAHARI</text><text x="218" y="132" fill="#FAF8F4" font-size="9.5" font-family="monospace" text-anchor="middle">BULAN</text><text x="352" y="140" fill="#FAF8F4" font-size="9.5" font-family="monospace" text-anchor="middle">BUMI</text></svg>`,
    misconception: {
      myth: '“Saat Gerhana Bulan Total, Bulan pasti hilang gelap total tak terlihat sama sekali.”',
      truth: 'Atmosfer Bumi bertindak seperti lensa yang membiaskan cahaya Matahari merah-oranye ke arah bayangan Umbra sehingga Bulan tampak merah tembaga (<em>Blood Moon</em>)!'
    },
    curiosity: {
      title: 'Kebetulan Kosmis 400 × 400 & Gerhana Blood Moon 2025',
      body: 'Diameter Matahari 400× lebih besar dari Bulan dan jaraknya juga ~400× lebih jauh. Sementara pada malam 7–8 September 2025, Indonesia menyaksikan Gerhana Bulan Total Blood Moon spektakuler!'
    },
    vocab: [
      { en: 'Electromagnetic Induction', id: 'Induksi Elektromagnetik' },
      { en: 'Transformer', id: 'Transformator (Trafo)' },
      { en: 'Subduction / Megathrust', id: 'Zona Subduksi Megathrust' },
      { en: 'Blood Moon (Lunar Eclipse)', id: 'Gerhana Bulan Total' }
    ],
    labId: 'space'
  }
].map((u) => ({ subject: 'physics', ...u }));

export const CURRICULUM_UNITS = [...PHYSICS_UNITS, ...BIOCHEM_UNITS];
