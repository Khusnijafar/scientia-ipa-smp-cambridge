export const FORMULA_SHEET = [
  {
    title: 'Berat Benda (Weight)',
    unit: 'Unit 02 · Forces & Gravity',
    desc: 'W = berat (N), m = massa (kg), g = kuat medan gravitasi (Bumi ≈ 10 N/kg)',
    equation: 'W = m × g'
  },
  {
    title: 'Efisiensi Energi (Efficiency)',
    unit: 'Unit 03 · Energy',
    desc: 'Perbandingan energi keluaran berguna terhadap total energi masuk',
    equation: 'η = (E_useful / E_total) × 100%'
  },
  {
    title: 'Kekekalan Energi (Conservation)',
    unit: 'Unit 03 · Energy',
    desc: 'Total input energi sama dengan jumlah energi berguna dan energi terdisipasi',
    equation: 'E_in = E_useful + E_wasted'
  },
  {
    title: 'Kecepatan Gelombang Bunyi',
    unit: 'Unit 04 · Sound',
    desc: 'v = kelajuan (m/s), d = jarak tempuh satu arah (m), t = waktu tempuh (s)',
    equation: 'v = d / t'
  },
  {
    title: 'Jarak Pemantulan Gema (Echo)',
    unit: 'Unit 04 · Sound',
    desc: 'Faktor dibagi 2 karena gelombang bunyi menempuh lintasan pulang-pergi',
    equation: 'd = (v × t) / 2'
  },
  {
    title: 'Arus pada Rangkaian Seri',
    unit: 'Unit 05 · Electricity',
    desc: 'Arus listrik (Ampere) bernilai identik di setiap titik rangkaian seri tunggal',
    equation: 'I₁ = I₂ = I₃ (A)'
  },
  {
    title: 'Nilai Rata-Rata (Mean)',
    unit: 'Unit 01 · Scientific Enquiry',
    desc: 'Rata-rata hasil pengukuran berulang setelah menyingkirkan data anomali',
    equation: 'Mean = Σx / n'
  },
  {
    title: 'Massa Jenis — Contoh Besaran Turunan',
    unit: 'Unit 01 · Besaran & Satuan',
    desc: 'ρ = massa jenis (kg/m³), m = massa (kg), V = volume (m³)',
    equation: 'ρ = m / V'
  },
  {
    title: 'Konversi Suhu & Kelajuan ke SI',
    unit: 'Unit 01 · Besaran & Satuan',
    desc: 'Suhu SI memakai Kelvin; kelajuan SI memakai m/s (bagi 3,6 dari km/jam)',
    equation: 'T(K) = t(°C) + 273 | v(m/s) = km/jam ÷ 3,6'
  },
  {
    title: 'Konversi Metrik Utama (SI)',
    unit: 'Bab 01 · Besaran & Satuan',
    desc: 'Hubungan satuan panjang, massa, dan volume SI',
    equation: '1 km = 1000 m | 1 m³ = 10⁶ cm³'
  },
  {
    title: 'Kalor & Asas Black',
    unit: 'Bab 04 · Suhu & Kalor (OSN)',
    desc: 'Kalor sensibel, kalor laten, dan kesetimbangan campuran',
    equation: 'Q = m·c·ΔT  |  Q_lepas = Q_terima'
  },
  {
    title: 'Kinematika GLBB & Newton II',
    unit: 'Bab 05 · Kinematika (Stage 8 · OSN)',
    desc: 'Percepatan seragam, jarak tempuh, dan resultan gaya',
    equation: 'ΣF = m·a  |  v² = v₀² + 2·a·s'
  },
  {
    title: 'Tekanan Hidrostatis & Archimedes',
    unit: 'Bab 06 · Fluida Statis (Stage 8 · OSN)',
    desc: 'Tekanan kedalaman fluida & gaya apung benda tercelup',
    equation: 'P = ρ·g·h  |  F_a = ρ_f·g·V_celup'
  },
  {
    title: 'Persamaan Cermin, Lensa & Lup',
    unit: 'Bab 08 · Optika (Stage 8 · OSN)',
    desc: 'Hubungan fokus, jarak benda, jarak bayangan & dioptri',
    equation: '1/f = 1/s + 1/s′  |  P = 100/f(cm)'
  },
  {
    title: 'Hukum Ohm, Daya & Coulomb',
    unit: 'Bab 09 · Listrik (Stage 9 · OSN)',
    desc: 'Tegangan-arus-hambatan, daya listrik & gaya antar muatan',
    equation: 'V = I·R  |  P = V²/R  |  F = k·q₁q₂/r²'
  },
  {
    title: 'GGL Faraday & Efisiensi Trafo',
    unit: 'Bab 10 · Elektromagnet (Stage 9 · OSN)',
    desc: 'Tegangan induksi perubahan fluks & efisiensi transformator',
    equation: 'ε = N·ΔΦ/Δt  |  η = (Vs·Is)/(Vp·Ip)'
  }
];

export const BILINGUAL_GLOSSARY = [
  { en: 'Accuracy', id: 'Akurasi / Ketepatan', def: 'Seberapa dekat hasil pengukuran dengan nilai sebenarnya (true value).' },
  { en: 'Base Quantity', id: 'Besaran Pokok', def: '7 besaran fisika fundamental (Panjang, Massa, Waktu, Suhu, Arus Listrik, Intensitas Cahaya, Jumlah Zat) yang satuannya ditetapkan secara internasional (SI).' },
  { en: 'Derived Quantity', id: 'Besaran Turunan', def: 'Besaran fisika yang diturunkan dari perkalian/pembagian besaran pokok, seperti Luas (m²), Volume (m³), Kelajuan (m/s), Massa Jenis (kg/m³), dan Gaya (N).' },
  { en: 'Metric Prefix', id: 'Awalan Metrik SI', def: 'Awalan kelipatan pangkat 10 pada satuan SI, misalnya kilo (10³), senti (10⁻²), mili (10⁻³), mikro (10⁻⁶), dan nano (10⁻⁹).' },
  { en: 'SI Units', id: 'Satuan Internasional', def: 'Sistem satuan baku universal (Système International d’Unités) yang digunakan ilmuwan di seluruh dunia agar hasil ukur seragam.' },
  { en: 'Standard Unit', id: 'Satuan Baku', def: 'Satuan pengukuran yang diakui secara internasional, bernilai tetap, dan menghasilkan hasil sama siapa pun pengukurnya (misal meter, kg, sekon).' },
  { en: 'Air Resistance', id: 'Hambatan Udara', def: 'Gaya gesek yang diberikan partikel udara melawan arah gerak benda yang jatuh atau melaju.' },
  { en: 'Ammeter', id: 'Ammeter / Amperemeter', def: 'Alat ukur besar arus listrik (Ampere) yang dipasang secara seri dalam rangkaian.' },
  { en: 'Amplitude', id: 'Amplitudo', def: 'Simpangan maksimum gelombang dari garis setimbang; menentukan kenyaringan bunyi (loudness).' },
  { en: 'Anomalous Result', id: 'Data Anomali', def: 'Data pengukuran yang menyimpang jauh dari pola pengulangan lain sehingga dikeluarkan saat menghitung rata-rata.' },
  { en: 'Balanced Forces', id: 'Gaya Seimbang', def: 'Gaya-gaya berlawanan yang sama besar (resultan = 0 N), membuat benda tetap diam atau bergerak lurus konstan.' },
  { en: 'Cell / Battery', id: 'Sel / Baterai', def: 'Sumber energi kimia yang mendorong aliran elektron dalam rangkaian. Baterai terdiri atas 2 sel atau lebih.' },
  { en: 'Compression', id: 'Rapatan', def: 'Bagian gelombang bunyi longitudinal tempat partikel-partikel medium terdorong paling berdekatan.' },
  { en: 'Conductor', id: 'Konduktor', def: 'Bahan (seperti logam dan grafit) yang memiliki elektron bebas sehingga mudah menghantarkan arus listrik.' },
  { en: 'Conservation of Energy', id: 'Kekekalan Energi', def: 'Prinsip bahwa energi tidak dapat diciptakan atau dimusnahkan, hanya berpindah atau terdisipasi.' },
  { en: 'Control Variable', id: 'Variabel Kontrol', def: 'Faktor yang wajib dipertahankan tetap sama sepanjang eksperimen agar pengujian bersifat adil (fair test).' },
  { en: 'Dissipation', id: 'Disipasi Energi', def: 'Proses menyebarnya energi ke lingkungan sekitar (umumnya sebagai panas) hingga tak lagi berguna.' },
  { en: 'Echo', id: 'Gema', def: 'Gelombang bunyi yang dipantulkan kembali oleh permukaan keras dan luas sehingga terdengar setelah bunyi asli.' },
  { en: 'Electric Current', id: 'Arus Listrik', def: 'Laju aliran elektron bermuatan negatif di dalam rangkaian listrik tertutup, diukur dalam Ampere (A).' },
  { en: 'Energy Store', id: 'Simpanan Energi', def: 'Cara energi tersimpan dalam suatu sistem (misal: chemical, kinetic, gravitational potential, elastic, thermal).' },
  { en: 'Frequency', id: 'Frekuensi', def: 'Jumlah getaran atau gelombang penuh per detik, bersatuan Hertz (Hz); menentukan tinggi nada (pitch).' },
  { en: 'Gravitational Field Strength (g)', id: 'Kuat Medan Gravitasi', def: 'Besar gaya gravitasi per 1 kilogram massa di suatu planet (Bumi ≈ 10 N/kg, Bulan ≈ 1,6 N/kg).' },
  { en: 'Independent Variable', id: 'Variabel Bebas', def: 'Variabel yang sengaja diubah-ubah oleh peneliti untuk diamati pengaruhnya.' },
  { en: 'Insulator', id: 'Isolator', def: 'Bahan (seperti plastik, karet, kaca) yang tidak memiliki elektron bebas sehingga menghambat arus listrik.' },
  { en: 'Lunar Eclipse', id: 'Gerhana Bulan', def: 'Fenomena saat Bumi berada di antara Matahari dan Bulan sehingga bayangan Bumi menutupi Bulan.' },
  { en: 'Mass', id: 'Massa', def: 'Banyaknya materi penyusun suatu benda dalam kilogram (kg); nilainya tidak berubah di planet mana pun.' },
  { en: 'Nebula', id: 'Nebula', def: 'Awan raksasa debu dan gas di ruang antariksa tempat bintang dan Tata Surya lahir akibat gravitasi.' },
  { en: 'Parallax Error', id: 'Kesalahan Paralaks', def: 'Kesalahan pembacaan skala alat ukur karena posisi mata tidak tegak lurus (90°) terhadap skala.' },
  { en: 'Precision', id: 'Presisi / Ketelitian', def: 'Tingkat kedekatan atau konsistensi antar hasil pengukuran yang dilakukan secara berulang.' },
  { en: 'Rarefaction', id: 'Regangan', def: 'Bagian gelombang bunyi longitudinal tempat partikel-partikel medium berada paling berjauhan.' },
  { en: 'Sankey Diagram', id: 'Diagram Sankey', def: 'Diagram aliran energi yang lebar panahnya sebanding dengan besar energi input, berguna, dan terbuang.' },
  { en: 'Series Circuit', id: 'Rangkaian Seri', def: 'Rangkaian listrik satu jalur tunggal tanpa percabangan; arus listrik sama di semua titik.' },
  { en: 'Solar Eclipse', id: 'Gerhana Matahari', def: 'Fenomena saat Bulan berada di antara Matahari dan Bumi sehingga bayangan Bulan jatuh ke Bumi.' },
  { en: 'Umbra & Penumbra', id: 'Umbra & Penumbra', def: 'Umbra adalah bayangan inti gelap total; Penumbra adalah bayangan tepi yang hanya terhalang sebagian.' },
  { en: 'Vacuum', id: 'Ruang Hampa', def: 'Ruang yang sama sekali tidak mengandung partikel materi (udara); bunyi tak dapat merambat di dalamnya.' },
  { en: 'Weight', id: 'Berat', def: 'Gaya tarik gravitasi yang bekerja pada massa suatu benda, bersatuan newton (N), dihitung dengan W = m × g.' },
  { en: 'Archimedes’ Principle', id: 'Hukum Archimedes', def: 'Benda tercelup dalam fluida menerima gaya apung ke atas sebesar berat fluida yang dipindahkannya (F_a = ρ_f·g·V_celup).' },
  { en: 'Bimetallic Strip', id: 'Keping Bimetal', def: 'Dua pelat logam berbeda koefisien muai panjang yang direkatkan; melengkung ke logam ber-α kecil saat dipanaskan.' },
  { en: 'Capacitor', id: 'Kapasitor', def: 'Komponen listrik penyimpan muatan dan energi elektrostatis (C = Q/V, E = ½Q²/C).' },
  { en: 'Converging Lens', id: 'Lensa Cembung / Konvergen', def: 'Lensa yang mengumpulkan berkas sinar sejajar ke titik fokus positif (+f).' },
  { en: 'Doppler Effect', id: 'Efek Doppler', def: 'Perubahan frekuensi bunyi yang didengar pengamat akibat gerak relatif antara sumber bunyi dan pengamat.' },
  { en: 'Electromagnetic Induction', id: 'Induksi Elektromagnetik', def: 'Timbulnya GGL listrik pada kumparan akibat perubahan fluks magnetik terhadap waktu (Hukum Faraday).' },
  { en: 'Hydrostatic Pressure', id: 'Tekanan Hidrostatis', def: 'Tekanan dalam fluida diam akibat berat kolom fluida di atasnya (P = ρ·g·h).' },
  { en: 'Inertia', id: 'Inersia / Kelembaman', def: 'Kecenderungan benda mempertahankan keadaan diam atau gerak lurus beraturannya (Hukum I Newton).' },
  { en: 'Ohm’s Law', id: 'Hukum Ohm', def: 'Kuat arus pada penghantar berbanding lurus dengan beda potensial dan berbanding terbalik dengan hambatan (V = I·R).' },
  { en: 'Refractive Index', id: 'Indeks Bias', def: 'Perbandingan cepat rambat cahaya di vakum terhadap cepat rambat cahaya di dalam medium (n = c/v).' },
  { en: 'Specific Heat Capacity', id: 'Kalor Jenis', def: 'Kalor yang diperlukan 1 kg zat untuk menaikkan suhunya sebesar 1 °C atau 1 K (air = 4.200 J/kg°C).' },
  { en: 'Transformer', id: 'Transformator (Trafo)', def: 'Alat pengubah tegangan arus bolak-balik (AC) berdasarkan induksi elektromagnetik antar kumparan primer dan sekunder.' }
];
