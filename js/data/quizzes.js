export const TIERED_QUIZZES = [
  /* ===================== UNIT 1: MEASUREMENT & TWS ===================== */
  {
    id: 'q1-c1',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'core',
    syllabusRef: '7TW.02',
    marks: '1 mark',
    question: 'Manakah pasangan besaran fisika dan satuan Sistem Internasional (SI) yang benar?',
    options: [
      'Massa — gram (g)',
      'Panjang — sentimeter (cm)',
      'Waktu — sekon (s)',
      'Berat — kilogram (kg)'
    ],
    answer: 2,
    hint: 'Ingat satuan dasar SI yang dipakai secara universal di laboratorium Fisika internasional.',
    explanation: 'Satuan SI dasar untuk waktu adalah sekon (s). Massa bersatuan SI kilogram (kg), panjang meter (m), dan berat bersatuan newton (N).',
    examinerTip: 'Examiner’s Note: Siswa kerap tertukar memilih gram (g) atau sentimeter (cm) sebagai satuan SI dasar. Selalu ingat: kg, m, s, A, K.'
  },
  {
    id: 'q1-c2',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'core',
    syllabusRef: '7TW.03',
    marks: '1 mark',
    question: 'Bagaimana posisi mata yang tepat saat membaca skala mistar atau gelas ukur agar terhindar dari kesalahan paralaks (parallax error)?',
    options: [
      'Melihat dari atas secara miring ke arah angka nol',
      'Melihat tegak lurus (90°) sejajar tepat dengan tanda skala',
      'Melihat dari jarak sejauh mungkin dari alat ukur',
      'Menutup kedua mata lalu menaksir nilainya'
    ],
    answer: 1,
    hint: 'Kesalahan paralaks terjadi akibat pergeseran tampak posisi skala ketika sudut pandang berubah.',
    explanation: 'Garis pandang mata wajib tegak lurus (90°) tepat di depan tanda skala yang dibaca agar tidak terjadi pergeseran optik (parallax error).',
    examinerTip: 'Pada gelas ukur air, selalu baca dasar meniskus cekung dengan posisi mata sejajar permukaan cairan.'
  },
  {
    id: 'q1-e1',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'extended',
    syllabusRef: '7TW.04',
    marks: '2 marks',
    question: 'Seorang siswa mengukur waktu jatuh bola sebanyak 4 kali: 1,24 s; 1,26 s; 2,15 s; dan 1,25 s. Berapakah nilai rata-rata (mean) yang paling tepat dilaporkan menurut kaidah Cambridge?',
    context: 'Data percobaan: Uji 1 = 1,24 s | Uji 2 = 1,26 s | Uji 3 = 2,15 s | Uji 4 = 1,25 s',
    options: [
      '1,48 s (menghitung seluruh 4 data)',
      '1,25 s (mengabaikan data anomali 2,15 s)',
      '1,26 s (mengambil nilai tengah)',
      '2,15 s (mengambil nilai tertinggi)'
    ],
    answer: 1,
    hint: 'Perhatikan apakah ada satu data yang menyimpang sangat jauh (anomalous result) sebelum menghitung rata-rata.',
    explanation: 'Angka 2,15 s merupakan anomalous result yang menyimpang jauh dari klaster 1,24–1,26 s. Dalam standar Cambridge, data anomali disingkirkan dari perhitungan mean: (1,24 + 1,26 + 1,25) / 3 = 1,25 s.',
    examinerTip: 'Di ujian Cambridge Checkpoint, mengidentifikasi dan mengeluarkan anomalous result sebelum menghitung mean bernilai 2 poin penuh!'
  },
  {
    id: 'q1-e2',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'extended',
    syllabusRef: '7TW.02',
    marks: '2 marks',
    question: 'Alya menyelidiki apakah massa beban memengaruhi pertambahan panjang sebuah pegas. Manakah identifikasi variabel yang benar agar percobaan menjadi fair test?',
    options: [
      'Independent: jenis pegas | Dependent: massa beban | Control: panjang awal',
      'Independent: massa beban | Dependent: pertambahan panjang | Control: jenis pegas yang sama',
      'Independent: pertambahan panjang | Dependent: massa beban | Control: mistar ukur',
      'Independent: suhu ruang | Dependent: jenis pegas | Control: massa beban'
    ],
    answer: 1,
    hint: 'Independent = yang sengaja diubah peneliti; Dependent = yang diukur sebagai dampak.',
    explanation: 'Alya sengaja mengubah massa beban (independent variable), lalu mengukur pertambahan panjang pegas (dependent variable), sambil mempertahankan jenis pegas yang sama (control variable).',
    examinerTip: 'Gunakan jembatan keledai: I change the Independent variable; I measure the Dependent variable; I Keep Control variables Constant.'
  },
  {
    id: 'q1-ch1',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'challenge',
    syllabusRef: '7TW.05',
    marks: '3 marks',
    question: 'Sebuah neraca digital menampilkan angka "+0,4 g" padahal belum ada benda di atasnya. Seorang siswa tetap menimbang sebuah koin 3 kali dan memperoleh hasil: 12,4 g; 12,4 g; dan 12,4 g. Pernyataan ilmiah manakah yang paling tepat?',
    context: 'Massa sebenarnya koin tersebut menurut standar pabrik adalah tepat 12,0 g.',
    options: [
      'Hasil pengukuran akurat sekaligus presisi karena angkanya selalu sama.',
      'Hasil pengukuran presisi tetapi tidak akurat karena terdapat zero error +0,4 g.',
      'Hasil pengukuran akurat tetapi tidak presisi karena angkanya berulang.',
      'Hasil pengukuran tidak presisi dan tidak akurat karena neraca digital rusak.'
    ],
    answer: 1,
    hint: 'Bedakan antara konsistensi antar hasil ulangan (precision) dan kedekatan terhadap nilai asli 12,0 g (accuracy).',
    explanation: 'Ketiga hasil sangat konsisten (12,4 g semua) sehingga bersifat PRESISI. Namun seluruhnya meleset +0,4 g dari nilai sejati 12,0 g akibat kesalahan sistematis (zero error), sehingga TIDAK AKURAT. Solusinya: tekan tombol Tare/Zero atau kurangi 0,4 g.',
    examinerTip: 'Soal membedakan accuracy vs precision terkait zero error merupakan favorit Cambridge Lower Secondary Checkpoint.'
  },
  {
    id: 'q1-ch2',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Pengukuran',
    tier: 'challenge',
    syllabusRef: '7TW.04',
    marks: '3 marks',
    question: 'Untuk mengukur ketebalan SEHELAI kertas HVS secara sangat teliti menggunakan mistar biasa berskala milimeter (mm), strategi ilmiah terbaik yang diajarkan dalam metode pengukuran Fisika adalah...',
    options: [
      'Menaksir ketebalan 1 lembar kertas menggunakan kaca pembesar.',
      'Mengukur ketebalan 100 lembar kertas yang ditumpuk rapat, lalu membagi hasilnya dengan 100.',
      'Mengukur 1 lembar kertas sebanyak 100 kali dengan mistar yang sama.',
      'Melipat 1 lembar kertas dua kali lalu mengalikannya dengan 2.'
    ],
    answer: 1,
    hint: 'Mistar mm tidak sanggup membaca 0,1 mm secara langsung. Bagaimana cara memperbesar besaran yang diukur agar persentase kesalahannya mengecil?',
    explanation: 'Ketebalan 1 lembar (~0,1 mm) lebih kecil dari skala terkecil mistar (1 mm). Dengan mengukur tumpukan 100 lembar (≈ 10 mm) lalu membagi 100, ketidakpastian pembacaan ikut terbagi 100 kali lebih kecil!',
    examinerTip: 'Teknik "measure many and divide" juga berlaku untuk mengukur periode 1 ayunan bandul (ukur waktu 10 ayunan lalu bagi 10).'
  },

  {
    id: 'q1-c3',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'core',
    syllabusRef: '7TW.02',
    marks: '1 mark',
    question: 'Manakah kelompok di bawah ini yang SELURUHNYA merupakan Besaran Pokok (SI Base Quantities)?',
    options: [
      'Panjang, Massa, Waktu, Suhu, dan Kuat Arus Listrik',
      'Panjang, Luas, Volume, Massa, dan Waktu',
      'Massa, Berat, Gaya, Energi, dan Suhu',
      'Kelajuan, Percepatan, Massa Jenis, dan Tekanan'
    ],
    answer: 0,
    hint: 'Ingat jembatan keledai 7 Besaran Pokok “JIWA SMP” — besaran yang tidak diturunkan dari besaran lain.',
    explanation: 'Tujuh Besaran Pokok SI adalah Panjang (m), Massa (kg), Waktu (s), Suhu (K), Kuat Arus Listrik (A), Intensitas Cahaya (cd), dan Jumlah Zat (mol). Luas, Volume, Berat, Gaya, Kelajuan, dan Massa Jenis adalah Besaran Turunan.',
    examinerTip: 'Hati-hati pada pasangan Massa vs Berat: Massa (kg) adalah Besaran Pokok, sedangkan Berat (N) adalah Besaran Turunan!'
  },
  {
    id: 'q1-c4',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'core',
    syllabusRef: '7TW.02',
    marks: '1 mark',
    question: 'Satuan Sistem Internasional (SI) resmi untuk besaran pokok Suhu (Temperature) dan Kuat Arus Listrik (Electric Current) secara berturut-turut adalah...',
    options: [
      'derajat Celsius (°C) dan volt (V)',
      'kelvin (K) dan ampere (A)',
      'fahrenheit (°F) dan watt (W)',
      'kelvin (K) dan ohm (Ω)'
    ],
    answer: 1,
    hint: 'Di lab sekolah kita sering memakai °C, tetapi satuan SI resminya dimulai dari nol mutlak (Kelvin).',
    explanation: 'Satuan SI untuk Suhu adalah kelvin (K), sedangkan satuan SI untuk Kuat Arus Listrik adalah ampere (A).',
    examinerTip: 'Perhatikan penulisannya: satuan kelvin ditulis “K” tanpa tanda derajat (°).'
  },
  {
    id: 'q1-e3',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'extended',
    syllabusRef: '7TW.03',
    marks: '2 marks',
    question: 'Sebuah kereta cepat melaju dengan kelajuan 108 km/jam. Berapakah kelajuan kereta tersebut jika dinyatakan dalam satuan SI (m/s)?',
    context: '1 km = 1.000 m  |  1 jam = 3.600 s',
    options: [
      '10,8 m/s',
      '30 m/s',
      '36 m/s',
      '388,8 m/s'
    ],
    answer: 1,
    hint: 'Ubah km menjadi meter (× 1.000) dan jam menjadi detik (÷ 3.600), atau langsung bagi angka km/jam dengan 3,6.',
    explanation: '108 km/jam = (108 × 1.000 m) / 3.600 s = 108.000 / 3.600 = 30 m/s. Cara cepat: 108 ÷ 3,6 = 30 m/s.',
    examinerTip: 'Kelajuan (Speed) adalah Besaran Turunan dari Panjang (m) dibagi Waktu (s).'
  },
  {
    id: 'q1-e4',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'extended',
    syllabusRef: '7TW.03',
    marks: '2 marks',
    question: 'Massa jenis (Density) didefinisikan sebagai massa dibagi volume (ρ = m / V). Besaran pokok apa saja yang menurunkan besaran Massa Jenis, dan apakah satuan SI-nya?',
    options: [
      'Massa dan Panjang → satuan SI kg/m³',
      'Massa dan Waktu → satuan SI kg/s',
      'Berat dan Luas → satuan SI N/m²',
      'Panjang dan Suhu → satuan SI m/K'
    ],
    answer: 0,
    hint: 'Volume berasal dari panjang × lebar × tinggi (m × m × m = m³).',
    explanation: 'Karena volume diturunkan dari besaran pokok panjang (m³), maka Massa Jenis (ρ = m / V) diturunkan dari besaran pokok Massa (kg) dan Panjang (m), dengan satuan SI kg/m³.',
    examinerTip: 'Di laboratorium sering dipakai g/cm³, namun jika soal meminta satuan SI baku, wajib gunakan kg/m³ (1 g/cm³ = 1.000 kg/m³).'
  },
  {
    id: 'q1-ch3',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'challenge',
    syllabusRef: '7TW.04',
    marks: '3 marks',
    question: 'Sebuah akuarium kubus memiliki panjang sisi 50 cm. Jika dinyatakan dalam satuan SI volume (m³), berapakah volume akuarium tersebut?',
    context: 'Rumus volume kubus: V = s × s × s  |  1 m = 100 cm',
    options: [
      '125.000 m³',
      '1.250 m³',
      '0,125 m³',
      '12,5 m³'
    ],
    answer: 2,
    hint: 'Ubah dulu panjang sisi 50 cm ke meter (0,5 m) SEBELUM dipangkatkan tiga, agar tidak terjebak pembagian 100!',
    explanation: 'Mengubah ke SI terlebih dahulu sangat mencegah kesalahan: s = 50 cm = 0,5 m. Maka V = 0,5 m × 0,5 m × 0,5 m = 0,125 m³. (Setara 125.000 cm³ ÷ 1.000.000 = 0,125 m³).',
    examinerTip: 'Jebakan terkenal! 1 m = 100 cm, tetapi 1 m² = 10.000 cm² dan 1 m³ = 1.000.000 cm³. Selalu ubah panjang ke meter dulu sebelum menghitung luas/volume!'
  },
  {
    id: 'q1-ch4',
    unitId: 'measurement',
    unitLabel: 'Unit 01 · Besaran & Satuan',
    tier: 'challenge',
    syllabusRef: '7TW.05',
    marks: '3 marks',
    question: 'Dalam Fisika, satuan Gaya adalah newton (N), yang jika diuraikan ke dalam satuan Besaran Pokok SI bernilai kg·m/s². Jika Usaha/Energi (Joule) = Gaya × Jarak, manakah uraian satuan SI dasar untuk 1 Joule (J)?',
    context: '1 N = 1 kg·m/s²  |  Energi (J) = Gaya (N) × Jarak (m)',
    options: [
      'kg·m/s',
      'kg·m²/s²',
      'kg·m²/s³',
      'kg/m·s²'
    ],
    answer: 1,
    hint: 'Kalikan satuan Gaya (kg·m/s²) dengan satuan Jarak (m).',
    explanation: '1 J = 1 N × 1 m = (kg·m/s²) × m = kg·m²/s². Ini menunjukkan bahwa satuan khusus seperti Newton dan Joule sesungguhnya dibangun utuh dari Besaran Pokok Massa, Panjang, dan Waktu.',
    examinerTip: 'Kemampuan menguraikan besaran turunan ke satuan pokok SI disebut analisis satuan — keterampilan elit calon fisikawan Cambridge!'
  },

  /* ===================== UNIT 2: GRAVITY & FORCES ===================== */
  {
    id: 'q2-c1',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'core',
    syllabusRef: '7Pf.01',
    marks: '1 mark',
    question: 'Pernyataan manakah yang benar mengenai perbedaan massa (mass) dan berat (weight)?',
    options: [
      'Massa diukur dalam newton, sedangkan berat diukur dalam kilogram.',
      'Massa adalah gaya tarik gravitasi, sedangkan berat adalah jumlah materi.',
      'Massa adalah jumlah materi (kg), sedangkan berat adalah gaya gravitasi pada benda (N).',
      'Massa dan berat keduanya berubah saat berpindah ke Bulan.'
    ],
    answer: 2,
    hint: 'Ingat: massa tetap ke mana pun pergi, berat bergantung pada gravitasi.',
    explanation: 'Massa menyatakan banyaknya materi dalam benda (kg) dan konstan di seluruh semesta. Berat adalah gaya gravitasi yang menarik massa tersebut (N).',
    examinerTip: 'Jangan pernah menulis satuan berat sebagai kg pada lembar jawaban Cambridge — selalu gunakan N (newton).'
  },
  {
    id: 'q2-c2',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'core',
    syllabusRef: '7Pf.03',
    marks: '1 mark',
    question: 'Sebuah buku diam di atas meja datar. Gaya berat menarik buku ke bawah sebesar 15 N. Berapakah besar dan arah gaya kontak (normal) yang diberikan meja pada buku?',
    options: [
      '0 N karena buku tidak bergerak',
      '15 N ke arah atas (seimbang / balanced)',
      '15 N ke arah bawah',
      '30 N ke arah atas'
    ],
    answer: 1,
    hint: 'Agar benda tetap diam, gaya-gaya yang bekerja harus seimbang (resultant force = 0 N).',
    explanation: 'Meja mendorong buku ke atas dengan gaya kontak (contact force) tepat sebesar 15 N sehingga menyeimbangkan gaya berat 15 N ke bawah.',
    examinerTip: 'Dalam diagram gaya, pastikan panjang kedua anak panah digambar sama persis untuk menunjukkan balanced forces.'
  },
  {
    id: 'q2-e1',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'extended',
    syllabusRef: '7Pf.02',
    marks: '2 marks',
    question: 'Seorang astronot memiliki massa 75 kg di Bumi. Jika kuat medan gravitasi Mars adalah g = 3,7 N/kg, berapakah massa dan berat astronot tersebut saat berdiri di Mars?',
    context: 'Rumus: W = m × g',
    options: [
      'Massa = 75 kg, Berat = 277,5 N',
      'Massa = 27,75 kg, Berat = 277,5 N',
      'Massa = 75 kg, Berat = 750 N',
      'Massa = 277,5 kg, Berat = 75 N'
    ],
    answer: 0,
    hint: 'Apakah massa berubah saat ke Mars? Lalu kalikan massa dengan g Mars.',
    explanation: 'Massa astronot tidak berubah di planet mana pun: tetap 75 kg. Berat di Mars = m × g = 75 kg × 3,7 N/kg = 277,5 N.',
    examinerTip: 'Selalu tuliskan rumus, substitusi angka, dan satuan akhir (N) secara lengkap agar memperoleh nilai langkah penuh.'
  },
  {
    id: 'q2-e2',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'extended',
    syllabusRef: '7Pf.04',
    marks: '2 marks',
    question: 'Bola boling (5 kg) dan sehelai bulu (0,002 kg) dijatuhkan serentak dari ketinggian 2 meter di dalam tabung ruang hampa (vacuum chamber) di Bumi. Apa yang akan teramati?',
    options: [
      'Bola boling mencapai dasar jauh lebih cepat karena massanya lebih besar.',
      'Keduanya melayang di udara karena tidak ada gravitasi di ruang hampa.',
      'Keduanya jatuh bersamaan dan menyentuh dasar tabung pada detik yang sama.',
      'Bulu jatuh lebih cepat karena lebih ringan.'
    ],
    answer: 2,
    hint: 'Di dalam ruang hampa, apakah masih ada gravitasi Bumi? Apakah ada hambatan udara?',
    explanation: 'Gravitasi Bumi tetap bekerja di dalam tabung hampa! Karena tidak ada udara, hambatan udara (air resistance) sama dengan nol sehingga kedua benda mengalami percepatan jatuh bebas yang sama persis.',
    examinerTip: 'Miskonsepsi klasik: vacuum berarti tidak ada udara, BUKAN tidak ada gravitasi!'
  },
  {
    id: 'q2-ch1',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'challenge',
    syllabusRef: '7Pf.02',
    marks: '3 marks',
    question: 'Sebuah wahana antariksa mendarat di planet misterius X. Instrumen newtonmeter menunjukkan sebuah batu sampel memiliki berat 62 N. Di Bumi (g = 10 N/kg), batu yang sama memiliki berat 25 N. Berapakah kuat medan gravitasi (g) di planet X?',
    context: 'Data: W_Bumi = 25 N (g_Bumi = 10 N/kg) | W_PlanetX = 62 N',
    options: [
      '15,5 N/kg',
      '24,8 N/kg',
      '4,0 N/kg',
      '2,5 N/kg'
    ],
    answer: 1,
    hint: 'Langkah 1: Cari dulu massa batu menggunakan data di Bumi (m = W / g). Langkah 2: Hitung g_X = W_X / m.',
    explanation: 'Langkah 1: Massa batu m = W_Bumi / g_Bumi = 25 / 10 = 2,5 kg. Langkah 2: Di planet X, massa tetap 2,5 kg, maka g_X = 62 N / 2,5 kg = 24,8 N/kg (mirip kuat medan gravitasi Jupiter!).',
    examinerTip: 'Soal dua-tahap (multi-step) seperti ini menguji kemampuan menautkan fakta bahwa massa adalah penghubung konstan antar planet.'
  },
  {
    id: 'q2-ch2',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'challenge',
    syllabusRef: '7Pf.03',
    marks: '3 marks',
    question: 'Sebuah mobil melaju lurus di jalan tol datar dengan kecepatan KONSTAN 80 km/jam. Mesin memberikan gaya dorong ke depan 1.800 N. Berapakah total gaya gesek + hambatan udara yang melawan gerak mobil saat itu?',
    options: [
      '0 N karena mobil sedang bergerak maju',
      'Kurang dari 1.800 N agar mobil tetap maju ke depan',
      'Tepat 1.800 N ke arah belakang sehingga gaya seimbang',
      'Lebih dari 1.800 N agar mobil tidak bertambah cepat'
    ],
    answer: 2,
    hint: 'Perhatikan kata kunci “kecepatan KONSTAN” (tidak bertambah cepat dan tidak melambat).',
    explanation: 'Kecepatan konstan berarti percepatan = 0, sehingga gaya resultan = 0 N (balanced forces). Maka total gaya hambatan ke belakang tepat sama besar dengan gaya dorong mesin: 1.800 N.',
    examinerTip: 'Ini salah satu konsep paling penting dalam Fisika: gaya seimbang TIDAK hanya berarti diam, tetapi juga bisa berarti bergerak dengan kecepatan tetap!'
  },
  {
    id: 'q2-c3',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'core',
    syllabusRef: '7Pf.01',
    marks: '1 mark',
    question: 'Di antara pilihan berikut, manakah yang termasuk gaya tak sentuh (non-contact force)?',
    options: [
      'Gaya gesek antara ban sepeda dan aspal',
      'Hambatan udara yang menahan parasut',
      'Gaya gravitasi Bumi yang menarik apel jatuh',
      'Dorongan tangan saat membuka pintu kelas'
    ],
    answer: 2,
    hint: 'Gaya tak sentuh bekerja melintasi ruang meski kedua benda tidak saling bersentuhan fisik.',
    explanation: 'Gaya gravitasi (bersama gaya magnet dan listrik statis) merupakan gaya tak sentuh karena tetap bekerja melewati ruang tanpa kontak langsung. Gesek, hambatan udara, dan dorongan tangan memerlukan sentuhan langsung.',
    examinerTip: 'Cambridge sering meminta kamu mengelompokkan daftar gaya ke dalam Contact vs Non-Contact Forces.'
  },
  {
    id: 'q2-c4',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'core',
    syllabusRef: '7Pf.01',
    marks: '1 mark',
    question: 'Alat ukur manakah yang digunakan di laboratorium untuk mengukur besar gaya atau berat benda langsung dalam satuan newton (N)?',
    options: [
      'Neraca lengan',
      'Newtonmeter (forcemeter) dengan pegas berskala N',
      'Stopwatch digital',
      'Mistar berskala milimeter'
    ],
    answer: 1,
    hint: 'Alat ini bekerja berdasarkan regangan pegas saat ditarik gaya atau beban gantung.',
    explanation: 'Newtonmeter (forcemeter / neraca pegas) mengukur tarikan gaya atau berat langsung dalam satuan newton (N). Neraca lengan dan neraca digital biasa mengukur massa dalam kilogram atau gram.',
    examinerTip: 'Ingat selalu: Neraca/timbangan biasa → Massa (kg); Newtonmeter/forcemeter → Gaya/Berat (N).'
  },
  {
    id: 'q2-e3',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'extended',
    syllabusRef: '7Pf.02',
    marks: '2 marks',
    question: 'Sebuah kantong apel digantung pada newtonmeter di Bumi (g = 10 N/kg) dan jarumnya menunjukkan angka 3,5 N. Berapakah massa kantong apel tersebut?',
    context: 'W = 3,5 N  |  g Bumi = 10 N/kg  |  W = m × g',
    options: [
      '35 kg',
      '3,5 kg',
      '0,35 kg (350 gram)',
      '0,035 kg (35 gram)'
    ],
    answer: 2,
    hint: 'Balikkan rumus W = m × g menjadi m = W / g.',
    explanation: 'Menggunakan m = W / g = 3,5 N / 10 N/kg = 0,35 kg (atau 350 gram).',
    examinerTip: 'Selalu cek kewajaran jawabanmu: 100 g di Bumi beratnya ~1 N, jadi 3,5 N pasti sekitar 350 g (0,35 kg)!'
  },
  {
    id: 'q2-e4',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'extended',
    syllabusRef: '7Pf.03',
    marks: '2 marks',
    question: 'Sebuah peti kayu ditarik ke kanan dengan gaya 120 N, sementara gaya gesek lantai menariknya ke kiri sebesar 45 N. Berapakah gaya resultan (resultant force) yang bekerja pada peti?',
    context: 'Gaya ke kanan = 120 N  |  Gaya ke kiri = 45 N',
    options: [
      '75 N ke kanan (peti dipercepat ke kanan)',
      '165 N ke kanan',
      '75 N ke kiri',
      '0 N (gaya seimbang)'
    ],
    answer: 0,
    hint: 'Karena kedua gaya bekerja berlawanan arah, kurangkan gaya yang lebih besar dengan gaya yang lebih kecil.',
    explanation: 'Resultan = 120 N − 45 N = 75 N mengarah ke gaya yang lebih besar (ke kanan). Karena resultan ≠ 0 N, gaya tidak seimbang dan peti mengalami percepatan ke kanan.',
    examinerTip: 'Menyebutkan RESULTAN harus selalu lengkap dengan BESAR (75 N) dan ARAHNYA (ke kanan) untuk memperoleh nilai penuh!'
  },
  {
    id: 'q2-ch3',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'challenge',
    syllabusRef: '7Pf.04',
    marks: '3 marks',
    question: 'Seorang penerjun payung memiliki berat total 750 N. Setelah beberapa detik jatuh, ia mencapai kecepatan tetap maksimum (terminal velocity). Berapakah besar dan arah gaya hambatan udara yang bekerja padanya saat itu?',
    context: 'Berat penerjun (ke bawah) = 750 N  |  Kondisi: Terminal velocity (kecepatan konstan)',
    options: [
      '0 N karena penerjun masih bergerak turun',
      'Kurang dari 750 N ke arah atas agar ia tetap turun',
      'Tepat 750 N ke arah atas sehingga gaya seimbang dan kecepatan konstan',
      'Lebih dari 750 N ke arah atas'
    ],
    answer: 2,
    hint: 'Saat kecepatan terjun tidak lagi bertambah (konstan), apakah kedua gaya vertikal saling seimbang?',
    explanation: 'Terminal velocity tercapai tepat ketika hambatan udara ke atas tumbuh sama besar dengan gaya berat ke bawah (750 N). Gaya resultan menjadi 0 N (balanced), sehingga percepatan berhenti dan penerjun turun dengan kecepatan konstan.',
    examinerTip: 'Jebakan klasik: siswa mengira gaya ke atas > ke bawah membuat berhenti, atau ke bawah > ke atas untuk terus turun. Kecepatan KONSTAN selalu berarti gaya seimbang!'
  },
  {
    id: 'q2-ch4',
    unitId: 'gravity',
    unitLabel: 'Unit 02 · Gravitasi',
    tier: 'challenge',
    syllabusRef: '7Pf.02',
    marks: '3 marks',
    question: 'Para astronot di Stasiun Luar Angkasa Internasional (ISS, orbit ~400 km di atas permukaan Bumi) terlihat melayang bebas di dalam kabin. Penjelasan ilmiah manakah yang paling tepat?',
    options: [
      'Di ketinggian 400 km gaya gravitasi Bumi sudah nol mutlak.',
      'Gravitasi Bumi di ISS masih sekitar 90%, tetapi ISS dan astronot sedang jatuh bebas melingkari Bumi secara terus-menerus.',
      'Massa tubuh astronot berubah menjadi 0 kg di ruang angkasa.',
      'Gaya tarik Matahari meniadakan seluruh gravitasi Bumi di orbit.'
    ],
    answer: 1,
    hint: 'Jika tidak ada gravitasi Bumi di orbit ISS, apa yang menjaga ISS tetap berputar mengelilingi Bumi alih-alih melesat lurus ke antariksa?',
    explanation: 'Pada ketinggian 400 km, kuat medan gravitasi Bumi masih hampir 9 N/kg (~90% dari permukaan!). Gravitasi itulah yang membelokkan lintasan ISS agar tetap mengorbit; karena astronot dan kabin jatuh bersama pada laju yang persis sama, mereka tampak melayang (weightless).',
    examinerTip: 'Mengerti bahwa gravitasi tetap kuat di orbit rendah membedakan siswa level Challenge dari jawaban awam “tidak ada gravitasi di luar angkasa”.'
  },

  /* ===================== UNIT 3: ENERGY & SANKEY ===================== */
  {
    id: 'q3-c1',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'core',
    syllabusRef: '7Pe.01',
    marks: '1 mark',
    question: 'Simpanan energi (energy store) apakah yang terutama dimiliki oleh sebuah anak panah ketika tali busurnya ditarik kencang sebelum dilepaskan?',
    options: [
      'Kinetic energy store',
      'Elastic potential energy store',
      'Chemical energy store',
      'Nuclear energy store'
    ],
    answer: 1,
    hint: 'Busur mengalami perubahan bentuk (melengkung/teregang) yang menyimpan energi pegas.',
    explanation: 'Benda yang diregangkan, ditekan, atau dilengkungkan secara elastis menyimpan energi pada elastic potential energy store.',
    examinerTip: 'Saat tali dilepaskan, elastic potential store berpindah menjadi kinetic store pada anak panah.'
  },
  {
    id: 'q3-c2',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'core',
    syllabusRef: '7Pe.02',
    marks: '1 mark',
    question: 'Menurut Hukum Kekekalan Energi (Law of Conservation of Energy), ketika energi berpindah dari satu simpanan ke simpanan lain...',
    options: [
      'Sebagian energi pasti musnah dan berkurang jumlah totalnya.',
      'Energi baru tercipta saat benda bergerak semakin cepat.',
      'Total jumlah energi selalu tetap; energi tidak dapat diciptakan atau dimusnahkan.',
      'Semua energi selalu berubah menjadi energi listrik.'
    ],
    answer: 2,
    hint: 'Ingat arti kata “conservation” (kekekalan).',
    explanation: 'Hukum Kekekalan Energi menyatakan energi tidak dapat diciptakan maupun dimusnahkan, hanya berpindah antar simpanan atau terdisipasi ke lingkungan.',
    examinerTip: 'Jika soal menanyakan ke mana perginya energi yang “hilang”, jawablah: dissipated as thermal energy to the surroundings.'
  },
  {
    id: 'q3-e1',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'extended',
    syllabusRef: '7Pe.03',
    marks: '2 marks',
    question: 'Sebuah ketel listrik menerima 500 J energi listrik setiap detik. Sebanyak 420 J memanaskan air (useful), sementara sisanya memanaskan bodi ketel dan udara sekitar (wasted). Berapakah efisiensi ketel tersebut?',
    context: 'Input = 500 J | Useful thermal (air) = 420 J',
    options: [
      '16%',
      '80%',
      '84%',
      '92%'
    ],
    answer: 2,
    hint: 'Gunakan rumus Efisiensi = (E_useful / E_total) × 100%.',
    explanation: 'Efisiensi = (420 J / 500 J) × 100% = 0,84 × 100% = 84%. Energi yang terbuang adalah 500 − 420 = 80 J (16%).',
    examinerTip: 'Pastikan kamu membagi Useful Energy (bukan Wasted Energy!) dengan Total Input Energy.'
  },
  {
    id: 'q3-e2',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'extended',
    syllabusRef: '7Pe.01',
    marks: '2 marks',
    question: 'Urutan perpindahan simpanan energi utama saat pembangkit listrik tenaga air (PLTA) mengalirkan air dari bendungan tinggi untuk memutar turbin generator adalah...',
    options: [
      'Chemical → Thermal → Light',
      'Gravitational potential → Kinetic → Electrical pathway',
      'Elastic potential → Chemical → Sound',
      'Thermal → Gravitational potential → Nuclear'
    ],
    answer: 1,
    hint: 'Air berada di ketinggian bendungan, lalu meluncur deras memutar sudu turbin.',
    explanation: 'Air di tempat tinggi memiliki gravitational potential store; saat jatuh mengalir berubah menjadi kinetic store yang memutar turbin untuk mentransfer energi secara elektrikal.',
    examinerTip: 'Selalu kaitkan “ketinggian” dengan gravitational potential dan “gerak” dengan kinetic.'
  },
  {
    id: 'q3-ch1',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'challenge',
    syllabusRef: '7Pe.03',
    marks: '3 marks',
    question: 'Pada Diagram Sankey sebuah mesin mobil, lebar panah input bahan bakar adalah 10 cm (mewakili 400 J). Jika lebar panah useful kinetic output hanya 2,5 cm, berapakah energi yang terdisipasi sebagai panas & bunyi?',
    context: 'Skala Diagram Sankey: 10 cm = 400 J | Lebar panah useful = 2,5 cm',
    options: [
      '100 J',
      '250 J',
      '300 J',
      '375 J'
    ],
    answer: 2,
    hint: 'Hitung dulu nilai 1 cm mewakili berapa Joule, atau cari fraksi lebar panah wasted (10 cm − 2,5 cm).',
    explanation: 'Skala: 1 cm = 400 J / 10 = 40 J. Useful output = 2,5 × 40 J = 100 J (efisiensi 25%). Maka energi terdisipasi (wasted) = 400 J − 100 J = 300 J.',
    examinerTip: 'Dalam soal Diagram Sankey Cambridge, selalu baca dengan teliti apakah pertanyaan meminta USEFUL atau WASTED energy!'
  },
  {
    id: 'q3-ch2',
    unitId: 'energy',
    unitLabel: 'Unit 03 · Energi',
    tier: 'challenge',
    syllabusRef: '7Pe.02',
    marks: '3 marks',
    question: 'Sebuah bola dijatuhkan dari ketinggian 2,0 m ke lantai ubin. Pantulan pertamanya hanya mencapai 1,4 m, lalu 1,0 m, hingga akhirnya berhenti. Mengapa tinggi pantulan selalu berkurang meski energi bersifat kekal?',
    options: [
      'Karena massa bola menyusut sedikit setiap kali menumbuk ubin.',
      'Karena sebagian energi mekanik bola terdisipasi menjadi energi termal dan bunyi di lantai serta udara pada setiap tumbukan.',
      'Karena gaya gravitasi menarik bola makin kuat setelah pantulan pertama.',
      'Karena Hukum Kekekalan Energi tidak berlaku pada benda yang memantul.'
    ],
    answer: 1,
    hint: 'Pikirkan bunyi “duk” dan sedikit kenaikan suhu di titik tumbukan bola dengan lantai.',
    explanation: 'Total energi alam semesta tetap kekal, tetapi pada setiap tumbukan sebagian energi kinetik bola berpindah menjadi bunyi dan energi termal (panas) yang menyebar (dissipated) ke lantai dan udara, sehingga energi potensial maksimum bola berikutnya makin kecil.',
    examinerTip: 'Gunakan kata kunci “dissipated to the surroundings as thermal energy and sound” untuk nilai penuh Cambridge.'
  },

  /* ===================== UNIT 4: SOUND WAVES ===================== */
  {
    id: 'q4-c1',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'core',
    syllabusRef: '7Ps.01',
    marks: '1 mark',
    question: 'Urutan kecepatan rambat gelombang bunyi dari yang PALING CEPAT hingga PALING LAMBAT berdasarkan jenis mediumnya adalah...',
    options: [
      'Gas → Cair → Padat',
      'Cair → Gas → Padat',
      'Padat → Cair → Gas',
      'Ruang hampa → Gas → Padat'
    ],
    answer: 2,
    hint: 'Makin rapat jarak antar partikel dalam medium, makin cepat getaran diteruskan.',
    explanation: 'Partikel pada zat padat tersusun paling rapat sehingga getaran berpindah paling cepat (~5.000 m/s di baja), diikuti zat cair (~1.500 m/s), lalu gas (~340 m/s).',
    examinerTip: 'Di ruang hampa (vacuum), kecepatan bunyi adalah 0 m/s (tidak dapat merambat).'
  },
  {
    id: 'q4-c2',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'core',
    syllabusRef: '7Ps.01',
    marks: '1 mark',
    question: 'Jika amplitudo gelombang bunyi pada layar osiloskop diperbesar dua kali lipat sementara frekuensinya tetap sama, bagaimana perubahan bunyi yang terdengar?',
    options: [
      'Nada menjadi lebih tinggi, kenyaringan tetap',
      'Bunyi menjadi lebih keras (louder), nada (pitch) tetap',
      'Bunyi menjadi lebih pelan dan nada lebih rendah',
      'Bunyi berhenti terdengar'
    ],
    answer: 1,
    hint: 'Amplitudo = tinggi gelombang → kenyaringan; Frekuensi = kerapatan gelombang → tinggi nada.',
    explanation: 'Amplitudo mengontrol kenyaringan (loudness), sedangkan frekuensi mengontrol tinggi nada (pitch). Amplitudo membesar → bunyi makin keras; frekuensi tetap → nada tetap.',
    examinerTip: 'Jangan tertukar! Amplitude → Loudness; Frequency → Pitch.'
  },
  {
    id: 'q4-e1',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'extended',
    syllabusRef: '7Ps.02',
    marks: '2 marks',
    question: 'Sebuah kapal riset memancarkan pulsa sonar ke dasar laut (kecepatan bunyi di air laut = 1.500 m/s). Pantulan gema diterima kembali setelah 2,4 detik. Berapakah kedalaman laut di titik tersebut?',
    context: 'v_air = 1.500 m/s | t_pulang-pergi = 2,4 s',
    options: [
      '3.600 meter',
      '1.800 meter',
      '750 meter',
      '625 meter'
    ],
    answer: 1,
    hint: 'Hati-hati! Waktu 2,4 detik adalah waktu turun KE dasar DAN kembali KE kapal (2 kali kedalaman).',
    explanation: 'Total jarak tempuh bunyi = 1.500 × 2,4 = 3.600 m (pulang-pergi). Maka kedalaman laut d = 3.600 / 2 = 1.800 meter.',
    examinerTip: 'Kesalahan paling umum di soal sonar/gema adalah lupa membagi 2! Selalu cek apakah waktu t adalah waktu pergi-pulang.'
  },
  {
    id: 'q4-e2',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'extended',
    syllabusRef: '7Ps.01',
    marks: '2 marks',
    question: 'Sebuah bel listrik berdering diletakkan di dalam sungkup kaca (bell jar). Saat pompa vakum menyedot seluruh udara keluar secara perlahan, apa yang terjadi?',
    options: [
      'Pemukul bel berhenti bergerak dan suara hilang.',
      'Pemukul bel tetap terlihat bergetar, tetapi suara makin pelan hingga tidak terdengar sama sekali.',
      'Suara bel terdengar makin nyaring karena tidak terhalang udara.',
      'Nada bel berubah menjadi jauh lebih rendah tetapi tetap keras.'
    ],
    answer: 1,
    hint: 'Apakah listrik di bel mati saat udara disedot? Tidak! Yang hilang hanyalah medium perambatnya.',
    explanation: 'Pemukul bel tetap bergetar secara mekanis, namun seiring partikel udara berkurang menuju ruang hampa, tidak ada lagi medium untuk menghantarkan gelombang bunyi ke dinding kaca dan telinga kita.',
    examinerTip: 'Eksperimen bell jar ini adalah pembuktian klasik Cambridge bahwa bunyi memerlukan partikel medium.'
  },
  {
    id: 'q4-ch1',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'challenge',
    syllabusRef: '7Ps.01',
    marks: '3 marks',
    question: 'Pada layar osiloskop dengan skala waktu yang sama, Bunyi P menampilkan 2 gelombang lengkap dengan tinggi puncak 4 kotak. Bunyi Q menampilkan 6 gelombang lengkap dengan tinggi puncak 2 kotak. Bandingkan Bunyi Q terhadap Bunyi P!',
    context: 'Bunyi P: 2 gelombang, tinggi 4 kotak | Bunyi Q: 6 gelombang, tinggi 2 kotak',
    options: [
      'Bunyi Q bernada lebih tinggi (higher pitch) dan lebih pelan (quieter) dibanding P.',
      'Bunyi Q bernada lebih rendah dan lebih keras dibanding P.',
      'Bunyi Q bernada lebih tinggi dan lebih keras dibanding P.',
      'Bunyi Q memiliki nada yang sama dengan P tetapi lebih pelan.'
    ],
    answer: 0,
    hint: 'Jumlah gelombang lebih banyak dalam lebar layar yang sama berarti frekuensi lebih tinggi. Tinggi kotak lebih pendek berarti amplitudo lebih kecil.',
    explanation: 'Q memiliki 6 gelombang (3× lebih banyak daripada P) → frekuensi lebih tinggi → nada lebih tinggi (higher pitch). Tinggi puncak Q hanya 2 kotak (setengah dari P) → amplitudo lebih kecil → lebih pelan (quieter).',
    examinerTip: 'Membaca perbandingan 2 jejak osiloskop (traces) hampir selalu muncul di ujian Stage 7 & Checkpoint.'
  },
  {
    id: 'q4-ch2',
    unitId: 'sound',
    unitLabel: 'Unit 04 · Bunyi',
    tier: 'challenge',
    syllabusRef: '7Ps.02',
    marks: '3 marks',
    question: 'Mengapa arsitek gedung konser melapisi dinding belakang ruangan dengan panel kain berpori dan kayu berlekuk, bukan dinding beton datar licin?',
    options: [
      'Agar kecepatan bunyi di dalam gedung meningkat dua kali lipat.',
      'Untuk menyerap sebagian gelombang bunyi dan mencegah pantulan gema (echo) berlebihan yang mengaburkan musik.',
      'Untuk menciptakan ruang hampa di sekitar dinding gedung.',
      'Agar frekuensi alat musik menjadi lebih tinggi bagi penonton di belakang.'
    ],
    answer: 1,
    hint: 'Ingat sifat permukaan keras-rata vs permukaan lunak-berpori terhadap gelombang bunyi.',
    explanation: 'Permukaan keras dan datar memantulkan bunyi kuat sehingga menimbulkan gema/gaung yang saling bertumpuk. Bahan lunak berpori menyerap energi gelombang bunyi sehingga akustik konser jernih.',
    examinerTip: 'Hubungkan desain teknologi sehari-hari dengan sifat fisika pemantulan (reflection) dan penyerapan (absorption) bunyi.'
  },

  /* ===================== UNIT 5: ELECTRICITY ===================== */
  {
    id: 'q5-c1',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'core',
    syllabusRef: '7Pe.01',
    marks: '1 mark',
    question: 'Partikel subatomik apakah yang mengalir di dalam kawat tembaga membentuk arus listrik pada rangkaian tertutup?',
    options: [
      'Proton',
      'Neutron',
      'Elektron (Electrons)',
      'Atom tembaga utuh'
    ],
    answer: 2,
    hint: 'Logam memiliki partikel bermuatan negatif yang bebas bergerak di antara ion-ion atomnya.',
    explanation: 'Arus listrik dalam konduktor logam adalah aliran elektron bebas (flow of free electrons) yang didorong oleh sel atau baterai.',
    examinerTip: 'Cambridge Stage 7 secara khusus menekankan definisi: “Electric current is a flow of electrons”.'
  },
  {
    id: 'q5-c2',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'core',
    syllabusRef: '7Pe.04',
    marks: '1 mark',
    question: 'Alat ukur apakah yang digunakan untuk mengukur arus listrik, dan bagaimana cara pemasangannya dalam rangkaian?',
    options: [
      'Newtonmeter, dipasang sejajar baterai',
      'Ammeter, dipasang secara seri di dalam jalur rangkaian',
      'Termometer, ditempelkan pada lampu',
      'Barometer, dipasang di luar rangkaian'
    ],
    answer: 1,
    hint: 'Satuan arus adalah Ampere (A), dan seluruh aliran elektron harus melewati alat ini agar terhitung.',
    explanation: 'Ammeter mengukur arus listrik dalam Ampere (A) dan harus dihubungkan secara seri (in series) agar seluruh arus melewatinya.',
    examinerTip: 'Simbol Ammeter di diagram Cambridge adalah huruf A di dalam lingkaran.'
  },
  {
    id: 'q5-e1',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'extended',
    syllabusRef: '7Pe.06',
    marks: '2 marks',
    question: 'Sebuah rangkaian seri terdiri atas 1 baterai, Ammeter X, Lampu 1, Lampu 2, dan Ammeter Y secara berurutan. Jika Ammeter X membaca 0,6 A, berapakah pembacaan Ammeter Y setelah melewati kedua lampu?',
    context: 'Rangkaian seri tunggal: Baterai → [A_X = 0,6 A] → Lampu 1 → Lampu 2 → [A_Y = ?] → Baterai',
    options: [
      '0,0 A karena arus habis dipakai dua lampu',
      '0,3 A karena terbagi dua oleh kedua lampu',
      '0,6 A karena arus sama besar di setiap titik rangkaian seri',
      '1,2 A karena dipercepat melewati lampu'
    ],
    answer: 2,
    hint: 'Apakah jumlah elektron yang mengalir berkurang setelah melewati lampu?',
    explanation: 'Pada rangkaian seri hanya ada satu jalur tunggal. Tidak ada elektron yang hilang atau musnah di lampu, sehingga arus di mana pun tetap sama: Ammeter Y membaca tepat 0,6 A.',
    examinerTip: 'Ini adalah pertanyaan miskonsepsi listrik nomor satu di dunia. Ingat: arus (elektron) tetap sama; energi yang ditransfer ke lampu.'
  },
  {
    id: 'q5-e2',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'extended',
    syllabusRef: '7Pe.07',
    marks: '2 marks',
    question: 'Pada rangkaian seri yang awalnya berisi 1 baterai dan 1 lampu terang (arus 0,8 A), kamu menambahkan 2 lampu identik lagi secara seri. Apa yang terjadi pada nyala lampu dan bacaan Ammeter?',
    options: [
      'Semua lampu menjadi lebih redup dan bacaan Ammeter turun di bawah 0,8 A.',
      'Lampu pertama tetap terang, lampu ketiga paling redup.',
      'Semua lampu makin terang dan bacaan Ammeter naik di atas 0,8 A.',
      'Bacaan Ammeter tetap 0,8 A tetapi lampu padam.'
    ],
    answer: 0,
    hint: 'Menambah komponen lampu pada jalur seri menambah hambatan total bagi aliran elektron.',
    explanation: 'Menambah lampu secara seri memperbesar hambatan total rangkaian sehingga arus listrik menurun (< 0,8 A). Akibatnya, ketiga lampu identik menyala sama redup.',
    examinerTip: 'Sebaliknya, menambah jumlah sel baterai (dipasang searah + ke −) akan memperbesar arus dan membuat lampu lebih terang.'
  },
  {
    id: 'q5-ch1',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'challenge',
    syllabusRef: '7Pe.03',
    marks: '3 marks',
    question: 'Seorang siswa menguji 4 batang bahan misterius (K, L, M, N) dengan menyisipkannya ke rangkaian seri berisi baterai, lampu, dan Ammeter. Data menunjukkan: K (0,5 A), L (0,0 A), M (0,45 A), N (0,0 A). Bahan M ternyata bukan logam, melainkan batang berwarna hitam keabu-abuan dari isi pensil. Bahan apakah M dan mengapa ia menghantarkan arus?',
    context: 'Data Ammeter: K = 0,5 A | L = 0,0 A | M = 0,45 A | N = 0,0 A',
    options: [
      'M adalah plastik khusus yang menyerap listrik dari udara.',
      'M adalah grafit (karbon), non-logam konduktor yang memiliki elektron bebas untuk mengalirkan arus.',
      'M adalah kaca yang mencair saat dialiri baterai.',
      'Ammeter rusak karena non-logam mustahil menghantarkan listrik.'
    ],
    answer: 1,
    hint: 'Apa nama bentuk karbon penyusun isi pensil yang merupakan pengecualian konduktor non-logam?',
    explanation: 'Isi pensil terbuat dari grafit (bentuk karbon). Meskipun non-logam, struktur berlapis grafit memiliki elektron bebas (delocalised electrons) sehingga mampu menghantarkan arus listrik!',
    examinerTip: 'Grafit adalah contoh klasik konduktor non-logam yang sangat sering diujikan di kurikulum Cambridge.'
  },
  {
    id: 'q5-ch2',
    unitId: 'electricity',
    unitLabel: 'Unit 05 · Listrik',
    tier: 'challenge',
    syllabusRef: '7Pe.07',
    marks: '3 marks',
    question: 'Dua sel baterai identik masing-masing 1,5 V dipasang secara seri dalam sebuah senter, tetapi satu sel terpasang TERBALIK (+ bertemu +). Apa yang terjadi saat sakelar senter dinyalakan?',
    options: [
      'Lampu menyala dua kali lebih terang (3,0 V).',
      'Lampu menyala normal (1,5 V) tetapi arah elektron berbalik.',
      'Lampu tidak menyala (0 V) karena dorongan kedua sel saling meniadakan.',
      'Lampu berkedip-kedip cepat.'
    ],
    answer: 2,
    hint: 'Jika dua orang mendorong kotak dengan gaya sama besar dari arah berlawanan, berapa dorongan totalnya?',
    explanation: 'Karena kedua sel 1,5 V terpasang saling berlawanan (+ ke +), gaya dorong listriknya saling meniadakan (1,5 V − 1,5 V = 0 V), sehingga tidak ada arus neto yang mengalir dan lampu tetap padam.',
    examinerTip: 'Pada diagram rangkaian baterai, pastikan garis panjang (+) selalu menghadap garis pendek (−) sel berikutnya!'
  },

  /* ===================== UNIT 6: EARTH IN SPACE ===================== */
  {
    id: 'q6-c1',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'core',
    syllabusRef: '7ESs.03',
    marks: '1 mark',
    question: 'Bagaimanakah susunan posisi Matahari, Bumi, dan Bulan ketika terjadi Gerhana Matahari (Solar Eclipse)?',
    options: [
      'Matahari — Bumi — Bulan',
      'Matahari — Bulan — Bumi',
      'Bumi — Matahari — Bulan',
      'Bulan membentuk sudut 90° terhadap Matahari dan Bumi'
    ],
    answer: 1,
    hint: 'Benda manakah yang menghalangi cahaya Matahari agar tidak sampai ke permukaan Bumi?',
    explanation: 'Pada Gerhana Matahari, Bulan berada tepat di antara Matahari dan Bumi (Matahari — Bulan — Bumi) sehingga bayangan Bulan jatuh di permukaan Bumi.',
    examinerTip: 'Gunakan singkatan: S–M–E (Sun–Moon–Earth) = Solar Eclipse; S–E–M (Sun–Earth–Moon) = Lunar Eclipse.'
  },
  {
    id: 'q6-c2',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'core',
    syllabusRef: '7ESs.01',
    marks: '1 mark',
    question: 'Gaya fundamental apakah yang menarik awan gas dan debu (nebula) sehingga memadat membentuk Matahari dan planet-planet Tata Surya?',
    options: [
      'Gaya magnet',
      'Gaya gesek udara',
      'Gaya gravitasi (Gravity)',
      'Gaya pegas'
    ],
    answer: 2,
    hint: 'Gaya tarik universal yang dimiliki setiap benda bermassa.',
    explanation: 'Gaya gravitasi menarik partikel debu dan gas di dalam nebula saling mendekat, berputar membentuk cakram, lalu menggumpal menjadi Matahari dan planet-planet.',
    examinerTip: 'Gravitasi pula yang hingga kini menjaga seluruh planet tetap setia pada orbitnya.'
  },
  {
    id: 'q6-e1',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'extended',
    syllabusRef: '7ESs.03',
    marks: '2 marks',
    question: 'Selama peristiwa Gerhana Matahari, Kota A berada di dalam kerucut bayangan UMBRA Bulan, sedangkan Kota B berada di wilayah PENUMBRA. Perbedaan fenomena yang disaksikan warga kedua kota adalah...',
    options: [
      'Kota A melihat Gerhana Matahari Total; Kota B melihat Gerhana Matahari Sebagian (Partial).',
      'Kota A melihat Gerhana Bulan; Kota B melihat Bulan Purnama.',
      'Kota A melihat Matahari utuh; Kota B mengalami gelap total.',
      'Keduanya melihat Gerhana Matahari Total bersamaan.'
    ],
    answer: 0,
    hint: 'Umbra adalah bayangan inti yang terhalang sepenuhnya; Penumbra hanya terhalang sebagian.',
    explanation: 'Di wilayah Umbra seluruh cahaya langsung Matahari terhalang Bulan sehingga tampak Gerhana Matahari Total. Di Penumbra hanya sebagian piringan Matahari tertutup → Gerhana Sebagian.',
    examinerTip: 'Cahaya merambat lurus (travels in straight lines) adalah alasan fisika di balik terbentuknya batas tegas umbra dan penumbra.'
  },
  {
    id: 'q6-e2',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'extended',
    syllabusRef: '7ESs.02',
    marks: '2 marks',
    question: 'Pada bulan Desember, Belahan Bumi Selatan (seperti Australia) miring menghadap ke arah Matahari. Musim apakah yang sedang berlangsung di Eropa (Utara) dan Australia (Selatan) secara berturut-turut?',
    options: [
      'Eropa: Musim Panas | Australia: Musim Panas',
      'Eropa: Musim Dingin (Winter) | Australia: Musim Panas (Summer)',
      'Eropa: Musim Panas (Summer) | Australia: Musim Dingin (Winter)',
      'Eropa: Musim Semi | Australia: Musim Gugur'
    ],
    answer: 1,
    hint: 'Belahan Bumi yang miring MENUJU Matahari menerima sinar lebih langsung dan siang lebih panjang.',
    explanation: 'Pada Desember, Belahan Selatan miring menuju Matahari sehingga mengalami Musim Panas (Summer), sementara Belahan Utara (Eropa) miring menjauhi Matahari sehingga mengalami Musim Dingin (Winter).',
    examinerTip: 'Dua belahan Bumi selalu mengalami musim yang saling berlawanan!'
  },
  {
    id: 'q6-ch1',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'challenge',
    syllabusRef: '7ESs.01',
    marks: '3 marks',
    question: 'Astronom mengamati bahwa seluruh delapan planet di Tata Surya mengorbit Matahari dalam arah yang sama (berlawanan jarum jam dilihat dari utara) dan berada pada bidang datar yang hampir sama. Bukti ini paling kuat mendukung teori bahwa...',
    options: [
      'Planet-planet tersebut adalah bintang asing yang ditangkap gravitasi Matahari satu per satu secara acak.',
      'Seluruh Tata Surya terbentuk dari satu cakram gas dan debu yang berputar bersama (spinning disc of dust and gas).',
      'Gaya gravitasi hanya bekerja ke arah barat dan timur.',
      'Semua planet memiliki massa dan diameter yang identik.'
    ],
    answer: 1,
    hint: 'Bayangkan adonan piza yang diputar cepat — semua bahan menyebar ke satu bidang datar dan berputar searah.',
    explanation: 'Kesamaan bidang orbit dan arah revolusi adalah bukti empiris utama model nebula: seluruh planet mewarisi arah putaran dari satu cakram debu dan gas (protoplanetary spinning disc) yang sama.',
    examinerTip: 'Di Cambridge Stage 7 (7ESs.02), siswa diminta menghubungkan bukti pengamatan (evidence) dengan teori pembentukan Tata Surya.'
  },
  {
    id: 'q6-ch2',
    unitId: 'space',
    unitLabel: 'Unit 06 · Antariksa',
    tier: 'challenge',
    syllabusRef: '7ESs.04',
    marks: '3 marks',
    question: 'Bulan mengelilingi Bumi setiap ~29,5 hari sehingga selalu ada fase Bulan Baru dan Bulan Purnama tiap bulan. Namun mengapa Gerhana Matahari dan Gerhana Bulan TIDAK terjadi setiap bulan?',
    options: [
      'Karena Matahari kadang berada di belakang planet Jupiter.',
      'Karena bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi, sehingga bayangan Bulan sering lewat sedikit di atas atau di bawah Bumi.',
      'Karena kecepatan cahaya berubah setiap pergantian musim.',
      'Karena Bulan tidak memantulkan cahaya pada bulan-bulan tertentu.'
    ],
    answer: 1,
    hint: 'Pikirkan secara 3 dimensi! Apakah orbit Bulan tepat sejajar datar dengan orbit Bumi mengelilingi Matahari?',
    explanation: 'Bidang orbit Bulan miring sekitar 5° terhadap bidang orbit Bumi (ekliptika). Akibatnya, pada sebagian besar Bulan Baru/Purnama, bayangan meleset sedikit di utara atau selatan; gerhana hanya terjadi saat ketiganya bertemu di titik simpul (nodes).',
    examinerTip: 'Penalaran 3D mengenai kemiringan orbit Bulan adalah puncak pemahaman topik gerhana di kelas VII.'
  },

  /* ===================== BAB 04: SUHU, PEMUAIAN & KALOR ===================== */
  {
    id: 'q7-c1',
    unitId: 'thermal',
    unitLabel: 'Bab 04 · Suhu & Kalor',
    tier: 'core',
    syllabusRef: '7Cp / OSN',
    marks: '1 mark',
    question: 'Prinsip fisika utama yang dimanfaatkan pada kerja termometer air raksa atau alkohol di laboratorium adalah...',
    options: [
      'Perubahan warna zat cair saat dipanaskan',
      'Pemuaian volume zat cair saat suhunya meningkat',
      'Penguapan zat cair menjadi gas di dalam pipa',
      'Pembekuan air raksa pada suhu ruang'
    ],
    answer: 1,
    hint: 'Mengapa permukaan air raksa naik di dalam pipa kapiler ketika suhunya bertambah?',
    explanation: 'Termometer zat cair bekerja berdasarkan prinsip pemuaian zat (thermal expansion): saat menerima kalor, volume air raksa memuai secara linear dan mendorong kolom cairan naik sepanjang skala.',
    examinerTip: 'Soal ini terinspirasi langsung dari OSN Semi Final IPA 2025 #3!'
  },
  {
    id: 'q7-e1',
    unitId: 'thermal',
    unitLabel: 'Bab 04 · Suhu & Kalor',
    tier: 'extended',
    syllabusRef: '9Pe / OSN',
    marks: '2 marks',
    question: 'Sebanyak 2 kg zat cair berkalor jenis 2.000 J/kg°C dipanaskan dengan pemanas listrik berdaya 800 Watt (800 J/s). Berapa menit waktu yang dibutuhkan untuk menaikkan suhunya dari 25 °C menjadi 61 °C?',
    context: 'm = 2 kg | c = 2.000 J/kg°C | P = 800 W | ΔT = 61 − 25 = 36 °C',
    options: ['1,5 menit', '3 menit', '90 menit', '180 menit'],
    answer: 1,
    hint: 'Hitung dulu Q = m·c·ΔT, bagi dengan daya P (800 J/s) untuk memperoleh detik, lalu ubah ke MENIT!',
    explanation: 'Q = 2 × 2.000 × 36 = 144.000 J. Waktu t = Q / P = 144.000 / 800 = 180 detik = 3 menit! (Ref. OSN Final IPA 2025 #23).',
    examinerTip: 'Perhatikan satuan yang diminta pada akhir soal: 180 adalah DETIK, sedangkan soal meminta MENIT!'
  },
  {
    id: 'q7-ch1',
    unitId: 'thermal',
    unitLabel: 'Bab 04 · Suhu & Kalor',
    tier: 'challenge',
    syllabusRef: '9Pe / OSN',
    marks: '3 marks',
    question: 'Keping bimetal tersusun dari logam X (α = 0,000019 /°C) di atas dan logam Y (α = 0,000011 /°C) di bawah. Ketika dipanaskan hingga suhu tinggi, ke arah manakah keping bimetal akan melengkung?',
    options: [
      'Melengkung ke bawah (ke arah logam Y yang memiliki α lebih kecil)',
      'Melengkung ke atas (ke arah logam X yang memiliki α lebih besar)',
      'Tetap lurus karena keduanya memuai sama panjang',
      'Menyusut memendek ke arah tengah'
    ],
    answer: 0,
    hint: 'Logam dengan α lebih besar (X di atas) memuai lebih panjang sehingga berada di sisi luar lengkungan.',
    explanation: 'Karena α_X > α_Y, logam X (atas) bertambah lebih panjang daripada Y (bawah). Agar sisi luar lebih panjang dari sisi dalam, keping melengkung ke BAWAH (menuju logam ber-α lebih kecil).',
    examinerTip: 'Aturan emas bimetal OSN: Dipanaskan → melengkung ke α KECIL; Didinginkan → melengkung ke α BESAR!'
  },
  {
    id: 'q7-osn1',
    unitId: 'thermal',
    unitLabel: 'Bab 04 · Suhu & Kalor',
    tier: 'osn',
    syllabusRef: 'OSN-P 2025 #23',
    marks: '4 marks (OSN)',
    question: 'Sebuah termometer buatan berskala °A menunjukkan 5 °A saat es mencair (0 °R) dan menunjukkan 50 °A pada suhu 50 °R. Berapakah angka yang ditunjukkan termometer °A pada titik didih air (80 °R)?',
    context: 'Titik beku: 0 °R = 5 °A | Titik ukur: 50 °R = 50 °A | Titik didih: 80 °R = ? °A',
    options: ['77 °A', '80 °A', '85 °A', '95 °A'],
    answer: 0,
    hint: 'Cari perbandingan kenaikan skala: naik 50 °R setara naik (50 − 5) = 45 °A.',
    explanation: 'Kenaikan per derajat Reamur = 45 / 50 = 0,9 °A/°R. Untuk 80 °R: T_A = 5 + (0,9 × 80) = 5 + 72 = 77 °A.',
    examinerTip: 'Selalu pakai perbandingan ΔT terhadap titik tetap bawah — tidak perlu menghafal rumus konversi terpisah untuk setiap termometer kustom!'
  },

  /* ===================== BAB 05: KINEMATIKA & NEWTON ===================== */
  {
    id: 'q8-c1',
    unitId: 'kinematics',
    unitLabel: 'Bab 05 · Kinematika',
    tier: 'core',
    syllabusRef: '8Pf.01',
    marks: '1 mark',
    question: 'Pada grafik kecepatan terhadap waktu (v–t), besaran fisika apakah yang diwakili oleh LUAS daerah di bawah kurva grafik?',
    options: ['Percepatan benda', 'Massa benda', 'Perpindahan / jarak tempuh benda', 'Gaya gesek permukaan'],
    answer: 2,
    hint: 'Perhatikan perkalian satuan sumbu vertikal (m/s) × sumbu horizontal (s).',
    explanation: 'Satuan (m/s) × s = meter (m), yaitu perpindahan benda. Sementara kemiringan (gradien) kurva v–t menyatakan percepatan (m/s²).',
    examinerTip: 'Membaca luas kurva v–t adalah cara tercepat menaklukkan soal grafik gerak Cambridge maupun OSN Final!'
  },
  {
    id: 'q8-e1',
    unitId: 'kinematics',
    unitLabel: 'Bab 05 · Kinematika',
    tier: 'extended',
    syllabusRef: '8Pf.03',
    marks: '2 marks',
    question: 'Sebuah mobil bermassa 1.200 kg mengalami percepatan tetap 2,5 m/s² di jalan lurus datar. Berapakah besar gaya resultan total yang bekerja pada mobil tersebut?',
    context: 'Hukum II Newton: ΣF = m × a',
    options: ['480 N', '1.202,5 N', '3.000 N', '4.800 N'],
    answer: 2,
    hint: 'Kalikan massa (kg) dengan percepatan (m/s²).',
    explanation: 'ΣF = m × a = 1.200 kg × 2,5 m/s² = 3.000 N searah percepatan mobil.',
    examinerTip: 'Pastikan massa selalu dalam kg sebelum dimasukkan ke ΣF = m × a.'
  },
  {
    id: 'q8-ch1',
    unitId: 'kinematics',
    unitLabel: 'Bab 05 · Kinematika',
    tier: 'challenge',
    syllabusRef: 'OSN SF 2025 #7',
    marks: '3 marks',
    question: 'Seorang pedagang mendorong gerobak diam ke depan dengan gaya X newton. Menurut Hukum III Newton tentang pasangan aksi–reaksi, pernyataan yang benar adalah...',
    options: [
      'Gerobak mendorong balik pedagang tepat X newton ke belakang, dan gerobak belum tentu langsung bergerak (bergantung gesekan roda dengan tanah).',
      'Gaya reaksi gerobak selalu lebih kecil dari X newton supaya gerobak bisa maju.',
      'Gaya aksi dan reaksi saling meniadakan pada gerobak sehingga gerobak mustahil bergerak.',
      'Gerobak langsung bergerak lurus beraturan berapa pun besarnya X.'
    ],
    answer: 0,
    hint: 'Gaya aksi–reaksi selalu sama besar, berlawanan arah, dan bekerja pada DUA BENDA YANG BERBEDA!',
    explanation: 'Gaya reaksi gerobak pada pedagang selalu tepat sama besar (X newton). Apakah gerobak bergerak atau tidak ditentukan oleh resultan gaya pada gerobak sendiri (dorongan X vs gesekan statis tanah).',
    examinerTip: 'Pasangan aksi–reaksi TIDAK pernah saling meniadakan karena bekerja pada dua benda berbeda!'
  },
  {
    id: 'q8-osn1',
    unitId: 'kinematics',
    unitLabel: 'Bab 05 · Kinematika',
    tier: 'osn',
    syllabusRef: 'OSN-P 2025 #24',
    marks: '4 marks (OSN)',
    question: 'Dua ekor semut S₁ dan S₂ berada pada satu garis lurus berjarak 28 cm (S₁ di depan S₂) dan berjalan searah. Kelajuan S₁ = 0,06 m/s dan S₂ = 0,08 m/s. Setelah S₁ berpindah berapa cm semut S₂ tepat menyusulnya?',
    context: 'Δs₀ = 28 cm | v₁ = 6 cm/s | v₂ = 8 cm/s',
    options: ['16 cm', '21 cm', '84 cm', '112 cm'],
    answer: 2,
    hint: 'Waktu susul t = 28 / (8 − 6) = 14 detik. Lalu kalikan dengan kelajuan S₁!',
    explanation: 'Kecepatan relatif = 8 − 6 = 2 cm/s → waktu susul t = 28 / 2 = 14 s. Jarak yang ditempuh S₁ selama 14 s = 6 × 14 = 84 cm.',
    examinerTip: 'Hati-hati membaca pertanyaan! S₁ berpindah 84 cm, sedangkan S₂ berpindah 84 + 28 = 112 cm!'
  },

  /* ===================== BAB 06: FLUIDA STATIS & TEKANAN ===================== */
  {
    id: 'q9-c1',
    unitId: 'fluids',
    unitLabel: 'Bab 06 · Fluida Statis',
    tier: 'core',
    syllabusRef: '8Pf.05',
    marks: '1 mark',
    question: 'Sebuah balok bermassa 4 kg (berat 40 N) diletakkan di atas meja dengan luas bidang sentuh alas 0,02 m². Berapakah tekanan yang diberikan balok pada permukaan meja?',
    context: 'P = F / A | F = 40 N | A = 0,02 m²',
    options: ['0,8 Pa', '200 Pa', '2.000 Pa', '8.000 Pa'],
    answer: 2,
    hint: 'Bagi gaya berat (40 N) dengan luas penampang dalam m² (0,02 m²).',
    explanation: 'P = F / A = 40 N / 0,02 m² = 2.000 N/m² = 2.000 Pa.',
    examinerTip: 'Makin kecil luas permukaan sentuh (seperti mata pisau tajam), makin besar tekanan yang dihasilkan untuk gaya yang sama.'
  },
  {
    id: 'q9-e1',
    unitId: 'fluids',
    unitLabel: 'Bab 06 · Fluida Statis',
    tier: 'extended',
    syllabusRef: '8Pf.06',
    marks: '2 marks',
    question: 'Empat sampel padat memiliki massa jenis: S1 = 1.000 kg/m³, S2 = 900 kg/m³, S3 = 850 kg/m³, dan S4 = 800 kg/m³. Sampel manakah yang TENGGELAM di minyak (0,8 g/cm³) sekaligus TERAPUNG di air (1,0 g/cm³)?',
    context: '0,8 g/cm³ = 800 kg/m³  |  1,0 g/cm³ = 1.000 kg/m³',
    options: ['Sampel S1 dan S2', 'Sampel S2 dan S3', 'Sampel S3 dan S4', 'Hanya Sampel S1'],
    answer: 1,
    hint: 'Syarat tenggelam di minyak: ρ > 800 kg/m³. Syarat terapung di air: ρ < 1.000 kg/m³.',
    explanation: 'Kita mencari sampel dengan 800 < ρ < 1.000 kg/m³. Yang memenuhi tepat adalah S2 (900 kg/m³) dan S3 (850 kg/m³). (Ref. OSN Final IPA 2025 #21).',
    examinerTip: 'S1 (1.000) melayang di air, sedangkan S4 (800) melayang di minyak — selalu cek tanda < dan > dengan cermat!'
  },
  {
    id: 'q9-ch1',
    unitId: 'fluids',
    unitLabel: 'Bab 06 · Fluida Statis',
    tier: 'challenge',
    syllabusRef: 'OSN Core',
    marks: '3 marks',
    question: 'Sebuah bongkahan es bermassa jenis 900 kg/m³ mengapung di air laut bermassa jenis 1.000 kg/m³. Berapa persen volume bongkahan es tersebut yang MUNCUL di atas permukaan air?',
    options: ['10%', '20%', '80%', '90%'],
    answer: 0,
    hint: 'Hitung dulu bagian tercelup = (ρ_es / ρ_air) × 100%, lalu kurangkan dari 100%.',
    explanation: 'Bagian tercelup = (900 / 1.000) × 100% = 90%. Maka bagian yang muncul di atas permukaan hanya 100% − 90% = 10% (fenomena “puncak gunung es”!).',
    examinerTip: 'Jangan langsung menjawab 90% — selalu periksa apakah soal menanyakan bagian TERCELUP atau bagian MUNCUL!'
  },
  {
    id: 'q9-osn1',
    unitId: 'fluids',
    unitLabel: 'Bab 06 · Fluida Statis',
    tier: 'osn',
    syllabusRef: 'OSN-P 2025 #46',
    marks: '4 marks (OSN)',
    question: 'Akuarium balok beralas 40 cm × 80 cm berisi air (1 g/cm³). Ketika sebuah benda dimasukkan, benda terapung dan permukaan air naik 2 mm. Berapakah massa benda tersebut?',
    context: 'A_alas = 40 × 80 cm² | Δh = 2 mm = 0,2 cm',
    options: ['0,32 kg', '0,64 kg', '1,28 kg', '6,40 kg'],
    answer: 1,
    hint: 'Pada benda terapung, berat benda = gaya apung → massa benda = massa air yang naik (ρ_air × A × Δh).',
    explanation: 'V_celup = 40 × 80 × 0,2 = 640 cm³. Maka m_benda = 1 g/cm³ × 640 cm³ = 640 g = 0,64 kg.',
    examinerTip: 'Soal OSN sering menyelipkan detail tambahan (mis. “setengah bagian tercelup”) yang tidak perlu dipakai jika kamu langsung menerapkan m = ρ_air · V_celup!'
  },

  /* ===================== BAB 08: CAHAYA & OPTIKA ===================== */
  {
    id: 'q10-c1',
    unitId: 'optics',
    unitLabel: 'Bab 08 · Optika',
    tier: 'core',
    syllabusRef: '8Ps.02',
    marks: '1 mark',
    question: 'Di dalam medium air atau kaca, urutan warna spektrum pelangi menunjukkan bahwa cahaya merah dibelokkan paling kecil dibanding cahaya ungu. Artinya di dalam air...',
    options: [
      'Cahaya merah merambat lebih cepat daripada cahaya ungu',
      'Cahaya ungu merambat lebih cepat daripada cahaya merah',
      'Semua warna merambat dengan kecepatan sama persis di dalam air',
      'Cahaya berhenti merambat di dalam air'
    ],
    answer: 0,
    hint: 'Indeks bias n = c / v — makin kecil pembiasan (n kecil), makin besar cepat rambat v!',
    explanation: 'Cahaya merah memiliki indeks bias terkecil di dalam air sehingga cepat rambatnya lebih besar daripada jingga, kuning, hijau, biru, nila, dan ungu (Ref. OSN-K 2025 #28).',
    examinerTip: 'Di ruang hampa semua warna memiliki kelajuan sama (c), tetapi di medium transparan v_merah > v_ungu!'
  },
  {
    id: 'q10-e1',
    unitId: 'optics',
    unitLabel: 'Bab 08 · Optika',
    tier: 'extended',
    syllabusRef: 'OSN-P 2025 #29',
    marks: '2 marks',
    question: 'Pada mata penderita miopi (rabun jauh), bayangan benda jauh jatuh di _____ retina, sehingga dikoreksi menggunakan kacamata berlensa _____.',
    options: [
      'depan; cembung (konvergen)',
      'depan; cekung (divergen)',
      'belakang; cembung (konvergen)',
      'belakang; cekung (divergen)'
    ],
    answer: 1,
    hint: 'Lensa mata miopi terlalu cembung/kuat sehingga sinar terlalu cepat berpotongan sebelum mencapai retina.',
    explanation: 'Pada miopi, bayangan jatuh di DEPAN retina → diperlukan lensa CEKUNG (divergen / negatif) untuk sedikit menyebarkan sinar agar bayangan mundur tepat jatuh ke retina.',
    examinerTip: 'Ingat pasangan: Miopi = Depan + Divergen (−); Hipermetropi = Belakang + Konvergen (+).'
  },
  {
    id: 'q10-ch1',
    unitId: 'optics',
    unitLabel: 'Bab 08 · Optika',
    tier: 'challenge',
    syllabusRef: 'OSN-P 2025 #27',
    marks: '3 marks',
    question: 'Dua cermin datar membentuk sudut θ dan menghasilkan 11 bayangan. Jika sudut θ diperbesar 10°, bagaimana perubahan jumlah bayangannya?',
    options: ['Berkurang 3 bayangan', 'Berkurang 6 bayangan', 'Bertambah 3 bayangan', 'Tetap 11 bayangan'],
    answer: 0,
    hint: 'Gunakan n = (360° / θ) − 1 untuk mencari θ awal terlebih dahulu.',
    explanation: '360°/θ − 1 = 11 → θ = 30°. Sudut baru = 40° → n_baru = 360°/40° − 1 = 8 bayangan → berkurang 3 bayangan.',
    examinerTip: 'Semakin BESAR sudut dua cermin datar, semakin SEDIKIT jumlah bayangan yang terbentuk.'
  },
  {
    id: 'q10-osn1',
    unitId: 'optics',
    unitLabel: 'Bab 08 · Optika',
    tier: 'osn',
    syllabusRef: 'OSN SF 2025 #8',
    marks: '4 marks (OSN)',
    question: 'Sebuah benda berjarak 60 cm di depan lensa cekung membentuk bayangan maya 15 cm di depan lensa. Jika benda digeser menjadi 30 cm di depan lensa tersebut, posisi bayangan barunya adalah...',
    context: 'Lensa cekung: bayangan maya di depan lensa berarti s′ bertanda negatif (−)',
    options: ['12 cm di depan lensa', '12 cm di belakang lensa', '7,5 cm di belakang lensa', '7,5 cm di depan lensa'],
    answer: 0,
    hint: 'Cari f dari 1/f = 1/60 − 1/15 = −3/60 → f = −20 cm, lalu hitung 1/s′ = 1/(−20) − 1/30.',
    explanation: 'f = −20 cm. Untuk s = 30 cm: 1/s′ = −1/20 − 1/30 = −5/60 → s′ = −12 cm (maya, 12 cm di depan lensa).',
    examinerTip: 'Selalu cek kewajaran: bayangan lensa cekung PASTI maya (di depan lensa) dan selalu lebih dekat dari |f|!'
  },

  /* ===================== TAMBAHAN SOAL LEVEL IV · OSN LINTAS BAB ===================== */
  {
    id: 'q11-osn1',
    unitId: 'sound',
    unitLabel: 'Bab 07 · Gelombang & Bunyi',
    tier: 'osn',
    syllabusRef: 'OSN-P 2025 #48',
    marks: '4 marks (OSN)',
    question: 'Sebuah mesin pabrik menghasilkan bunyi dengan taraf intensitas 80 dB. Jika 100 mesin yang identik dinyalakan serentak pada jarak yang sama, taraf intensitas bunyi totalnya adalah...',
    context: 'TI_n = TI₁ + 10 · log(n)',
    options: ['82 dB', '90 dB', '100 dB', '8.000 dB'],
    answer: 2,
    hint: 'Ingat log₁₀(100) = 2!',
    explanation: 'TI = 80 + 10·log(100) = 80 + 10(2) = 100 dB.',
    examinerTip: 'Setiap kelipatan 10× jumlah sumber bunyi identik menambah tepat +10 dB.'
  },
  {
    id: 'q12-osn1',
    unitId: 'electricity',
    unitLabel: 'Bab 09 · Listrik',
    tier: 'osn',
    syllabusRef: 'OSN-K 2025 #35',
    marks: '4 marks (OSN)',
    question: 'Dua partikel bermuatan terpisah sejauh R dan mengalami gaya tarik Coulomb sebesar F. Jika jarak keduanya dijauhkan menjadi 3R tanpa mengubah muatan, besar gaya tariknya menjadi...',
    options: ['1/3 F', '3 F', '1/9 F', '9 F'],
    answer: 2,
    hint: 'Hukum Coulomb mengikuti hukum kuadrat terbalik (F ∝ 1/r²).',
    explanation: 'F₂ / F₁ = (R / 3R)² = 1/9 → F₂ = (1/9) F.',
    examinerTip: 'Pola kuadrat terbalik yang persis sama juga berlaku pada Hukum Gravitasi Universal Newton (OSN Semi Final 2025 #20)!'
  },
  {
    id: 'q13-osn1',
    unitId: 'space',
    unitLabel: 'Bab 10 · Elektromagnet & IPBA',
    tier: 'osn',
    syllabusRef: 'OSN-K 2025 #39',
    marks: '4 marks (OSN)',
    question: 'Sebuah kumparan berisi 400 lilitan mengalami perubahan fluks magnetik dari 0,6 Wb menjadi 1,0 Wb dalam waktu 0,2 sekon. GGL induksi rata-rata yang timbul adalah...',
    context: 'Hukum Faraday: ε = N · (ΔΦ / Δt)',
    options: ['200 V', '400 V', '800 V', '1.000 V'],
    answer: 2,
    hint: 'ΔΦ = 1,0 − 0,6 = 0,4 Wb.',
    explanation: 'ε = 400 × (0,4 / 0,2) = 400 × 2 = 800 volt.',
    examinerTip: 'Perubahan fluks makin cepat (Δt makin kecil) → tegangan induksi makin besar!'
  },
  {
    id: 'q14-osn1',
    unitId: 'energy',
    unitLabel: 'Bab 03 · Energi',
    tier: 'osn',
    syllabusRef: 'OSN Final 2025 #27',
    marks: '4 marks (OSN)',
    question: 'Bola bermassa 240 g dilepaskan dari ketinggian 3,5 m di atas lantai (g = 10 m/s²). Saat bola berada di ketinggian 2,0 m, perbandingan energi kinetik terhadap energi potensial (Ek / Ep) adalah...',
    options: ['7 / 4', '4 / 3', '3 / 4', '3 / 7'],
    answer: 2,
    hint: 'Ek = Ep_awal − Ep_akhir = mg(3,5 − 2,0). Bandingkan langsung dengan Ep = mg(2,0)!',
    explanation: 'Ek / Ep = (3,5 − 2,0) / 2,0 = 1,5 / 2,0 = 3/4. Massa 240 g saling menghilangkan!',
    examinerTip: 'Di soal OSN, selalu sederhanakan rumus rasio secara aljabar dulu sebelum mengalikan angka!'
  },

  /* ===================== BAB 11: BIOLOGI — SEL, ORGANEL & KLASIFIKASI ===================== */
  {
    id: 'q15-c1',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'core',
    syllabusRef: '7Bs.01',
    marks: '1 mark',
    question: 'Manakah tiga struktur yang dimiliki oleh sel tumbuhan namun TIDAK ditemukan pada sel hewan?',
    options: [
      'Membran sel, sitoplasma, dan nukleus',
      'Dinding sel selulosa, kloroplas, dan vakuola sentral besar',
      'Mitokondria, ribosom, dan membran sel',
      'Nukleus, dinding sel, dan mitokondria'
    ],
    answer: 1,
    hint: 'Ingat organel khas tumbuhan untuk kekokohan, fotosintesis, dan tekanan turgor.',
    explanation: 'Sel tumbuhan memiliki dinding sel selulosa (cellulose cell wall), kloroplas (chloroplasts), dan vakuola sentral besar (large permanent vacuole) yang tidak dimiliki sel hewan.',
    examinerTip: 'Keduanya (hewan & tumbuhan) sama-sama memiliki membran sel, sitoplasma, nukleus, ribosom, dan mitokondria!'
  },
  {
    id: 'q15-c2',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'core',
    syllabusRef: '7Bs.02',
    marks: '1 mark',
    question: 'Organel sel manakah yang berfungsi sebagai pusat respirasi seluler aerob untuk melepaskan energi (ATP), dan mengapa sel otot jantung memiliki jumlah organel ini sangat banyak?',
    options: [
      'Vakuola; karena sel otot menyimpan banyak air',
      'Mitokondria; karena sel otot jantung terus berkontraksi sehingga membutuhkan energi sangat besar',
      'Kloroplas; karena sel otot berfotosintesis di dalam dada',
      'Dinding sel; karena otot harus kaku seperti kayu'
    ],
    answer: 1,
    hint: 'Dijuluki “powerhouse of the cell” — tempat glukosa + oksigen melepaskan energi bagi kerja sel!',
    explanation: 'Mitokondria adalah tempat respirasi aerob yang melepaskan energi ATP dari glukosa. Sel yang aktif secara metabolik seperti sel otot jantung, sel saraf, dan sel sperma dipenuhi ratusan hingga ribuan mitokondria.',
    examinerTip: 'Di ujian Cambridge, tulis “releases energy (melepaskan energi)”, bukan “creates/makes energy (menciptakan energi)”!'
  },
  {
    id: 'q15-c3',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'core',
    syllabusRef: '7Bp.03 · Binomial',
    marks: '1 mark',
    question: 'Manakah penulisan nama ilmiah harimau menurut aturan Binomial Nomenklatur Carolus Linnaeus yang BENAR?',
    options: [
      'panthera Tigris',
      'Panthera tigris (dicetak miring atau digarisbawahi terpisah)',
      'PANTHERA TIGRIS',
      'Panthera Tigris (tegak tanpa garis bawah)'
    ],
    answer: 1,
    hint: 'Kata pertama = Genus (diawali huruf kapital); kata kedua = penunjuk spesies (huruf kecil semua); seluruhnya dicetak miring atau digarisbawahi terpisah.',
    explanation: 'Sesuai aturan Binomial Nomenclature: kata pertama Genus diawali huruf kapital (Panthera), kata kedua spesies berhuruf kecil semua (tigris), dan ditulis miring (italics) atau digarisbawahi terpisah jika ditulis tangan.',
    examinerTip: 'Jika menulis tangan di lembar ujian, garis bawahi Genus dan spesies secara TERPISAH (bukan satu garis panjang tersambung)!'
  },
  {
    id: 'q15-e1',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'extended',
    syllabusRef: '7Bs.02',
    marks: '2 marks',
    question: 'Sebuah sel bawang merah diamati menggunakan mikroskop dengan lensa okuler 10× dan lensa objektif 40×. Jika panjang bayangan sel pada fotomikrograf adalah 48 mm, berapakah ukuran sebenarnya sel tersebut dalam mikrometer (μm)?',
    context: 'Rumus Cambridge: I = A × M  |  1 mm = 1.000 μm',
    options: ['12 μm', '120 μm', '480 μm', '1.200 μm'],
    answer: 1,
    hint: 'Hitung perbesaran total M = 10 × 40 = 400×, lalu ubah 48 mm menjadi 48.000 μm sebelum dibagi 400.',
    explanation: 'M_total = 10 × 40 = 400×. Ukuran gambar I = 48 mm = 48.000 μm. Ukuran sebenarnya A = I / M = 48.000 / 400 = 120 μm (0,12 mm).',
    examinerTip: 'Di ujian Cambridge, selalu ubah mm ke μm (× 1.000) sejak awal agar bebas kesalahan koma desimal!'
  },
  {
    id: 'q15-e2',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'extended',
    syllabusRef: '7Bs.03 · Specialised Cells',
    marks: '2 marks',
    question: 'Manakah pasangan adaptasi struktur dan fungsi sel terspesialisasi (specialised cell) yang PALING TEPAT?',
    options: [
      'Sel rambut akar memiliki banyak kloroplas untuk berfotosintesis di dalam tanah gelap.',
      'Sel darah merah matang tidak memiliki nukleus dan berbentuk cakram bikonkaf agar memuat lebih banyak hemoglobin & luas permukaan difusi O₂ besar.',
      'Sel saraf (neuron) berbentuk bulat pendek tanpa akson agar impuls melambat.',
      'Sel palisade daun tidak memiliki kloroplas sama sekali.'
    ],
    answer: 1,
    hint: 'Ingat prinsip Biologi Cambridge: “Structure matches Function” — sel rambut akar di tanah gelap tidak butuh kloroplas!',
    explanation: 'Sel darah merah (eritrosit) matang tidak berinti agar ruang bagi hemoglobin pengikat O₂ maksimal, serta berbentuk bikonkaf untuk memperbesar rasio luas permukaan terhadap volume saat difusi oksigen.',
    examinerTip: 'Sel rambut akar (root hair cell) TIDAK punya kloroplas karena berada di bawah tanah tanpa cahaya, tetapi punya tonjolan panjang memperluas penyerapan air!'
  },
  {
    id: 'q15-e3',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'extended',
    syllabusRef: '7Bs.04 · Organisation',
    marks: '2 marks',
    question: 'Urutan tingkat organisasi kehidupan dari yang paling sederhana hingga paling kompleks adalah Sel → Jaringan → Organ → Sistem Organ → Organisme. Manakah contoh yang tepat secara berurutan untuk Jaringan dan Organ pada tumbuhan?',
    options: [
      'Jaringan: Daun | Organ: Kloroplas',
      'Jaringan: Mesofil palisade (kumpulan sel sejenis) | Organ: Daun (gabungan beberapa jaringan bekerja bersama)',
      'Jaringan: Organisme pohon mangga | Organ: Membran sel',
      'Jaringan: Akar | Organ: Sel rambut akar'
    ],
    answer: 1,
    hint: 'Jaringan = kumpulan sel sejenis dengan fungsi sama; Organ = gabungan beberapa jaringan berbeda yang menjalankan fungsi tertentu.',
    explanation: 'Mesofil palisade adalah jaringan (kumpulan sel palisade serupa), sedangkan Daun adalah organ karena tersusun dari beberapa jaringan berbeda (epidermis, palisade, spons, xilem, dan floem).',
    examinerTip: 'Jangan tertukar antara Organel (bagian dalam sel seperti kloroplas) dengan Organ (bagian tubuh seperti daun atau jantung)!'
  },
  {
    id: 'q15-ch1',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'challenge',
    syllabusRef: '8Bs · Osmosis',
    marks: '3 marks',
    question: 'Sepotong silinder kentang bermassa awal 4,00 g direndam dalam larutan sukrosa pekat (hipertonik) selama 1 jam, lalu ditimbang ulang. Apakah yang terjadi pada massa dan kondisi sel kentang tersebut?',
    context: 'Konsentrasi air di dalam vakuola kentang lebih tinggi daripada di larutan sukrosa pekat.',
    options: [
      'Massa bertambah dan sel menjadi turgid karena air masuk melalui osmosis.',
      'Massa berkurang dan sel menjadi lembek/plasmolisis karena air keluar dari sel melalui osmosis.',
      'Massa tetap 4,00 g karena sukrosa menembus dinding sel secara bebas.',
      'Massa berkurang karena kentang melakukan fotosintesis di dalam larutan.'
    ],
    answer: 1,
    hint: 'Osmosis selalu memindahkan molekul AIR dari wilayah konsentrasi air tinggi (encer) ke konsentrasi air rendah (pekat).',
    explanation: 'Air bergerak keluar dari vakuola sel kentang menuju larutan sukrosa pekat (hipertonik) melalui membran semipermeabel secara osmosis. Akibatnya massa kentang menyusut dan membran sel terlepas dari dinding sel (plasmolisis).',
    examinerTip: 'Tulis secara spesifik “molekul air berpindah melalui membran semipermeabel” untuk meraih nilai penuh Cambridge!'
  },
  {
    id: 'q15-ch2',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'challenge',
    syllabusRef: '8Bs · Osmosis Contrast',
    marks: '3 marks',
    question: 'Seorang siswa meneteskan air suling murni (0% garam, hipotonik) ke dua preparat berbeda: sel darah merah manusia dan sel epidermis bawang merah. Mengapa sel darah merah pecah (lisis) sedangkan sel bawang merah tetap utuh dan kokoh (turgid)?',
    options: [
      'Air hanya dapat masuk ke sel hewan, tidak dapat masuk ke sel tumbuhan.',
      'Sel tumbuhan memiliki dinding sel selulosa yang kuat menahan tekanan turgor dari air yang masuk, sedangkan sel hewan hanya dibatasi membran sel lentur.',
      'Sel darah merah tidak memiliki sitoplasma sehingga mudah sobek.',
      'Kloroplas bawang merah langsung menguapkan air keluar.'
    ],
    answer: 1,
    hint: 'Bandingkan lapisan pelindung terluar sel tumbuhan vs sel hewan saat air mengalir masuk secara osmosis!',
    explanation: 'Pada larutan hipotonik (air murni), air masuk ke kedua sel lewat osmosis. Sel tumbuhan terlindungi dinding sel selulosa yang kaku sehingga menjadi turgid tanpa pecah, sedangkan sel darah merah tidak punya dinding sel sehingga membengkak hingga membran pecah (hemolisis/lisis).',
    examinerTip: 'Inilah alasan infus medis di rumah sakit memakai larutan garam isotonik 0,9% NaCl, bukan air murni!'
  },
  {
    id: 'q15-ch3',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'challenge',
    syllabusRef: 'Cambridge Practical · Osmosis',
    marks: '3 marks',
    question: 'Data percobaan osmosis silinder kentang dalam larutan sukrosa: pada 0,0 M massa naik +14%; pada 0,2 M naik +5%; pada 0,4 M turun −3%; pada 0,6 M turun −12%. Berapakah taksiran konsentrasi larutan ISOTONIK dengan cairan sel kentang?',
    context: 'Titik isotonik tercapai saat perubahan massa (Δm) = 0% (tidak ada perpindahan air neto).',
    options: ['0,0 M (air murni)', 'Sekitar 0,32 M (antara 0,2 M dan 0,4 M)', '0,60 M', 'Lebih dari 1,0 M'],
    answer: 1,
    hint: 'Lihat di antara dua konsentrasi manakah perubahan massa berubah tanda dari positif (+5%) menjadi negatif (−3%)!',
    explanation: 'Karena Δm berubah dari +5% (di 0,2 M) menjadi −3% (di 0,4 M), garis kurva memotong sumbu Δm = 0% pada sekitar 0,32–0,33 M. Di titik isotonik ini, laju air masuk sama persis dengan laju air keluar.',
    examinerTip: 'Membaca titik potong sumbu X (0% mass change) pada grafik osmosis kentang adalah keterampilan wajib Cambridge Checkpoint & IGCSE!'
  },
  {
    id: 'q15-osn1',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN-K 2025 #4',
    marks: '4 marks (OSN)',
    question: 'Sekelompok mikroorganisme uniseluler prokariotik ditemukan hidup subur pada sumber mata air panas bersuhu 95 °C dan kawah bersalinitas sangat tinggi. Dalam klasifikasi modern, organisme ekstremofil ini termasuk ke dalam kelompok...',
    options: [
      'Protista fotosintetik',
      'Fungi saprofit',
      'Archaebacteria (Archaea)',
      'Bryophyta non-vaskuler'
    ],
    answer: 2,
    hint: 'Kelompok prokariotik purba dengan komposisi dinding sel tanpa peptidoglikan yang tahan lingkungan ekstrem.',
    explanation: 'Archaebacteria (Archaea) adalah prokariotik uniseluler yang mampu bertahan di lingkungan ekstrem seperti suhu tinggi (termoasidofil), kadar garam tinggi (halofil), maupun lingkungan anaerob penghasil metana (metanogen).',
    examinerTip: 'Bedakan Eubacteria (berdinding peptidoglikan, lingkungan umum) dengan Archaebacteria (tanpa peptidoglikan, ekstremofil).'
  },
  {
    id: 'q15-osn2',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN Bio · 5 Kingdom',
    marks: '4 marks (OSN)',
    question: 'Mengapa jamur (Kingdom Fungi, misalnya Rhizopus dan jamur merang) dikeluarkan dari Kingdom Plantae meskipun sama-sama memiliki dinding sel dan tumbuh menetap di tanah?',
    options: [
      'Karena jamur adalah sel prokariotik tanpa membran inti.',
      'Karena jamur tidak memiliki klorofil (heterotrof penyerap/saprofit) dan dinding selnya tersusun dari KITIN, bukan selulosa.',
      'Karena jamur tidak mampu berkembang biak dengan spora.',
      'Karena jamur hanya hidup di dalam air laut.'
    ],
    answer: 1,
    hint: 'Bandingkan bahan penyusun dinding sel (selulosa vs kitin) dan cara memperoleh makanan (autotrof vs heterotrof)!',
    explanation: 'Fungi bersifat eukariotik namun TIDAK berklorofil (heterotrof yang mencerna bahan organik di luar sel lalu menyerapnya), tubuhnya berupa hifa/miselium, dan dinding selnya tersusun atas KITIN (bukan selulosa seperti Plantae).',
    examinerTip: 'Hafalkan bahan dinding sel lintas kingdom: Plantae = Selulosa; Fungi = Kitin; Eubacteria = Peptidoglikan; Animalia = Tidak berdinding sel!'
  },
  {
    id: 'q15-osn3',
    unitId: 'bio-cells',
    unitLabel: 'Bab 11 · Sel & Klasifikasi (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN Bio · Taksonomi',
    marks: '4 marks (OSN)',
    question: 'Perhatikan tiga spesies kucing berikut: (1) Felis catus, (2) Felis silvestris, dan (3) Panthera leo (singa). Kesimpulan taksonomi yang PASTI BENAR berdasarkan tata nama ilmiahnya adalah...',
    options: [
      'Felis catus lebih berkerabat dekat dengan Panthera leo dibandingkan dengan Felis silvestris.',
      'Felis catus dan Felis silvestris berada dalam Genus yang sama (Felis), sehingga otomatis berada pada Famili, Ordo, Kelas, Filum, dan Kingdom yang sama.',
      'Ketiga spesies tidak dapat dikelompokkan dalam Kingdom Animalia yang sama.',
      'Felis catus dan Felis silvestris pasti merupakan satu spesies identik.'
    ],
    answer: 1,
    hint: 'Kata pertama pada nama ilmiah menunjukkan GENUS. Jika dua spesies berbagi takson Genus yang sama, bagaimana seluruh takson di atas Genus?',
    explanation: 'Felis catus dan Felis silvestris sama-sama termasuk Genus Felis (kata depan sama), sehingga kekerabatannya jauh lebih dekat dibanding terhadap Panthera leo — dan setiap organisme satu Genus pasti berbagi seluruh hierarki takson di atasnya (Famili Felidae → Ordo Carnivora → Kelas Mammalia → Filum Chordata → Kingdom Animalia).',
    examinerTip: 'Urutan hierarki takson: K – P/D – C – O – F – G – S (“King Philip Came Over For Good Soup”)!'
  },

  /* ===================== BAB 12: BIOLOGI — FOTOSINTESIS & TRANSPORTASI ===================== */
  {
    id: 'q16-c1',
    unitId: 'bio-plants',
    unitLabel: 'Bab 12 · Fotosintesis (Biologi)',
    tier: 'core',
    syllabusRef: '9Bp.01',
    marks: '1 mark',
    question: 'Manakah persamaan kimia setara yang benar untuk proses fotosintesis pada tumbuhan hijau?',
    options: [
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (dengan cahaya & klorofil)',
      '6CO₂ + 6O₂ → C₆H₁₂O₆ + 6H₂O',
      'C₆H₁₂O₆ + 6H₂O → 6CO₂ + 6O₂'
    ],
    answer: 1,
    hint: 'Tumbuhan menyerap karbon dioksida dan air menggunakan energi cahaya untuk membuat glukosa serta melepaskan oksigen.',
    explanation: 'Persamaan fotosintesis: 6CO₂ + 6H₂O —(cahaya & klorofil)→ C₆H₁₂O₆ + 6O₂. Sebaliknya, pilihan A adalah respirasi aerob!',
    examinerTip: 'Ingat bahwa fotosintesis bersifat ENDOTERMIK karena menyerap energi cahaya ke dalam ikatan kimia glukosa.'
  },
  {
    id: 'q16-e1',
    unitId: 'bio-plants',
    unitLabel: 'Bab 12 · Fotosintesis (Biologi)',
    tier: 'extended',
    syllabusRef: '8Bp · 9Bp.03',
    marks: '2 marks',
    question: 'Manakah perbandingan yang TEPAT antara pembuluh Xilem dan Floem pada batang tumbuhan dikotil?',
    options: [
      'Xilem mengangkut glukosa/sukrosa dua arah; Floem mengangkut air satu arah ke atas.',
      'Xilem mengangkut air dan mineral satu arah dari akar ke daun (transpirasi); Floem mengangkut sukrosa dua arah (translokasi).',
      'Keduanya terdiri atas sel mati berdinding lignin.',
      'Keduanya hanya mengangkut zat dari daun menuju akar.'
    ],
    answer: 1,
    hint: 'Xilem membawa air (water) ke atas dari akar; Floem membawa hasil fotosintesis (food/sukrosa) ke seluruh tubuh tumbuhan.',
    explanation: 'Xilem (sel mati berlignin) mengangkut air dan ion mineral satu arah ke atas lewat aliran transpirasi. Floem (sel hidup berpori tapis) menyalurkan sukrosa hasil fotosintesis secara dua arah (translokasi).',
    examinerTip: 'Jembatan keledai Cambridge: Phloem = Food (Ph-F); Xylem = Water (naik satu arah).'
  },
  {
    id: 'q16-ch1',
    unitId: 'bio-plants',
    unitLabel: 'Bab 12 · Fotosintesis (Biologi)',
    tier: 'challenge',
    syllabusRef: '9Bp.02',
    marks: '3 marks',
    question: 'Pada grafik laju fotosintesis terhadap intensitas cahaya (pada suhu 25 °C dan CO₂ 0,04%), kurva awalnya naik tajam lalu mendatar (plateau) meskipun intensitas cahaya terus dinaikkan. Penjelasan ilmiah terbaik untuk bagian yang mendatar adalah...',
    context: 'Pada intensitas cahaya tinggi, penambahan lampu lagi tidak menaikkan jumlah gelembung O₂ per menit.',
    options: [
      'Klorofil daun telah habis terpakai sepenuhnya.',
      'Cahaya bukan lagi faktor pembatas; faktor lain seperti konsentrasi CO₂ atau suhu menjadi faktor pembatas.',
      'Tumbuhan berhenti menyerap air dari dalam gelas ukur.',
      'Fotosintesis berbalik menjadi respirasi saat cahaya terlalu terang.'
    ],
    answer: 1,
    hint: 'Ketika menaikkan satu faktor tidak lagi meningkatkan laju reaksi, faktor LAIN sedang membatasi laju tersebut.',
    explanation: 'Saat grafik mendatar (plateau), cahaya sudah melimpah sehingga bukan lagi faktor pembatas (limiting factor). Laju kini dibatasi oleh kadar CO₂ (0,04%) atau suhu lingkungan.',
    examinerTip: 'Membaca titik plateau pada grafik faktor pembatas (limiting factor graph) adalah soal wajib Cambridge IGCSE & Checkpoint!'
  },
  {
    id: 'q16-osn1',
    unitId: 'bio-plants',
    unitLabel: 'Bab 12 · Fotosintesis (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN-K 2025 #7',
    marks: '4 marks (OSN)',
    question: 'Pada penampang melintang daun dikotil, jaringan manakah yang sel-selnya berbentuk silinder rapat tegak lurus tepat di bawah epidermis atas dan mengandung konsentrasi kloroplas TERTINGGI sebagai pusat utama fotosintesis?',
    options: [
      'Epidermis bawah dan kutikula lilin',
      'Jaringan mesofil palisade (jaringan tiang)',
      'Jaringan spons (bunga karang) berongga lebar',
      'Empulur dan korteks akar'
    ],
    answer: 1,
    hint: 'Jaringan “tiang” yang tersusun rapat di sisi atas daun agar menangkap cahaya Matahari secara maksimum.',
    explanation: 'Mesofil palisade tersusun tegak rapat di bawah epidermis atas yang transparan dan dipenuhi kloroplas sehingga menjadi lokasi utama fotosintesis. Mesofil spons di bawahnya memiliki rongga udara untuk difusi gas CO₂ dari stomata.',
    examinerTip: 'Ingat urutan lapisan daun dari atas ke bawah: Kutikula → Epidermis Atas → Mesofil Palisade → Mesofil Spons → Epidermis Bawah (Stomata).'
  },

  /* ===================== BAB 13: BIOLOGI — SISTEM ORGAN MANUSIA ===================== */
  {
    id: 'q17-c1',
    unitId: 'bio-human',
    unitLabel: 'Bab 13 · Sistem Organ (Biologi)',
    tier: 'core',
    syllabusRef: '8Bs.01',
    marks: '1 mark',
    question: 'Pasangan enzim pencernaan, substrat, dan hasil pemecahannya yang BENAR adalah...',
    options: [
      'Amilase memecah protein menjadi asam amino',
      'Lipase memecah lemak menjadi asam lemak dan gliserol',
      'Protease memecah amilum menjadi maltosa',
      'Amilase memecah lemak menjadi glukosa'
    ],
    answer: 1,
    hint: 'Lipid = lemak → dipecah oleh enzim dengan akar kata yang sama!',
    explanation: 'Lipase memecah lipid (lemak) menjadi asam lemak + gliserol. Amilase memecah pati/amilum menjadi maltosa/glukosa; Protease (pepsin/tripsin) memecah protein menjadi asam amino.',
    examinerTip: 'Uji nutrisi Cambridge: Pati = Iodin (biru-hitam); Glukosa = Benedict (merah bata); Protein = Biuret (ungu); Lemak = Etanol (emulsi keruh).'
  },
  {
    id: 'q17-e1',
    unitId: 'bio-human',
    unitLabel: 'Bab 13 · Sistem Organ (Biologi)',
    tier: 'extended',
    syllabusRef: '8Bs.03',
    marks: '2 marks',
    question: 'Mengapa dinding otot bilik kiri (left ventricle) jantung manusia jauh lebih tebal dibandingkan dinding otot bilik kanan (right ventricle)?',
    options: [
      'Bilik kiri menampung volume darah tiga kali lebih banyak.',
      'Bilik kiri harus memompa darah bertekanan tinggi ke seluruh tubuh (peredaran sistemik), sedangkan bilik kanan hanya ke paru-paru yang dekat.',
      'Bilik kiri menerima darah kotor bertekanan rendah dari vena cava.',
      'Bilik kanan tidak berkontraksi saat jantung berdetak.'
    ],
    answer: 1,
    hint: 'Bandingkan jarak tempuh darah dari bilik kanan (ke paru-paru) vs bilik kiri (dari kepala hingga ujung kaki).',
    explanation: 'Bilik kiri memompa darah kaya O₂ melewati aorta ke seluruh tubuh (jarak jauh, resistansi besar → butuh tekanan kontraksi tinggi). Bilik kanan hanya memompa ke paru-paru yang sangat dekat dengan tekanan lebih rendah agar kapiler alveolus tidak rusak.',
    examinerTip: 'Di diagram jantung buku teks, sisi KIRI jantung selalu digambar di sebelah KANAN pengamat!'
  },
  {
    id: 'q17-ch1',
    unitId: 'bio-human',
    unitLabel: 'Bab 13 · Sistem Organ (Biologi)',
    tier: 'challenge',
    syllabusRef: '8Bs · Enzymes',
    marks: '3 marks',
    question: 'Enzim pepsin di lambung bekerja optimal pada pH 2 dan suhu 37 °C. Apa yang terjadi pada laju pencernaan protein oleh pepsin jika larutan dipanaskan hingga 75 °C, dan mengapa?',
    options: [
      'Laju reaksi naik 2 kali lipat karena energi kinetik partikel makin besar.',
      'Laju reaksi turun hingga nol karena enzim mengalami denaturasi — bentuk sisi aktifnya berubah permanen sehingga substrat tak lagi cocok.',
      'Enzim mati seperti bakteri karena tidak mendapat oksigen.',
      'Pepsin berubah menjadi amilase saat suhu tinggi.'
    ],
    answer: 1,
    hint: 'Enzim adalah molekul protein (bukan makhluk hidup!). Apa istilah rusaknya bentuk 3D sisi aktif enzim akibat panas ekstrem?',
    explanation: 'Pada 75 °C, ikatan penyusun struktur 3D protein enzim putus sehingga bentuk sisi aktif (active site) berubah permanen (DENATURASI). Substrat protein tidak lagi cocok (lock-and-key gagal) dan reaksi berhenti.',
    examinerTip: 'Jebakan Cambridge: JANGAN pernah menulis “enzim mati (dies)” — tulis “enzim terdenaturasi (denatured)”!'
  },
  {
    id: 'q17-osn1',
    unitId: 'bio-human',
    unitLabel: 'Bab 13 · Sistem Organ (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN Bio · Ekskresi',
    marks: '4 marks (OSN)',
    question: 'Urine seorang pasien setelah diuji dengan reagen Benedict dan dipanaskan berubah warna menjadi merah bata. Kerusakan proses paling mungkin terjadi pada bagian nefron ginjal manakah?',
    context: 'Pada ginjal sehat, 100% glukosa di filtrat glomerulus diserap kembali ke darah.',
    options: [
      'Filtrasi di glomerulus gagal menyaring sel darah merah',
      'Reabsorpsi selektif glukosa di tubulus kontortus proksimal (TKP) terganggu',
      'Augmentasi urea di duktus kolektivus berhenti total',
      'Kandung kemih memproduksi glukosa berlebih'
    ],
    answer: 1,
    hint: 'Uji Benedict merah bata menandakan keberadaan GLUKOSA dalam urine (glukosuria). Di bagian nefron manakah glukosa seharusnya diserap kembali?',
    explanation: 'Reaksi Benedict merah bata menunjukkan adanya glukosa dalam urine. Secara normal glukosa lolos filtrasi di glomerulus lalu diserap kembali 100% secara reabsorpsi di Tubulus Kontortus Proksimal (TKP). Kehadiran glukosa di urine menandakan gangguan TKP atau kadar gula darah melampaui ambang batas (diabetes melitus).',
    examinerTip: 'Ingat 3 tahap nefron: Glomerulus = Filtrasi; TKP = Reabsorpsi (glukosa/asam amino); TKD = Augmentasi!'
  },

  /* ===================== BAB 14: BIOLOGI — SISTEM GERAK, SARAF & REPRODUKSI ===================== */
  {
    id: 'q23-c1',
    unitId: 'bio-nervous',
    unitLabel: 'Bab 14 · Gerak, Saraf & Reproduksi (Biologi)',
    tier: 'core',
    syllabusRef: '7Bs.06 · 8Bs.04',
    marks: '1 mark',
    question: 'Ketika kamu menekuk lengan bawah ke atas (gerak fleksi siku), bagaimanakah kerja pasangan otot antagonis bisep dan trisep?',
    options: [
      'Otot bisep berkontraksi (memendek) dan otot trisep relaksasi (memanjang)',
      'Otot bisep relaksasi dan otot trisep berkontraksi',
      'Kedua otot bisep dan trisep mendorong tulang lengan ke atas bersama-sama',
      'Kedua otot sama-sama relaksasi total'
    ],
    answer: 0,
    hint: 'Otot hanya mampu menarik (berkontraksi), tidak pernah mendorong. Otot di sisi depan lengan ataslah yang menarik lengan bawah naik!',
    explanation: 'Saat fleksi (menekuk siku), otot bisep di depan lengan atas berkontraksi menarik tulang pengumpil naik sementara otot trisep di belakang berelaksasi memanjang. Saat meluruskan siku (ekstensi), terjadi kebalikannya.',
    examinerTip: 'Di ujian Cambridge, selalu sebutkan KEDUA otot pasangan antagonis: satu berkontraksi, satu relaksasi!'
  },
  {
    id: 'q23-c2',
    unitId: 'bio-nervous',
    unitLabel: 'Bab 14 · Gerak, Saraf & Reproduksi (Biologi)',
    tier: 'core',
    syllabusRef: '8Bs · Joints',
    marks: '1 mark',
    question: 'Sendi yang memungkinkan gerakan satu arah seperti membuka–menutup pintu (ditemukan pada siku dan lutut) disebut...',
    options: [
      'Sendi peluru (Ball-and-socket joint)',
      'Sendi engsel (Hinge joint)',
      'Sendi putar (Pivot joint)',
      'Sendi mati (Fixed joint)'
    ],
    answer: 1,
    hint: 'Bandingkan gerakan siku/lutut (1 bidang arah) dengan sendi bahu/pinggul (memutar ke segala arah).',
    explanation: 'Siku dan lutut menggunakan sendi engsel (hinge joint) yang hanya bergerak menekuk–melurus dalam satu bidang, sedangkan bahu dan pinggul memakai sendi peluru (ball-and-socket).',
    examinerTip: 'Kenali 3 sendi gerak utama: Engsel (siku/lutut), Peluru (bahu/pinggul), Putar (tulang leher/atlas).'
  },
  {
    id: 'q23-e1',
    unitId: 'bio-nervous',
    unitLabel: 'Bab 14 · Gerak, Saraf & Reproduksi (Biologi)',
    tier: 'extended',
    syllabusRef: '9Bs · Reflex Arc',
    marks: '2 marks',
    question: 'Urutan lintasan impuls listrik yang BENAR pada lengkung refleks (reflex arc) ketika jari tidak sengaja menyentuh panci panas adalah...',
    options: [
      'Reseptor → Neuron Motorik → Otak → Neuron Sensorik → Efektor',
      'Reseptor → Neuron Sensorik → Interneuron (Sumsum Tulang Belakang) → Neuron Motorik → Efektor',
      'Efektor → Neuron Sensorik → Sumsum Tulang Belakang → Reseptor',
      'Reseptor → Kelenjar Endokrin → Pembuluh Darah → Otot'
    ],
    answer: 1,
    hint: 'Sinyal dari reseptor kulit dibawa masuk oleh neuron SENSORIK, dipotong jalur di sumsum tulang belakang, lalu keluar lewat neuron MOTORIK ke otot.',
    explanation: 'Lengkung refleks spinal mengikuti urutan: Rangsang → Reseptor (kulit) → Neuron Sensorik → Interneuron di Sumsum Tulang Belakang → Neuron Motorik → Efektor (otot lengan menarik tangan).',
    examinerTip: 'Ingat singkatan cepat: R – S – I – M – E (Reseptor, Sensorik, Interneuron/Relay, Motorik, Efektor)!'
  },
  {
    id: 'q23-ch1',
    unitId: 'bio-nervous',
    unitLabel: 'Bab 14 · Gerak, Saraf & Reproduksi (Biologi)',
    tier: 'challenge',
    syllabusRef: '9Bp · Human Reproduction',
    marks: '3 marks',
    question: 'Di manakah proses fertilisasi (peleburan inti sperma haploid n = 23 dan ovum n = 23 menjadi zigot diploid 2n = 46) lazimnya terjadi, dan apakah fungsi utama plasenta bagi janin?',
    options: [
      'Di rahim (uterus); plasenta mencampurkan langsung darah ibu dan darah janin',
      'Di tuba falopi (oviduk); plasenta menukar O₂, glukosa, dan sisa CO₂/urea secara difusi tanpa mencampur darah ibu dan janin',
      'Di ovarium; plasenta hanya menghasilkan sperma',
      'Di serviks; plasenta memompa udara langsung ke paru-paru janin'
    ],
    answer: 1,
    hint: 'Sel telur yang dilepas saat ovulasi bertemu sperma di saluran telur sebelum zigot menempel (implantasi) di dinding rahim.',
    explanation: 'Fertilisasi normal berlangsung di tuba falopi (oviduk), lalu embrio berimplantasi di endometrium rahim. Plasenta menukar oksigen, nutrien, dan zat sisa secara difusi melintasi membran tipis tanpa mencampur langsung aliran darah ibu dan janin (mencegah perbedaan golongan darah & tekanan tinggi merusak janin).',
    examinerTip: 'Jebakan klasik: darah ibu dan janin TIDAK PERNAH bercampur langsung di plasenta!'
  },
  {
    id: 'q23-osn1',
    unitId: 'bio-nervous',
    unitLabel: 'Bab 14 · Gerak, Saraf & Reproduksi (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN Bio · Koordinasi & Endokrin',
    marks: '4 marks (OSN)',
    question: 'Jika panjang lintasan saraf refleks dari reseptor jari → sumsum tulang belakang → otot bisep adalah 1,6 m dengan laju konduksi akson bermielin 80 m/s dan tunda sinapsis total 0,015 s, berapakah waktu tanggap refleks totalnya? Bandingkan mengapa sinyal saraf lebih unggul daripada hormon adrenalin untuk menarik tangan dari api!',
    context: 't_total = (d / v_impuls) + t_sinapsis',
    options: [
      '0,035 s; impuls saraf listrik jauh lebih cepat & terarah lokal ke otot lengan dibanding hormon yang lambat melalui aliran darah',
      '0,200 s; hormon selalu lebih cepat daripada impuls listrik saraf',
      '0,020 s; sinapsis tidak menimbulkan penundaan waktu sama sekali',
      '0,500 s; refleks harus menunggu hormon insulin dari pankreas'
    ],
    answer: 0,
    hint: 'Hitung dulu t_konduksi = 1,6 / 80 s lalu tambahkan t_sinapsis = 0,015 s!',
    explanation: 't_konduksi = 1,6 / 80 = 0,020 s; t_total = 0,020 + 0,015 = 0,035 s (35 milidetik!). Sistem saraf menyalurkan impuls listrik super cepat ke otot spesifik, sedangkan hormon bergerak lewat darah lebih lambat dengan efek jangka panjang & menyeluruh.',
    examinerTip: 'Bandingkan 3 ciri Saraf vs Hormon: Kecepatan (Cepat vs Lambat), Media (Impuls listrik/neuron vs Zat kimia/darah), Durasi efek (Singkat vs Tahan lama)!'
  },

  /* ===================== BAB 15: BIOLOGI — GENETIKA MENDEL & EKOSISTEM ===================== */
  {
    id: 'q18-c1',
    unitId: 'bio-genetics',
    unitLabel: 'Bab 15 · Genetika & Ekosistem (Biologi)',
    tier: 'core',
    syllabusRef: '9Bs.01',
    marks: '1 mark',
    question: 'Pada kacang kapri, alel biji bulat (B) dominan penuh terhadap alel biji keriput (b). Jika tanaman bergenotipe heterozigot (Bb) diamati, bagaimana fenotipe bijinya?',
    options: [
      'Biji keriput sepenuhnya',
      'Biji bulat karena alel dominan B menutupi ekspresi alel resesif b',
      'Setengah bulat dan setengah keriput pada satu biji',
      'Tidak menghasilkan biji sama sekali'
    ],
    answer: 1,
    hint: 'Alel dominan (huruf kapital) selalu muncul pada fenotipe baik dalam kondisi homozigot (BB) maupun heterozigot (Bb).',
    explanation: 'Genotipe heterozigot Bb membawa satu alel dominan B dan satu resesif b. Pada dominansi penuh, fenotipe yang tampak adalah biji BULAT.',
    examinerTip: 'Bedakan Genotipe (kode alel: BB, Bb, bb) dengan Fenotipe (sifat yang tampak: bulat, keriput).'
  },
  {
    id: 'q18-e1',
    unitId: 'bio-genetics',
    unitLabel: 'Bab 15 · Genetika & Ekosistem (Biologi)',
    tier: 'extended',
    syllabusRef: '9Bs.02',
    marks: '2 marks',
    question: 'Dua tanaman kacang kapri heterozigot berbunga ungu (Uu × Uu, dengan U = ungu dominan, u = putih resesif) disilangkan. Berapakah peluang keturunan yang memiliki bunga PUTIH (uu)?',
    context: 'Persilangan monohibrid: Uu × Uu → buat Punnett Square 2×2.',
    options: ['0%', '25% (1 dari 4)', '50% (2 dari 4)', '75% (3 dari 4)'],
    answer: 1,
    hint: 'Hasil Punnett Square Uu × Uu adalah UU, Uu, Uu, uu.',
    explanation: 'Dari 4 kombinasi sama mungkin (1 UU : 2 Uu : 1 uu), hanya 1 kombinasi (uu) yang berfenotipe putih → peluang = 1/4 = 25% (rasio fenotipe ungu : putih = 3 : 1).',
    examinerTip: 'Hafalkan rasio klasik monohibrid heterozigot: Genotipe 1 : 2 : 1, Fenotipe 3 : 1!'
  },
  {
    id: 'q18-ch1',
    unitId: 'bio-genetics',
    unitLabel: 'Bab 15 · Genetika & Ekosistem (Biologi)',
    tier: 'challenge',
    syllabusRef: '9Be.01 · Piramida Energi',
    marks: '3 marks',
    question: 'Di ekosistem padang rumput, produsen (rumput) menangkap 25.000 kJ energi cahaya per m² per tahun. Dengan aturan efisiensi trofik 10%, berapakah energi yang tersedia bagi konsumen tersier (elang) pada rantai makanan: Rumput → Belalang → Katak → Elang?',
    context: 'Tingkat 1: Rumput (25.000 kJ) → Tingkat 2: Belalang → Tingkat 3: Katak → Tingkat 4: Elang',
    options: ['2.500 kJ', '250 kJ', '25 kJ', '2,5 kJ'],
    answer: 2,
    hint: 'Setiap berpindah 1 tingkat trofik ke atas, hanya 10% (× 0,1) energi yang diteruskan; 90% hilang sebagai panas respirasi dan sisa tak tercerna.',
    explanation: 'Rumput = 25.000 kJ → Belalang (10%) = 2.500 kJ → Katak (10%) = 250 kJ → Elang (10%) = 25 kJ!',
    examinerTip: 'Inilah alasan rantai makanan jarang melebihi 4–5 tingkat trofik: energi tersisa terlalu sedikit untuk menopang populasi puncak!'
  },
  {
    id: 'q18-osn1',
    unitId: 'bio-genetics',
    unitLabel: 'Bab 15 · Genetika & Ekosistem (Biologi)',
    tier: 'osn',
    syllabusRef: 'OSN-K 2025 #1 & #5',
    marks: '4 marks (OSN)',
    question: 'Pada percobaan terkenal Stanley Miller & Harold Urey (1953) yang menyimulasikan atmosfer Bumi purba dengan campuran gas CH₄, NH₃, H₂, dan uap air yang diberi loncatan listrik bertegangan tinggi, senyawa organik penting apakah yang berhasil terbentuk?',
    options: [
      'Sel bakteri hidup utuh yang langsung membelah diri',
      'Asam amino (monomer penyusun protein) secara abiotik',
      'Gas oksigen bebas (O₂) dalam konsentrasi tinggi',
      'Klorofil dan selulosa tumbuhan'
    ],
    answer: 1,
    hint: 'Percobaan Urey–Miller menguji hipotesis evolusi kimia Oparin–Haldane: dari molekul anorganik sederhana menjadi blok pembangun kehidupan.',
    explanation: 'Loncatan listrik (simulasi petir purba) pada campuran gas reduktif CH₄, NH₃, H₂, dan H₂O berhasil mensintesis asam amino secara abiotik, membuktikan molekul organik dasar kehidupan dapat terbentuk dari zat anorganik (Ref. OSN-K IPA 2025 #1).',
    examinerTip: 'Atmosfer purba pada percobaan Urey–Miller TIDAK mengandung oksigen bebas (O₂)!'
  },

  /* ===================== BAB 16: KIMIA — MATERI, CAMPURAN & PEMISAHAN ===================== */
  {
    id: 'q19-c1',
    unitId: 'chem-matter',
    unitLabel: 'Bab 16 · Materi & Pemisahan (Kimia)',
    tier: 'core',
    syllabusRef: '7Cm.01',
    marks: '1 mark',
    question: 'Manakah pengelompokan zat berikut yang secara berurutan merupakan UNSUR, SENYAWA, dan CAMPURAN?',
    options: [
      'Air (H₂O) — Oksigen (O₂) — Garam dapur (NaCl)',
      'Besi (Fe) — Karbon dioksida (CO₂) — Udara',
      'Udara — Besi (Fe) — Air laut',
      'Gula (C₁₂H₂₂O₁₁) — Emas (Au) — Karbon dioksida (CO₂)'
    ],
    answer: 1,
    hint: 'Unsur = 1 jenis atom; Senyawa = ≥2 unsur terikat kimia dengan rasio tetap; Campuran = gabungan fisik tanpa ikatan kimia.',
    explanation: 'Besi (Fe) adalah unsur (1 jenis atom), CO₂ adalah senyawa (karbon + oksigen terikat kimia), dan udara adalah campuran berbagai gas (N₂, O₂, Ar, CO₂).',
    examinerTip: 'Udara dan air laut adalah CAMPURAN, bukan senyawa — komposisinya dapat berubah dan bisa dipisahkan secara fisik!'
  },
  {
    id: 'q19-e1',
    unitId: 'chem-matter',
    unitLabel: 'Bab 16 · Materi & Pemisahan (Kimia)',
    tier: 'extended',
    syllabusRef: '8Cm · Separation',
    marks: '2 marks',
    question: 'Metode pemisahan campuran apakah yang paling tepat digunakan untuk memperoleh AIR MURNI (air tawar) dari larutan air laut, sekaligus memisahkan campuran etanol (titik didih 78 °C) dan air (100 °C)?',
    options: [
      'Filtrasi (penyaringan dengan kertas saring)',
      'Destilasi (penyulingan sederhana & bertingkat)',
      'Dekantasi sederhana',
      'Pemisahan magnetik'
    ],
    answer: 1,
    hint: 'Metode yang memanfaatkan perbedaan titik didih diikuti kondensasi uap kembali menjadi cairan.',
    explanation: 'Destilasi sederhana memisahkan pelarut (air murni) dari garam terlarut; destilasi bertingkat (fractional distillation) memisahkan dua cairan bercampur dengan titik didih berbeda seperti etanol (78 °C) dan air (100 °C).',
    examinerTip: 'Jika hanya ingin mengambil GARAM-nya saja, gunakan evaporasi/kristalisasi; jika ingin mengambil AIR-nya, wajib destilasi!'
  },
  {
    id: 'q19-ch1',
    unitId: 'chem-matter',
    unitLabel: 'Bab 16 · Materi & Pemisahan (Kimia)',
    tier: 'challenge',
    syllabusRef: '8Cm · Chromatography',
    marks: '3 marks',
    question: 'Pada percobaan kromatografi kertas tinta spidol, garis batas pelarut (solvent front) naik sejauh 8,0 cm dari garis start pensil, sementara noda pigmen biru berhenti pada ketinggian 6,0 cm. Berapakah nilai R_f pigmen biru, dan mengapa garis start harus digambar dengan PENSIL?',
    context: 'R_f = jarak tempuh noda / jarak tempuh pelarut',
    options: [
      'R_f = 1,33; pensil mempercepat naiknya pelarut',
      'R_f = 0,75; grafit pensil tidak larut dalam pelarut sehingga tidak ikut merambat mengotori kromatogram',
      'R_f = 0,25; tinta pulpen tidak terlihat di kertas saring',
      'R_f = 0,75; grafit pensil bereaksi kimia dengan tinta biru'
    ],
    answer: 1,
    hint: 'Nilai R_f selalu antara 0 dan 1 (jarak noda ÷ jarak pelarut). Apa yang terjadi jika garis start digambar dengan tinta pulpen?',
    explanation: 'R_f = 6,0 cm / 8,0 cm = 0,75 (tanpa satuan). Garis start wajib digambar dengan pensil karena grafit bersifat tidak larut (insoluble) dalam pelarut sehingga tidak ikut terbawa naik merusak hasil kromatografi.',
    examinerTip: 'Pertanyaan “mengapa garis start kromatografi memakai pensil?” muncul hampir setiap tahun di ujian Cambridge!'
  },
  {
    id: 'q19-osn1',
    unitId: 'chem-matter',
    unitLabel: 'Bab 16 · Materi & Pemisahan (Kimia)',
    tier: 'osn',
    syllabusRef: 'OSN IPA · Perubahan Wujud',
    marks: '4 marks (OSN)',
    question: 'Es murni dipanaskan terus-menerus pada tekanan 1 atm sambil suhunya dicatat tiap menit. Pada menit ke-3 hingga ke-7 suhu tetap konstan di 0 °C meskipun pembakar terus menyala. Penjelasan tingkat partikel yang benar adalah...',
    options: [
      'Pembakar Bunsen berhenti menyalurkan energi kalor selama menit ke-3 hingga ke-7.',
      'Energi kalor yang masuk digunakan seluruhnya untuk memutus gaya tarik antar-partikel padat menjadi cair (kalor laten), bukan menaikkan energi kinetik rata-rata partikel.',
      'Partikel es berhenti bergetar saat mencair.',
      'Suhu tidak naik karena kalor berubah menjadi massa tambahan air.'
    ],
    answer: 1,
    hint: 'Suhu mengukur energi kinetik rata-rata partikel; peleburan mengubah energi potensial ikatan antar-partikel.',
    explanation: 'Selama perubahan wujud pada 0 °C, seluruh energi kalor yang diserap dipakai untuk melemahkan gaya tarik antar-molekul es agar berubah menjadi cairan (energi potensial naik, energi kinetik rata-rata tetap → suhu konstan!).',
    examinerTip: 'Zat murni selalu memiliki titik leleh dan titik didih TAJAM (kurva datar sempurna); campuran meleleh pada rentang suhu lebar!'
  },

  /* ===================== BAB 17: KIMIA — ATOM, TABEL PERIODIK & IKATAN ===================== */
  {
    id: 'q20-c1',
    unitId: 'chem-atoms',
    unitLabel: 'Bab 17 · Struktur Atom (Kimia)',
    tier: 'core',
    syllabusRef: '8Cm.01',
    marks: '1 mark',
    question: 'Atom natrium memiliki notasi ²³₁₁Na (nomor atom Z = 11, nomor massa A = 23). Berapakah jumlah proton, neutron, dan elektron dalam satu atom natrium netral?',
    options: [
      '11 proton, 23 neutron, 11 elektron',
      '11 proton, 12 neutron, 11 elektron',
      '12 proton, 11 neutron, 12 elektron',
      '23 proton, 11 neutron, 11 elektron'
    ],
    answer: 1,
    hint: 'Proton = Z; Elektron atom netral = Z; Neutron = A − Z.',
    explanation: 'Z = 11 berarti 11 proton dan 11 elektron (atom netral). Jumlah neutron = A − Z = 23 − 11 = 12 neutron.',
    examinerTip: 'Nomor massa A (angka atas) adalah jumlah PROTON + NEUTRON di dalam inti atom (nukleon).'
  },
  {
    id: 'q20-e1',
    unitId: 'chem-atoms',
    unitLabel: 'Bab 17 · Struktur Atom (Kimia)',
    tier: 'extended',
    syllabusRef: '9Cm.01',
    marks: '2 marks',
    question: 'Suatu unsur X memiliki nomor atom 17 (konfigurasi elektron 2 . 8 . 7). Letak unsur X pada Tabel Periodik dan jenis ion yang cenderung dibentuknya adalah...',
    context: 'Jumlah kulit terisi = Periode  |  Elektron valensi (kulit terluar) = Golongan',
    options: [
      'Periode 3, Golongan VII (17 / Halogen); menangkap 1 elektron membentuk ion X⁻',
      'Periode 2, Golongan VII; melepas 7 elektron membentuk ion X⁷⁺',
      'Periode 3, Golongan I (Logam Alkali); melepas 1 elektron membentuk X⁺',
      'Periode 7, Golongan III; tidak reaktif seperti gas mulia'
    ],
    answer: 0,
    hint: 'Hitung jumlah kulit (2, 8, 7 → 3 kulit) dan berapa elektron yang dibutuhkan agar kulit terluarnya stabil penuh (oktet = 8).',
    explanation: 'Konfigurasi 2.8.7 punya 3 kulit (Periode 3) dan 7 elektron valensi (Golongan 17 / Halogen, yaitu Klorin Cl). Agar mencapai oktet (2.8.8), ia menangkap 1 elektron membentuk anion Cl⁻.',
    examinerTip: 'Logam (valensi 1–3) cenderung MELEPAS elektron (+); Nonlogam (valensi 5–7) cenderung MENANGKAP elektron (−).'
  },
  {
    id: 'q20-ch1',
    unitId: 'chem-atoms',
    unitLabel: 'Bab 17 · Struktur Atom (Kimia)',
    tier: 'challenge',
    syllabusRef: '9Cm.03',
    marks: '3 marks',
    question: 'Mengapa kristal garam dapur padat (NaCl, senyawa ionik) memiliki titik leleh sangat tinggi (801 °C) dan hanya menghantarkan listrik ketika DILARUTKAN dalam air atau DILELEHKAN, tidak saat berwujud padat?',
    options: [
      'Karena NaCl terbuat dari molekul kovalen kecil yang mudah menguap.',
      'Karena ion Na⁺ dan Cl⁻ terikat gaya elektrostatis kuat di kisi kristal (tidak bebas bergerak saat padat), namun bergerak bebas membawa muatan saat leleh atau larut.',
      'Karena air menghasilkan elektron bebas baru pada garam.',
      'Karena natrium berubah menjadi logam murni saat terkena air.'
    ],
    answer: 1,
    hint: 'Syarat arus listrik adalah partikel bermuatan (ion atau elektron) yang BEBAS BERGERAK!',
    explanation: 'Gaya tarik elektrostatis antar ion berlawanan (Na⁺ dan Cl⁻) dalam kisi ionik raksasa membutuhkan energi besar untuk diputus (titik leleh tinggi). Saat padat, ion terkunci di tempatnya; saat leleh/larut, ion bebas bergerak menghantarkan arus listrik.',
    examinerTip: 'Bandingkan dengan senyawa kovalen sederhana (seperti H₂O, CO₂, CH₄): gaya antar-molekul lemah → titik didih rendah & isolator listrik!'
  },
  {
    id: 'q20-osn1',
    unitId: 'chem-atoms',
    unitLabel: 'Bab 17 · Struktur Atom (Kimia)',
    tier: 'osn',
    syllabusRef: 'OSN Kimia · Atom & Ion',
    marks: '4 marks (OSN)',
    question: 'Perhatikan empat spesi berikut: ¹⁶₈O²⁻, ²⁰₁₀Ne, ²³₁₁Na⁺, dan ²⁷₁₃Al³⁺. Kesamaan fundamental apakah yang dimiliki oleh KEEMPAT spesi tersebut?',
    context: 'Muatan negatif (−) berarti menangkap elektron; muatan positif (+) berarti melepas elektron.',
    options: [
      'Keempatnya memiliki jumlah proton yang sama persis',
      'Keempatnya memiliki jumlah neutron yang sama',
      'Keempatnya memiliki konfigurasi elektron identik (10 elektron: 2 . 8) atau bersifat isoelektronik',
      'Keempatnya termasuk isotop dari unsur yang sama'
    ],
    answer: 2,
    hint: 'Hitung jumlah elektron tiap spesi: O²⁻ = 8 + 2; Ne = 10; Na⁺ = 11 − 1; Al³⁺ = 13 − 3!',
    explanation: 'O²⁻ (8+2=10 e⁻), Ne (10 e⁻), Na⁺ (11−1=10 e⁻), dan Al³⁺ (13−3=10 e⁻) semuanya tepat memiliki 10 elektron dengan konfigurasi kulit stabil gas mulia Neon (2.8) — disebut spesi ISOELEKTRONIK!',
    examinerTip: 'Isotop = proton sama, neutron beda; Isobar = nomor massa sama; Isoelektronik = jumlah elektron sama!'
  },

  /* ===================== BAB 18: KIMIA — ASAM, BASA & SKALA pH ===================== */
  {
    id: 'q21-c1',
    unitId: 'chem-acids',
    unitLabel: 'Bab 18 · Asam, Basa & pH (Kimia)',
    tier: 'core',
    syllabusRef: '7Cc.02',
    marks: '1 mark',
    question: 'Sebuah larutan pembersih kaca diuji dengan Indikator Universal menghasilkan warna ungu tua (pH 12) dan mengubah kertas lakmus merah menjadi biru. Larutan tersebut bersifat...',
    options: [
      'Asam kuat (Strong acid)',
      'Netral (Neutral)',
      'Basa / Alkali kuat (Strong alkali)',
      'Asam lemah (Weak acid)'
    ],
    answer: 2,
    hint: 'Ingat skala pH: < 7 Asam (merah-kuning), 7 Netral (hijau), > 7 Basa/Alkali (biru-ungu).',
    explanation: 'Nilai pH 12 (jauh di atas 7), warna indikator universal ungu, dan lakmus merah → biru menandakan sifat basa/alkali kuat.',
    examinerTip: 'Jembatan keledai lakmus: Asam → MerAh; Basa → Biru (A-M, B-B).'
  },
  {
    id: 'q21-e1',
    unitId: 'chem-acids',
    unitLabel: 'Bab 18 · Asam, Basa & pH (Kimia)',
    tier: 'extended',
    syllabusRef: '8Cc · Neutralisation',
    marks: '2 marks',
    question: 'Ketika larutan asam sulfat (H₂SO₄) dinetralkan dengan basa magnesium oksida (MgO), garam dan hasil samping apakah yang terbentuk?',
    context: 'Asam + Basa → Garam + Air',
    options: [
      'Magnesium klorida (MgCl₂) + Air',
      'Magnesium sulfat (MgSO₄) + Air (H₂O)',
      'Magnesium nitrat + Gas hidrogen',
      'Natrium sulfat + Karbon dioksida'
    ],
    answer: 1,
    hint: 'Asam klorida → garam klorida; Asam sulfat → garam sulfat; Asam nitrat → garam nitrat!',
    explanation: 'H₂SO₄ + MgO → MgSO₄ (magnesium sulfat) + H₂O (air). Nama depan garam berasal dari logam pada basa (magnesium) dan nama belakang dari asamnya (sulfat).',
    examinerTip: 'Kuasai aturan penamaan garam Cambridge: HCl → Chloride, H₂SO₄ → Sulfate, HNO₃ → Nitrate!'
  },
  {
    id: 'q21-ch1',
    unitId: 'chem-acids',
    unitLabel: 'Bab 18 · Asam, Basa & pH (Kimia)',
    tier: 'challenge',
    syllabusRef: '9Cc · Gas Tests',
    marks: '3 marks',
    question: 'Siswa mereaksikan dua tabung berbeda dengan HCl encer. Tabung A (berisi pita magnesium) menghasilkan gas yang menimbulkan bunyi letupan kecil (“pop”) saat didekati lidi menyala. Tabung B (berisi bubuk kapur CaCO₃) menghasilkan gas yang mengeruhkan air kapur (limewater). Gas di Tabung A dan B secara berturut-turut adalah...',
    options: [
      'Tabung A: Oksigen (O₂) | Tabung B: Hidrogen (H₂)',
      'Tabung A: Hidrogen (H₂) | Tabung B: Karbon dioksida (CO₂)',
      'Tabung A: Karbon dioksida (CO₂) | Tabung B: Oksigen (O₂)',
      'Tabung A: Nitrogen (N₂) | Tabung B: Klorin (Cl₂)'
    ],
    answer: 1,
    hint: 'Asam + Logam → Garam + H₂; Asam + Karbonat → Garam + Air + CO₂.',
    explanation: 'Logam Mg + HCl menghasilkan gas Hidrogen (H₂) yang teridentifikasi lewat “squeaky pop test”. Karbonat CaCO₃ + HCl melepaskan gas Karbon dioksida (CO₂) yang membuat air kapur Ca(OH)₂ menjadi keruh putih (endapan CaCO₃).',
    examinerTip: 'Tiga uji gas klasik Cambridge: H₂ = lidi menyala bunyi pop; O₂ = bara api menyala kembali; CO₂ = mengeruhkan air kapur!'
  },
  {
    id: 'q21-osn1',
    unitId: 'chem-acids',
    unitLabel: 'Bab 18 · Asam, Basa & pH (Kimia)',
    tier: 'osn',
    syllabusRef: 'OSN Kimia · pH & Netralisasi',
    marks: '4 marks (OSN)',
    question: 'Skala pH bersifat logaritmik berbasis 10. Jika Larutan P memiliki pH = 2 dan Larutan Q memiliki pH = 5, bagaimanakah perbandingan konsentrasi ion hidrogen [H⁺] di Larutan P dibandingkan dengan Larutan Q?',
    context: 'Setiap penurunan 1 satuan pH berarti konsentrasi ion [H⁺] meningkat 10 kali lipat.',
    options: [
      '3 kali lebih pekat',
      '30 kali lebih pekat',
      '100 kali lebih pekat',
      '1.000 kali lebih pekat (10³×)'
    ],
    answer: 3,
    hint: 'Selisih pH = 5 − 2 = 3 satuan → kalikan faktor 10 sebanyak 3 kali (10³)!',
    explanation: 'Karena pH = −log₁₀[H⁺], perbedaan ΔpH = 3 berarti konsentrasi [H⁺] di Larutan P (pH 2) adalah 10³ = 1.000 kali lebih tinggi daripada Larutan Q (pH 5)!',
    examinerTip: 'Bukan 3×, melainkan 10³ = 1.000×! Ini adalah jebakan logaritmik paling klasik di soal OSN & IGCSE!'
  },

  /* ===================== BAB 19: KIMIA — DERET REAKTIVITAS LOGAM & KOROSI ===================== */
  {
    id: 'q24-c1',
    unitId: 'chem-reactivity',
    unitLabel: 'Bab 19 · Deret Reaktivitas Logam (Kimia)',
    tier: 'core',
    syllabusRef: '9Cc.01',
    marks: '1 mark',
    question: 'Manakah urutan logam berikut yang tersusun benar dari yang PALING REAKTIF menuju yang PALING KURANG REAKTIF dalam Deret Reaktivitas?',
    options: [
      'Emas (Au) > Tembaga (Cu) > Besi (Fe) > Magnesium (Mg)',
      'Kalium (K) > Magnesium (Mg) > Seng (Zn) > Besi (Fe) > Tembaga (Cu)',
      'Tembaga (Cu) > Seng (Zn) > Kalium (K) > Emas (Au)',
      'Besi (Fe) > Kalium (K) > Tembaga (Cu) > Magnesium (Mg)'
    ],
    answer: 1,
    hint: 'Logam alkali seperti Kalium (K) bereaksi dahsyat dengan air dingin, sedangkan Tembaga (Cu) dan Emas (Au) berada di dasar deret.',
    explanation: 'Urutan baku Deret Reaktivitas Cambridge: K > Na > Ca > Mg > Al > [C] > Zn > Fe > [H] > Cu > Ag > Au.',
    examinerTip: 'Hafalkan posisi dua nonlogam pembanding kunci: Karbon [C] di antara Al dan Zn, serta Hidrogen [H] di antara Fe dan Cu!'
  },
  {
    id: 'q24-c2',
    unitId: 'chem-reactivity',
    unitLabel: 'Bab 19 · Deret Reaktivitas Logam (Kimia)',
    tier: 'core',
    syllabusRef: '8Cc.03 · Rusting',
    marks: '1 mark',
    question: 'Dua syarat zat yang MUTLAK harus hadir secara bersamaan agar paku besi (Fe) dapat berkarat adalah...',
    options: [
      'Air saja (meski tanpa oksigen)',
      'Gas oksigen saja (di ruangan kering total)',
      'Air (H₂O) DAN Oksigen (O₂) secara bersamaan',
      'Gas nitrogen dan karbon dioksida'
    ],
    answer: 2,
    hint: 'Mengapa paku besi dalam air mendidih yang ditutup lapisan minyak (tanpa O₂ terlarut) TIDAK berkarat?',
    explanation: 'Karat besi adalah oksida besi(III) terhidrasi (Fe₂O₃·xH₂O), sehingga reaksi korosi hanya berlangsung bila AIR dan OKSIGEN hadir bersamaan (garam NaCl mempercepatnya!).',
    examinerTip: 'Dalam percobaan 3 tabung karat Cambridge: Tabung Kering (CaCl₂) = tak berkarat; Air Mendidih + Minyak = tak berkarat; Air + Udara = BERKARAT!'
  },
  {
    id: 'q24-e1',
    unitId: 'chem-reactivity',
    unitLabel: 'Bab 19 · Deret Reaktivitas Logam (Kimia)',
    tier: 'extended',
    syllabusRef: '9Cc.02 · Displacement',
    marks: '2 marks',
    question: 'Sepotong paku besi bersih (Fe) dicelupkan ke dalam larutan tembaga(II) sulfat biru (CuSO₄). Perubahan apa yang teramati dan mengapa?',
    context: 'Deret Reaktivitas: Mg > Zn > Fe > Cu > Ag',
    options: [
      'Tidak terjadi perubahan apa pun karena tembaga lebih reaktif dari besi.',
      'Larutan biru memudar menjadi hijau pucat (FeSO₄) dan paku besi terlapisi endapan Tembaga (Cu) berwarna merah bata.',
      'Larutan berubah ungu dan terbentuk gas oksigen murni.',
      'Paku besi menghilang menjadi gas karbon dioksida.'
    ],
    answer: 1,
    hint: 'Cek posisi Fe vs Cu pada deret: logam yang lebih tinggi akan mendesak ion logam di bawahnya!',
    explanation: 'Karena Besi (Fe) lebih reaktif daripada Tembaga (Cu), Fe mendesak ion Cu²⁺: Fe(s) + CuSO₄(aq) → FeSO₄(aq, hijau pucat) + Cu(s, merah bata) + kalor!',
    examinerTip: 'Sebaliknya, mencelupkan kawat Tembaga ke dalam larutan FeSO₄ tidak menimbulkan reaksi apa pun!'
  },
  {
    id: 'q24-ch1',
    unitId: 'chem-reactivity',
    unitLabel: 'Bab 19 · Deret Reaktivitas Logam (Kimia)',
    tier: 'challenge',
    syllabusRef: '9Cc.03 · Extraction',
    marks: '3 marks',
    question: 'Aluminium (Al) jauh lebih melimpah di kerak Bumi daripada Besi (Fe), namun biaya ekstraksi Aluminium dari bijih bauksit (Al₂O₃) jauh lebih mahal daripada ekstraksi Besi dari hematit (Fe₂O₃). Alasan kimia utamanya adalah...',
    options: [
      'Aluminium berada DI ATAS Karbon dalam Deret Reaktivitas sehingga oksidanya tidak dapat direduksi oleh karbon dan wajib diekstraksi memakai Elektrolisis berdaya listrik besar.',
      'Besi tidak perlu dipanaskan sama sekali untuk keluar dari bijihnya.',
      'Aluminium ditemukan murni sebagai bongkahan di dasar laut.',
      'Karbon hanya dapat bereaksi dengan logam mulia seperti Emas.'
    ],
    answer: 0,
    hint: 'Bandingkan posisi Aluminium (Al) dan Besi (Fe) terhadap posisi Karbon [C] di Deret Reaktivitas!',
    explanation: 'Besi berada di BAWAH Karbon sehingga cukup direduksi murah dengan kokas/karbon dalam tanur tinggi (2Fe₂O₃ + 3C → 4Fe + 3CO₂). Aluminium berada di ATAS Karbon sehingga ikatan Al–O terlalu kuat untuk karbon dan wajib menggunakan elektrolisis lelehan yang sangat boros listrik!',
    examinerTip: 'Aturan cepat ekstraksi Cambridge: Di atas C → Elektrolisis; Di bawah C → Reduksi Karbon; Paling bawah (Au/Pt) → Logam murni di alam!'
  },
  {
    id: 'q24-osn1',
    unitId: 'chem-reactivity',
    unitLabel: 'Bab 19 · Deret Reaktivitas Logam (Kimia)',
    tier: 'osn',
    syllabusRef: 'OSN Kimia · Galvanisasi & Proteksi',
    marks: '4 marks (OSN)',
    question: 'Atap baja bergalvanis (besi berlapis Seng/Zn) tetap terlindungi dari karat meskipun sebagian permukaannya tergores dalam hingga besi (Fe) terlihat terbuka. Mengapa hal yang SAMA TIDAK terjadi pada kaleng besi berlapis Timah (Sn, di bawah Fe) yang tergores?',
    context: 'Urutan reaktivitas: Mg > Zn > Fe > Sn > Cu',
    options: [
      'Seng (Zn) lebih reaktif daripada Besi sehingga Seng berkorban teroksidasi lebih dulu (sacrificial protection), sedangkan Timah (Sn) kurang reaktif sehingga justru Besi yang teroksidasi makin cepat!',
      'Timah langsung mencair pada suhu kamar.',
      'Seng bereaksi dengan besi membentuk emas tahan karat.',
      'Goresan pada kaleng timah menutup otomatis oleh oksigen.'
    ],
    answer: 0,
    hint: 'Bandingkan urutan Zn > Fe > Sn: logam mana yang lebih mudah melepas elektron (teroksidasi) saat keduanya bersentuhan dengan air lembap?',
    explanation: 'Karena Zn > Fe, ketika lapisan galvanis tergores, atom Seng lebih mudah melepas elektron dan terkorosi menggantikan Besi (perlindungan katodik / sacrificial protection). Sebaliknya karena Fe > Sn, goresan pada kaleng timah membuat Besi menjadi logam lebih reaktif yang berkorban berkarat jauh lebih cepat!',
    examinerTip: 'Konsep ini juga menjelaskan mengapa lambung kapal laut baja dipasangi balok Magnesium (Mg) atau Seng (Zn) sebagai anoda korban!'
  },

  /* ===================== BAB 20: KIMIA — REAKSI KIMIA & LAJU REAKSI ===================== */
  {
    id: 'q22-c1',
    unitId: 'chem-reactions',
    unitLabel: 'Bab 20 · Reaksi & Laju Reaksi (Kimia)',
    tier: 'core',
    syllabusRef: '8Cc.03',
    marks: '1 mark',
    question: 'Ketika serbuk amonium nitrat dilarutkan dalam air di gelas kimia, suhu termometer turun drastis dari 26 °C menjadi 14 °C dan dinding gelas terasa dingin. Reaksi ini tergolong...',
    options: [
      'Eksotermik, karena melepaskan kalor ke lingkungan',
      'Endotermik, karena menyerap energi kalor dari air & lingkungan sekitarnya',
      'Pembakaran sempurna',
      'Perubahan fisika tanpa perpindahan energi'
    ],
    answer: 1,
    hint: 'Mengapa termometer dan tangan kita terasa DINGIN? Karena kalor dari larutan diserap masuk ke dalam reaksi!',
    explanation: 'Reaksi ENDOTERMIK menyerap kalor dari lingkungan sekitarnya, menyebabkan suhu larutan pada termometer turun (prinsip kantong kompres dingin instan / instant cold pack).',
    examinerTip: 'EXothermic = heat EXits (suhu naik); ENdothermic = heat ENters (suhu turun)!'
  },
  {
    id: 'q22-e1',
    unitId: 'chem-reactions',
    unitLabel: 'Bab 20 · Reaksi & Laju Reaksi (Kimia)',
    tier: 'extended',
    syllabusRef: '9Cc.01',
    marks: '2 marks',
    question: 'Seorang siswa mereaksikan 5,0 g pualam (CaCO₃) dengan 50,0 g larutan HCl di dalam labu Erlenmeyer TERBUKA di atas neraca digital. Di akhir reaksi, neraca membaca 52,8 g (berkurang 2,2 g). Apakah Hukum Kekekalan Massa Lavoisier dilanggar?',
    context: 'CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g)',
    options: [
      'Ya, sebagian atom kalsium musnah menjadi energi.',
      'Tidak; massa total tetap 55,0 g karena selisih 2,2 g adalah gas CO₂ yang lepas ke udara dari labu terbuka.',
      'Ya, Hukum Lavoisier hanya berlaku untuk zat padat.',
      'Tidak; neraca digital mengalami kerusakan kalibrasi.'
    ],
    answer: 1,
    hint: 'Lihat wujud produk di sisi kanan persamaan reaksi — adakah produk berwujud GAS (g)?',
    explanation: 'Hukum Kekekalan Massa tetap berlaku 100%! Massa berkurang 2,2 g pada timbangan semata karena gas CO₂ yang terbentuk lolos keluar dari labu terbuka. Jika labu ditutup balon rapat, timbangan akan tetap tepat 55,0 g.',
    examinerTip: 'Sebaliknya, saat pita magnesium dibakar terbuka menjadi MgO, massa di timbangan NAIK karena menangkap gas O₂ dari udara!'
  },
  {
    id: 'q22-ch1',
    unitId: 'chem-reactions',
    unitLabel: 'Bab 20 · Reaksi & Laju Reaksi (Kimia)',
    tier: 'challenge',
    syllabusRef: '9Cc.04',
    marks: '3 marks',
    question: 'Berapakah koefisien stoikiometri (a, b, c) yang menyetarakan persamaan reaksi pengkaratan besi berikut:  a Fe  +  b O₂  →  c Fe₂O₃ ?',
    context: 'Jumlah atom setiap unsur di ruas kiri (reaktan) wajib tepat sama dengan di ruas kanan (produk).',
    options: [
      'a = 2, b = 3, c = 1',
      'a = 4, b = 3, c = 2',
      'a = 2, b = 2, c = 1',
      'a = 3, b = 2, c = 2'
    ],
    answer: 1,
    hint: 'Samakan jumlah atom O lebih dulu (KPK dari 2 dan 3 adalah 6), lalu hitung jumlah Fe yang dibutuhkan!',
    explanation: 'Agar O di kanan genap dan sama dengan kiri: pilih c = 2 (6 atom O) → butuh b = 3 O₂ (3×2 = 6 atom O). Di kanan kini ada 2×2 = 4 atom Fe → a = 4. Persamaan setara: 4Fe + 3O₂ → 2Fe₂O₃.',
    examinerTip: 'Aturan emas penyetaraan: HANYA ubah koefisien besar di depan rumus; JANGAN PERNAH mengubah angka indeks kecil (subscript)!'
  },
  {
    id: 'q22-osn1',
    unitId: 'chem-reactions',
    unitLabel: 'Bab 20 · Reaksi & Laju Reaksi (Kimia)',
    tier: 'osn',
    syllabusRef: 'OSN Kimia · Teori Tumbukan',
    marks: '4 marks (OSN)',
    question: 'Dua percobaan mereaksikan massa CaCO₃ yang SAMA (2,0 g) dengan larutan HCl berlebih dengan volume dan konsentrasi identik pada 25 °C. Percobaan I memakai bongkahan besar; Percobaan II memakai serbuk halus. Bagaimanakah perbandingan kurva volume gas CO₂ terhadap waktu pada keduanya?',
    options: [
      'Percobaan II memiliki kemiringan awal lebih curam (lebih cepat) DAN menghasilkan volume total CO₂ dua kali lebih banyak.',
      'Percobaan II memiliki kemiringan awal lebih curam (lebih cepat selesai), tetapi volume total CO₂ akhir SAMA PERSIS dengan Percobaan I.',
      'Percobaan I lebih cepat karena bongkahan lebih berat.',
      'Keduanya memiliki kemiringan awal dan waktu selesai yang identik.'
    ],
    answer: 1,
    hint: 'Luas permukaan besar mempercepat frekuensi tumbukan efektif, tetapi apakah jumlah mol reaktan pembatas (2,0 g CaCO₃) berubah?',
    explanation: 'Serbuk halus memiliki luas permukaan sentuh jauh lebih besar → frekuensi tumbukan efektif lebih tinggi → kurva awal lebih curam dan reaksi selesai lebih cepat. Namun karena massa reaktan pembatas (2,0 g CaCO₃) identik, total gas CO₂ akhir yang dihasilkan SAMA PERSIS!',
    examinerTip: 'Suhu, luas permukaan, dan katalis mengubah KECEPATAN (gradien awal), sedangkan jumlah reaktan pembatas menentukan TOTAL PRODUK akhir!'
  }
];
