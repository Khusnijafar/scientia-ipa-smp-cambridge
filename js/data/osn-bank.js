/**
 * Bank Soal & Analisis OSN IPA SMP (Fisika · Biologi · Kimia)
 * Disusun & diverifikasi secara ilmiah merujuk langsung pada
 * Buku Resmi Puspresnas Kemendikdasmen: Soal OSN Tingkat SMP 2025
 * (Tingkat Kabupaten, Provinsi, Semi Final, dan Final).
 */

export const OSN_DOMAINS = [
  { id: 'thermal', subject: 'physics', name: 'Suhu, Pemuaian & Kalor', weight: '8%', unitId: 'thermal', topics: 'Termometer kustom, bimetal, Asas Black, pemanas, perubahan wujud' },
  { id: 'kinematics', subject: 'physics', name: 'Kinematika, Gaya & Energi', weight: '10%', unitId: 'kinematics', topics: 'GLB kejar-kejaran, GLBB, bidang miring, Newton I–III, Ek/Ep' },
  { id: 'fluids', subject: 'physics', name: 'Tekanan & Fluida Statis', weight: '5%', unitId: 'fluids', topics: 'Pipa U hidrostatis, Archimedes terapung, dinamika balok di air' },
  { id: 'sound', subject: 'physics', name: 'Getaran, Gelombang & Bunyi', weight: '8%', unitId: 'sound', topics: 'GHS pegas/bandul, beda fase, taraf intensitas dB, Efek Doppler' },
  { id: 'optics', subject: 'physics', name: 'Cahaya & Optika Geometri', weight: '9%', unitId: 'optics', topics: 'Cermin bersudut, lensa-cermin gabungan, cacat mata, lup, dispersi' },
  { id: 'electricity', subject: 'physics', name: 'Listrik Statis & Dinamis', weight: '6%', unitId: 'electricity', topics: 'Coulomb, medan nol, seri-paralel, baterai paralel, daya kWh, kapasitor' },
  { id: 'em_space', subject: 'physics', name: 'Elektromagnet & IPBA', weight: '4%', unitId: 'space', topics: 'Faraday, generator, efisiensi trafo, Lorentz, megathrust, Blood Moon' },
  { id: 'bio_cell_eco', subject: 'biology', name: 'Biologi Sel, Evolusi & Ekologi', weight: '18%', unitId: 'bio-cells', topics: 'Urey–Miller, prokariotik/Archaea, keanekaragaman hayati, seleksi alam, osmosis, ekosistem' },
  { id: 'bio_physio_gen', subject: 'biology', name: 'Fisiologi Tumbuhan, Manusia & Genetika', weight: '17%', unitId: 'bio-plants', topics: 'Anatomi daun palisade, fotosintesis, enzim, jantung, nefron, persilangan Mendel' },
  { id: 'chem_matter_rxn', subject: 'chemistry', name: 'Kimia: Materi, Atom, pH & Laju Reaksi', weight: '15%', unitId: 'chem-reactions', topics: 'Pemisahan/kromatografi Rf, konfigurasi atom/ion, skala logaritmik pH, Lavoisier & tumbukan' }
];

export const OSN_FORMULAS = [
  { domain: 'Termometri', name: 'Termometer Kustom (°A)', eq: '(T_A − T_b) / (T_a − T_b) = T_C / 100 = T_R / 80' },
  { domain: 'Kalor', name: 'Asas Black & Daya Pemanas', eq: 'm₁c₁(T₁ − T_c) = m₂c₂(T_c − T₂)  |  P·t = m·c·ΔT' },
  { domain: 'Kinematika', name: 'GLB Susul-Menyusul & GLBB', eq: 't_susul = Δs₀ / (v₂ − v₁)  |  v² = v₀² + 2as' },
  { domain: 'Energi', name: 'Rasio Jatuh Bebas (OSN)', eq: 'Ek / Ep = (h₀ − h) / h' },
  { domain: 'Fluida', name: 'Pipa U & Archimedes Terapung', eq: 'ΔP = ρ·g·Δh  |  V_celup / V_total = ρ_benda / ρ_fluida' },
  { domain: 'Getaran', name: 'Bandul Sederhana & GHS', eq: 'T = 2π√(L/g)  |  y = A sin(ωt ± φ₀)' },
  { domain: 'Bunyi', name: 'Taraf Intensitas & Doppler', eq: 'TI_n = TI₁ + 10 log n  |  f_p = f_s · (v ± v_p)/(v ∓ v_s)' },
  { domain: 'Optika', name: 'Cermin Bersudut, Gauss & Lup', eq: 'n = 360°/θ − 1  |  1/f = 1/s + 1/s′  |  M_lup = Sn/f (+1)' },
  { domain: 'Listrik Statis', name: 'Coulomb, Medan Nol & Kapasitor', eq: 'F = k·q₁q₂/r²  |  x/(d−x) = √(q₁/q₂)  |  E = ½Q²/C' },
  { domain: 'Listrik Dinamis', name: 'Baterai Paralel & Daya Lampu', eq: 'I = E/(R + r/n)  |  P_baru = (V_baru/V_nom)² · P_nom' },
  { domain: 'Elektromagnet', name: 'GGL Faraday & Efisiensi Trafo', eq: 'ε = N·ΔΦ/Δt  |  η = (Vs·Is)/(Vp·Ip)' },
  { domain: 'Gravitasi', name: 'Hukum Kuadrat Terbalik', eq: 'F₂ / F₁ = (r₁ / r₂)²' },
  { domain: 'Biologi Sel', name: 'Perbesaran Mikroskop & Ukuran Sel', eq: 'M_total = M_ok × M_obj  |  A = I / M (1 mm = 10³ μm)' },
  { domain: 'Biologi Ekologi', name: 'Piramida Energi 10% & Rasio Mendel', eq: 'E_n = E₁ × (0,1)^(n−1)  |  Mono 3:1 · Dihibrid 9:3:3:1' },
  { domain: 'Kimia Atom', name: 'Notasi Atom & Kromatografi R_f', eq: 'n⁰ = A − Z  |  R_f = d_noda / d_pelarut' },
  { domain: 'Kimia pH & Laju', name: 'Skala Logaritmik pH & Laju Reaksi', eq: '[H⁺]₁ / [H⁺]₂ = 10^(pH₂ − pH₁)  |  v = ΔV_gas / Δt' }
];

export const OSN_MCQ_BANK = [
  /* ===================== OSN KABUPATEN (OSN-K) ===================== */
  {
    id: 'osn-k1',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'thermal',
    unitId: 'thermal',
    ref: 'Ref. OSN-K IPA 2025 #22',
    question: 'Pada suhu 0 °C dan tekanan udara 1 atm, 500 gram air dicampurkan dengan 500 gram es dalam sebuah wadah terisolasi. Jika suhu dan tekanan luar dipertahankan 0 °C dan 1 atm, setelah beberapa lama isi wadah tersebut adalah...',
    options: [
      '1.000 gram air seluruhnya',
      '750 gram air dan 250 gram es',
      '500 gram air dan 500 gram es (tidak berubah)',
      '250 gram air dan 750 gram es'
    ],
    answer: 2,
    hint: 'Periksa apakah ada PERBEDAAN SUHU (ΔT) antara air 0 °C, es 0 °C, dan lingkungan 0 °C.',
    solution: 'Kalor hanya berpindah apabila terdapat perbedaan suhu. Karena air, es, dan lingkungan sama-sama berada tepat pada 0 °C (kesetimbangan termal), kalor yang berpindah adalah 0 Joule. Tidak ada es yang mencair maupun air yang membeku → tetap 500 gram air dan 500 gram es.'
  },
  {
    id: 'osn-k2',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'fluids',
    unitId: 'fluids',
    ref: 'Ref. OSN-K IPA 2025 #26',
    question: 'Sebuah pipa U diisi air hingga permukaan kedua kakinya sama tinggi. Kemudian udara di atas kaki kiri diberi tekanan relatif P sehingga permukaan air di kaki kiri naik 1 cm lebih tinggi daripada kaki kanan. Jika ρ_air = 1 g/cm³ dan g = 10 m/s², maka tekanan relatif P adalah...',
    options: ['−100 Pa (tekanan hisap)', '−50 Pa', '+50 Pa', '+100 Pa'],
    answer: 0,
    hint: 'Agar air NAIK di kaki kiri, tekanan udara di kaki kiri harus lebih RENDAH (negatif terhadap tekanan atmosfer) sebesar ρ·g·h!',
    solution: 'Keseimbangan tekanan di permukaan bawah: P_atm = P_kiri + ρ·g·h → tekanan relatif P = P_kiri − P_atm = −ρ·g·h = −(1.000 kg/m³)(10 m/s²)(0,01 m) = −100 Pa.'
  },
  {
    id: 'osn-k3',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'kinematics',
    unitId: 'kinematics',
    ref: 'Ref. OSN-K IPA 2025 #27',
    question: 'Sebuah bola ditarik vertikal ke atas dengan tali pada kecepatan tetap 1 m/s. Tepat ketika posisi bola 4 m di atas lantai, tali putus. Berapa detik setelah tali putus bola menyentuh lantai? (g = 10 m/s²)',
    options: ['0,5 detik', '0,8 detik', '1,0 detik', '1,2 detik'],
    answer: 2,
    hint: 'Saat tali putus, bola masih punya kecepatan awal v₀ = +1 m/s ke atas! Gunakan y = y₀ + v₀t − ½gt² = 0.',
    solution: 'Ambil arah ke atas positif: y₀ = 4 m, v₀ = +1 m/s, a = −10 m/s². Saat menyentuh lantai (y = 0): 0 = 4 + 1·t − 5t² → 5t² − t − 4 = 0 → (5t + 4)(t − 1) = 0 → diambil t positif = 1,0 detik!'
  },
  {
    id: 'osn-k4',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'optics',
    unitId: 'optics',
    ref: 'Ref. OSN-K IPA 2025 #29',
    question: 'Seseorang penderita rabun dekat hanya dapat membaca buku dengan jelas pada jarak minimum 50 cm. Jika jarak baca normal adalah 30 cm, berapakah kekuatan kacamata baca yang dibutuhkannya?',
    options: ['−1,33 dioptri', '−0,75 dioptri', '+0,75 dioptri', '+1,33 dioptri'],
    answer: 3,
    hint: 'Gunakan rumus kekuatan lensa hipermetropi P = 100/Sn − 100/PP (dalam cm).',
    solution: 'Agar benda pada jarak s = 30 cm membentuk bayangan maya di titik dekat s′ = −50 cm: P = 1/f(m) = 100/30 − 100/50 = 3,33 − 2,00 = +1,33 dioptri (lensa cembung/konvergen).'
  },
  {
    id: 'osn-k5',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'electricity',
    unitId: 'electricity',
    ref: 'Ref. OSN-K IPA 2025 #36',
    question: 'Dua buah muatan listrik positif masing-masing Q₁ = 1 μC dan Q₂ = 4 μC terpisah sejauh 9 cm di udara. Di manakah letak titik yang memiliki kuat medan listrik tepat sama dengan nol?',
    options: ['3 cm dari Q₂', '3 cm dari Q₁', '6 cm dari Q₁', '4,5 cm di tengah-tengah'],
    answer: 1,
    hint: 'Untuk muatan sejenis, titik medan nol terletak di antara keduanya dan lebih dekat ke muatan kecil: x / (9 − x) = √(Q₁ / Q₂).',
    solution: 'E₁ = E₂ → k·Q₁/x² = k·Q₂/(9−x)² → √(1)/x = √(4)/(9−x) → 1/x = 2/(9−x) → 2x = 9 − x → 3x = 9 → x = 3 cm dari Q₁ (atau 6 cm dari Q₂).'
  },
  {
    id: 'osn-k6',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten',
    domain: 'em_space',
    unitId: 'space',
    ref: 'Ref. OSN-K IPA 2025 #39',
    question: 'Sebuah kumparan dengan 400 lilitan mengalami perubahan fluks magnetik dari 0,6 Wb menjadi 1,0 Wb secara merata dalam selang waktu 0,2 sekon. Besar GGL induksi yang dihasilkan kumparan adalah...',
    options: ['200 volt', '400 volt', '800 volt', '1.000 volt'],
    answer: 2,
    hint: 'Terapkan Hukum Faraday: ε = N × (ΔΦ / Δt).',
    solution: 'ΔΦ = 1,0 − 0,6 = 0,4 Wb; Δt = 0,2 s. Maka ε = N·(ΔΦ/Δt) = 400 × (0,4 / 0,2) = 400 × 2 = 800 volt.'
  },

  /* ===================== OSN PROVINSI (OSN-P) ===================== */
  {
    id: 'osn-p1',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'thermal',
    unitId: 'thermal',
    ref: 'Ref. OSN-P IPA 2025 #23',
    question: 'Seorang ahli merancang termometer kustom berskala °A. Pada tekanan 1 atm, titik beku es terbaca 5 °A, sedangkan air bersuhu 50 °R terbaca tepat 50 °A. Berapakah suhu air mendidih (80 °R) pada skala °A?',
    options: ['77 °A', '80 °A', '85 °A', '95 °A'],
    answer: 0,
    hint: 'Bandingkan perubahan skala °A terhadap skala Reamur (°R): dari 0 °R ke 50 °R, skala °A naik dari 5 ke 50 (naik 45 skala).',
    solution: 'Gradien perbandingan ΔA / ΔR = (50 − 5) / (50 − 0) = 45 / 50 = 0,9 °A per °R. Untuk air mendidih (80 °R): T_A = 5 + (0,9 × 80) = 5 + 72 = 77 °A!'
  },
  {
    id: 'osn-p2',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'kinematics',
    unitId: 'kinematics',
    ref: 'Ref. OSN-P IPA 2025 #24',
    question: 'Dua ekor semut hitam S₁ dan S₂ mula-mula terpisah 28 cm pada satu garis lurus, dengan S₁ berada di depan S₂ dan keduanya bergerak searah. Jika kelajuan rata-rata S₁ = 0,06 m/s dan S₂ = 0,08 m/s, S₂ akan menyusul S₁ setelah S₁ berpindah sejauh...',
    options: ['16 cm', '21 cm', '84 cm', '112 cm'],
    answer: 2,
    hint: 'Cari waktu susul t = jarak awal / selisih kelajuan, lalu hitung perpindahan S₁ = v₁ × t!',
    solution: 'Ubah ke cm/s: v₁ = 6 cm/s, v₂ = 8 cm/s. Kelajuan relatif = 8 − 6 = 2 cm/s. Waktu susul t = 28 cm / 2 cm/s = 14 s. Perpindahan S₁ = v₁ × t = 6 cm/s × 14 s = 84 cm!'
  },
  {
    id: 'osn-p3',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'kinematics',
    unitId: 'kinematics',
    ref: 'Ref. OSN-P IPA 2025 #25',
    question: 'Sebuah balok bermassa 300 gram diam di atas lantai licin, lalu dikenai tiga gaya serentak: F₁ = 0,8 N ke kanan, F₃ = 0,4 N ke kanan, dan F₂ = 0,6 N ke kiri. Pernyataan manakah yang benar tentang gerak balok?',
    options: [
      'Kecepatan balok 4 m/s saat perpindahan baru 1 m',
      'Balok berpindah sejauh 8 m setelah 2 sekon',
      'Setelah 8 sekon, kecepatan balok hanya 8 m/s',
      'Saat perpindahan mencapai 4 m, kecepatan balok tepat 4 m/s'
    ],
    answer: 3,
    hint: 'Hitung dulu ΣF dan percepatan a = ΣF / m (ubah 300 g = 0,3 kg), lalu cek v² = 2·a·s!',
    solution: 'ΣF = 0,8 + 0,4 − 0,6 = 0,6 N ke kanan. Massa m = 0,3 kg → a = 0,6 / 0,3 = 2 m/s². Saat s = 4 m: v² = 0 + 2(2)(4) = 16 → v = 4 m/s (Pilihan D tepat!).'
  },
  {
    id: 'osn-p4',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'optics',
    unitId: 'optics',
    ref: 'Ref. OSN-P IPA 2025 #27',
    question: 'Dua buah cermin datar disusun berhadapan membentuk sudut tertentu sehingga menghasilkan 11 bayangan dari sebuah benda di antaranya. Jika sudut kedua cermin diperbesar sebesar 10°, maka jumlah bayangan akan...',
    options: ['Berkurang 3 bayangan', 'Berkurang 6 bayangan', 'Bertambah 3 bayangan', 'Bertambah 6 bayangan'],
    answer: 0,
    hint: 'Cari sudut awal dari n = (360° / θ) − 1 = 11, tambahkan 10°, lalu hitung n yang baru.',
    solution: 'Awal: 360°/θ − 1 = 11 → 360°/θ = 12 → θ = 30°. Sudut baru = 30° + 10° = 40°. Jumlah bayangan baru = (360°/40°) − 1 = 9 − 1 = 8 bayangan. Selisih: 11 − 8 = berkurang 3 bayangan.'
  },
  {
    id: 'osn-p5',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'sound',
    unitId: 'sound',
    ref: 'Ref. OSN-P IPA 2025 #34',
    question: 'Sebuah koin dilepaskan dari bibir sumur berkedalaman 10 meter. Bunyi koin menyentuh air terdengar 1,45 sekon setelah dilepaskan. Jika g = 10 m/s² dan √2 = 1,41, maka cepat rambat bunyi di udara saat itu adalah...',
    options: ['125 m/s', '250 m/s', '300 m/s', '330 m/s'],
    answer: 1,
    hint: 'Waktu total 1,45 s = t_jatuh koin + t_rambat bunyi ke atas! Hitung t_jatuh = √(2h/g) dulu.',
    solution: 'Waktu jatuh koin: t₁ = √(2 × 10 / 10) = √2 = 1,41 s. Maka waktu bunyi naik ke atas: t₂ = 1,45 − 1,41 = 0,04 s. Kecepatan bunyi v = h / t₂ = 10 m / 0,04 s = 250 m/s.'
  },
  {
    id: 'osn-p6',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi',
    domain: 'fluids',
    unitId: 'fluids',
    ref: 'Ref. OSN-P IPA 2025 Isian #46',
    question: 'Sebuah akuarium balok beralas 40 cm × 80 cm diisi air (ρ = 1 g/cm³). Ketika sebuah benda dimasukkan, benda terapung dengan setengah bagiannya tercelup dan tinggi permukaan air naik tepat 2 mm. Berapakah massa benda tersebut?',
    options: ['0,32 kg', '0,64 kg', '1,28 kg', '6,40 kg'],
    answer: 1,
    hint: 'Kenaikan volume air ΔV = Luas alas × Δh tepat sama dengan Volume tercelup benda. Untuk benda TERAPUNG, massa benda = massa air yang dipindahkan!',
    solution: 'Δh = 2 mm = 0,2 cm. Volume air terpindahkan = V_celup = 40 × 80 × 0,2 = 640 cm³. Karena benda terapung setimbang (W = F_a), m_benda = ρ_air × V_celup = 1 g/cm³ × 640 cm³ = 640 gram = 0,64 kg! (Info “setengah bagian” adalah pengecoh elegan khas OSN!).'
  },

  /* ===================== OSN SEMI FINAL ===================== */
  {
    id: 'osn-sf1',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'kinematics',
    unitId: 'kinematics',
    ref: 'Ref. OSN Semi Final IPA 2025 #6',
    question: 'Sebuah balok berada di atas bidang datar kasar. Saat diberi gaya luar 4 N, balok tetap diam. Saat diberi gaya luar 6 N, balok bergerak lurus beraturan (GLB). Pernyataan manakah yang PASTI benar?',
    options: [
      'Pada kondisi pertama (4 N), gaya gesek pada balok lebih besar dari 4 N',
      'Pada kondisi kedua (6 N), gaya gesek kinetis pada balok tepat sama dengan 6 N',
      'Pada kondisi kedua (6 N), gaya gesek pada balok kurang dari 6 N',
      'Balok pasti tepat akan bergerak jika diberi gaya 5 N'
    ],
    answer: 1,
    hint: 'Ingat syarat gerak lurus beraturan (kecepatan konstan): gaya resultan ΣF harus tepat 0 N!',
    solution: 'Saat bergerak lurus beraturan (GLB), percepatan a = 0 sehingga ΣF = 0. Artinya gaya gesek kinetis yang melawan gerak tepat sama besar dengan gaya dorong luar 6 N! (Pada kondisi 1, gaya gesek statis = 4 N, bukan > 4 N).'
  },
  {
    id: 'osn-sf2',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'optics',
    unitId: 'optics',
    ref: 'Ref. OSN Semi Final IPA 2025 #8',
    question: 'Sebuah benda berada 60 cm di depan lensa cekung (divergen) dan menghasilkan bayangan maya 15 cm di depan lensa. Jika benda digeser menjadi 30 cm di depan lensa yang sama, di manakah posisi bayangan barunya?',
    options: ['12 cm di depan lensa', '12 cm di belakang lensa', '7,5 cm di belakang lensa', '7,5 cm di depan lensa'],
    answer: 0,
    hint: 'Bayangan maya di depan lensa bertanda negatif (s′ = −15 cm). Cari dulu fokus f, lalu hitung s′ baru untuk s = 30 cm!',
    solution: 'Langkah 1: 1/f = 1/60 + 1/(−15) = (1 − 4)/60 = −3/60 → f = −20 cm. Langkah 2 (s = 30 cm): 1/s′ = 1/(−20) − 1/30 = (−3 − 2)/60 = −5/60 → s′ = −12 cm (maya, 12 cm di depan lensa).'
  },
  {
    id: 'osn-sf3',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'em_space',
    unitId: 'space',
    ref: 'Ref. OSN Semi Final IPA 2025 #11',
    question: 'Sebuah transformator memiliki efisiensi 3/4 (75%). Jika tegangan primer bernilai 1/2 kali tegangan sekundernya, berapakah perbandingan kuat arus primer terhadap kuat arus sekunder (I_p : I_s)?',
    options: ['3 : 8', '8 : 3', '3 : 4', '4 : 3'],
    answer: 1,
    hint: 'Masukkan V_s / V_p = 2 ke dalam rumus efisiensi η = (V_s · I_s) / (V_p · I_p) = 3/4.',
    solution: 'η = (V_s / V_p) × (I_s / I_p) → 3/4 = 2 × (I_s / I_p) → I_s / I_p = 3/8. Maka perbandingan kebalikannya I_p : I_s = 8 : 3!'
  },
  {
    id: 'osn-sf4',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'electricity',
    unitId: 'electricity',
    ref: 'Ref. OSN Semi Final IPA 2025 #17',
    question: 'Tiga buah baterai identik masing-masing bertegangan 12 volt dengan hambatan dalam 3 ohm disusun secara PARALEL, lalu dihubungkan ke hambatan luar 11 ohm. Kuat arus total yang mengalir pada hambatan luar adalah...',
    options: ['0,5 A', '1,0 A', '1,5 A', '2,0 A'],
    answer: 1,
    hint: 'Untuk 3 baterai identik paralel, tegangan total tetap 12 V sedangkan hambatan dalamnya terbagi 3 (r_p = r/3)!',
    solution: 'E_total = 12 V. Hambatan dalam paralel r_p = 3 Ω / 3 = 1 Ω. Hambatan total rangkaian = R + r_p = 11 + 1 = 12 Ω. Arus I = 12 V / 12 Ω = 1,0 A.'
  },
  {
    id: 'osn-sf5',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'kinematics',
    unitId: 'kinematics',
    ref: 'Ref. OSN Semi Final IPA 2025 Isian #1',
    question: 'Sebuah sepeda memiliki roda depan berjari-jari 63 cm. Setiap roda depan berputar 4 kali, roda belakang berputar 3 kali. Berapakah jarak tempuh sepeda ketika roda belakang telah berputar 60 kali? (π = 22/7)',
    options: ['237,6 m', '316,8 m', '158,4 m', '396,0 m'],
    answer: 1,
    hint: 'Hitung dulu berapa kali roda depan berputar saat roda belakang berputar 60 kali, lalu kalikan dengan keliling roda depan (2πr)!',
    solution: 'Rasio putaran depan : belakang = 4 : 3 → saat belakang 60 putaran, roda depan berputar (4/3) × 60 = 80 putaran. Keliling roda depan = 2 × (22/7) × 0,63 m = 3,96 m. Jarak tempuh = 80 × 3,96 m = 316,8 meter!'
  },
  {
    id: 'osn-sf6',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final',
    domain: 'optics',
    unitId: 'optics',
    ref: 'Ref. OSN Semi Final IPA 2025 Isian #2',
    question: 'Sebuah benda diletakkan 4 cm di depan lensa cembung sehingga terbentuk bayangan MAYA diperbesar 3 kali. Pada jarak berapakah benda harus diletakkan agar terbentuk bayangan NYATA diperbesar 6 kali?',
    options: ['5 cm', '6 cm', '7 cm', '8 cm'],
    answer: 2,
    hint: 'Langkah 1: s = 4 cm, bayangan maya M = 3 → s′ = −12 cm → cari f. Langkah 2: bayangan nyata M = 6 → s′ = +6s → cari s!',
    solution: 'Langkah 1: 1/f = 1/4 + 1/(−12) = 2/12 = 1/6 → f = 6 cm. Langkah 2 (bayangan nyata 6× berarti s′ = +6s): 1/6 = 1/s + 1/(6s) = 7/(6s) → s = 7 cm!'
  },

  /* ===================== OSN FINAL (NASIONAL) ===================== */
  {
    id: 'osn-f1',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'thermal',
    unitId: 'thermal',
    ref: 'Ref. OSN Final IPA 2025 #22',
    question: 'Ke dalam 1.800 mL air (ρ = 1 g/cm³, c = 4,2 kJ/kg°C) bersuhu 25 °C dimasukkan sepotong logam bermassa 2,8 kg bersuhu 165 °C. Setelah kesetimbangan termal tercapai, suhu campuran menjadi 60 °C. Kalor jenis logam tersebut adalah...',
    options: ['0,30 kJ/kg°C', '0,45 kJ/kg°C', '0,84 kJ/kg°C', '0,90 kJ/kg°C'],
    answer: 3,
    hint: 'Massa 1.800 mL air = 1,8 kg. Gunakan Asas Black: m_logam·c_logam·ΔT_logam = m_air·c_air·ΔT_air.',
    solution: 'Q_serap air = 1,8 × 4,2 × (60 − 25) = 1,8 × 4,2 × 35 = 264,6 kJ. Q_lepas logam = 2,8 × c × (165 − 60) = 294·c. Maka c = 264,6 / 294 = 0,90 kJ/kg°C (aluminium!).'
  },
  {
    id: 'osn-f2',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'kinematics',
    unitId: 'energy',
    ref: 'Ref. OSN Final IPA 2025 #27',
    question: 'Sebuah bola bermassa 240 gram dilepaskan tanpa kecepatan awal dari ketinggian 3,5 m di atas lantai (g = 10 m/s²). Tepat saat bola mencapai ketinggian 2 m di atas lantai, perbandingan energi kinetik terhadap energi potensial (Ek / Ep) adalah...',
    options: ['7 / 4', '4 / 3', '3 / 4', '3 / 7'],
    answer: 2,
    hint: 'Gunakan Hukum Kekekalan Energi Mekanik: Ek = Ep_awal − Ep_akhir = mg(h₀ − h). Massa saling mencoret!',
    solution: 'Ek / Ep = [m·g·(h₀ − h)] / [m·g·h] = (3,5 − 2,0) / 2,0 = 1,5 / 2,0 = 3/4!'
  },
  {
    id: 'osn-f3',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'sound',
    unitId: 'sound',
    ref: 'Ref. OSN Final IPA 2025 #30',
    question: 'Dua keping kayu mengapung di permukaan air dengan jarak 6 meter. Gelombang air menyebabkan tiap kayu bergetar naik-turun 3 kali tiap 2 detik. Ketika kayu pertama sudah bergetar 3 kali, kayu kedua baru mulai menyelesaikan 1 kali getaran. Cepat rambat gelombang air tersebut adalah...',
    options: ['1,5 m/s', '2,0 m/s', '3,0 m/s', '4,5 m/s'],
    answer: 3,
    hint: 'Selisih jumlah getaran (3 − 1 = 2 getaran) berarti jarak 6 m tersebut memuat tepat 2 panjang gelombang (2λ)!',
    solution: 'Frekuensi f = 3 / 2 = 1,5 Hz. Karena beda getaran kedua kayu adalah 3 − 1 = 2 gelombang pada jarak 6 m, maka 2λ = 6 m → λ = 3 m. Cepat rambat v = λ × f = 3 × 1,5 = 4,5 m/s!'
  },
  {
    id: 'osn-f4',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'optics',
    unitId: 'optics',
    ref: 'Ref. OSN Final IPA 2025 #34',
    question: 'Sebuah cermin konvergen (f = 20 cm) diletakkan di belakang lensa konvergen (f = 16 cm) secara sesumbu. Sebuah benda ditaruh 20 cm di depan lensa. Agar bayangan akhir terbentuk tepat 40 cm di depan cermin, jarak antara lensa dan cermin haruslah...',
    options: ['80 cm', '100 cm', '120 cm', '140 cm'],
    answer: 2,
    hint: 'Langkah 1: cari bayangan lensa s′₁. Langkah 2: pada cermin f = 20 cm, bayangan di 40 cm (= 2f!) hanya terjadi bila bendanya juga di 40 cm (2f) di depan cermin!',
    solution: 'Lensa (f₁ = 16, s₁ = 20): 1/s′₁ = 1/16 − 1/20 = 1/80 → s′₁ = 80 cm di belakang lensa. Untuk cermin (f₂ = 20), bayangan akhir di s′₂ = 40 cm (= 2f₂) menuntut benda cermin berada di s₂ = 40 cm di depan cermin. Maka jarak total lensa–cermin = 80 + 40 = 120 cm!'
  },
  {
    id: 'osn-f5',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'electricity',
    unitId: 'electricity',
    ref: 'Ref. OSN Final IPA 2025 #37',
    question: 'Berapakah energi listrik yang tersimpan di dalam sebuah kapasitor 10 μF ketika dialiri muatan sebesar 200 μC?',
    options: ['0,002 joule', '0,004 joule', '0,020 joule', '0,040 joule'],
    answer: 0,
    hint: 'Gunakan rumus energi kapasitor E = Q² / (2C) dengan mengubah mikro (μ) menjadi 10⁻⁶!',
    solution: 'Q = 200 × 10⁻⁶ C = 2 × 10⁻⁴ C; C = 10 × 10⁻⁶ F = 10⁻⁵ F. Maka E = (2 × 10⁻⁴)² / (2 × 10⁻⁵) = (4 × 10⁻⁸) / (2 × 10⁻⁵) = 2 × 10⁻³ = 0,002 joule!'
  },
  {
    id: 'osn-f6',
    level: 'final',
    levelLabel: 'OSN Final · Nasional',
    domain: 'em_space',
    unitId: 'space',
    ref: 'Ref. OSN Final IPA 2025 #36',
    question: 'Fenomena Gerhana Bulan Total “Blood Moon” (seperti yang teramati 7–8 September 2025) menyebabkan piringan Bulan tampak berwarna merah tembaga alih-alih gelap gulita. Penjelasan fisika yang tepat adalah...',
    options: [
      'Atmosfer Bumi membiaskan sinar Matahari dan meloloskan spektrum merah-oranye ke arah Bulan',
      'Bulan memancarkan cahaya inframerah sendiri saat masuk bayangan Bumi',
      'Cahaya biru dibiaskan penuh menuju Bulan sehingga tampak merah',
      'Cahaya Matahari terhalang sempurna sehingga Bulan gelap total tanpa warna'
    ],
    answer: 0,
    hint: 'Cahaya biru berpanjang gelombang pendek dihamburkan atmosfer Bumi (hamburan Rayleigh), sedangkan cahaya merah-oranye menembus dan dibiaskan menuju bayangan Umbra.',
    solution: 'Saat Bumi di antara Matahari dan Bulan, atmosfer Bumi menghamburkan cahaya biru dan membiaskan cahaya merah-oranye berpanjang gelombang panjang melengkung masuk ke kerucut Umbra sehingga menyinari Bulan dengan warna merah tembaga.'
  },

  /* ===================== TAMBAHAN OSN BIOLOGI & KIMIA (REF. OSN IPA 2025) ===================== */
  {
    id: 'osn-k7',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten (Biologi)',
    domain: 'bio_cell_eco',
    unitId: 'bio-genetics',
    ref: 'Ref. OSN-K IPA 2025 #1 & #3',
    question: 'Dalam eksperimen Urey–Miller yang menyimulasikan atmosfer Bumi purba, loncatan listrik pada gas CH₄, NH₃, H₂, dan uap air berhasil membentuk asam amino. Sementara itu, perbedaan corak warna bulu pada berbagai ras kucing domestik (Felis catus) merupakan contoh keanekaragaman hayati tingkat...',
    options: [
      'Asam amino (abiotik); keanekaragaman tingkat GEN',
      'Sel hidup utuh; keanekaragaman tingkat JENIS (Spesies)',
      'Gas oksigen bebas; keanekaragaman tingkat EKOSISTEM',
      'Asam amino; keanekaragaman tingkat BIOMA'
    ],
    answer: 0,
    hint: 'Semua kucing domestik berada dalam SATU spesies yang sama (Felis catus) — variasi di dalam spesies tunggal disebut keanekaragaman tingkat apa?',
    solution: 'Eksperimen Urey–Miller membuktikan pembentukan abiotik asam amino dari gas reduktif purba. Variasi sifat (warna bulu, bentuk wajah) di dalam satu spesies tunggal (Felis catus) adalah keanekaragaman hayati tingkat GEN (Ref. OSN-K IPA 2025 #1 & #3).'
  },
  {
    id: 'osn-k8',
    level: 'kabupaten',
    levelLabel: 'OSN-K · Kabupaten (Kimia)',
    domain: 'chem_matter_rxn',
    unitId: 'chem-matter',
    ref: 'Ref. OSN-K IPA · Pemisahan',
    question: 'Seorang siswa ingin memisahkan campuran padat yang terdiri atas serbuk besi, pasir silika, garam dapur (NaCl), dan kapur barus (kamfer) di laboratorium. Urutan langkah pemisahan paling efisien adalah...',
    options: [
      'Destilasi langsung → filtrasi → kromatografi',
      'Pemisahan magnetik (besi) → sublimasi (kamfer) → pelarutan air & filtrasi (pasir) → evaporasi/kristalisasi (garam)',
      'Filtrasi kering → sentrifugasi → elektrolisis',
      'Sublimasi → pemisahan magnetik → penyaringan tanpa air'
    ],
    answer: 1,
    hint: 'Manfaatkan sifat fisik khas tiap komponen: besi magnetik, kamfer menyublim, pasir tak larut air, garam larut air!',
    solution: 'Langkah 1: Magnet menarik serbuk besi. Langkah 2: Pemanasan lembut menyublimkan kamfer murni. Langkah 3: Tambah air hangat lalu filtrasi memisahkan residu pasir dari filtrat air garam. Langkah 4: Evaporasi/kristalisasi menghasilkan kristal garam NaCl.'
  },
  {
    id: 'osn-p7',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi (Biologi)',
    domain: 'bio_cell_eco',
    unitId: 'bio-genetics',
    ref: 'Ref. OSN-P IPA 2025 #2',
    question: 'Pengamatan dua danau menunjukkan Danau A jernih (DO / oksigen terlarut = 8,2 mg/L, pH = 7,1, nitrat rendah) sedangkan Danau B hijau pekat akibat ledakan alga (DO malam hari turun ke 1,8 mg/L, nitrat & fosfat tinggi). Proses ekologis apakah yang terjadi di Danau B dan mengapa ikan banyak mati saat malam?',
    options: [
      'Suksesi primer; ikan kekurangan cahaya untuk berenang',
      'Eutrofikasi; dekomposisi alga mati oleh bakteri aerob dan respirasi malam menguras oksigen terlarut (hipoksia)',
      'Bioakumulasi logam berat; kadar CO₂ menjadi nol',
      'Nitrifikasi alami; pH air naik menjadi 14'
    ],
    answer: 1,
    hint: 'Limbah pupuk (nitrat/fosfat) memicu algal bloom — saat alga mati membusuk oleh bakteri aerob, gas apakah yang habis dikonsumsi?',
    solution: 'Kelebihan nutrien nitrat/fosfat memicu eutrofikasi (ledakan alga). Lapisan alga menghalangi cahaya ke dasar dan saat alga mati, bakteri pengurai aerob mengonsumsi oksigen terlarut (DO) secara masif hingga ikan mengalami hipoksia dan mati (Ref. OSN-P IPA 2025 #2).'
  },
  {
    id: 'osn-p8',
    level: 'provinsi',
    levelLabel: 'OSN-P · Provinsi (Kimia)',
    domain: 'chem_matter_rxn',
    unitId: 'chem-acids',
    ref: 'Ref. OSN-P IPA · Skala pH',
    question: 'Sebanyak 10 mL larutan asam kuat HCl dengan pH = 2 diencerkan dengan air murni hingga volume totalnya tepat menjadi 1.000 mL (pengenceran 100 kali). Berapakah nilai pH larutan HCl setelah pengenceran tersebut?',
    options: ['pH = 0', 'pH = 3', 'pH = 4', 'pH = 7'],
    answer: 2,
    hint: 'Pengenceran 100 kali (= 10²×) menurunkan konsentrasi [H⁺] menjadi 1/100 kali semula → pH asam kuat naik sebesar log₁₀(100)!',
    solution: 'Awal: pH = 2 berarti [H⁺] = 10⁻² M. Setelah diencerkan 100× (10 mL → 1.000 mL), [H⁺] baru = 10⁻² / 100 = 10⁻⁴ M → pH = −log(10⁻⁴) = 4!'
  },
  {
    id: 'osn-sf7',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final (Biologi)',
    domain: 'bio_physio_gen',
    unitId: 'bio-plants',
    ref: 'Ref. OSN-K/SF IPA 2025 · Fisiologi Daun',
    question: 'Pada eksperimen Ingenhousz (tumbuhan air Hydrilla dalam corong kaca), laju pelepasan gelembung O₂ meningkat tajam saat diberi tambahan natrium bikarbonat (NaHCO₃) ke dalam air di bawah cahaya terang. Peran kimia NaHCO₃ dalam eksperimen ini adalah...',
    options: [
      'Menyerap gas oksigen agar air menjadi vakum',
      'Meningkatkan konsentrasi karbon dioksida (CO₂) terlarut sehingga menghilangkan CO₂ sebagai faktor pembatas fotosintesis',
      'Menurunkan suhu air hingga 0 °C agar enzim aktif',
      'Berfungsi sebagai pupuk klorofil instan'
    ],
    answer: 1,
    hint: 'NaHCO₃ dalam air terurai melepaskan gas CO₂ — bahan baku utama fotosintesis bersama air!',
    solution: 'Natrium bikarbonat (NaHCO₃) larut dalam air menyediakan sumber tambahan CO₂ terlarut. Ketika cahaya sudah cukup terang, peningkatan CO₂ mengatasi faktor pembatas sehingga laju fotosintesis dan jumlah gelembung O₂ melonjak drastis.'
  },
  {
    id: 'osn-sf8',
    level: 'semifinal',
    levelLabel: 'OSN Semi Final (Kimia)',
    domain: 'chem_matter_rxn',
    unitId: 'chem-atoms',
    ref: 'Ref. OSN SF IPA · Ikatan & Konfigurasi',
    question: 'Unsur M bernomor atom 12 bereaksi sempurna dengan unsur X bernomor atom 17 membentuk suatu senyawa stabil. Rumus kimia senyawa dan jenis ikatan yang terbentuk adalah...',
    options: [
      'MX — ikatan kovalen tunggal',
      'MX₂ — ikatan ionik (transfer 2 elektron dari satu atom M ke dua atom X)',
      'M₂X — ikatan ionik',
      'MX₂ — ikatan kovalen rangkap dua'
    ],
    answer: 1,
    hint: 'Tulis konfigurasi elektron M (Z=12 → 2.8.2) dan X (Z=17 → 2.8.7) untuk menentukan muatan ion masing-masing!',
    solution: 'M (2.8.2, Magnesium) melepas 2 elektron membentuk kation M²⁺. X (2.8.7, Klorin) menangkap 1 elektron membentuk anion X⁻. Agar muatan netral, 1 ion M²⁺ mengikat 2 ion X⁻ → rumus ionik MX₂ (MgCl₂)!'
  },
  {
    id: 'osn-f7',
    level: 'final',
    levelLabel: 'OSN Final · Nasional (Biologi)',
    domain: 'bio_physio_gen',
    unitId: 'bio-genetics',
    ref: 'Ref. OSN Final IPA · Genetika',
    question: 'Pada persilangan dihibrid kacang kapri bergenotipe heterozigot ganda BbKk (bulat kuning) × BbKk (bulat kuning), dari 320 biji keturunan F₂ yang dihasilkan, berapakah perkiraan jumlah biji yang berfenotipe BULAT HIJAU (B_kk)?',
    options: ['20 biji', '60 biji', '180 biji', '240 biji'],
    hint: 'Rasio fenotipe dihibrid F₂ adalah 9 (bulat kuning) : 3 (bulat hijau) : 3 (keriput kuning) : 1 (keriput hijau) dari total 16 bagian!',
    solution: 'Fraksi fenotipe Bulat Hijau (B_kk) pada dihibrid F₂ adalah 3/16. Maka dari 320 biji: (3/16) × 320 = 3 × 20 = 60 biji!'
  },
  {
    id: 'osn-f8',
    level: 'final',
    levelLabel: 'OSN Final · Nasional (Kimia)',
    domain: 'chem_matter_rxn',
    unitId: 'chem-reactions',
    ref: 'Ref. OSN Final IPA · Stoikiometri',
    question: 'Dalam reaksi pembakaran sempurna gas metana: CH₄ + 2O₂ → CO₂ + 2H₂O, diketahui massa 16 g CH₄ bereaksi tepat habis dengan 64 g O₂ menghasilkan 44 g CO₂ dan sejumlah air. Jika tersedia 8 g CH₄ dan 64 g O₂, berapakah massa gas CO₂ maksimum yang dapat terbentuk?',
    options: ['11 gram', '22 gram', '44 gram', '66 gram'],
    hint: 'Tentukan pereaksi pembatas (limiting reactant): 8 g CH₄ adalah SETENGAH dari 16 g CH₄, sedangkan 64 g O₂ berlebih!',
    solution: 'Perbandingan massa tetap (Hukum Proust): 16 g CH₄ : 64 g O₂ → 44 g CO₂ : 36 g H₂O. Dengan hanya 8 g CH₄ (setengahnya), CH₄ bertindak sebagai pereaksi pembatas (hanya butuh 32 g O₂, sisa 32 g O₂) sehingga menghasilkan tepat ½ × 44 g = 22 gram CO₂!'
  }
];

export const OSN_ESSAY_BANK = [
  {
    id: 'osn-e1',
    num: 'Uraian OSN Final #46',
    tag: 'Fluida Statis & Dinamika Archimedes',
    problem: 'Sebuah balok bermassa 96 gram dengan luas penampang 12 cm² dan panjang 10 cm diikat di dasar bejana berisi air (ρ = 1 g/cm³). Ketika tali ikatan diputus, balok bergerak naik vertikal dan mencapai permukaan air dalam 0,8 sekon (g = 10 m/s², abaikan hambatan viskos air). Tentukan: (1) kecepatan balok tepat saat mencapai permukaan air, dan (2) persentase bagian balok yang tidak tercelup (muncul di atas air) saat setimbang!',
    steps: [
      '<strong>Langkah 1 — Volume & Massa Jenis Balok:</strong> V = A × L = 12 cm² × 10 cm = 120 cm³ = 1,2 × 10⁻⁴ m³. Massa m = 96 g = 0,096 kg → ρ_balok = 96 / 120 = <strong>0,8 g/cm³</strong> (800 kg/m³).',
      '<strong>Langkah 2 — Hitung Gaya Apung & Percepatan Naik:</strong> Saat tercelup penuh, F_a = ρ_air·g·V = 1.000 × 10 × 1,2×10⁻⁴ = <strong>1,20 N</strong>; Berat W = 0,096 × 10 = <strong>0,96 N</strong>. Resultan ke atas ΣF = 1,20 − 0,96 = 0,24 N → percepatan a = 0,24 / 0,096 = <strong>2,5 m/s²</strong>.',
      '<strong>Langkah 3 — Kecepatan di Permukaan (t = 0,8 s):</strong> Dari diam (v₀ = 0): v = a × t = 2,5 × 0,8 = <strong>2,0 m/s</strong>.',
      '<strong>Jawaban Akhir:</strong> (1) Kecepatan mencapai permukaan = <strong>2,0 m/s</strong>. (2) Saat setimbang terapung, bagian tercelup = ρ_b / ρ_air = 0,8 / 1,0 = 80%, sehingga bagian yang <strong>tidak tercelup = 20%</strong>!'
    ]
  },
  {
    id: 'osn-e2',
    num: 'Uraian OSN Final #49',
    tag: 'Gelombang Bunyi & Efek Doppler (2 Kereta)',
    problem: 'Pada lintasan lurus, Kereta A melaju di belakang Kereta B dengan arah yang sama. Kecepatan Kereta A = 36 km/jam dan Kereta B = 72 km/jam. Kereta A membunyikan peluit tepat 1 kali per detik (f_A = 1 Hz), dengan cepat rambat bunyi di udara c = 320 m/s. Hitunglah: (1) jarak antar dua gelombang bunyi peluit berurutan menurut Kereta A (ke arah depan), (2) selang waktu kedatangan dua peluit berurutan menurut Kereta B, dan (3) frekuensi peluit yang didengar penumpang Kereta B!',
    steps: [
      '<strong>Langkah 1 — Konversi kecepatan ke SI:</strong> v_A = 36 ÷ 3,6 = <strong>10 m/s</strong>; v_B = 72 ÷ 3,6 = <strong>20 m/s</strong>; periode peluit T_A = 1/f_A = 1 s.',
      '<strong>Langkah 2 — Jarak 2 pulsa ke depan menurut A (λ_depan):</strong> Dalam 1 detik, pulsa pertama menempuh 320 m ke depan sementara Kereta A ikut maju 10 m sebelum membunyikan pulsa kedua → λ_depan = (c − v_A) × T_A = (320 − 10) × 1 = <strong>310 meter</strong>.',
      '<strong>Langkah 3 — Selang waktu tiba di Kereta B:</strong> Karena Kereta B menjauh ke depan dengan v_B = 20 m/s, kecepatan relatif bunyi mengejar B adalah (c − v_B) = 320 − 20 = 300 m/s → Δt_B = λ_depan / (c − v_B) = 310 / 300 = <strong>31/30 s ≈ 1,033 detik</strong>.',
      '<strong>Jawaban Akhir:</strong> (1) Jarak 2 pulsa = <strong>310 m</strong>; (2) Selang waktu di B = <strong>31/30 s (≈ 1,03 s)</strong>; (3) Frekuensi di B: f_B = 1 / Δt_B = <strong>30/31 Hz (≈ 0,97 Hz)</strong> — cocok sempurna dengan rumus Doppler f_B = f_A·(c − v_B)/(c − v_A)!'
    ]
  },
  {
    id: 'osn-e3',
    num: 'Uraian OSN Final #50',
    tag: 'Optika Dinamis · Cermin Konvergen Bergerak',
    problem: 'Sebuah benda bergerak lurus dengan kecepatan konstan v = 10 cm/s mendekati sebuah cermin cekung (konvergen) berjarak fokus f = 70 cm di sepanjang sumbu utama. Pada t = 0 s, benda berada pada jarak s₀ = 4f dari cermin. Pada detik ke berapakah jarak bayangan benda ke cermin tepat sebesar 8f?',
    steps: [
      '<strong>Langkah 1 — Posisi awal benda (t = 0):</strong> s₀ = 4f = 4 × 70 cm = <strong>280 cm</strong> di depan cermin.',
      '<strong>Langkah 2 — Cari posisi akhir benda (s) agar s′ = 8f:</strong> Masukkan ke persamaan cermin 1/s + 1/(8f) = 1/f → 1/s = 1/f − 1/(8f) = 7/(8f) → s = (8/7)f.',
      '<strong>Langkah 3 — Hitung nilai s dan jarak tempuh benda:</strong> s = (8/7) × 70 cm = <strong>80 cm</strong>. Maka jarak yang telah ditempuh benda mendekati cermin: Δs = 280 cm − 80 cm = <strong>200 cm</strong>.',
      '<strong>Jawaban Akhir:</strong> Waktu yang dibutuhkan t = Δs / v = 200 cm ÷ 10 cm/s = <strong>20 detik</strong>!'
    ]
  },
  {
    id: 'osn-e4',
    num: 'Uraian OSN Final #47',
    tag: 'Kinematika Bidang Miring Licin',
    problem: 'Sebuah benda meluncur dari keadaan diam dari puncak P pada ketinggian vertikal h = 1,8 meter di atas titik R (kaki tegak lurus di bawah P), menempuh lintasan bidang miring licin lurus dari P ke dasar Q dalam waktu tepat t = 1 sekon (g = 10 m/s²). Tentukan panjang alas mendatar R ke Q!',
    steps: [
      '<strong>Langkah 1 — Hubungan panjang lintasan miring (L) dan sudut θ:</strong> Pada segitiga siku-siku PRQ, sin θ = h / L, sehingga percepatan luncur pada bidang miring licin adalah <strong>a = g · sin θ = g · (h / L)</strong>.',
      '<strong>Langkah 2 — Masukkan ke persamaan GLBB (v₀ = 0):</strong> L = ½ · a · t² = ½ · (g · h / L) · t² → kalikan kedua ruas dengan L: <strong>L² = ½ · g · h · t²</strong>.',
      '<strong>Langkah 3 — Substitusi angka:</strong> L² = ½ × 10 × 1,8 × (1)² = <strong>9 m²</strong> → L = <strong>3,0 meter</strong>!',
      '<strong>Jawaban Akhir (Pythagoras ΔPRQ):</strong> RQ = √(L² − h²) = √(3² − 1,8²) = √(9 − 3,24) = √5,76 = <strong>2,4 meter</strong>!'
    ]
  },
  {
    id: 'osn-e5',
    num: 'Uraian OSN Final Biologi #1',
    tag: 'Genetika Dihibrid & Aliran Energi Ekosistem',
    problem: 'Seorang peneliti menyilangkan tanaman kapri galur murni batang tinggi biji bulat (TTBB) dengan batang pendek biji keriput (ttbb) hingga menghasilkan F₁ seluruhnya TtBb, lalu menyilangkan sesama F₁ (TtBb × TtBb) menghasilkan 480 tanaman F₂. (1) Tentukan rasio fenotipe F₂ dan perkiraan jumlah tanaman batang TINGGI biji KERIPUT (T_bb)! (2) Jika populasi tanaman tersebut menyimpan energi 80.000 kJ sebagai produsen dalam rantai makanan Produsen → Ulat → Burung Kutilang → Elang, hitung energi yang diterima populasi Elang (efisiensi trofik 10%)!',
    steps: [
      '<strong>Langkah 1 — Gamet F₁ (TtBb):</strong> Setiap induk heterozigot ganda membentuk 4 macam gamet sama banyak: <strong>TB, Tb, tB, tb</strong>.',
      '<strong>Langkah 2 — Rasio Fenotipe Dihibrid F₂ (16 Kombinasi):</strong> 9 Tinggi Bulat (T_B_) : <strong>3 Tinggi Keriput (T_bb)</strong> : 3 Pendek Bulat (ttB_) : 1 Pendek Keriput (ttbb).',
      '<strong>Langkah 3 — Jumlah Tanaman Tinggi Keriput dari 480 F₂:</strong> (3 / 16) × 480 = 3 × 30 = <strong>90 tanaman</strong>!',
      '<strong>Jawaban Akhir (Aturan 10% Ekosistem):</strong> Produsen = 80.000 kJ → Ulat (×0,1) = 8.000 kJ → Burung Kutilang (×0,1) = 800 kJ → Elang (×0,1) = <strong>80 kJ</strong>!'
    ]
  },
  {
    id: 'osn-e6',
    num: 'Uraian OSN Final Kimia #2',
    tag: 'Kekekalan Massa, Laju Reaksi & Netralisasi',
    problem: 'Dalam eksperimen reaksi antara pualam CaCO₃ dengan asam klorida HCl encer pada labu terbuka di atas neraca: CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Massa total awal sistem adalah 120,00 g. Setelah 60 detik reaksi berhenti tepat saat massa pada neraca menjadi 117,80 g. Tentukan: (1) massa total gas CO₂ yang dilepaskan, (2) laju reaksi rata-rata dalam gram CO₂ per detik selama 60 detik pertama, dan (3) bagaimana grafik berubah jika bongkahan pualam digerus menjadi serbuk halus dengan massa sama?',
    steps: [
      '<strong>Langkah 1 — Hukum Kekekalan Massa Lavoisier:</strong> Penurunan angka neraca pada labu terbuka semata berasal dari gas CO₂ yang lolos ke udara: m_CO₂ = 120,00 g − 117,80 g = <strong>2,20 gram CO₂</strong>.',
      '<strong>Langkah 2 — Laju Reaksi Rata-Rata:</strong> Laju = Δm_gas / Δt = 2,20 g / 60 s ≈ <strong>0,0367 g/detik</strong> (atau 2,20 g/menit).',
      '<strong>Langkah 3 — Analisis Teori Tumbukan (Serbuk Halus):</strong> Menggerus CaCO₃ memperbesar luas permukaan sentuh → frekuensi tumbukan efektif per detik meningkat tajam → <strong>kurva awal jauh lebih curam</strong> dan reaksi selesai dalam waktu lebih singkat (< 60 detik).',
      '<strong>Jawaban Akhir:</strong> (1) <strong>2,20 g CO₂</strong>; (2) <strong>0,0367 g/s</strong>; (3) Grafik serbuk halus lebih curam & cepat mendatar, namun <strong>massa total gas akhir tetap tepat 2,20 g</strong> (massa akhir neraca tetap 117,80 g) karena massa reaktan pembatas tidak berubah!'
    ]
  }
];
