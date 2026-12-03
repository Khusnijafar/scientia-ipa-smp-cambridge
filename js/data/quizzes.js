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
  }
];
