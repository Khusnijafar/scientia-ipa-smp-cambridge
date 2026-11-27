export const CURRICULUM_UNITS = [
  {
    id: 'measurement',
    number: 'Unit 01',
    shortTitle: 'Besaran, Satuan & Pengukuran',
    title: 'Besaran Pokok, Besaran Turunan, Satuan & Pengukuran',
    enTitle: 'Physical Quantities, SI Units & Scientific Enquiry',
    syllabusCode: '7TW.01 – 7TW.05',
    strand: 'Thinking & Working Scientifically',
    image: 'assets/images/unit-measurement.jpg',
    plateCaption: 'Instrumen ukur klasik: jangka sorong kuningan, anak timbangan standar, dan kronometer presisi.',
    summary: 'Menguasai 7 Besaran Pokok SI, Besaran Turunan, sistem satuan baku & awalan metrik, membaca alat ukur bebas kesalahan paralaks, serta merancang percobaan adil (fair test).',
    overview: 'Sebelum menyelidiki gravitasi, energi, maupun listrik, seorang fisikawan harus memahami bahasa universal pengukuran: Besaran Pokok (Base Quantities), Besaran Turunan (Derived Quantities), dan Satuan Internasional (SI Units). Bersama keterampilan Thinking & Working Scientifically (TWS), bab ini menjadi fondasi seluruh penyelidikan Fisika Kelas VII.',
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
        body: 'Besaran Pokok adalah besaran fundamental yang satuannya telah ditetapkan terlebih dahulu melalui kesepakatan internasional (Système International d’Unités / SI) dan tidak diturunkan dari besaran lain.',
        bullets: [
          '<strong>Panjang (Length, l):</strong> meter (m) — mistar, jangka sorong, mikrometer.',
          '<strong>Massa (Mass, m):</strong> kilogram (kg) — neraca lengan / neraca digital.',
          '<strong>Waktu (Time, t):</strong> sekon (s) — stopwatch.',
          '<strong>Suhu (Temperature, T):</strong> kelvin (K) — termometer.',
          '<strong>Kuat Arus Listrik (Electric Current, I):</strong> ampere (A) — ammeter.',
          '<strong>Intensitas Cahaya (Luminous Intensity):</strong> candela (cd) — luxmeter.',
          '<strong>Jumlah Zat (Amount of Substance, n):</strong> mole (mol) — digunakan dalam kimia & fisika atom.'
        ]
      },
      {
        index: 'Konsep 1.2',
        title: 'Besaran Turunan (Derived Quantities)',
        body: 'Besaran Turunan adalah besaran fisika yang satuannya disusun (diturunkan) dari perkalian atau pembagian dua atau lebih Besaran Pokok.',
        bullets: [
          '<strong>Luas (Area):</strong> panjang × lebar → satuan SI <strong>m²</strong>.',
          '<strong>Volume (Volume):</strong> panjang × lebar × tinggi → satuan SI <strong>m³</strong> (1 L = 1 dm³ = 1.000 cm³).',
          '<strong>Kelajuan (Speed):</strong> jarak / waktu → satuan SI <strong>m/s</strong>.',
          '<strong>Massa Jenis (Density, ρ):</strong> massa / volume → satuan SI <strong>kg/m³</strong>.',
          '<strong>Gaya & Berat (Force/Weight):</strong> massa × percepatan → <strong>newton (N = kg·m/s²)</strong>.',
          '<strong>Energi (Energy) & Daya (Power):</strong> <strong>joule (J)</strong> dan <strong>watt (W = J/s)</strong>.'
        ]
      },
      {
        index: 'Konsep 1.3',
        title: 'Satuan Baku, Tak Baku & Awalan Metrik',
        body: 'Satuan yang baik harus bersifat tetap, mudah ditiru, dan berlaku internasional (satuan baku). Satuan tak baku seperti jengkal, hasta, atau langkah berbeda-beda pada setiap orang sehingga tidak sahih dalam sains.',
        bullets: [
          '<strong>Awalan Besar:</strong> kilo (k = 10³ = 1.000), Mega (M = 10⁶), Giga (G = 10⁹).',
          '<strong>Awalan Kecil:</strong> desi (d = 10⁻¹), senti (c = 10⁻²), mili (m = 10⁻³), mikro (μ = 10⁻⁶), nano (n = 10⁻⁹).',
          '<strong>Tips Konversi Cepat:</strong> 1 km = 1.000 m; 1 m = 100 cm = 1.000 mm; 36 km/jam = 10 m/s; T(K) = t(°C) + 273.'
        ]
      },
      {
        index: 'Konsep 1.4',
        title: 'Kesalahan Paralaks & Ketelitian Alat',
        body: 'Kesalahan membaca skala paling sering terjadi bukan karena alatnya rusak, melainkan karena posisi mata pengamat yang miring.',
        bullets: [
          '<strong>Parallax Error:</strong> terjadi bila garis pandang mata tidak tegak lurus (90°) terhadap tanda skala.',
          '<strong>Zero Error:</strong> jarum alat ukur tidak tepat berada di angka 0 sebelum benda diletakkan.',
          '<strong>Pengulangan (Repeat Readings):</strong> melakukan 3 kali pengukuran lalu menghitung nilai rata-rata (mean) untuk mengurangi galat acak dan mendeteksi data anomali (anomalous result).'
        ]
      },
      {
        index: 'Konsep 1.5',
        title: 'Merancang Percobaan Adil (Fair Test)',
        body: 'Dalam pendekatan inkuiri Cambridge, setiap eksperimen hanya boleh mengubah satu faktor agar hubungan sebab-akibat dapat dibuktikan secara sahih.',
        bullets: [
          '<strong>Independent Variable:</strong> variabel yang sengaja kamu ubah (contoh: tinggi jatuhnya bola).',
          '<strong>Dependent Variable:</strong> variabel yang kamu ukur hasilnya (contoh: waktu jatuh bola).',
          '<strong>Control Variables:</strong> variabel yang wajib dijaga tetap sama (contoh: massa bola, jenis permukaan, suhu ruangan).'
        ]
      },
      {
        index: 'Konsep 1.6',
        title: 'Akurasi vs Presisi',
        body: 'Keduanya sering dianggap sama dalam bahasa sehari-hari, namun dalam Fisika maknanya berbeda tegas.',
        bullets: [
          '<strong>Accurate (Akurat):</strong> hasil pengukuran sangat dekat dengan nilai sebenarnya (true value).',
          '<strong>Precise (Presisi):</strong> hasil pengukuran berulang sangat berdekatan satu sama lain (konsisten), meski belum tentu tepat sasaran bila ada zero error.'
        ]
      }
    ],
    referenceTables: [
      {
        id: 'base-quantities',
        label: '7 Besaran Pokok (SI)',
        title: 'Tabel 1.1 — Tujuh Besaran Pokok Sistem Internasional (SI Base Quantities)',
        note: 'Jembatan keledai klasik: “JIWA SMP” — Jumlah zat, Intensitas cahaya, Waktu, Arus listrik, Suhu, Massa, Panjang.',
        columns: ['No', 'Besaran Pokok (ID / EN)', 'Simbol', 'Satuan SI', 'Alat Ukur Utama'],
        rows: [
          ['1', 'Panjang (Length)', 'l', 'meter (m)', 'Mistar, Jangka Sorong, Mikrometer'],
          ['2', 'Massa (Mass)', 'm', 'kilogram (kg)', 'Neraca Ohaus / Neraca Digital'],
          ['3', 'Waktu (Time)', 't', 'sekon (s)', 'Stopwatch / Jam Atom'],
          ['4', 'Suhu (Temperature)', 'T', 'kelvin (K)', 'Termometer'],
          ['5', 'Kuat Arus Listrik (Electric Current)', 'I', 'ampere (A)', 'Ammeter (Amperemeter)'],
          ['6', 'Intensitas Cahaya (Luminous Intensity)', 'Iᵥ', 'candela (cd)', 'Luxmeter / Fotometer'],
          ['7', 'Jumlah Zat (Amount of Substance)', 'n', 'mole (mol)', 'Perhitungan Massa Molar']
        ]
      },
      {
        id: 'derived-quantities',
        label: 'Besaran Turunan',
        title: 'Tabel 1.2 — Besaran Turunan Utama SMP Kelas VII (Derived Quantities)',
        note: 'Setiap besaran turunan selalu dapat diuraikan kembali menjadi kombinasi satuan dari 7 besaran pokok SI.',
        columns: ['Besaran Turunan (ID / EN)', 'Hubungan / Rumus', 'Penurunan Satuan SI', 'Nama Khusus SI'],
        rows: [
          ['Luas (Area, A)', 'panjang × lebar', 'm × m = m²', 'meter persegi (m²)'],
          ['Volume (Volume, V)', 'panjang × lebar × tinggi', 'm × m × m = m³', 'meter kubik (m³)'],
          ['Kelajuan (Speed, v)', 'jarak / waktu', 'm / s', 'meter per sekon (m/s)'],
          ['Massa Jenis (Density, ρ)', 'massa / volume', 'kg / m³', 'kilogram per m³ (kg/m³)'],
          ['Gaya / Berat (Force, F / W)', 'massa × percepatan', 'kg · m / s²', 'newton (N)'],
          ['Energi / Usaha (Energy, E)', 'gaya × jarak', 'kg · m² / s²', 'joule (J)'],
          ['Daya (Power, P)', 'energi / waktu', 'J / s = kg · m² / s³', 'watt (W)'],
          ['Tekanan (Pressure, p)', 'gaya / luas', 'N / m² = kg / (m·s²)', 'pascal (Pa)']
        ]
      },
      {
        id: 'metric-prefixes',
        label: 'Awalan Satuan SI',
        title: 'Tabel 1.3 — Awalan Metrik Sistem Internasional (Metric Prefixes)',
        note: 'Awalan metrik memudahkan penulisan angka sangat besar (seperti jarak planet) maupun sangat kecil (seperti ukuran sel dan atom).',
        columns: ['Awalan (Prefix)', 'Simbol', 'Faktor Pengali', 'Bentuk Desimal', 'Contoh Fisika'],
        rows: [
          ['Giga', 'G', '10⁹', '1.000.000.000', '1 GHz (frekuensi prosesor)'],
          ['Mega', 'M', '10⁶', '1.000.000', '1 MJ (energi makanan/bahan bakar)'],
          ['kilo', 'k', '10³', '1.000', '1 km = 1.000 m; 1 kg = 1.000 g'],
          ['senti (centi)', 'c', '10⁻²', '0,01', '1 cm = 0,01 m (1 m = 100 cm)'],
          ['mili (milli)', 'm', '10⁻³', '0,001', '1 mm = 0,001 m; 1 mA = 0,001 A'],
          ['mikro (micro)', 'μ', '10⁻⁶', '0,000001', '1 μm (ukuran bakteri)'],
          ['nano', 'n', '10⁻⁹', '0,000000001', '1 nm (ukuran molekul/DNA)']
        ]
      }
    ],
    formula: {
      title: 'Konversi Satuan & Massa Jenis (Contoh Turunan)',
      equation: 'ρ = m / V   |   1 km/jam = 1/3,6 m/s',
      variables: [
        { symbol: 'ρ (rho)', desc: 'Massa jenis (kg/m³) — turunan dari massa (kg) & volume (m³)' },
        { symbol: 'T (K)', desc: 'Konversi suhu ke SI Kelvin: T(K) = t(°C) + 273' },
        { symbol: '1 m³', desc: '1.000 dm³ (liter) = 1.000.000 cm³ (10⁶ cm³)' }
      ],
      example: 'Contoh: Sebuah mobil melaju 72 km/jam. Dalam satuan SI: v = 72 × 1.000 m / 3.600 s = 20 m/s. Untuk suhu ruang 27 °C → T = 27 + 273 = 300 K.'
    },
    diagramTitle: 'Fig. 1.1 — Menghindari Kesalahan Paralaks',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagram sudut pandang mata tegak lurus menghindari kesalahan paralaks">
        <rect x="20" y="132" width="380" height="44" rx="6" fill="#F3EFE7" stroke="#B38636" stroke-width="1.5"/>
        <!-- Ruler ticks -->
        <g stroke="#0F1F3A" stroke-width="1.4">
          <line x1="60" y1="132" x2="60" y2="152"/><line x1="80" y1="132" x2="80" y2="144"/>
          <line x1="100" y1="132" x2="100" y2="144"/><line x1="120" y1="132" x2="120" y2="144"/>
          <line x1="140" y1="132" x2="140" y2="152"/><line x1="160" y1="132" x2="160" y2="144"/>
          <line x1="180" y1="132" x2="180" y2="144"/><line x1="200" y1="132" x2="200" y2="144"/>
          <line x1="220" y1="132" x2="220" y2="155" stroke="#215B4C" stroke-width="2.2"/>
          <line x1="240" y1="132" x2="240" y2="144"/><line x1="260" y1="132" x2="260" y2="144"/>
          <line x1="280" y1="132" x2="280" y2="144"/><line x1="300" y1="132" x2="300" y2="152"/>
          <line x1="320" y1="132" x2="320" y2="144"/><line x1="340" y1="132" x2="340" y2="144"/>
          <line x1="360" y1="132" x2="360" y2="152"/>
        </g>
        <!-- Object edge -->
        <rect x="60" y="106" width="160" height="24" rx="4" fill="#0F1F3A" opacity="0.88"/>
        <text x="140" y="122" fill="#FAF8F4" font-size="10.5" font-family="monospace" text-anchor="middle">BALOK UJI (4.0 cm)</text>
        <!-- Sight lines -->
        <line x1="220" y1="36" x2="220" y2="132" stroke="#215B4C" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="115" y1="42" x2="220" y2="106" stroke="#9A3F32" stroke-width="1.4" stroke-dasharray="4 4"/>
        <line x1="220" y1="106" x2="258" y2="132" stroke="#9A3F32" stroke-width="1.4" stroke-dasharray="4 4"/>
        <line x1="325" y1="42" x2="220" y2="106" stroke="#9A3F32" stroke-width="1.4" stroke-dasharray="4 4"/>
        <line x1="220" y1="106" x2="182" y2="132" stroke="#9A3F32" stroke-width="1.4" stroke-dasharray="4 4"/>
        <!-- Eyes -->
        <circle cx="220" cy="30" r="11" fill="#215B4C" opacity="0.16" stroke="#215B4C" stroke-width="1.8"/>
        <circle cx="220" cy="30" r="3.5" fill="#215B4C"/>
        <text x="220" y="14" fill="#215B4C" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">TEPAT (90°)</text>
        <circle cx="112" cy="38" r="9" fill="#9A3F32" opacity="0.14" stroke="#9A3F32" stroke-width="1.5"/>
        <text x="112" y="22" fill="#9A3F32" font-size="9.5" font-family="sans-serif" text-anchor="middle">Paralaks (+)</text>
        <circle cx="328" cy="38" r="9" fill="#9A3F32" opacity="0.14" stroke="#9A3F32" stroke-width="1.5"/>
        <text x="328" y="22" fill="#9A3F32" font-size="9.5" font-family="sans-serif" text-anchor="middle">Paralaks (−)</text>
        <text x="60" y="168" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">0</text>
        <text x="140" y="168" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">2</text>
        <text x="220" y="168" fill="#215B4C" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">4.0</text>
        <text x="300" y="168" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">6</text>
        <text x="360" y="168" fill="#48566B" font-size="10" font-family="monospace" text-anchor="middle">7.5 cm</text>
      </svg>
    `,
    misconception: {
      myth: '“Jika hasil tiga kali pengukuran adalah 4,21 cm, 4,22 cm, dan 4,21 cm, maka pengukuran itu pasti sudah akurat dan benar.”',
      truth: 'Hasil yang sangat konsisten berarti <strong>presisi (precise)</strong>, tetapi belum tentu <strong>akurat (accurate)</strong> jika alat ukurnya memiliki kesalahan nol (zero error), misalnya ujung penggaris patah 0,5 cm.'
    },
    curiosity: {
      title: '1 Meter Kini Diukur dari Cahaya!',
      body: 'Dahulu, 1 meter didefinisikan dari sebatang logam platinum-iridium yang disimpan di lemari besi dekat Paris. Sejak 1983, ilmuwan mendefinisikan 1 meter sebagai jarak yang ditempuh cahaya di ruang hampa selama tepat 1/299.792.458 detik — standar abadi yang tidak pernah memuai atau berkarat!'
    },
    vocab: [
      { en: 'Base Quantity', id: 'Besaran Pokok' },
      { en: 'Derived Quantity', id: 'Besaran Turunan' },
      { en: 'SI Units', id: 'Satuan Internasional' },
      { en: 'Metric Prefix', id: 'Awalan Metrik' },
      { en: 'Parallax Error', id: 'Kesalahan Paralaks' },
      { en: 'Fair Test', id: 'Percobaan Adil' }
    ],
    labId: 'measurement'
  },

  {
    id: 'gravity',
    number: 'Unit 02',
    shortTitle: 'Gaya, Gravitasi & Massa',
    title: 'Gaya, Gravitasi, Berat & Massa',
    enTitle: 'Forces, Gravity, Weight & Mass',
    syllabusCode: '7Pf.01 – 7Pf.04',
    strand: 'Forces & Space',
    image: 'assets/images/unit-gravity.jpg',
    plateCaption: 'Interaksi medan gravitasi Bumi–Bulan, neraca lengan kuningan, dan eksperimen jatuh bebas ruang hampa.',
    summary: 'Membedah perbedaan fundamental antara Massa (kg) dan Berat (N), pengaruh medan gravitasi planet, gerak jatuh bebas di ruang hampa, serta gaya seimbang dan tak seimbang.',
    overview: 'Setiap kali kamu menjatuhkan pensil, melompat, atau menatap pasang surut air laut, kamu sedang menyaksikan karya gaya gravitasi. Di Cambridge Stage 7, kamu akan mempelajari mengapa massa seorang astronot tetap sama di Bulan sementara beratnya menyusut hingga seperenamnya.',
    objectives: [
      'Membedakan massa (mass, kg) sebagai jumlah materi dengan berat (weight, N) sebagai gaya tarik gravitasi.',
      'Menghitung berat benda di berbagai planet menggunakan persamaan W = m × g.',
      'Menjelaskan pengaruh hambatan udara (air resistance) dan mengapa benda berat serta ringan jatuh bersamaan di ruang hampa (vacuum).',
      'Menggambarkan diagram panah gaya (force arrows) untuk gaya seimbang (balanced) dan tak seimbang (unbalanced).'
    ],
    concepts: [
      {
        index: 'Konsep 2.1',
        title: 'Massa (Mass) vs Berat (Weight)',
        body: 'Dalam percakapan harian kita sering berkata “berat badan 45 kg”, padahal secara Fisika itu adalah massa!',
        bullets: [
          '<strong>Massa (m):</strong> jumlah materi dalam suatu benda. Satuannya <strong>kilogram (kg)</strong>. Nilainya <em>tetap sama</em> di mana pun di alam semesta.',
          '<strong>Berat (W):</strong> gaya tarik gravitasi yang bekerja pada massa benda. Satuannya <strong>newton (N)</strong> dan diukur menggunakan <em>forcemeter / newtonmeter</em>.',
          'Semakin besar kekuatan medan gravitasi planet (<em>g</em>), semakin besar pula berat benda tersebut.'
        ]
      },
      {
        index: 'Konsep 2.2',
        title: 'Medan Gravitasi & Orbit Planet',
        body: 'Setiap benda bermassa menciptakan gaya tarik gravitasi. Makin besar massa planet, makin kuat medan gravitasinya.',
        bullets: [
          'Bumi memiliki kuat medan gravitasi <strong>g ≈ 10 N/kg</strong> (presisnya 9,8 N/kg).',
          'Bulan bermassa jauh lebih kecil sehingga <strong>g ≈ 1,6 N/kg</strong> — kamu bisa melompat 6 kali lebih tinggi di sana!',
          'Gravitasi Matahari menjaga planet-planet tetap berada pada orbit elipsnya, dan gravitasi Bulan menarik air laut di Bumi sehingga menimbulkan <strong>pasang surut (tides)</strong>.'
        ]
      },
      {
        index: 'Konsep 2.3',
        title: 'Hambatan Udara & Ruang Hampa (Vacuum)',
        body: 'Mengapa selembar bulu jatuh lebih lambat daripada bola besi di dalam kelas? Bukan karena bola besi ditarik gravitasi lebih cepat, melainkan karena udara!',
        bullets: [
          'Udara memberikan gaya gesek ke atas bernama <strong>hambatan udara (air resistance / drag)</strong>.',
          'Di <strong>ruang hampa (vacuum)</strong> tanpa partikel udara, tidak ada hambatan udara sama sekali — bulu dan palu akan jatuh dengan percepatan sama persis dan menyentuh tanah bersamaan!'
        ]
      },
      {
        index: 'Konsep 2.4',
        title: 'Gaya Seimbang & Tak Seimbang',
        body: 'Arah dan besar gaya digambarkan dengan anak panah (force arrows). Panjang panah menunjukkan besar gaya.',
        bullets: [
          '<strong>Balanced Forces:</strong> gaya berlawanan sama besar (resultan = 0 N). Benda diam tetap diam, atau benda bergerak terus melaju dengan <em>kecepatan konstan</em>.',
          '<strong>Unbalanced Forces:</strong> ada gaya netto (resultant force ≠ 0 N), sehingga benda mengalami percepatan, perlambatan, atau berbelok arah.'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Berat & Medan Gravitasi',
      equation: 'W = m × g',
      variables: [
        { symbol: 'W', desc: 'Weight / Berat benda dalam newton (N)' },
        { symbol: 'm', desc: 'Mass / Massa benda dalam kilogram (kg)' },
        { symbol: 'g', desc: 'Gravitational field strength (Bumi ≈ 10 N/kg; Bulan ≈ 1,6 N/kg)' }
      ],
      example: 'Contoh: Sebuah rover luar angkasa bermassa 60 kg. Di Bumi beratnya W = 60 × 10 = 600 N. Di Bulan beratnya hanya W = 60 × 1,6 = 96 N (massanya tetap 60 kg!).'
    },
    diagramTitle: 'Fig. 2.1 — Diagram Gaya Buku di Atas Meja',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagram gaya seimbang: gaya normal ke atas dan gaya berat ke bawah">
        <!-- Table surface -->
        <rect x="40" y="128" width="340" height="14" rx="4" fill="#EAE4D8" stroke="#0F1F3A" stroke-width="1.5"/>
        <line x1="70" y1="142" x2="70" y2="188" stroke="#0F1F3A" stroke-width="3"/>
        <line x1="350" y1="142" x2="350" y2="188" stroke="#0F1F3A" stroke-width="3"/>
        <!-- Book -->
        <rect x="155" y="96" width="110" height="32" rx="4" fill="#0F1F3A" stroke="#B38636" stroke-width="1.8"/>
        <text x="210" y="116" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">m = 2 kg</text>
        <!-- Upward Normal Contact Force Arrow -->
        <line x1="210" y1="96" x2="210" y2="28" stroke="#215B4C" stroke-width="3"/>
        <polygon points="210,18 203,32 217,32" fill="#215B4C"/>
        <text x="224" y="42" fill="#215B4C" font-size="11" font-weight="700" font-family="sans-serif">Contact Force = 20 N</text>
        <text x="224" y="56" fill="#48566B" font-size="9.5" font-family="sans-serif">(Gaya Normal Meja)</text>
        <!-- Downward Weight Arrow -->
        <line x1="210" y1="128" x2="210" y2="182" stroke="#9A3F32" stroke-width="3"/>
        <polygon points="210,192 203,178 217,178" fill="#9A3F32"/>
        <text x="224" y="169" fill="#9A3F32" font-size="11" font-weight="700" font-family="sans-serif">Weight (W = m×g) = 20 N</text>
        <text x="224" y="183" fill="#48566B" font-size="9.5" font-family="sans-serif">Resultant Force = 0 N (Balanced)</text>
      </svg>
    `,
    misconception: {
      myth: '“Di luar angkasa tidak ada gravitasi sama sekali, itulah sebabnya astronot melayang.”',
      truth: 'Gravitasi Bumi di orbit Stasiun Luar Angkasa Internasional (ISS) masih sekitar <strong>90%</strong> sekuat di permukaan! Astronot melayang karena mereka dan ISS terus-menerus berada dalam keadaan <em>jatuh bebas</em> mengelilingi Bumi.'
    },
    curiosity: {
      title: 'Eksperimen Palu & Bulu Elang di Bulan (1971)',
      body: 'Pada misi Apollo 15, Komandan David Scott menjatuhkan palu geologi (1,32 kg) dan bulu burung elang (0,03 kg) dari ketinggian yang sama di permukaan Bulan yang hampa udara. Sesuai prediksi Galileo 400 tahun sebelumnya, keduanya menyentuh debu Bulan pada detik yang persis sama!'
    },
    vocab: [
      { en: 'Mass (kg)', id: 'Massa' },
      { en: 'Weight (N)', id: 'Berat' },
      { en: 'Gravitational Field', id: 'Medan Gravitasi' },
      { en: 'Air Resistance', id: 'Hambatan Udara' },
      { en: 'Vacuum', id: 'Ruang Hampa' }
    ],
    labId: 'gravity'
  },

  {
    id: 'energy',
    number: 'Unit 03',
    shortTitle: 'Energi & Diagram Sankey',
    title: 'Simpanan Energi, Transfer & Efisiensi',
    enTitle: 'Energy Stores, Transfers & Dissipation',
    syllabusCode: '7Pf.01 – 7Pe.03',
    strand: 'Energy & Efficiency',
    image: 'assets/images/unit-energy.jpg',
    plateCaption: 'Transformasi energi lintas sistem: radiasi surya, turbin angin, ayunan Newton, dan filamen pijar.',
    summary: 'Menguasai model energi modern Cambridge: 8 Simpanan Energi, 4 Jalur Transfer, Hukum Kekekalan Energi, disipasi panas, serta membaca dan menghitung Diagram Sankey.',
    overview: 'Kurikulum Cambridge versi terbaru tidak lagi sekadar menyebut “bentuk-bentuk energi”, melainkan menggunakan kerangka yang jauh lebih tajam: Simpanan Energi (Energy Stores) dan Jalur Transfer (Energy Pathways). Setiap kejadian di semesta — dari kayuhan sepeda hingga nyala bintang — hanyalah perpindahan energi antar simpanan.',
    objectives: [
      'Menyebutkan 8 simpanan energi (energy stores) utama dan contohnya dalam kehidupan sehari-hari.',
      'Menjelaskan bagaimana energi berpindah melalui mekanisme mekanis, listrik, pemanasan, dan radiasi.',
      'Menerapkan Hukum Kekekalan Energi bahwa energi tidak dapat diciptakan atau dimusnahkan, hanya berpindah atau terdisipasi.',
      'Menafsirkan Diagram Sankey dan menghitung efisiensi energi (useful vs wasted energy).'
    ],
    concepts: [
      {
        index: 'Konsep 3.1',
        title: '8 Simpanan Energi (Energy Stores)',
        body: 'Bayangkan energi seperti uang yang dapat disimpan di berbagai “rekening” fisika berikut:',
        bullets: [
          '<strong>Chemical:</strong> baterai, makanan, bahan bakar fosil.',
          '<strong>Kinetic:</strong> setiap benda yang sedang bergerak.',
          '<strong>Gravitational Potential (GPE):</strong> benda yang berada pada ketinggian tertentu.',
          '<strong>Elastic Potential:</strong> pegas diregangkan, karet ketapel, busur panah.',
          '<strong>Thermal:</strong> benda panas (energi gerak acak partikelnya).',
          '<strong>Electrostatic, Magnetic, & Nuclear:</strong> muatan listrik, kutub magnet, dan inti atom.'
        ]
      },
      {
        index: 'Konsep 3.2',
        title: 'Hukum Kekekalan Energi',
        body: 'Total jumlah energi sebelum dan sesudah suatu peristiwa selalu sama persis (diukur dalam satuan Joule, J).',
        bullets: [
          'Energi <strong>tidak dapat diciptakan maupun dimusnahkan</strong> (Conservation of Energy).',
          'Total Input Energy = Useful Output Energy + Wasted (Dissipated) Energy.',
          'Contoh: 100 J energi listrik masuk ke lampu LED → 75 J cahaya berguna + 25 J panas terbuang.'
        ]
      },
      {
        index: 'Konsep 3.3',
        title: 'Disipasi Energi (Energy Dissipation)',
        body: 'Jika energi selalu kekal, mengapa bola yang memantul lama-lama berhenti dan baterai ponsel habis?',
        bullets: [
          'Energi tidak hilang, melainkan <strong>tersebar (dissipated)</strong> ke lingkungan sekitar sebagai energi termal (panas) dan bunyi.',
          'Energi yang telah menyebar tipis ke udara sulit dikumpulkan kembali untuk melakukan kerja, sehingga disebut <strong>wasted energy</strong>.'
        ]
      },
      {
        index: 'Konsep 3.4',
        title: 'Diagram Sankey & Efisiensi',
        body: 'Insinyur menggunakan Diagram Sankey untuk memvisualisasikan aliran energi secara proporsional.',
        bullets: [
          '<strong>Lebar panah</strong> selalu sebanding dengan besar energi (dalam Joule atau persentase).',
          'Panah lurus ke kanan = <strong>Useful Energy Output</strong>; panah melengkung ke bawah = <strong>Wasted Energy</strong>.',
          'Perangkat yang sangat efisien (seperti lampu LED) memiliki panah useful jauh lebih lebar dibanding panah panasnya.'
        ]
      }
    ],
    formula: {
      title: 'Efisiensi Energi & Kekekalan Input',
      equation: 'Efisiensi = (E_useful / E_total) × 100%',
      variables: [
        { symbol: 'E_total', desc: 'Total energi masuk (Input Energy) dalam Joule (J)' },
        { symbol: 'E_useful', desc: 'Energi keluaran yang berguna (Useful Output) dalam Joule (J)' },
        { symbol: 'E_wasted', desc: 'Energi terdisipasi = E_total − E_useful (J)' }
      ],
      example: 'Contoh: Sebuah motor listrik menerima 200 J energi listrik dan menghasilkan 150 J energi kinetik serta 50 J panas. Efisiensi = (150 / 200) × 100% = 75%.'
    },
    diagramTitle: 'Fig. 3.1 — Diagram Sankey Lampu LED (100 J)',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagram Sankey proporsional lampu LED 100 Joule">
        <!-- Input block -->
        <rect x="24" y="45" width="120" height="80" fill="#0F1F3A"/>
        <text x="84" y="81" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">Electrical Input</text>
        <text x="84" y="99" fill="#D4AE66" font-size="12" font-family="monospace" text-anchor="middle">100 J (100%)</text>
        <!-- Useful Light Arrow (75% = 60px tall) -->
        <path d="M144 45 H315 V33 L360 75 L315 117 V105 H144 Z" fill="#215B4C"/>
        <text x="236" y="72" fill="#FAF8F4" font-size="11" font-weight="700" font-family="sans-serif" text-anchor="middle">Useful Light Energy</text>
        <text x="236" y="88" fill="#FAF8F4" font-size="11" font-family="monospace" text-anchor="middle">75 J (75%)</text>
        <!-- Wasted Thermal Curve (25% = 20px tall) -->
        <path d="M144 105 C195 105 210 125 210 156 L220 156 L200 182 L180 156 L190 156 C190 135 178 125 144 125 Z" fill="#9A3F32"/>
        <text x="296" y="160" fill="#9A3F32" font-size="11" font-weight="700" font-family="sans-serif">Dissipated Thermal</text>
        <text x="296" y="176" fill="#48566B" font-size="10.5" font-family="monospace">25 J (25% Wasted)</text>
      </svg>
    `,
    misconception: {
      myth: '“Energi habis dan lenyap setelah baterai mainan mati atau bensin mobil terbakar.”',
      truth: 'Energi <strong>tidak pernah hilang</strong>. Energi kimia pada baterai berubah menjadi kinetik, cahaya, dan akhirnya terdisipasi sempurna menjadi energi termal di udara sekitar.'
    },
    curiosity: {
      title: 'Tubuhmu Bersinar Setara Lampu 100 Watt!',
      body: 'Bahkan saat kamu sedang duduk tenang membaca halaman ini, metabolisme kimia tubuh manusia melepas sekitar 100 Joule energi panas setiap detiknya (100 Watt) — setara dengan sebuah lampu pijar klasik yang menyala terus-menerus!'
    },
    vocab: [
      { en: 'Energy Store', id: 'Simpanan Energi' },
      { en: 'Dissipation', id: 'Penyebaran / Disipasi' },
      { en: 'Conservation of Energy', id: 'Kekekalan Energi' },
      { en: 'Sankey Diagram', id: 'Diagram Sankey' },
      { en: 'Efficiency', id: 'Efisiensi' }
    ],
    labId: 'energy'
  },

  {
    id: 'sound',
    number: 'Unit 04',
    shortTitle: 'Gelombang Bunyi & Gema',
    title: 'Getaran, Gelombang Bunyi & Gema',
    enTitle: 'Sound Waves, Vibrations & Echoes',
    syllabusCode: '7Ps.01 – 7Ps.02',
    strand: 'Waves & Sound',
    image: 'assets/images/unit-sound.jpg',
    plateCaption: 'Garpu tala kuningan yang bergetar memancarkan gelombang akustik rapatan dan regangan di udara.',
    summary: 'Memahami lahirnya bunyi dari getaran partikel, sifat gelombang longitudinal, hubungan Amplitudo–Kenyaringan dan Frekuensi–Nada, hingga kalkulasi jarak gema & sonar.',
    overview: 'Setiap alunan biola, gemuruh guntur, hingga bisikan lembut memiliki asal-usul yang sama: benda yang bergetar (vibrating object). Pada Cambridge Stage 7, kamu mempelajari model partikel untuk menjelaskan mengapa bunyi melaju jauh lebih cepat di dalam besi daripada di udara, dan bisu sama sekali di ruang angkasa.',
    objectives: [
      'Menjelaskan bagaimana getaran menghasilkan gelombang bunyi melalui rapatan (compressions) dan regangan (rarefactions) partikel.',
      'Menjelaskan mengapa bunyi memerlukan medium (padat, cair, gas) dan tidak dapat merambat melalui ruang hampa (vacuum).',
      'Menghubungkan amplitudo (amplitude) dengan kenyaringan (loudness) dan frekuensi (frequency) dengan tinggi nada (pitch) pada layar osiloskop.',
      'Menjelaskan pemantulan bunyi (echo) serta menghitung jarak dinding pemantul menggunakan rumus gema.'
    ],
    concepts: [
      {
        index: 'Konsep 4.1',
        title: 'Model Partikel & Kecepatan Bunyi',
        body: 'Bunyi merambat saat partikel yang bergetar menumbuk partikel tetangganya secara berantai membentuk gelombang longitudinal.',
        bullets: [
          '<strong>Zat Padat (paling cepat, ~5.000 m/s di baja):</strong> partikel tersusun sangat rapat sehingga getaran berpindah hampir seketika.',
          '<strong>Zat Cair (~1.500 m/s di air laut):</strong> partikel cukup dekat, dimanfaatkan paus dan sonar kapal.',
          '<strong>Gas (~340 m/s di udara):</strong> partikel berjauhan sehingga tumbukan lebih jarang.',
          '<strong>Ruang Hampa (0 m/s):</strong> tidak ada partikel sama sekali → bunyi tidak dapat merambat!'
        ]
      },
      {
        index: 'Konsep 4.2',
        title: 'Amplitudo vs Kenyaringan (Loudness)',
        body: 'Pada layar osiloskop (oscilloscope), gelombang bunyi digambarkan sebagai kurva naik-turun yang mudah dibaca.',
        bullets: [
          '<strong>Amplitudo:</strong> tinggi maksimum gelombang dari garis tengah (posisi setimbang) ke puncak.',
          'Makin besar amplitudo → getaran makin kuat → bunyi terdengar <strong>makin keras (louder)</strong>.',
          'Kenyaringan diukur dalam satuan <strong>desibel (dB)</strong>.'
        ]
      },
      {
        index: 'Konsep 4.3',
        title: 'Frekuensi vs Tinggi Nada (Pitch)',
        body: 'Tinggi-rendahnya nada (seperti suara seruling vs drum bass) ditentukan oleh seberapa cepat sumber bunyi bergetar.',
        bullets: [
          '<strong>Frekuensi (f):</strong> jumlah getaran lengkap per detik, bersatuan <strong>Hertz (Hz)</strong>.',
          'Frekuensi tinggi (gelombang rapat) → <strong>nada tinggi (high pitch)</strong>.',
          'Rentang pendengaran manusia normal adalah <strong>20 Hz – 20.000 Hz</strong>; di atas 20 kHz disebut <em>ultrasound</em>.'
        ]
      },
      {
        index: 'Konsep 4.4',
        title: 'Pemantulan Bunyi & Gema (Echoes)',
        body: 'Saat gelombang bunyi menabrak permukaan keras, rata, dan luas (seperti tebing atau dinding gua), bunyi dipantulkan kembali sebagai gema.',
        bullets: [
          'Ingat: bunyi gema menempuh perjalanan <strong>pulang-pergi (2 × jarak)</strong>!',
          'Permukaan lunak dan berpori (tirai, busa akustik, karpet) menyerap bunyi sehingga mengurangi gema di studio konser.',
          'Kelelawar dan lumba-lumba menggunakan <strong>ekolokasi (echolocation)</strong> untuk memetakan objek dalam gelap.'
        ]
      }
    ],
    formula: {
      title: 'Kecepatan Bunyi & Perhitungan Jarak Gema',
      equation: 'd = (v × t) / 2',
      variables: [
        { symbol: 'd', desc: 'Jarak ke dinding pemantul atau dasar laut (meter, m)' },
        { symbol: 'v', desc: 'Kecepatan bunyi dalam medium (udara ≈ 340 m/s; air ≈ 1.500 m/s)' },
        { symbol: 't', desc: 'Waktu total pulang-pergi hingga gema terdengar kembali (sekon, s)' }
      ],
      example: 'Contoh: Seorang siswa bertepuk tangan di depan tebing dan mendengar gema 1,5 detik kemudian (v udara = 340 m/s). Jarak tebing d = (340 × 1,5) / 2 = 255 meter.'
    },
    diagramTitle: 'Fig. 4.1 — Rapatan, Regangan & Jejak Osiloskop',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagram gelombang longitudinal bunyi dan representasi osiloskop">
        <!-- Longitudinal particles -->
        <text x="16" y="22" fill="#48566B" font-size="10" font-family="monospace">PARTIKEL UDARA (LONGITUDINAL)</text>
        <g fill="#0F1F3A">
          <!-- Compression 1 -->
          <circle cx="52" cy="44" r="3"/><circle cx="58" cy="56" r="3"/><circle cx="62" cy="40" r="3"/><circle cx="66" cy="52" r="3"/><circle cx="71" cy="45" r="3"/><circle cx="75" cy="57" r="3"/>
          <!-- Rarefaction 1 -->
          <circle cx="102" cy="46" r="2.6" opacity="0.5"/><circle cx="128" cy="54" r="2.6" opacity="0.5"/><circle cx="152" cy="42" r="2.6" opacity="0.5"/>
          <!-- Compression 2 -->
          <circle cx="184" cy="44" r="3"/><circle cx="190" cy="56" r="3"/><circle cx="195" cy="41" r="3"/><circle cx="199" cy="53" r="3"/><circle cx="204" cy="45" r="3"/><circle cx="208" cy="57" r="3"/>
          <!-- Rarefaction 2 -->
          <circle cx="238" cy="47" r="2.6" opacity="0.5"/><circle cx="264" cy="55" r="2.6" opacity="0.5"/><circle cx="288" cy="43" r="2.6" opacity="0.5"/>
          <!-- Compression 3 -->
          <circle cx="318" cy="44" r="3"/><circle cx="324" cy="56" r="3"/><circle cx="329" cy="41" r="3"/><circle cx="334" cy="53" r="3"/><circle cx="339" cy="45" r="3"/>
        </g>
        <text x="64" y="75" fill="#B38636" font-size="9.5" font-weight="700" font-family="sans-serif" text-anchor="middle">Compression</text>
        <text x="128" y="75" fill="#707D91" font-size="9.5" font-family="sans-serif" text-anchor="middle">Rarefaction</text>
        <text x="196" y="75" fill="#B38636" font-size="9.5" font-weight="700" font-family="sans-serif" text-anchor="middle">Compression</text>
        <!-- Oscilloscope Wave -->
        <line x1="24" y1="142" x2="396" y2="142" stroke="#707D91" stroke-width="1" stroke-dasharray="4 4"/>
        <path d="M24 142 C44 96, 84 96, 104 142 C124 188, 164 188, 184 142 C204 96, 244 96, 264 142 C284 188, 324 188, 344 142 C356 114, 376 110, 396 142" stroke="#215B4C" stroke-width="2.6" fill="none"/>
        <!-- Amplitude marker -->
        <line x1="64" y1="142" x2="64" y2="108" stroke="#9A3F32" stroke-width="1.8"/>
        <text x="70" y="128" fill="#9A3F32" font-size="9.5" font-weight="700" font-family="sans-serif">Amplitude</text>
        <!-- Wavelength marker -->
        <line x1="64" y1="98" x2="224" y2="98" stroke="#0F1F3A" stroke-width="1.4"/>
        <text x="144" y="93" fill="#0F1F3A" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">1 Wavelength (λ)</text>
      </svg>
    `,
    misconception: {
      myth: '“Di film fiksi ilmiah, ledakan pesawat di luar angkasa terdengar menggelegar keras sekali.”',
      truth: 'Di luar angkasa yang merupakan <strong>ruang hampa (vacuum)</strong>, tidak ada molekul udara untuk meneruskan getaran. Ledakan bintang paling dahsyat pun berlangsung dalam keheningan mutlak!'
    },
    curiosity: {
      title: 'Nyanyian Paus Biru Menembus Ratusan Kilometer',
      body: 'Paus biru menghasilkan panggilan berfrekuensi rendah hingga 188 desibel. Karena air laut jauh lebih rapat daripada udara, gelombang bunyinya dapat merambat melintasi samudra hingga lebih dari 800 kilometer!'
    },
    vocab: [
      { en: 'Vibration', id: 'Getaran' },
      { en: 'Compression', id: 'Rapatan' },
      { en: 'Rarefaction', id: 'Regangan' },
      { en: 'Amplitude', id: 'Amplitudo' },
      { en: 'Frequency (Hz)', id: 'Frekuensi' },
      { en: 'Echo', id: 'Gema' }
    ],
    labId: 'sound'
  },

  {
    id: 'electricity',
    number: 'Unit 05',
    shortTitle: 'Listrik & Rangkaian Seri',
    title: 'Arus Listrik, Elektron & Rangkaian Seri',
    enTitle: 'Electricity, Electrons & Series Circuits',
    syllabusCode: '7Pe.01 – 7Pe.07',
    strand: 'Electricity & Magnetism',
    image: 'assets/images/unit-electricity.jpg',
    plateCaption: 'Lampu pijar kaca antik, kawat tembaga tertutup, terminal kuningan, dan ammeter presisi.',
    summary: 'Menjelajahi aliran elektron bebas dalam konduktor, menghafal simbol standar rangkaian Cambridge, mengukur arus menggunakan Ammeter, serta memprediksi sifat rangkaian seri.',
    overview: 'Listrik mengalir di balik dinding rumah kita setiap detik, tetapi apa sebenarnya yang bergerak di dalam kawat tembaga? Pada Cambridge Stage 7, kita membangun model mental yang kuat tentang arus listrik sebagai aliran elektron bermuatan negatif dalam rangkaian tertutup.',
    objectives: [
      'Menjelaskan arus listrik sebagai aliran elektron (flow of electrons) dalam konduktor logam.',
      'Membedakan bahan konduktor (conductors) dan isolator (insulators) berdasarkan keberadaan elektron bebas.',
      'Menggambar dan membaca diagram rangkaian menggunakan simbol standar Cambridge (cell, battery, switch, lamp, ammeter, buzzer).',
      'Memprediksi bahwa arus listrik bernilai SAMA di setiap titik rangkaian seri, serta menjelaskan pengaruh penambahan lampu atau sel baterai.'
    ],
    concepts: [
      {
        index: 'Konsep 5.1',
        title: 'Aliran Elektron & Konduktor',
        body: 'Atom logam (seperti tembaga, perak, dan aluminium) memiliki elektron terluar yang dapat bergerak bebas (free electrons).',
        bullets: [
          'Ketika sel baterai dihubungkan dalam <strong>rangkaian tertutup (complete circuit)</strong>, sel mendorong elektron mengalir dari kutub negatif (−) menuju kutub positif (+).',
          '<strong>Conductors:</strong> logam & grafit (mengizinkan elektron mengalir mudah).',
          '<strong>Insulators:</strong> plastik, karet, kaca, kayu kering (elektron terikat erat sehingga mencegah sengatan listrik).'
        ]
      },
      {
        index: 'Konsep 5.2',
        title: 'Mengukur Arus dengan Ammeter',
        body: 'Besar kecilnya aliran muatan per detik disebut <strong>Arus Listrik (Electric Current, I)</strong>.',
        bullets: [
          'Satuan SI arus listrik adalah <strong>Ampere (A)</strong>.',
          'Diukur menggunakan <strong>Ammeter</strong> yang selalu dipasang <strong>secara seri</strong> di dalam jalur kawat.',
          'Jika sakelar (switch) dibuka, jalur putus → seluruh elektron berhenti serentak → Ammeter membaca <strong>0,0 A</strong>.'
        ]
      },
      {
        index: 'Konsep 5.3',
        title: 'Hukum Rangkaian Seri (Series Circuit)',
        body: 'Rangkaian seri hanya memiliki satu jalur tunggal tanpa percabangan.',
        bullets: [
          '<strong>Arus tidak pernah “habis dipakai” lampu!</strong> Pembacaan Ammeter sebelum lampu, di antara lampu, dan sesudah lampu selalu <strong>sama persis</strong>.',
          'Jika satu lampu putus atau dilepas, seluruh lampu lainnya ikut padam karena rangkaian terputus.'
        ]
      },
      {
        index: 'Konsep 5.4',
        title: 'Menambah Komponen di Rangkaian Seri',
        body: 'Bagaimana kecerahan lampu berubah jika kita mengubah isi rangkaian seri?',
        bullets: [
          '<strong>Menambah sel baterai (searah):</strong> dorongan energi makin besar → arus (A) meningkat → lampu menyala <strong>lebih terang</strong>.',
          '<strong>Menambah jumlah lampu seri:</strong> hambatan total meningkat → arus (A) menurun → semua lampu menyala <strong>lebih redup</strong> (tetapi tetap sama terang satu sama lain jika identik).'
        ]
      }
    ],
    formula: {
      title: 'Prinsip Arus Seri & Hubungan Sel–Lampu',
      equation: 'I₁ = I₂ = I₃  (Ampere)',
      variables: [
        { symbol: 'I', desc: 'Electric Current / Arus listrik dalam Ampere (A)' },
        { symbol: '1 Cell', desc: 'Umumnya memberikan tegangan dorong 1,5 V' },
        { symbol: 'Battery', desc: 'Gabungan 2 sel atau lebih yang disusun berurutan (+ ke −)' }
      ],
      example: 'Contoh: Pada rangkaian seri berisi 1 baterai dan 2 lampu identik, Ammeter 1 sebelum lampu membaca 0,4 A. Maka Ammeter 2 setelah lampu kedua PASTI membaca tepat 0,4 A!'
    },
    diagramTitle: 'Fig. 5.1 — Simbol Rangkaian Standar Cambridge',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Simbol rangkaian listrik standar Cambridge: sel, lampu, sakelar, dan ammeter">
        <!-- Row 1: Cell, Lamp, Switch, Ammeter -->
        <!-- Cell -->
        <g transform="translate(22,20)">
          <rect width="84" height="72" rx="8" fill="#FAF8F4" stroke="#E0D8C8"/>
          <line x1="14" y1="32" x2="36" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <line x1="36" y1="16" x2="36" y2="48" stroke="#0F1F3A" stroke-width="2"/>
          <line x1="46" y1="23" x2="46" y2="41" stroke="#0F1F3A" stroke-width="4"/>
          <line x1="46" y1="32" x2="70" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <text x="42" y="63" fill="#0F1F3A" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">Cell (Sel)</text>
        </g>
        <!-- Lamp -->
        <g transform="translate(118,20)">
          <rect width="84" height="72" rx="8" fill="#FAF8F4" stroke="#E0D8C8"/>
          <line x1="12" y1="32" x2="28" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <circle cx="42" cy="32" r="14" stroke="#B38636" stroke-width="2" fill="#FFFDF8"/>
          <line x1="32" y1="22" x2="52" y2="42" stroke="#B38636" stroke-width="2"/>
          <line x1="52" y1="22" x2="32" y2="42" stroke="#B38636" stroke-width="2"/>
          <line x1="56" y1="32" x2="72" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <text x="42" y="63" fill="#0F1F3A" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">Lamp (Lampu)</text>
        </g>
        <!-- Open Switch -->
        <g transform="translate(214,20)">
          <rect width="84" height="72" rx="8" fill="#FAF8F4" stroke="#E0D8C8"/>
          <line x1="12" y1="36" x2="28" y2="36" stroke="#0F1F3A" stroke-width="2"/>
          <circle cx="30" cy="36" r="3" fill="#0F1F3A"/>
          <line x1="30" y1="36" x2="54" y2="20" stroke="#9A3F32" stroke-width="2.2"/>
          <circle cx="56" cy="36" r="3" fill="#0F1F3A"/>
          <line x1="56" y1="36" x2="72" y2="36" stroke="#0F1F3A" stroke-width="2"/>
          <text x="42" y="63" fill="#0F1F3A" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">Open Switch</text>
        </g>
        <!-- Ammeter -->
        <g transform="translate(310,20)">
          <rect width="88" height="72" rx="8" fill="#FAF8F4" stroke="#E0D8C8"/>
          <line x1="12" y1="32" x2="29" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <circle cx="44" cy="32" r="15" stroke="#215B4C" stroke-width="2" fill="#FFFDF8"/>
          <text x="44" y="37" fill="#215B4C" font-size="14" font-weight="700" font-family="monospace" text-anchor="middle">A</text>
          <line x1="59" y1="32" x2="76" y2="32" stroke="#0F1F3A" stroke-width="2"/>
          <text x="44" y="63" fill="#0F1F3A" font-size="10" font-weight="700" font-family="sans-serif" text-anchor="middle">Ammeter</text>
        </g>
        <!-- Bottom Mini Series Schematic -->
        <rect x="64" y="114" width="292" height="66" rx="6" stroke="#0F1F3A" stroke-width="2" fill="none"/>
        <circle cx="155" cy="114" r="11" fill="#FAF8F4" stroke="#215B4C" stroke-width="1.8"/>
        <text x="155" y="118" fill="#215B4C" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">A₁</text>
        <circle cx="265" cy="114" r="11" fill="#FAF8F4" stroke="#B38636" stroke-width="1.8"/>
        <line x1="258" y1="107" x2="272" y2="121" stroke="#B38636" stroke-width="1.6"/>
        <line x1="272" y1="107" x2="258" y2="121" stroke="#B38636" stroke-width="1.6"/>
        <circle cx="210" cy="180" r="11" fill="#FAF8F4" stroke="#215B4C" stroke-width="1.8"/>
        <text x="210" y="184" fill="#215B4C" font-size="11" font-weight="700" font-family="monospace" text-anchor="middle">A₂</text>
        <text x="210" y="152" fill="#48566B" font-size="10.5" font-weight="700" font-family="monospace" text-anchor="middle">Rangkaian Seri: A₁ = A₂</text>
      </svg>
    `,
    misconception: {
      myth: '“Arus listrik lebih besar sebelum masuk lampu dan menjadi lebih kecil setelah melewati lampu karena listriknya dipakai lampu.”',
      truth: 'Yang berpindah dan berubah di lampu adalah <strong>energi</strong> (menjadi cahaya & panas), BUKAN jumlah elektronnya! Elektron kembali ke baterai dengan laju aliran (arus Ampere) yang <strong>sama persis</strong>.'
    },
    curiosity: {
      title: 'Elektron Bergerak Lebih Lambat dari Siput!',
      body: 'Kecepatan gerak rata-rata (drift velocity) elektron di dalam kabel tembaga hanya sekitar 0,1 milimeter per detik — lebih lambat dari siput! Lalu mengapa lampu menyala seketika saat sakelar ditekan? Karena dorongan medan listrik merambat sepanjang barisan elektron hampir secepat cahaya!'
    },
    vocab: [
      { en: 'Electron', id: 'Elektron' },
      { en: 'Electric Current (A)', id: 'Arus Listrik' },
      { en: 'Conductor', id: 'Konduktor' },
      { en: 'Insulator', id: 'Isolator' },
      { en: 'Series Circuit', id: 'Rangkaian Seri' }
    ],
    labId: 'electricity'
  },

  {
    id: 'space',
    number: 'Unit 06',
    shortTitle: 'Tata Surya & Gerhana',
    title: 'Bumi di Antariksa, Orbit & Gerhana',
    enTitle: 'Earth in Space, Solar System & Eclipses',
    syllabusCode: '7ESs.01 – 7ESs.04',
    strand: 'Earth & Space',
    image: 'assets/images/unit-space.jpg',
    plateCaption: 'Peta observatorium antariksa: korona Matahari, kemiringan sumbu Bumi, orbit elips, serta kerucut bayangan gerhana.',
    summary: 'Menyelami terbentuknya Tata Surya dari nebula debu & gas, penyebab siang-malam dan empat musim, serta mekanika bayangan Umbra & Penumbra pada Gerhana Matahari dan Bulan.',
    overview: 'Mengapa Bulan berubah bentuk setiap malam, dan bagaimana benda langit yang begitu kecil mampu menutupi seluruh piringan Matahari saat gerhana total? Unit Earth in Space pada Cambridge Stage 7 mengajakmu memandang Bumi sebagai laboratorium kosmis yang bergerak presisi.',
    objectives: [
      'Menjelaskan hipotesis pembentukan Tata Surya dari awan debu dan gas (nebula) yang ditarik gaya gravitasi.',
      'Membedakan rotasi Bumi (24 jam → siang & malam) dengan revolusi Bumi (365,25 hari) dan kemiringan sumbu 23,5° (pergantian musim).',
      'Menjelaskan terjadinya Gerhana Matahari (Solar Eclipse) dan Gerhana Bulan (Lunar Eclipse) menggunakan sifat cahaya merambat lurus.',
      'Mengidentifikasi daerah bayangan penuh (umbra) dan bayangan kabur (penumbra) saat terjadi gerhana.'
    ],
    concepts: [
      {
        index: 'Konsep 6.1',
        title: 'Kelahiran Tata Surya dari Nebula',
        body: 'Sekitar 4,6 miliar tahun lalu, Tata Surya berawal dari awan raksasa berisi gas hidrogen dan debu kosmis (nebula).',
        bullets: [
          'Gaya <strong>gravitasi</strong> menarik gas dan debu menuju pusat hingga memadat, berputar membentuk cakram datar (spinning disc), dan memanas menjadi Matahari.',
          'Sisa debu yang mengorbit saling bertumbukan dan menggumpal (accretion) membentuk planet-planet — itulah sebabnya seluruh planet mengorbit pada <strong>bidang datar yang hampir sama</strong> dan searah!'
        ]
      },
      {
        index: 'Konsep 6.2',
        title: 'Kemiringan Sumbu 23,5° & Pergantian Musim',
        body: 'Musim panas TIDAK terjadi karena Bumi lebih dekat ke Matahari, melainkan karena kemiringan sumbu rotasi Bumi.',
        bullets: [
          'Ketika Belahan Bumi Utara miring <strong>menuju</strong> Matahari, sinar jatuh lebih tegak lurus & siang lebih panjang → <strong>Musim Panas (Summer)</strong> di Utara, sekaligus <strong>Musim Dingin (Winter)</strong> di Selatan.',
          'Sumbu rotasi Bumi selalu miring <strong>23,5°</strong> terhadap garis tegak lurus bidang orbitnya.'
        ]
      },
      {
        index: 'Konsep 6.3',
        title: 'Gerhana Matahari (Solar Eclipse)',
        body: 'Terjadi ketika Bulan berada tepat di antara Matahari dan Bumi (susunan: Matahari — Bulan — Bumi) pada fase Bulan Baru.',
        bullets: [
          'Karena cahaya merambat dalam garis lurus, benda buram (Bulan) menghalangi sinar Matahari dan membentuk bayangan di permukaan Bumi.',
          '<strong>Umbra:</strong> bayangan inti gelap → pengamat melihat <em>Gerhana Matahari Total</em>.',
          '<strong>Penumbra:</strong> bayangan kabur di tepinya → pengamat melihat <em>Gerhana Matahari Sebagian (Partial)</em>.'
        ]
      },
      {
        index: 'Konsep 6.4',
        title: 'Gerhana Bulan (Lunar Eclipse)',
        body: 'Terjadi ketika Bumi berada tepat di antara Matahari dan Bulan (susunan: Matahari — Bumi — Bulan) pada fase Bulan Purnama.',
        bullets: [
          'Bumi menghalangi cahaya Matahari sehingga bayangan Bumi menutupi Bulan.',
          'Saat gerhana bulan total, Bulan kerap tampak merah tembaga (“Blood Moon”) karena atmosfer Bumi membiaskan cahaya merah menuju Bulan.'
        ]
      }
    ],
    formula: {
      title: 'Periode Kosmis & Kemiringan Sumbu Bumi',
      equation: 'Rotasi = 24 jam  |  Revolusi = 365,25 hari',
      variables: [
        { symbol: '23,5°', desc: 'Kemiringan sumbu rotasi Bumi penyebab 4 musim' },
        { symbol: '29,5 hari', desc: 'Siklus lengkap fase Bulan (Bulan Baru ke Bulan Baru)' },
        { symbol: 'S–M–E / S–E–M', desc: 'Susunan Solar Eclipse (S–M–E) vs Lunar Eclipse (S–E–M)' }
      ],
      example: 'Catatan Cambridge: Karena orbit Bulan miring sekitar 5° terhadap orbit Bumi, gerhana tidak terjadi setiap bulan, melainkan hanya ketika ketiganya tepat segaris lurus.'
    },
    diagramTitle: 'Fig. 6.1 — Geometri Bayangan Gerhana Matahari',
    diagramSvg: `
      <svg viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Diagram geometri Gerhana Matahari dengan bayangan Umbra dan Penumbra">
        <rect width="420" height="200" rx="8" fill="#0D1B2A"/>
        <!-- Sun -->
        <circle cx="48" cy="100" r="34" fill="#D4AE66"/>
        <circle cx="48" cy="100" r="42" stroke="#D4AE66" stroke-width="1" stroke-dasharray="3 4" opacity="0.6"/>
        <text x="48" y="158" fill="#FAF8F4" font-size="10" font-family="monospace" text-anchor="middle">MATAHARI</text>
        <!-- Light rays forming Penumbra & Umbra -->
        <polygon points="48,66 218,86 355,64 355,136 218,114 48,134" fill="#FAF8F4" opacity="0.08"/>
        <!-- Umbra cone -->
        <polygon points="218,86 336,100 218,114" fill="#050B14" stroke="#D4AE66" stroke-width="1" stroke-dasharray="3 3"/>
        <!-- Outer rays -->
        <line x1="48" y1="66" x2="345" y2="116" stroke="#D4AE66" stroke-width="1" opacity="0.6"/>
        <line x1="48" y1="134" x2="345" y2="84" stroke="#D4AE66" stroke-width="1" opacity="0.6"/>
        <!-- Moon -->
        <circle cx="218" cy="100" r="14" fill="#8C99AD" stroke="#FAF8F4" stroke-width="1.2"/>
        <text x="218" y="135" fill="#FAF8F4" font-size="10" font-family="monospace" text-anchor="middle">BULAN</text>
        <!-- Earth -->
        <circle cx="352" cy="100" r="26" fill="#2C5D8A" stroke="#FAF8F4" stroke-width="1.4"/>
        <circle cx="332" cy="100" r="4.5" fill="#050B14" stroke="#D4AE66" stroke-width="1"/>
        <text x="352" y="146" fill="#FAF8F4" font-size="10" font-family="monospace" text-anchor="middle">BUMI</text>
        <!-- Labels -->
        <text x="275" y="103" fill="#D4AE66" font-size="9.5" font-weight="700" font-family="monospace" text-anchor="middle">UMBRA</text>
        <text x="282" y="70" fill="#B7C1D1" font-size="9" font-family="monospace" text-anchor="middle">PENUMBRA</text>
        <text x="282" y="136" fill="#B7C1D1" font-size="9" font-family="monospace" text-anchor="middle">PENUMBRA</text>
      </svg>
    `,
    misconception: {
      myth: '“Musim panas terjadi saat Bumi bergerak paling dekat dengan Matahari.”',
      truth: 'Bumi justru berada pada titik <em>terdekat</em> ke Matahari (perihelion) setiap awal Januari — saat Belahan Bumi Utara sedang mengalami <strong>musim dingin</strong>! Penyebab utama musim adalah kemiringan sumbu 23,5°.'
    },
    curiosity: {
      title: 'Kebetulan Kosmis 400 × 400 Saat Gerhana Total',
      body: 'Diameter Matahari sekitar 400 kali lebih besar daripada Bulan, tetapi jarak Matahari juga sekitar 400 kali lebih jauh dari Bumi! Kebetulan geometris yang menakjubkan ini membuat piringan Bulan dan Matahari tampak nyaris sama besar di langit Bumi.'
    },
    vocab: [
      { en: 'Nebula', id: 'Awan Debu & Gas' },
      { en: 'Orbit', id: 'Lintasan Edar' },
      { en: 'Solar Eclipse', id: 'Gerhana Matahari' },
      { en: 'Lunar Eclipse', id: 'Gerhana Bulan' },
      { en: 'Umbra & Penumbra', id: 'Bayangan Inti & Kabur' }
    ],
    labId: 'space'
  }
];
