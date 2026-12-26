/* ==========================================================================
   Biologi & Kimia SMP — 10 Integrated Science Chapters (Cambridge 0893 & OSN IPA)
   ========================================================================== */

export const BIOCHEM_UNITS = [
  /* ===================== BIOLOGI (5 BAB) ===================== */
  {
    id: 'bio-cells',
    subject: 'biology',
    number: 'Bab 11',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7',
    osnDomain: 'Biologi Sel & Klasifikasi',
    shortTitle: 'Sel, Organel & Klasifikasi',
    title: 'Sel Hewan–Tumbuhan, Mikroskop, Osmosis & Klasifikasi 5 Kingdom',
    enTitle: 'Cells, Organelles, Osmosis & Five-Kingdom Classification',
    syllabusCode: '7Bs.01 – 7Bp.04 · OSN Bio',
    strand: 'Biology · Cells & Life',
    image: 'assets/images/unit-bio-cells.jpg',
    plateCaption: 'Mikroskop majemuk kuningan beserta penampang sel tumbuhan berkloroplas dan sel hewan bermitokondria.',
    summary: 'Membedah struktur & fungsi organel sel hewan vs tumbuhan, penggunaan mikroskop, transpor membran (difusi & osmosis), serta sistem klasifikasi 5 Kingdom & Binomial Nomenklatur.',
    overview: 'Sel adalah unit struktural dan fungsional terkecil penyusun kehidupan. Dalam Cambridge Stage 7 dan OSN IPA SMP 2025, siswa wajib menguasai perbedaan sel prokariotik vs eukariotik, fungsi setiap organel, fenomena turgid/plasmolisis pada osmosis, hingga taksonomi makhluk hidup.',
    objectives: [
      'Membandingkan struktur sel hewan dan sel tumbuhan (dinding sel, kloroplas, vakuola besar) beserta fungsi tiap organel.',
      'Menjelaskan perbedaan sel prokariotik (bakteri/Archaebacteria) dengan sel eukariotik (tumbuhan, hewan, fungi, protista).',
      'Menganalisis perpindahan zat secara difusi dan osmosis (kondisi hipotonik, isotonik, dan hipertonik pada sel).',
      'Mengelompokkan makhluk hidup ke dalam 5 Kingdom dan menerapkan tata nama ganda (Binomial Nomenclature).'
    ],
    concepts: [
      {
        index: 'Konsep 11.1',
        title: 'Sel Hewan vs Sel Tumbuhan & Fungsi Organel',
        body: 'Semua sel memiliki membran sel, sitoplasma, dan materi genetik (DNA), namun sel tumbuhan memiliki 3 struktur khas tambahan.',
        bullets: [
          '<strong>Nukleus:</strong> mengendalikan aktivitas sel & menyimpan DNA. <strong>Mitokondria:</strong> pusat respirasi aerob penghasil energi ATP.',
          '<strong>Khusus Sel Tumbuhan:</strong> <em>Dinding sel selulosa</em> (kekokohan), <em>Kloroplas</em> (fotosintesis), dan <em>Vakuola sentral besar</em> (cadangan air & turgor).'
        ]
      },
      {
        index: 'Konsep 11.2',
        title: 'Difusi & Osmosis (Transpor Membran)',
        body: 'Zat berpindah menembus membran semipermeabel mengikuti gradien konsentrasi tanpa memerlukan energi ATP.',
        bullets: [
          '<strong>Difusi:</strong> perpindahan partikel terlarut dari konsentrasi tinggi ke rendah (contoh: O₂ masuk ke darah di alveolus).',
          '<strong>Osmosis:</strong> perpindahan molekul <em>air</em> dari larutan encer (hipotonik) ke larutan pekat (hipertonik) melalui membran semipermeabel — menyebabkan sel tumbuhan <em>turgid</em> di air murni atau <em>plasmolisis</em> di air garam pekat!'
        ]
      },
      {
        index: 'Konsep 11.3',
        title: 'Mikroskop & Perbesaran Total',
        body: 'Mikroskop cahaya memperbesar bayangan sel mikroskopis melalui dua lensa cembung (okuler & objektif).',
        bullets: [
          '<strong>Perbesaran Total:</strong> M_total = M_okuler × M_objektif (mis. 10× × 40× = 400×).',
          '<strong>Rumus Ukuran Sebenarnya (Cambridge):</strong> Ukuran Nyata = Ukuran Gambar / Perbesaran (I = A × M).'
        ]
      },
      {
        index: 'Konsep 11.4',
        title: 'Taksonomi, 5 Kingdom & Klasifikasi (OSN IPA 2025)',
        body: 'Carolus Linnaeus memperkenalkan sistem penamaan ilmiah dua kata (Genus + spesies, dicetak miring).',
        bullets: [
          '<strong>Urutan Takson:</strong> Kingdom → Filum/Divisi → Kelas → Ordo → Famili → Genus → Spesies.',
          '<strong>Archaebacteria (OSN-K 2025 #4):</strong> prokariotik uniseluler yang mampu hidup di lingkungan ekstrem (mata air panas, danau sangat asin/asam).'
        ]
      }
    ],
    formula: {
      title: 'Perbesaran Mikroskop & Aturan Taksonomi',
      equation: 'M_total = M_okuler × M_objektif  |  I = A × M',
      variables: [
        { symbol: 'I', desc: 'Image size — ukuran gambar di mikroskop/foto (mm atau μm)' },
        { symbol: 'A', desc: 'Actual size — ukuran sel sebenarnya (1 mm = 1.000 μm)' },
        { symbol: 'M', desc: 'Magnification — perbesaran total (tanpa satuan)' }
      ],
      example: 'Contoh Cambridge: Jika sel tampak 40 mm pada perbesaran 400×, ukuran nyatanya A = 40 mm / 400 = 0,1 mm = 100 μm!'
    },
    diagramTitle: 'Fig. 11.1 — Perbandingan Sel Tumbuhan & Sel Hewan',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="28" width="166" height="134" rx="16" fill="#26604E" opacity="0.12" stroke="#26604E" stroke-width="3"/><rect x="36" y="38" width="146" height="114" rx="10" fill="#FAF8F3" stroke="#26604E" stroke-width="1.2" stroke-dasharray="4 3"/><ellipse cx="112" cy="98" rx="44" ry="30" fill="#466183" opacity="0.22" stroke="#466183" stroke-width="1.5"/><circle cx="64" cy="64" r="14" fill="#B74126" opacity="0.82"/><ellipse cx="154" cy="62" rx="11" ry="6" fill="#26604E"/><ellipse cx="64" cy="126" rx="11" ry="6" fill="#26604E"/><text x="109" y="178" fill="#26604E" font-size="10.5" font-weight="700" text-anchor="middle">SEL TUMBUHAN (Dinding + Kloroplas)</text><ellipse cx="310" cy="95" rx="76" ry="58" fill="#E5B241" opacity="0.16" stroke="#B74126" stroke-width="2.2"/><circle cx="308" cy="92" r="20" fill="#B74126" opacity="0.82"/><ellipse cx="268" cy="70" rx="11" ry="5" fill="#B07712"/><ellipse cx="350" cy="116" rx="11" ry="5" fill="#B07712"/><text x="310" y="178" fill="#B74126" font-size="10.5" font-weight="700" text-anchor="middle">SEL HEWAN (Tanpa Dinding Sel)</text></svg>`,
    misconception: {
      myth: '“Sel tumbuhan hanya melakukan fotosintesis dan tidak melakukan respirasi seluler.”',
      truth: 'Salah! Sel tumbuhan memiliki <strong>kloroplas sekaligus mitokondria</strong> — mereka berfotosintesis saat ada cahaya, tetapi melakukan <strong>respirasi 24 jam penuh</strong> (siang & malam) untuk hidup!'
    },
    curiosity: {
      title: 'Sel Telur Burung Unta Bisa Dilihat Tanpa Mikroskop!',
      body: 'Walau rata-rata sel tubuh manusia berdiameter 10–30 mikrometer, satu butir kuning telur burung unta adalah sel tunggal raksasa berdiameter ~15 cm dengan berat lebih dari 1,4 kilogram!'
    },
    vocab: [
      { en: 'Chloroplast', id: 'Kloroplas' },
      { en: 'Mitochondria', id: 'Mitokondria' },
      { en: 'Osmosis', id: 'Osmosis' },
      { en: 'Prokaryote', id: 'Sel Prokariotik' }
    ],
    labId: 'bio-cells'
  },

  {
    id: 'bio-plants',
    subject: 'biology',
    number: 'Bab 12',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 8–9',
    osnDomain: 'Fisiologi Tumbuhan',
    shortTitle: 'Fotosintesis & Transportasi',
    title: 'Struktur Daun, Fotosintesis, Faktor Pembatas, Xilem–Floem & Respirasi',
    enTitle: 'Photosynthesis, Limiting Factors, Plant Transport & Cellular Respiration',
    syllabusCode: '8Bp · 9Bp.01 – 9Bp.05 · OSN Bio',
    strand: 'Biology · Plant Physiology',
    image: 'assets/images/unit-bio-systems.jpg',
    plateCaption: 'Anatomi daun palisade, stomata pengatur pertukaran gas, berkas pembuluh xilem–floem, dan siklus energi kehidupan.',
    summary: 'Memahami anatomi daun (palisade & stomata), reaksi fotosintesis, uji amilum Sachs/Ingenhouse, grafik faktor pembatas, xilem vs floem, dan respirasi aerob–anaerob.',
    overview: 'Fotosintesis adalah pintu masuk utama energi Matahari ke seluruh biosfer Bumi. Bab ini menghubungkan struktur jaringan daun (soal OSN-K 2025 #7!) dengan persamaan kimia fotosintesis, transpirasi xilem, translokasi floem, serta respirasi seluler.',
    objectives: [
      'Menghubungkan struktur lapisan daun (kutikula, mesofil palisade, spons, stomata) dengan efisiensi fotosintesis.',
      'Menuliskan persamaan kata dan simbol fotosintesis serta menjelaskan 3 faktor pembatas (cahaya, CO₂, suhu).',
      'Membedakan fungsi berkas pembuluh Xilem (air & mineral satu arah ke atas) dan Floem (gula dua arah / translokasi).',
      'Membandingkan respirasi aerob (menghasilkan banyak energi) dengan respirasi anaerob / fermentasi.'
    ],
    concepts: [
      {
        index: 'Konsep 12.1',
        title: 'Adaptasi Daun & Mesofil Palisade (OSN-K 2025 #7)',
        body: 'Daun dirancang sangat tipis dan lebar untuk memaksimalkan tangkapan cahaya dan memperpendek jalur difusi gas CO₂.',
        bullets: [
          '<strong>Jaringan Palisade:</strong> sel tersusun rapat vertikal tepat di bawah epidermis atas dan kaya <strong>kloroplas</strong> → pusat utama fotosintesis.',
          '<strong>Stomata & Sel Penjaga:</strong> pori di epidermis bawah yang membuka saat sel penjaga turgid untuk masuknya CO₂ dan keluarnya O₂/uap air.'
        ]
      },
      {
        index: 'Konsep 12.2',
        title: 'Persamaan Fotosintesis & Uji Daun (Sachs)',
        body: 'Klorofil menyerap energi cahaya untuk mengubah air dan karbon dioksida menjadi glukosa (disimpan sebagai pati/amilum) dan oksigen.',
        bullets: [
          '<strong>6CO₂ + 6H₂O —(cahaya & klorofil)→ C₆H₁₂O₆ + 6O₂.</strong>',
          '<strong>Uji Yodium (Lugol):</strong> daun beramilum berubah warna menjadi <strong>biru kehitaman</strong> setelah klorofilnya dilarutkan dalam alkohol panas.'
        ]
      },
      {
        index: 'Konsep 12.3',
        title: 'Xilem (Transpirasi) vs Floem (Translokasi)',
        body: 'Tumbuhan berpembuluh memiliki dua jaringan pipa terpisah untuk distribusi bahan.',
        bullets: [
          '<strong>Xilem (sel mati berdinding lignin):</strong> mengangkut <em>air & ion mineral</em> satu arah dari akar ke daun lewat tarikan transpirasi.',
          '<strong>Floem (sel hidup berpelat tapis):</strong> mengangkut <em>sukrosa/hasil fotosintesis</em> dua arah dari daun ke akar, buah, dan tunas.'
        ]
      },
      {
        index: 'Konsep 12.4',
        title: 'Faktor Pembatas & Respirasi Seluler',
        body: 'Laju fotosintesis dibatasi oleh faktor yang persediaannya paling minim (Hukum Faktor Pembatas Blackman).',
        bullets: [
          '<strong>Suhu terlalu tinggi (> 45 °C):</strong> enzim fotosintesis mengalami <strong>denaturasi</strong> sehingga laju anjlok tajam menuju nol!',
          '<strong>Respirasi Aerob (Mitokondria):</strong> C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energi (36–38 ATP).'
        ]
      }
    ],
    formula: {
      title: 'Fotosintesis vs Respirasi Aerob',
      equation: '6CO₂ + 6H₂O ⇌ C₆H₁₂O₆ + 6O₂',
      variables: [
        { symbol: '→ Kanan', desc: 'Fotosintesis di Kloroplas (menyerap energi cahaya — endotermik)' },
        { symbol: '← Kiri', desc: 'Respirasi Aerob di Mitokondria (melepas energi ATP — eksotermik)' },
        { symbol: 'Mg²⁺ & NO₃⁻', desc: 'Ion Magnesium pembentuk klorofil; Nitrat pembentuk asam amino/protein' }
      ],
      example: 'Contoh Cambridge: Jika intensitas cahaya tinggi tetapi laju O₂ sudah mendatar (plateau), faktor pembatasnya bergeser ke kadar CO₂ atau suhu!'
    },
    diagramTitle: 'Fig. 12.1 — Grafik Faktor Pembatas Fotosintesis',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="44" y1="150" x2="390" y2="150" stroke="#1E1713" stroke-width="1.6"/><line x1="44" y1="150" x2="44" y2="20" stroke="#1E1713" stroke-width="1.6"/><path d="M44 150 C95 100, 145 56, 200 56 L370 56" stroke="#26604E" stroke-width="3" fill="none"/><line x1="200" y1="56" x2="200" y2="150" stroke="#B74126" stroke-dasharray="4 3"/><text x="122" y="132" fill="#26604E" font-size="10" font-weight="700" text-anchor="middle">Cahaya Pembatas</text><text x="292" y="45" fill="#B74126" font-size="10" font-weight="700" text-anchor="middle">Plateau: CO₂ / Suhu Pembatas</text><text x="218" y="174" fill="#4D423A" font-size="10" font-family="monospace" text-anchor="middle">INTENSITAS CAHAYA →</text></svg>`,
    misconception: {
      myth: '“Tumbuhan mendapatkan sebagian besar berat tubuhnya dari tanah yang diserap akar.”',
      truth: 'Faktanya, lebih dari 90% massa kering pohon berasal dari gas <strong>karbon dioksida (CO₂) di udara</strong> dan air (H₂O) yang dirakit menjadi selulosa lewat fotosintesis!'
    },
    curiosity: {
      title: 'Lebih dari 50% Oksigen Bumi Berasal dari Lautan!',
      body: 'Meski hutan hujan sering disebut paru-paru dunia, lebih dari separuh oksigen yang kita hirup setiap hari diproduksi oleh fitoplankton mikroskopis yang berfotosintesis di permukaan samudra.'
    },
    vocab: [
      { en: 'Palisade Mesophyll', id: 'Jaringan Palisade' },
      { en: 'Limiting Factor', id: 'Faktor Pembatas' },
      { en: 'Transpiration (Xylem)', id: 'Transpirasi (Xilem)' },
      { en: 'Translocation (Phloem)', id: 'Translokasi (Floem)' }
    ],
    labId: 'bio-plants'
  },

  {
    id: 'bio-human',
    subject: 'biology',
    number: 'Bab 13',
    stage: '8',
    gradeLabel: 'Kelas VIII · Stage 8',
    osnDomain: 'Fisiologi Manusia',
    shortTitle: 'Sistem Organ Manusia',
    title: 'Pencernaan Enzimatis, Peredaran Darah Ganda, Pernapasan & Ekskresi',
    enTitle: 'Human Organ Systems: Digestion, Circulation, Gas Exchange & Excretion',
    syllabusCode: '8Bs.01 – 8Bs.04 · OSN Bio',
    strand: 'Biology · Human Physiology',
    image: 'assets/images/unit-bio-systems.jpg',
    plateCaption: 'Sistem sirkulasi ganda jantung 4 ruang, kapiler alveolus paru-paru, serta kerja spesifik enzim pencernaan.',
    summary: 'Menguasai enzim pencernaan (amilase, pepsin, lipase), uji zat makanan, sirkulasi darah ganda (jantung 4 ruang & pembuluh), difusi gas alveolus, serta nefron ginjal.',
    overview: 'Tubuh manusia adalah orkestra sistem organ yang saling menopang homeostasis. Pelajari cara enzim memecah makromolekul pada pH spesifik, perjalanan darah melalui sirkulasi paru & sistemik, serta penyaringan urin di ginjal.',
    objectives: [
      'Menyebutkan peran enzim Amilase, Protease (Pepsin/Tripsin), Lipase, serta cairan empedu dalam sistem pencernaan.',
      'Menelusuri jalur peredaran darah ganda melalui 4 ruang jantung dan membandingkan struktur arteri, vena, dan kapiler.',
      'Menjelaskan mekanisme inspirasi–ekspirasi diafragma dan adaptasi alveolus untuk difusi O₂ dan CO₂.',
      'Mengurutkan 3 tahap pembentukan urin pada nefron ginjal (filtrasi, reabsorpsi, augmentasi).'
    ],
    concepts: [
      {
        index: 'Konsep 13.1',
        title: 'Enzim Pencernaan & Uji Nutrisi (Cambridge)',
        body: 'Enzim bekerja spesifik (model <em>Lock & Key</em>) dan memiliki suhu serta pH optimum masing-masing.',
        bullets: [
          '<strong>Amilase (mulut & pankreas, pH ~7):</strong> Amilum → Maltosa. <strong>Pepsin (lambung, pH ~2):</strong> Protein → Peptida. <strong>Lipase (usus halus, pH ~8):</strong> Lemak → Asam lemak + Gliserol.',
          '<strong>Uji Makanan:</strong> Amilum (Lugol → biru tua), Glukosa (Benedict dipanaskan → merah bata), Protein (Biuret → ungu).'
        ]
      },
      {
        index: 'Konsep 13.2',
        title: 'Peredaran Darah Ganda & Jantung 4 Ruang',
        body: 'Manusia memiliki peredaran darah tertutup dan ganda (darah melewati jantung 2 kali dalam 1 siklus utuh).',
        bullets: [
          '<strong>Sirkulasi Pulmonal:</strong> Bilik kanan → Arteri pulmonalis (miskin O₂!) → Paru-paru → Vena pulmonalis (kaya O₂!) → Serambi kiri.',
          '<strong>Bilik Kiri berdinding otot paling tebal</strong> karena memompa darah bertekanan tinggi ke seluruh tubuh melalui Aorta.'
        ]
      },
      {
        index: 'Konsep 13.3',
        title: 'Pernapasan & Pertukaran Gas di Alveolus',
        body: 'Saat inspirasi, diafragma berkontraksi (mendatar) → volume rongga dada membesar → tekanan udara paru turun → udara masuk!',
        bullets: [
          '<strong>Adaptasi Alveolus:</strong> jumlah ratusan juta (luas permukaan sangat besar), dinding setebal 1 lapis sel, lembap, dan dikelilingi jaringan kapiler padat.'
        ]
      },
      {
        index: 'Konsep 13.4',
        title: 'Ekskresi & Nefron Ginjal',
        body: 'Ginjal menyaring urea, garam berlebih, dan air untuk menjaga keseimbangan cairan tubuh.',
        bullets: [
          '<strong>1. Filtrasi (Glomerulus):</strong> menghasilkan urin primer (masih ada glukosa).',
          '<strong>2. Reabsorpsi (Tubulus Proksimal):</strong> penyerapan kembali 100% glukosa & asam amino → urin sekunder.',
          '<strong>3. Augmentasi (Tubulus Distal):</strong> penambahan zat sisa/ion → urin sesungguhnya.'
        ]
      }
    ],
    formula: {
      title: 'Curah Jantung & Efisiensi Enzim',
      equation: 'CO = HR × SV   |   V_tidal ≈ 500 mL',
      variables: [
        { symbol: 'CO', desc: 'Cardiac Output — volume darah dipompa per menit (mL/menit)' },
        { symbol: 'HR', desc: 'Heart Rate — denyut jantung per menit (istirahat ≈ 70 BPM)' },
        { symbol: 'SV', desc: 'Stroke Volume — volume darah per satu denyut (≈ 70 mL)' }
      ],
      example: 'Saat istirahat (70 BPM × 70 mL) jantung memompa ~4,9 liter darah tiap menit — dan bisa melonjak 4× lipat saat olahraga!'
    },
    diagramTitle: 'Fig. 13.1 — Kurva pH Optimum Pepsin (Lambung) vs Amilase',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="40" y1="150" x2="395" y2="150" stroke="#1E1713" stroke-width="1.5"/><line x1="40" y1="150" x2="40" y2="20" stroke="#1E1713" stroke-width="1.5"/><path d="M55 150 Q92 22 135 150" stroke="#B74126" stroke-width="2.8" fill="#B74126" fill-opacity="0.12"/><path d="M180 150 Q245 24 310 150" stroke="#26604E" stroke-width="2.8" fill="#26604E" fill-opacity="0.12"/><text x="95" y="34" fill="#B74126" font-size="10" font-weight="700" text-anchor="middle">Pepsin (pH 2)</text><text x="245" y="34" fill="#26604E" font-size="10" font-weight="700" text-anchor="middle">Amilase (pH 7)</text><text x="218" y="174" fill="#4D423A" font-size="10" font-family="monospace" text-anchor="middle">SKALA pH (1 → 14)</text></svg>`,
    misconception: {
      myth: '“Semua pembuluh arteri selalu membawa darah kaya oksigen, dan semua vena miskin oksigen.”',
      truth: 'Pengecualian wajib dihafal! <strong>Arteri Pulmonalis</strong> membawa darah miskin O₂ dari jantung ke paru-paru, sedangkan <strong>Vena Pulmonalis</strong> membawa darah kaya O₂ kembali ke jantung!'
    },
    curiosity: {
      title: 'Total Luas Permukaan Paru-Parumu Sebesar Lapangan Tenis!',
      body: 'Sekitar 300–500 juta kantung mikroskopis alveolus di dalam paru-paru manusia jika dibentangkan datar mencapai luas ~70 m² — membuat pertukaran oksigen berlangsung dalam sepersekian detik.'
    },
    vocab: [
      { en: 'Enzyme Denaturation', id: 'Denaturasi Enzim' },
      { en: 'Double Circulation', id: 'Peredaran Darah Ganda' },
      { en: 'Alveoli', id: 'Alveolus Paru-Paru' },
      { en: 'Nephron', id: 'Nefron Ginjal' }
    ],
    labId: 'bio-human'
  },

  {
    id: 'bio-nervous',
    subject: 'biology',
    number: 'Bab 14',
    stage: '8',
    gradeLabel: 'Kelas VIII–IX · Stage 8–9',
    osnDomain: 'Gerak, Saraf & Reproduksi',
    shortTitle: 'Sistem Gerak, Saraf & Reproduksi',
    title: 'Rangka, Otot Antagonis, Sistem Saraf & Refleks, serta Reproduksi Manusia',
    enTitle: 'Skeleton, Antagonistic Muscles, Nervous System, Reflex Arc & Human Reproduction',
    syllabusCode: '7Bs.06 · 8Bs.04 · 9Bp.01 · OSN Bio',
    strand: 'Biology · Coordination & Life',
    image: 'assets/images/unit-bio-systems.jpg',
    plateCaption: 'Sendi engsel siku dengan pasangan otot antagonis bisep–trisep, jalur lengkung refleks sumsum tulang belakang, dan reproduksi manusia.',
    summary: 'Menguasai jenis sendi & otot antagonis (bisep–trisep), struktur neuron & lengkung refleks (reflex arc), sistem hormon endokrin, serta reproduksi manusia, fertilisasi & siklus menstruasi.',
    overview: 'Bagaimana tanganmu langsung menarik diri dari benda panas dalam sepersekian detik, lalu menekuk siku secara presisi? Bab Biologi Kelas VIII–IX Cambridge 0893 & OSN ini memadukan mekanika rangka–otot antagonis, koordinasi saraf–hormon, hingga sistem reproduksi manusia.',
    objectives: [
      'Membedakan jenis sendi (engsel, peluru, putar, pelana) dan menjelaskan kerja otot antagonis bisep–trisep saat fleksi dan ekstensi lengan.',
      'Menelusuri struktur neuron dan membedakan jalur gerak sadar (melalui otak) dengan lengkung refleks cepat (melalui sumsum tulang belakang).',
      'Membandingkan koordinasi sistem saraf (impuls listrik cepat & singkat) dengan sistem hormon endokrin (zat kimia lewat darah & tahan lama).',
      'Menjelaskan organ reproduksi manusia, proses fertilisasi di tuba falopi, fungsi plasenta, serta hormon utama siklus menstruasi.'
    ],
    concepts: [
      {
        index: 'Konsep 14.1',
        title: 'Rangka, Sendi & Otot Antagonis (Bisep–Trisep)',
        body: 'Otot rangka melekat pada tulang melalui <em>tendon</em> dan bekerja berpasangan secara <strong>antagonis</strong> karena otot hanya bisa menarik (berkontraksi), tidak pernah mendorong!',
        bullets: [
          '<strong>Fleksi (menekuk siku):</strong> otot <strong>bisep berkontraksi</strong> (memendek & menebal) sementara <strong>trisep relaksasi</strong> (memanjang). <strong>Ekstensi (meluruskan siku):</strong> kebalikannya — trisep berkontraksi, bisep relaksasi!',
          '<strong>Jenis Sendi Gerak:</strong> <em>Sendi Engsel</em> (siku, lutut — 1 arah), <em>Sendi Peluru</em> (bahu, pinggul — segala arah), <em>Sendi Putar</em> (tulang atlas leher).'
        ]
      },
      {
        index: 'Konsep 14.2',
        title: 'Neuron, Sinapsis & Lengkung Refleks (Reflex Arc)',
        body: 'Impuls listrik mengalir searah dari <em>dendrit → badan sel → akson</em> (selubung mielin mempercepat hantaran) dan menyeberangi celah <em>sinapsis</em> melalui neurotransmitter kimia.',
        bullets: [
          '<strong>Gerak Sadar (Voluntary):</strong> Rangsang → Reseptor → Neuron Sensorik → <strong>Otak</strong> → Neuron Motorik → Efektor (otot/kelenjar).',
          '<strong>Gerak Refleks (Involuntary):</strong> Rangsang → Reseptor → Neuron Sensorik → <strong>Interneuron di Sumsum Tulang Belakang</strong> → Neuron Motorik → Efektor (super cepat melindungi tubuh!).'
        ]
      },
      {
        index: 'Konsep 14.3',
        title: 'Sistem Endokrin (Hormon) vs Sistem Saraf',
        body: 'Selain sinyal listrik saraf, tubuh mengoordinasikan organ secara kimiawi melalui <strong>hormon</strong> yang disekresikan kelenjar endokrin langsung ke aliran darah.',
        bullets: [
          '<strong>Saraf vs Hormon:</strong> Saraf bekerja <em>sangat cepat</em>, efek <em>singkat & lokal</em>; Hormon berjalan <em>lebih lambat</em> lewat darah namun efeknya <em>tahan lama & luas</em>.',
          '<strong>Hormon Kunci:</strong> <em>Insulin</em> (pankreas — menurunkan glukosa darah), <em>Adrenalin</em> (adrenal — memacu detak jantung saat darurat), <em>Hormon Pertumbuhan</em> (hipofisis).'
        ]
      },
      {
        index: 'Konsep 14.4',
        title: 'Reproduksi Manusia, Fertilisasi & Siklus Menstruasi',
        body: 'Reproduksi seksual menggabungkan sel sperma (haploid, n = 23) dan ovum (haploid, n = 23) melalui <strong>fertilisasi di tuba falopi (oviduk)</strong> membentuk zigot diploid (2n = 46).',
        bullets: [
          '<strong>Plasenta & Tali Pusar:</strong> mengalirkan O₂, glukosa, dan antibodi dari ibu ke janin serta membuang CO₂ dan urea — darah ibu dan janin <em>tidak pernah bercampur langsung</em>.',
          '<strong>Siklus Menstruasi (~28 hari):</strong> FSH mematangkan folikel; <em>Estrogen</em> menebalkan dinding rahim (endometrium); lonjakan <strong>LH memicu ovulasi (~hari ke-14)</strong>; <em>Progesteron</em> mempertahankan dinding rahim.'
        ]
      }
    ],
    formula: {
      title: 'Kecepatan Impuls Saraf & Kromosom Gamet',
      equation: 'v_impuls = d / t   |   Gamet (n = 23) + Gamet (n = 23) → Zigot (2n = 46)',
      variables: [
        { symbol: 'v_impuls', desc: 'Laju rambat impuls pada akson bermielin (≈ 80–120 m/s)' },
        { symbol: 't_refleks', desc: 'Waktu tanggap refleks spinal (≈ 0,03–0,05 s) jauh lebih singkat dari sadar (≈ 0,25 s)' },
        { symbol: '2n = 46', desc: 'Jumlah kromosom diploid manusia (23 pasang) pada sel tubuh & zigot' }
      ],
      example: 'Contoh OSN: Jika panjang lintasan lengkung refleks 1,6 m dan impuls merambat 80 m/s, waktu tempuh listrik saraf = 1,6 / 80 = 0,02 sekon!'
    },
    diagramTitle: 'Fig. 14.1 — Jalur Lengkung Refleks (Sumsum Tulang Belakang)',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="64" width="72" height="44" rx="8" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" stroke-width="1.8"/><text x="52" y="83" fill="var(--accent-crimson)" font-size="9.5" font-weight="700" text-anchor="middle">RESEPTOR</text><text x="52" y="97" fill="var(--ink-secondary)" font-size="8.5" text-anchor="middle">(Kulit / Panas)</text><path d="M88 76 Q142 36 168 62" stroke="var(--accent-cerulean)" stroke-width="2.4" fill="none"/><polygon points="169,63 160,57 165,52" fill="var(--accent-cerulean)"/><text x="128" y="40" fill="var(--accent-cerulean)" font-size="9" font-weight="700" text-anchor="middle">Neuron Sensorik</text><rect x="166" y="46" width="96" height="80" rx="14" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="2"/><text x="214" y="75" fill="var(--accent-gold)" font-size="9.5" font-weight="700" text-anchor="middle">SUMSUM</text><text x="214" y="89" fill="var(--accent-gold)" font-size="9.5" font-weight="700" text-anchor="middle">T. BELAKANG</text><text x="214" y="106" fill="var(--ink-secondary)" font-size="8.5" text-anchor="middle">(Interneuron)</text><path d="M262 104 Q306 138 330 106" stroke="var(--accent-emerald)" stroke-width="2.4" fill="none"/><polygon points="331,105 322,110 328,115" fill="var(--accent-emerald)"/><text x="300" y="138" fill="var(--accent-emerald)" font-size="9" font-weight="700" text-anchor="middle">Neuron Motorik</text><rect x="330" y="64" width="74" height="44" rx="8" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="1.8"/><text x="367" y="83" fill="var(--accent-emerald)" font-size="9.5" font-weight="700" text-anchor="middle">EFEKTOR</text><text x="367" y="97" fill="var(--ink-secondary)" font-size="8.5" text-anchor="middle">(Otot Menarik)</text><text x="210" y="168" fill="var(--ink-secondary)" font-size="9" font-family="monospace" text-anchor="middle">JALUR REFLEKS CEPAT — TANPA MENUNGGU OTAK SADAR</text></svg>`,
    misconception: {
      myth: '“Otot bisep mendorong tulang lengan ke bawah saat meluruskan tangan, dan refleks tetap menunggu keputusan sadar dari otak.”',
      truth: 'Otot rangka <strong>hanya dapat menarik (berkontraksi)</strong>, tidak pernah mendorong — lengan lurus karena <strong>otot trisep berkontraksi</strong>! Sedangkan gerak refleks langsung diproses <strong>interneuron di sumsum tulang belakang</strong> sebelum informasi nyeri tiba di otak.'
    },
    curiosity: {
      title: 'Impuls Sarafmu Melesat Lebih Cepat dari Mobil Balap Formula 1!',
      body: 'Akson saraf bermielin tebal di tubuh manusia menghantarkan sinyal listrik hingga 120 meter per detik (~432 km/jam) — membuat tanganmu menarik diri dari panci panas bahkan sebelum kamu sadar merasa sakit!'
    },
    vocab: [
      { en: 'Antagonistic Muscles', id: 'Otot Antagonis (Bisep–Trisep)' },
      { en: 'Reflex Arc', id: 'Lengkung Refleks' },
      { en: 'Synapse', id: 'Sinapsis' },
      { en: 'Fertilisation', id: 'Fertilisasi / Pembuahan' }
    ],
    labId: 'bio-nervous'
  },

  {
    id: 'bio-genetics',
    subject: 'biology',
    number: 'Bab 15',
    stage: '9',
    gradeLabel: 'Kelas IX · Stage 9',
    osnDomain: 'Genetika & Ekologi',
    shortTitle: 'Genetika Mendel & Ekosistem',
    title: 'DNA, Hukum Pewarisan Mendel, Seleksi Alam, Ekosistem & Bioteknologi',
    enTitle: 'DNA, Mendelian Genetics, Natural Selection, Ecology & Biotechnology',
    syllabusCode: '9Bs.01 – 9Be.04 · OSN Bio',
    strand: 'Biology · Genetics & Ecology',
    image: 'assets/images/unit-bio-cells.jpg',
    plateCaption: 'Untai ganda DNA, persilangan Punnett Mendel, seleksi alam, dan piramida aliran energi 10% dalam ekosistem.',
    summary: 'Menguasai DNA & kromosom, persilangan Monohibrid & Dihibrid (Punnett Square), seleksi alam & keanekaragaman hayati (OSN 2025), piramida energi 10%, serta bioteknologi.',
    overview: 'Mengapa sifat orang tua diwariskan dalam pola matematika yang teratur? Bab Kelas IX (Stage 9) dan OSN IPA Biologi ini memadukan genetika Mendel, evolusi seleksi alam (OSN-K 2025 #5), interaksi biotik–abiotik (OSN-K 2025 #2), hingga bioteknologi modern.',
    objectives: [
      'Menjelaskan hubungan kromosom, DNA, gen, alel dominan–resesif, genotipe, dan fenotipe.',
      'Menentukan rasio genotipe dan fenotipe keturunan F₁ dan F₂ pada persilangan monohibrid dan dihibrid dengan Punnett Square.',
      'Menganalisis aliran energi antar tingkat trofik (aturan 10%), interaksi biotik–abiotik, dan 3 tingkat keanekaragaman hayati.',
      'Membedakan bioteknologi konvensional (fermentasi tempe/yogurt/roti) dan modern (rekayasa genetika insulin).'
    ],
    concepts: [
      {
        index: 'Konsep 15.1',
        title: 'Gen, Alel & Persilangan Mendel (Punnett Square)',
        body: 'Setiap sifat dikendalikan sepasang alel: homozigot dominan (AA), heterozigot (Aa), atau homozigot resesif (aa).',
        bullets: [
          '<strong>Monohibrid (Aa × Aa):</strong> Rasio Genotipe <strong>1 AA : 2 Aa : 1 aa</strong> → Rasio Fenotipe dominan penuh <strong>3 : 1</strong> (atau 1 : 2 : 1 jika intermediet).',
          '<strong>Dihibrid (AaBb × AaBb):</strong> Rasio Fenotipe klasik Mendel = <strong>9 : 3 : 3 : 1</strong>.'
        ]
      },
      {
        index: 'Konsep 15.2',
        title: 'Seleksi Alam & Keanekaragaman Hayati (OSN-K 2025)',
        body: 'Individu dengan variasi genetik yang lebih adaptif terhadap lingkungan memiliki peluang hidup dan bereproduksi lebih besar.',
        bullets: [
          '<strong>3 Tingkat Keanekaragaman (OSN-K 2025 #3):</strong> <em>Gen</em> (varietas jagung tahan hama), <em>Spesies</em> (200 jenis burung), dan <em>Ekosistem</em> (hutan, sungai, rawa).',
          '<strong>Seleksi Alam (OSN-K 2025 #5):</strong> kupu-kupu <em>Biston betularia</em> gelap mendominasi hutan berjelaga karena tersamarkan dari predator.'
        ]
      },
      {
        index: 'Konsep 15.3',
        title: 'Aliran Energi Ekosistem & Aturan 10%',
        body: 'Energi mengalir satu arah dari Matahari → Produsen → Konsumen I → Konsumen II → Konsumen Puncak.',
        bullets: [
          '<strong>Aturan 10% (Lindeman):</strong> hanya ~10% energi yang diteruskan ke tingkat trofik berikutnya; ~90% hilang sebagai panas respirasi & gerak.',
          '<strong>Interaksi Biotik–Abiotik (OSN-K 2025 #2):</strong> rumput (biotik) menyerap air & mineral tanah (abiotik) untuk fotosintesis.'
        ]
      },
      {
        index: 'Konsep 15.4',
        title: 'Bioteknologi Konvensional vs Modern',
        body: 'Pemanfaatan makhluk hidup dan proses biologis untuk menghasilkan produk berguna bagi manusia.',
        bullets: [
          '<strong>Konvensional:</strong> <em>Rhizopus oryzae</em> (tempe), <em>Saccharomyces cerevisiae</em> (roti/tape), <em>Lactobacillus bulgaricus</em> (yogurt).',
          '<strong>Modern:</strong> teknologi DNA rekombinan memasukkan gen insulin manusia ke plasmid bakteri <em>E. coli</em>.'
        ]
      }
    ],
    formula: {
      title: 'Rasio Mendel & Piramida Energi 10%',
      equation: 'F₂ Mono = 3 : 1  |  Dihibrid = 9 : 3 : 3 : 1  |  E_n = E₀ × (0,1)ⁿ',
      variables: [
        { symbol: 'AA / Aa / aa', desc: 'Homozigot dominan, Heterozigot, Homozigot resesif' },
        { symbol: 'E_n', desc: 'Energi tersedia pada tingkat trofik ke-n (kJ)' },
        { symbol: '2ⁿ', desc: 'Jumlah macam gamet dari individu dengan n pasang alel heterozigot' }
      ],
      example: 'Contoh Ekologi: Jika produsen menyimpan 10.000 kJ energi, konsumen tingkat II hanya menerima 10.000 × 10% × 10% = 100 kJ!'
    },
    diagramTitle: 'Fig. 15.1 — Piramida Energi Ekosistem (Aturan 10%)',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="40,162 380,162 345,126 75,126" fill="#26604E" opacity="0.88"/><text x="210" y="149" fill="#FFFBF2" font-size="10.5" font-weight="700" text-anchor="middle">Produsen (Tumbuhan) · 10.000 kJ</text><polygon points="82,120 338,120 302,84 118,84" fill="#466183" opacity="0.88"/><text x="210" y="106" fill="#FFFBF2" font-size="10.5" font-weight="700" text-anchor="middle">Konsumen I (Herbivora) · 1.000 kJ</text><polygon points="126,78 294,78 260,44 160,44" fill="#CC9623" opacity="0.92"/><text x="210" y="65" fill="#1E1713" font-size="10" font-weight="700" text-anchor="middle">Konsumen II · 100 kJ</text><polygon points="168,38 252,38 210,12" fill="#B74126"/><text x="210" y="33" fill="#FFFBF2" font-size="9" font-weight="700" text-anchor="middle">10 kJ</text></svg>`,
    misconception: {
      myth: '“Sifat dominan berarti sifat yang paling sering muncul dan paling unggul di seluruh populasi.”',
      truth: 'Dominan hanya berarti alel tersebut <strong>menutupi ekspresi alel resesif</strong> pada kondisi heterozigot (Aa) — bukan selalu lebih umum (contoh: polidaktili 6 jari bersifat dominan namun sangat langka!).'
    },
    curiosity: {
      title: 'DNA di Dalam Tubuhmu Bisa Membentang ke Pluto Pulang-Pergi!',
      body: 'Jika seluruh untai DNA dari ~37 triliun sel di tubuh manusia disambung ujung ke ujung, panjangnya mencapai puluhan miliar kilometer — cukup untuk melintasi seluruh Tata Surya!'
    },
    vocab: [
      { en: 'Genotype & Phenotype', id: 'Genotipe & Fenotipe' },
      { en: 'Punnett Square', id: 'Diagram Punnett' },
      { en: 'Natural Selection', id: 'Seleksi Alam' },
      { en: 'Trophic Level', id: 'Tingkat Trofik' }
    ],
    labId: 'bio-genetics'
  },

  /* ===================== KIMIA (5 BAB) ===================== */
  {
    id: 'chem-matter',
    subject: 'chemistry',
    number: 'Bab 16',
    stage: '7',
    gradeLabel: 'Kelas VII · Stage 7',
    osnDomain: 'Zat & Pemisahan Campuran',
    shortTitle: 'Wujud Zat & Pemisahan',
    title: 'Teori Partikel Zat, Unsur–Senyawa–Campuran & Teknik Pemisahan',
    enTitle: 'States of Matter, Particle Theory & Separation Techniques',
    syllabusCode: '7Cm.01 – 7Cp.04 · 8Cm · OSN',
    strand: 'Chemistry · Matter & Mixtures',
    image: 'assets/images/unit-chem-atoms.jpg',
    plateCaption: 'Model susunan partikel padat–cair–gas, labu destilasi kaca klasik, dan pemisahan pigmen kromatografi.',
    summary: 'Menguasai model kinetik partikel padat–cair–gas, perubahan fisika vs kimia, perbedaan unsur–senyawa–campuran, serta 5 metode pemisahan campuran (filtrasi, destilasi, kromatografi, kristalisasi, sublimasi).',
    overview: 'Mengapa parfum di sudut kelas cepat tercium sementara balok besi mempertahankan bentuknya? Kimia Cambridge Stage 7 memulai dari Model Partikel Zat, lalu berlanjut ke cara ahli kimia memisahkan campuran nyata secara presisi di laboratorium.',
    objectives: [
      'Menjelaskan susunan, jarak, dan gerakan partikel pada wujud padat, cair, dan gas serta perubahan wujudnya.',
      'Membedakan Unsur (Element), Senyawa (Compound), dan Campuran (Mixture) beserta contoh rumus kimianya.',
      'Memilih teknik pemisahan campuran yang tepat: filtrasi, kristalisasi, destilasi, sublimasi, atau kromatografi kertas.',
      'Menghitung faktor retensi (R_f) pada kromatografi kertas untuk mengidentifikasi zat pewarna murni vs campuran.'
    ],
    concepts: [
      {
        index: 'Konsep 16.1',
        title: 'Teori Partikel Zat (Padat · Cair · Gas)',
        body: 'Semua materi tersusun atas partikel mikroskopis yang terus bergerak; energi kinetiknya meningkat seiring kenaikan suhu.',
        bullets: [
          '<strong>Padat:</strong> partikel tersusun teratur rapat, hanya bergetar di tempat → bentuk & volume tetap.',
          '<strong>Cair:</strong> partikel rapat namun acak & saling meluncur → volume tetap, bentuk mengikuti wadah.',
          '<strong>Gas:</strong> partikel berjauhan dan melesat sangat cepat ke segala arah → mudah dimampatkan & mengisi seluruh ruang.'
        ]
      },
      {
        index: 'Konsep 16.2',
        title: 'Unsur, Senyawa & Campuran',
        body: 'Klasifikasi materi berdasarkan jenis atom penyusun dan ikatan kimianya.',
        bullets: [
          '<strong>Unsur:</strong> 1 jenis atom saja (Fe, O₂, Au). <strong>Senyawa:</strong> ≥ 2 unsur terikat kimia dengan rasio tetap (H₂O, NaCl, CO₂) — sifatnya jauh berbeda dari unsur pembentuknya!',
          '<strong>Campuran:</strong> gabungan fisik tanpa ikatan kimia baru; rasio bebas dan mudah dipisahkan secara fisika.'
        ]
      },
      {
        index: 'Konsep 16.3',
        title: 'Teknik Pemisahan Campuran (Cambridge Lab)',
        body: 'Pemilihan alat pemisah bergantung pada perbedaan sifat fisika (ukuran partikel, titik didih, atau kelarutan).',
        bullets: [
          '<strong>Filtrasi:</strong> memisahkan padatan tak larut (pasir + air). <strong>Kristalisasi:</strong> memisahkan padatan terlarut (garam dari air laut).',
          '<strong>Destilasi:</strong> berdasarkan <em>perbedaan titik didih</em> (alkohol 78 °C & air 100 °C). <strong>Sublimasi:</strong> kapur barus / iodin kotor.'
        ]
      },
      {
        index: 'Konsep 16.4',
        title: 'Kromatografi Kertas & Nilai R_f',
        body: 'Memisahkan campuran pewarna/tinta berdasarkan perbedaan kecepatan rambat zat dalam pelarut (fase gerak) pada kertas (fase diam).',
        bullets: [
          '<strong>Nilai R_f = jarak tempuh noda zat / jarak tempuh pelarut</strong> (selalu bernilai antara 0 dan 1!).',
          'Zat murni menghasilkan tepat <strong>1 noda</strong>; tinta campuran terpecah menjadi 2 noda atau lebih.'
        ]
      }
    ],
    formula: {
      title: 'Faktor Retensi Kromatografi (R_f)',
      equation: 'R_f = d_zat / d_pelarut   (0 < R_f < 1)',
      variables: [
        { symbol: 'd_zat', desc: 'Jarak dari garis pensil awal ke pusat noda zat (cm)' },
        { symbol: 'd_pelarut', desc: 'Jarak dari garis pensil awal ke batas atas pelarut (solvent front)' },
        { symbol: 'Garis pensil', desc: 'Wajib memakai pensil grafit (bukan tinta!) karena grafit tidak larut air' }
      ],
      example: 'Contoh Cambridge: Jika noda biru bergerak 4,5 cm sedangkan batas pelarut 9,0 cm → R_f = 4,5 / 9,0 = 0,50!'
    },
    diagramTitle: 'Fig. 16.1 — Susunan Partikel Padat, Cair & Gas',
    diagramSvg: `<svg viewBox="0 0 420 175" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="24" width="110" height="110" rx="10" fill="#FAF3E3" stroke="#B74126" stroke-width="1.8"/><g fill="#B74126"><circle cx="45" cy="52" r="9"/><circle cx="75" cy="52" r="9"/><circle cx="105" cy="52" r="9"/><circle cx="45" cy="80" r="9"/><circle cx="75" cy="80" r="9"/><circle cx="105" cy="80" r="9"/><circle cx="45" cy="108" r="9"/><circle cx="75" cy="108" r="9"/><circle cx="105" cy="108" r="9"/></g><text x="75" y="156" fill="#B74126" font-size="10.5" font-weight="700" text-anchor="middle">PADAT (Teratur)</text><rect x="155" y="24" width="110" height="110" rx="10" fill="#FAF3E3" stroke="#3B5984" stroke-width="1.8"/><g fill="#3B5984"><circle cx="182" cy="112" r="9"/><circle cx="206" cy="116" r="9"/><circle cx="232" cy="110" r="9"/><circle cx="192" cy="90" r="9"/><circle cx="218" cy="92" r="9"/><circle cx="242" cy="88" r="9"/><circle cx="176" cy="70" r="9"/><circle cx="206" cy="68" r="9"/></g><text x="210" y="156" fill="#3B5984" font-size="10.5" font-weight="700" text-anchor="middle">CAIR (Acak Rapat)</text><rect x="290" y="24" width="110" height="110" rx="10" fill="#FAF3E3" stroke="#26604E" stroke-width="1.8"/><g fill="#26604E"><circle cx="318" cy="48" r="8"/><circle cx="372" cy="56" r="8"/><circle cx="342" cy="88" r="8"/><circle cx="314" cy="114" r="8"/><circle cx="376" cy="112" r="8"/></g><text x="345" y="156" fill="#26604E" font-size="10.5" font-weight="700" text-anchor="middle">GAS (Bebas Cepat)</text></svg>`,
    misconception: {
      myth: '“Ketika es mencair menjadi air, partikel-partikel air ikut meleleh dan membesar.”',
      truth: 'Partikel (molekul H₂O) sendiri <strong>TIDAK berubah ukuran atau meleleh</strong> — yang berubah hanyalah energi gerak dan gaya tarik antar partikel sehingga mereka bebas meluncur!'
    },
    curiosity: {
      title: 'Mengapa Garis Start Kromatografi Wajib Ditulis dengan Pensil?',
      body: 'Jika kamu menggambar garis awal dengan pulpen, tinta pulpen ikut larut terbawa air dan mengacaukan hasil pemisahan. Grafit pensil tidak larut dalam pelarut sehingga tetap diam di tempat!'
    },
    vocab: [
      { en: 'Compound', id: 'Senyawa' },
      { en: 'Distillation', id: 'Destilasi / Penyulingan' },
      { en: 'Chromatography', id: 'Kromatografi' },
      { en: 'Sublimation', id: 'Sublimasi' }
    ],
    labId: 'chem-matter'
  },

  {
    id: 'chem-atoms',
    subject: 'chemistry',
    number: 'Bab 17',
    stage: '8',
    gradeLabel: 'Kelas VIII–IX · Stage 8–9',
    osnDomain: 'Struktur Atom & Ikatan',
    shortTitle: 'Atom, Tabel Periodik & Ikatan',
    title: 'Struktur Atom (p⁺, n⁰, e⁻), Konfigurasi Elektron, Tabel Periodik & Ikatan',
    enTitle: 'Atomic Structure, Periodic Table, Electron Shells & Chemical Bonding',
    syllabusCode: '8Cm.01 – 9Cm.05 · OSN Chem',
    strand: 'Chemistry · Atomic Structure',
    image: 'assets/images/unit-chem-atoms.jpg',
    plateCaption: 'Model kulit elektron Bohr (2, 8, 8) mengelilingi inti atom proton–neutron serta kisi kristal ionik.',
    summary: 'Memahami partikel subatomik (proton, neutron, elektron), nomor atom & massa, konfigurasi kulit K–L–M (unsur 1–20), golongan & periode Tabel Periodik, serta ikatan ionik vs kovalen.',
    overview: 'Mengapa logam Natrium meledak saat menyentuh air sementara gas Neon sangat tenang? Rahasianya terletak pada jumlah elektron di kulit terluar (elektron valensi)! Bab ini membuka kunci membaca Tabel Periodik layaknya ahli kimia Cambridge.',
    objectives: [
      'Menentukan jumlah proton, elektron, dan neutron suatu atom atau ion dari notasi nomor atom (Z) dan nomor massa (A).',
      'Menuliskan konfigurasi elektron kulit (aturan 2, 8, 8) untuk 20 unsur pertama dan menentukan letak Golongan & Periode.',
      'Menjelaskan kecenderungan sifat Golongan I (Logam Alkali), Golongan VII (Halogen), dan Golongan VIII/0 (Gas Mulia).',
      'Membedakan pembentukan Ikatan Ionik (serah-terima elektron logam + nonlogam) dengan Ikatan Kovalen (pemakaian bersama elektron).'
    ],
    concepts: [
      {
        index: 'Konsep 17.1',
        title: 'Proton, Neutron & Elektron (Notasi Atom)',
        body: 'Inti atom berada di pusat berisi proton (+) dan neutron (0), sementara elektron (−) mengorbit pada kulit energi.',
        bullets: [
          '<strong>Nomor Atom (Z)</strong> = jumlah Proton (= jumlah Elektron pada atom netral).',
          '<strong>Nomor Massa (A)</strong> = Proton + Neutron → maka <strong>Neutron = A − Z</strong>!',
          '<strong>Isotop:</strong> atom unsur sama (Z sama) tetapi jumlah neutron berbeda (A berbeda, mis. Karbon-12 & Karbon-14).'
        ]
      },
      {
        index: 'Konsep 17.2',
        title: 'Konfigurasi Elektron & Tabel Periodik',
        body: 'Untuk unsur Z = 1 sampai 20, kulit elektron terisi berurutan maksimal <strong>2, 8, 8, 2</strong>.',
        bullets: [
          '<strong>Jumlah kulit terisi</strong> = Nomor <strong>Periode</strong> (baris mendatar).',
          '<strong>Elektron valensi (kulit terluar)</strong> = Nomor <strong>Golongan</strong> (kolom tegak) — penentu sifat kimia! Contoh: Natrium (Z=11 → 2, 8, 1) → Periode 3, Golongan I.'
        ]
      },
      {
        index: 'Konsep 17.3',
        title: 'Ikatan Ionik (Logam + Nonlogam)',
        body: 'Atom berusaha mencapai konfigurasi stabil seperti Gas Mulia (oktet 8 elektron terluar / duplet 2).',
        bullets: [
          '<strong>Serah-Terima Elektron:</strong> Logam melepas elektron membentuk <em>Kation (+)</em>; Nonlogam menerima elektron membentuk <em>Anion (−)</em>.',
          'Contoh NaCl: Na (2,8,1) melepas 1 e⁻ → Na⁺ (2,8); Cl (2,8,7) menerima 1 e⁻ → Cl⁻ (2,8,8) → tarik-menarik elektrostatis kuat!'
        ]
      },
      {
        index: 'Konsep 17.4',
        title: 'Ikatan Kovalen (Nonlogam + Nonlogam)',
        body: 'Sesama atom nonlogam mencapai kestabilan dengan <strong>berbagi pasangan elektron</strong>.',
        bullets: [
          'Contoh: <strong>H₂O</strong> (2 ikatan tunggal), <strong>CO₂</strong> (ikatan rangkap dua O=C=O), <strong>CH₄</strong> (metana), dan <strong>N₂</strong> (ikatan rangkap tiga).'
        ]
      }
    ],
    formula: {
      title: 'Notasi Atom, Neutron & Konfigurasi Kulit',
      equation: 'p⁺ = Z  |  n⁰ = A − Z  |  Kulit: 2 · 8 · 8 · 2',
      variables: [
        { symbol: 'Z', desc: 'Nomor Atom — identitas unsur (jumlah proton)' },
        { symbol: 'A', desc: 'Nomor Massa — jumlah total proton + neutron di inti' },
        { symbol: 'Ion X⁺ / X⁻', desc: 'Kation (+) melepas elektron; Anion (−) menerima elektron' }
      ],
      example: 'Contoh Cambridge: Klorin-35 (Z = 17, A = 35) memiliki 17 proton, 18 neutron (35−17), konfigurasi 2, 8, 7 → Golongan VII, Periode 3!'
    },
    diagramTitle: 'Fig. 17.1 — Model Kulit Elektron Natrium (₁₁Na: 2, 8, 1)',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="210" cy="95" r="76" stroke="#3B5984" stroke-width="1.3" stroke-dasharray="4 3"/><circle cx="210" cy="95" r="52" stroke="#3B5984" stroke-width="1.4"/><circle cx="210" cy="95" r="28" stroke="#3B5984" stroke-width="1.4"/><circle cx="210" cy="95" r="15" fill="#B74126"/><text x="210" y="99" fill="#FFFBF2" font-size="10" font-weight="700" font-family="monospace" text-anchor="middle">11p⁺</text><circle cx="210" cy="67" r="4.5" fill="#E5B241"/><circle cx="210" cy="123" r="4.5" fill="#E5B241"/><circle cx="210" cy="43" r="4.5" fill="#3B5984"/><circle cx="210" cy="147" r="4.5" fill="#3B5984"/><circle cx="158" cy="95" r="4.5" fill="#3B5984"/><circle cx="262" cy="95" r="4.5" fill="#3B5984"/><circle cx="173" cy="58" r="4.5" fill="#3B5984"/><circle cx="247" cy="58" r="4.5" fill="#3B5984"/><circle cx="173" cy="132" r="4.5" fill="#3B5984"/><circle cx="247" cy="132" r="4.5" fill="#3B5984"/><circle cx="286" cy="95" r="6" fill="#B74126" stroke="#E5B241" stroke-width="2"/><text x="348" y="98" fill="#B74126" font-size="10" font-weight="700" text-anchor="middle">1 e⁻ valensi</text></svg>`,
    misconception: {
      myth: '“Ketika atom membentuk ion positif (mis. Na⁺), artinya atom tersebut mendapatkan tambahan 1 proton.”',
      truth: 'Jumlah proton di inti TIDAK berubah pada reaksi kimia! Ion Na⁺ terbentuk karena atom Natrium <strong>melepas 1 elektron bermuatan negatif (−)</strong> sehingga muatan positifnya unggul +1.'
    },
    curiosity: {
      title: '99,999999999999% Volume Atom Adalah Ruang Kosong!',
      body: 'Jika inti sebuah atom diperbesar seukuran kelereng di tengah lapangan sepak bola, elektron terluarnya akan mengorbit sejauh tribun luar stadion!'
    },
    vocab: [
      { en: 'Atomic Number (Z)', id: 'Nomor Atom' },
      { en: 'Valence Electron', id: 'Elektron Valensi' },
      { en: 'Ionic Bonding', id: 'Ikatan Ionik' },
      { en: 'Covalent Bonding', id: 'Ikatan Kovalen' }
    ],
    labId: 'chem-atoms'
  },

  {
    id: 'chem-acids',
    subject: 'chemistry',
    number: 'Bab 18',
    stage: '7',
    gradeLabel: 'Kelas VII–VIII · Stage 7–8',
    osnDomain: 'Asam, Basa & Garam',
    shortTitle: 'Asam, Basa & Skala pH',
    title: 'Larutan Asam, Basa, Indikator Universal, Skala pH & Reaksi Netralisasi',
    enTitle: 'Acids, Alkalis, Universal Indicators, pH Scale & Neutralisation',
    syllabusCode: '7Cc.01 – 7Cc.04 · 9Cc · OSN',
    strand: 'Chemistry · Acids & Alkalis',
    image: 'assets/images/unit-chem-reactions.jpg',
    plateCaption: 'Spektrum warna indikator universal pH 1–14 pada labu Erlenmeyer serta buret titrasi netralisasi asam–basa.',
    summary: 'Mengenal sifat asam (ion H⁺) vs basa/alkali (ion OH⁻), kertas lakmus & indikator universal pH 0–14, reaksi netralisasi membentuk garam + air, serta aplikasi antasida & tanah pertanian.',
    overview: 'Dari jus jeruk asam hingga sabun basa dan obat maag antasida, kimia Asam–Basa hadir di sekitar kita setiap hari. Pelajari skala pH logaritmik, cara menamai garam hasil netralisasi, serta dampak hujan asam pada lingkungan.',
    objectives: [
      'Mengidentifikasi sifat asam (pH < 7, ion H⁺, memerahkan lakmus biru) dan basa/alkali (pH > 7, ion OH⁻, membirukan lakmus merah).',
      'Menafsirkan warna indikator universal (merah → kuning → hijau pH 7 → biru → ungu) dan indikator alami (kubis ungu/kunyit).',
      'Menuliskan persamaan reaksi netralisasi: Asam + Basa → Garam + Air (mis. HCl + NaOH → NaCl + H₂O).',
      'Menjelaskan aplikasi netralisasi di kehidupan nyata: obat maag (Mg(OH)₂), kapur pertanian pada tanah asam, dan pasta gigi.'
    ],
    concepts: [
      {
        index: 'Konsep 18.1',
        title: 'Skala pH (0–14) & Indikator Universal',
        body: 'Skala pH mengukur tingkat keasaman atau kebasaan larutan berbasis konsentrasi ion hidrogen (H⁺).',
        bullets: [
          '<strong>pH 0–3 (Merah/Oranye):</strong> Asam Kuat (HCl lambung, H₂SO₄ aki). <strong>pH 4–6 (Kuning):</strong> Asam Lemah (cuka, jeruk).',
          '<strong>pH 7 (Hijau):</strong> Netral (air murni, larutan NaCl).',
          '<strong>pH 8–11 (Biru):</strong> Basa Lemah (baking soda, sabun). <strong>pH 12–14 (Ungu):</strong> Basa Kuat (NaOH, pembersih saluran).'
        ]
      },
      {
        index: 'Konsep 18.2',
        title: 'Kertas Lakmus & Indikator Alami',
        body: 'Lakmus hanya menunjukkan asam/basa, sedangkan Indikator Universal menunjukkan <em>seberapa kuat</em> asam/basanya.',
        bullets: [
          '<strong>Aturan Cepat Lakmus:</strong> Asam → Me<strong>r</strong>ah (A-R); Basa → <strong>B</strong>iru (B-B)!',
          '<strong>Ekstrak Kubis Ungu:</strong> berwarna merah muda di asam, ungu di netral, dan hijau/kuning di basa.'
        ]
      },
      {
        index: 'Konsep 18.3',
        title: 'Reaksi Netralisasi & Penamaan Garam (Cambridge)',
        body: 'Ketika asam dicampur basa dalam jumlah tepat, ion H⁺ dan OH⁻ bergabung membentuk molekul air (H₂O) netral!',
        bullets: [
          '<strong>Asam Klorida (HCl)</strong> → membentuk garam <strong>Klorida</strong> (NaCl).',
          '<strong>Asam Sulfat (H₂SO₄)</strong> → garam <strong>Sulfat</strong> (MgSO₄). <strong>Asam Nitrat (HNO₃)</strong> → garam <strong>Nitrat</strong> (KNO₃).'
        ]
      },
      {
        index: 'Konsep 18.4',
        title: 'Reaksi Asam dengan Logam & Karbonat',
        body: 'Dua reaksi kunci Kimia SMP Cambridge yang menghasilkan gas khas:',
        bullets: [
          '<strong>Asam + Logam → Garam + Gas Hidrogen (H₂):</strong> uji nyala api menghasilkan bunyi <em>squeaky pop</em>!',
          '<strong>Asam + Karbonat → Garam + Air + Gas CO₂:</strong> mengeruhkan air kapur (<em>limewater</em>)!'
        ]
      }
    ],
    formula: {
      title: 'Persamaan Inti Netralisasi & Gas',
      equation: 'Acid + Alkali → Salt + H₂O   |   H⁺ + OH⁻ → H₂O',
      variables: [
        { symbol: 'H⁺', desc: 'Ion hidrogen penentu sifat asam (pH < 7)' },
        { symbol: 'OH⁻', desc: 'Ion hidroksida penentu sifat basa/alkali (pH > 7)' },
        { symbol: 'ΔpH = 1', desc: 'Setiap turun 1 angka pH berarti larutan 10× lebih asam!' }
      ],
      example: 'Contoh Cambridge: Asam lambung berlebih (HCl) dinetralkan antasida Mg(OH)₂: 2HCl + Mg(OH)₂ → MgCl₂ + 2H₂O!'
    },
    diagramTitle: 'Fig. 18.1 — Spektrum Warna Indikator Universal (pH 1–14)',
    diagramSvg: `<svg viewBox="0 0 420 150" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="42" width="38" height="44" rx="4" fill="#C92A2A"/><rect x="58" y="42" width="38" height="44" rx="4" fill="#E8590C"/><rect x="98" y="42" width="38" height="44" rx="4" fill="#F08C00"/><rect x="138" y="42" width="38" height="44" rx="4" fill="#E5B241"/><rect x="178" y="42" width="64" height="44" rx="4" fill="#2B8A3E"/><rect x="244" y="42" width="38" height="44" rx="4" fill="#1C7ED6"/><rect x="284" y="42" width="38" height="44" rx="4" fill="#3B5984"/><rect x="324" y="42" width="38" height="44" rx="4" fill="#5F3DC4"/><rect x="364" y="42" width="38" height="44" rx="4" fill="#4B287B"/><text x="37" y="69" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">1</text><text x="117" y="69" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">4</text><text x="210" y="69" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">7 NETRAL</text><text x="303" y="69" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">11</text><text x="383" y="69" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">14</text><text x="90" y="114" fill="#B74126" font-size="10.5" font-weight="700" text-anchor="middle">← ASAM (pH &lt; 7)</text><text x="330" y="114" fill="#3B5984" font-size="10.5" font-weight="700" text-anchor="middle">BASA / ALKALI (pH &gt; 7) →</text></svg>`,
    misconception: {
      myth: '“Hanya asam kuat yang berbahaya dan korosif, sedangkan basa kuat seperti NaOH selalu aman.”',
      truth: 'Basa kuat (pH 13–14 seperti natrium hidroksida / soda api) <strong>sama korosif dan berbahayanya</strong> bagi kulit dan mata seperti asam kuat!'
    },
    curiosity: {
      title: 'Bunga Hydrangea Adalah Indikator pH Alami Raksasa!',
      body: 'Tanaman bunga Hydrangea (Hortensia) mekar berwarna <strong>biru</strong> bila tumbuh di tanah asam (pH < 6) dan berubah menjadi <strong>merah muda</strong> bila ditanam di tanah basa (pH > 7)!'
    },
    vocab: [
      { en: 'Universal Indicator', id: 'Indikator Universal' },
      { en: 'Neutralisation', id: 'Reaksi Netralisasi' },
      { en: 'Alkali (Soluble Base)', id: 'Basa Terlarut (Alkali)' },
      { en: 'Salt', id: 'Garam' }
    ],
    labId: 'chem-acids'
  },

  {
    id: 'chem-reactivity',
    subject: 'chemistry',
    number: 'Bab 19',
    stage: '9',
    gradeLabel: 'Kelas VIII–IX · Stage 8–9',
    osnDomain: 'Deret Reaktivitas & Korosi',
    shortTitle: 'Deret Reaktivitas Logam & Karat',
    title: 'Deret Reaktivitas Logam, Reaksi Pemindahan, Ekstraksi Bijih & Pencegahan Karat',
    enTitle: 'Metal Reactivity Series, Displacement Reactions, Ore Extraction & Rust Prevention',
    syllabusCode: '8Cc.03 · 9Cc.01 – 9Cc.04 · OSN Chem',
    strand: 'Chemistry · Metals & Reactivity',
    image: 'assets/images/unit-chem-reactions.jpg',
    plateCaption: 'Tangga kereaktifan logam dari Kalium hingga Emas, reaksi pemindahan tembaga(II) sulfat, dan proteksi korosi.',
    summary: 'Menguasai urutan Deret Reaktivitas Logam (K hingga Au), reaksi pemindahan (displacement), ekstraksi bijih logam (elektrolisis vs karbon), serta mekanisme & pencegahan karat besi.',
    overview: 'Mengapa emas berkilau ribuan tahun di dasar laut sementara paku besi cepat berkarat dan kalium meledak di air dingin? Bab Cambridge Stage 8–9 ini membuka rahasia Deret Reaktivitas Logam, reaksi pemindahan, ekstraksi industri, dan perlindungan korosi.',
    objectives: [
      'Mengurutkan Deret Reaktivitas Logam (K–Na–Ca–Mg–Al–[C]–Zn–Fe–[H]–Cu–Ag–Au) dari reaksinya terhadap air, uap air, dan asam encer.',
      'Memprediksi berlangsung atau tidaknya reaksi pemindahan (displacement reaction) antara suatu logam dan larutan garam logam lain.',
      'Menentukan metode ekstraksi logam dari bijih oksida: elektrolisis (di atas Karbon) vs reduksi karbon (di bawah Karbon).',
      'Menjelaskan syarat perkaratan besi (air + oksigen) dan metode pencegahan karat termasuk galvanisasi & perlindungan korban (sacrificial protection).'
    ],
    concepts: [
      {
        index: 'Konsep 19.1',
        title: 'Deret Reaktivitas Logam (Reactivity Series)',
        body: 'Logam diurutkan berdasarkan kecenderungannya melepas elektron membentuk ion positif — makin tinggi posisinya, makin dahsyat reaksinya!',
        bullets: [
          '<strong>Urutan Wajib Cambridge:</strong> <strong>K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; [Karbon] &gt; Zn &gt; Fe &gt; [Hidrogen] &gt; Cu &gt; Ag &gt; Au</strong>.',
          '<strong>Pola Reaksi:</strong> K, Na, Ca bereaksi cepat dengan <em>air dingin</em>; Mg–Fe bereaksi dengan <em>asam encer</em> menghasilkan gas H₂; Cu, Ag, Au (di bawah H) <strong>tidak bereaksi</strong> dengan asam encer!'
        ]
      },
      {
        index: 'Konsep 19.2',
        title: 'Reaksi Pemindahan (Displacement Reaction)',
        body: 'Logam yang <strong>lebih reaktif</strong> selalu mampu mendesak dan menggantikan logam yang <strong>kurang reaktif</strong> dari larutan garamnya atau senyawa oksidanya.',
        bullets: [
          '<strong>Contoh Bereaksi:</strong> <strong>Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)</strong> — larutan biru memudar menjadi hijau pucat dan logam besi dilapisi endapan tembaga merah bata!',
          '<strong>Contoh Tidak Bereaksi:</strong> Cu + ZnSO₄ → <em>Tidak ada reaksi</em> karena Tembaga berada di bawah Seng pada deret reaktivitas.'
        ]
      },
      {
        index: 'Konsep 19.3',
        title: 'Ekstraksi Logam dari Bijih (Elektrolisis vs Karbon)',
        body: 'Posisi <strong>Karbon [C]</strong> di antara Aluminium dan Seng menjadi batas penentu teknologi pertambangan logam.',
        bullets: [
          '<strong>Di atas Karbon (K, Na, Ca, Mg, Al):</strong> ikatan oksidanya terlalu kuat → wajib diekstraksi dengan <strong>Elektrolisis</strong> lelehan (berbiaya listrik tinggi).',
          '<strong>Di bawah Karbon (Zn, Fe, Cu):</strong> cukup dipanaskan dengan kokas/karbon di tanur tinggi (<em>2Fe₂O₃ + 3C → 4Fe + 3CO₂</em>). Emas (Au) ditemukan <em>murni</em> di alam!'
        ]
      },
      {
        index: 'Konsep 19.4',
        title: 'Korosi / Perkaratan Besi & Galvanisasi',
        body: 'Karat adalah oksida besi(III) terhidrasi berwarna cokelat rapuh yang terbentuk <strong>hanya jika Air (H₂O) DAN Oksigen (O₂) hadir bersamaan</strong> (dipercepat garam & hujan asam).',
        bullets: [
          '<strong>Penghalang Fisik:</strong> pengecatan, pelumasan oli, pelapisan plastik, atau paduan baja tahan karat (<em>stainless steel</em>).',
          '<strong>Galvanisasi & Perlindungan Korban:</strong> melapisi besi dengan <strong>Seng (Zn)</strong> atau memasang blok Magnesium pada lambung kapal — karena Zn/Mg lebih reaktif, mereka <em>berkorban teroksidasi lebih dulu</em> meski lapisan tergores!'
        ]
      }
    ],
    formula: {
      title: 'Kaidah Pemindahan Logam & Persamaan Karat',
      equation: 'A + BX → AX + B  (jika A > B)   |   4Fe + 3O₂ + xH₂O → 2Fe₂O₃·xH₂O',
      variables: [
        { symbol: 'A > B', desc: 'Logam A lebih tinggi daripada B dalam Deret Reaktivitas' },
        { symbol: 'CuSO₄(aq)', desc: 'Larutan tembaga(II) sulfat biru — memudar saat ion Cu²⁺ terdesak' },
        { symbol: 'Galvanisasi', desc: 'Pelapisan Seng (Zn) memberi proteksi penghalang sekaligus korban' }
      ],
      example: 'Contoh Cambridge: Pita Magnesium dicelup ke larutan CuSO₄ biru → Mg > Cu, maka Mg + CuSO₄ → MgSO₄ (bening) + Cu (endapan merah bata) + kalor!'
    },
    diagramTitle: 'Fig. 19.1 — Tangga Deret Reaktivitas Logam & Metode Ekstraksi',
    diagramSvg: `<svg viewBox="0 0 420 190" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="reactGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B74126"/><stop offset="50%" stop-color="#CC9623"/><stop offset="100%" stop-color="#26604E"/></linearGradient></defs><rect x="26" y="18" width="14" height="150" rx="7" fill="url(#reactGrad)"/><polygon points="33,10 25,22 41,22" fill="var(--accent-crimson)"/><text x="52" y="34" fill="var(--accent-crimson)" font-size="10" font-weight="700">K · Na · Ca · Mg · Al</text><rect x="224" y="20" width="174" height="24" rx="5" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" stroke-width="1.2"/><text x="311" y="36" fill="var(--accent-crimson)" font-size="9" font-weight="700" text-anchor="middle">Ekstraksi: ELEKTROLISIS</text><line x1="50" y1="58" x2="398" y2="58" stroke="var(--ink-muted)" stroke-width="1.2" stroke-dasharray="4 3"/><text x="52" y="75" fill="var(--accent-gold)" font-size="9.5" font-weight="700">[ KARBON (C) ] — Batas Reduksi</text><text x="52" y="103" fill="var(--accent-gold)" font-size="10" font-weight="700">Zn · Fe · (Pb)</text><rect x="224" y="88" width="174" height="24" rx="5" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.2"/><text x="311" y="104" fill="var(--accent-gold)" font-size="9" font-weight="700" text-anchor="middle">Ekstraksi: REDUKSI KARBON</text><line x1="50" y1="124" x2="398" y2="124" stroke="var(--ink-muted)" stroke-width="1.2" stroke-dasharray="4 3"/><text x="52" y="140" fill="var(--accent-cerulean)" font-size="9.5" font-weight="700">[ HIDROGEN (H) ] — Batas Asam</text><text x="52" y="164" fill="var(--accent-emerald)" font-size="10" font-weight="700">Cu · Ag · Au (Logam Mulia)</text><rect x="224" y="149" width="174" height="24" rx="5" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="1.2"/><text x="311" y="165" fill="var(--accent-emerald)" font-size="9" font-weight="700" text-anchor="middle">Tidak Bereaksi dgn Asam</text></svg>`,
    misconception: {
      myth: '“Besi tetap dapat berkarat di dalam air tanpa oksigen, dan jika lapisan seng galvanis tergores maka besi di bawahnya segera berkarat.”',
      truth: 'Perkaratan mutlak memerlukan <strong>air DAN oksigen sekaligus</strong>. Pada besi galvanis yang tergores, <strong>Seng (Zn) lebih reaktif daripada Besi (Fe)</strong> sehingga Zn tetap berkorban teroksidasi melindungi besi (<em>sacrificial protection</em>)!'
    },
    curiosity: {
      title: 'Mengapa Koin Emas Kapal Karam Tetap Berkilau Ribuan Tahun?',
      body: 'Emas (Au) berada di posisi terbawah Deret Reaktivitas sehingga hampir tidak mau melepaskan elektron ke air laut maupun oksigen — kontras ekstrem dengan Kalium (K) yang langsung menyala ungu saat menyentuh air!'
    },
    vocab: [
      { en: 'Reactivity Series', id: 'Deret Reaktivitas Logam' },
      { en: 'Displacement Reaction', id: 'Reaksi Pemindahan' },
      { en: 'Galvanising', id: 'Galvanisasi (Lapis Seng)' },
      { en: 'Sacrificial Protection', id: 'Perlindungan Korban' }
    ],
    labId: 'chem-reactivity'
  },

  {
    id: 'chem-reactions',
    subject: 'chemistry',
    number: 'Bab 20',
    stage: '9',
    gradeLabel: 'Kelas IX · Stage 8–9',
    osnDomain: 'Reaksi & Laju Kimia',
    shortTitle: 'Reaksi Kimia & Laju Reaksi',
    title: 'Hukum Kekekalan Massa, Penyetaraan Reaksi, Eksoterm–Endoterm & Laju Reaksi',
    enTitle: 'Conservation of Mass, Balancing Equations, Energy Changes & Reaction Rates',
    syllabusCode: '8Cc.01 – 9Cc.05 · OSN Chem',
    strand: 'Chemistry · Reactions & Kinetics',
    image: 'assets/images/unit-chem-reactions.jpg',
    plateCaption: 'Kesetimbangan massa reaksi kimia, teori tumbukan partikel, energi aktivasi, dan katalisator laboratorium.',
    summary: 'Menguasai Hukum Lavoisier (kekekalan massa), menyetarakan persamaan kimia, reaksi eksotermik vs endotermik, teori tumbukan & 4 faktor laju reaksi, serta zat aditif makanan.',
    overview: 'Dalam reaksi kimia, atom tidak pernah lenyap maupun muncul dari ketiadaan — mereka sekadar menata ulang ikatannya! Bab penutup Kimia SMP ini melatih penyetaraan reaksi, memprediksi perubahan suhu, dan mengendalikan kecepatan reaksi lewat Teori Tumbukan.',
    objectives: [
      'Menerapkan Hukum Kekekalan Massa (Lavoisier) untuk menghitung massa pereaksi atau produk pada sistem tertutup maupun terbuka.',
      'Menyetarakan persamaan reaksi kimia sederhana dengan koefisien (tanpa mengubah angka indeks rumus!).',
      'Membedakan reaksi Eksotermik (melepas panas, suhu naik) dengan reaksi Endotermik (menyerap panas, suhu turun).',
      'Menjelaskan 4 faktor yang mempercepat laju reaksi (suhu, konsentrasi, luas permukaan, katalis) menggunakan Teori Tumbukan.'
    ],
    concepts: [
      {
        index: 'Konsep 20.1',
        title: 'Hukum Kekekalan Massa (Lavoisier)',
        body: 'Total massa zat sebelum reaksi (reaktan) selalu tepat sama dengan total massa zat sesudah reaksi (produk).',
        bullets: [
          '<strong>Mengapa massa di timbangan terbuka tampak berkurang?</strong> Karena salah satu produknya berupa <em>gas</em> (mis. CO₂) yang lolos ke udara!',
          '<strong>Mengapa massa magnesium yang dibakar bertambah?</strong> Karena atom Mg mengikat gas <em>Oksigen (O₂)</em> dari udara membentuk MgO!'
        ]
      },
      {
        index: 'Konsep 20.2',
        title: 'Menyetarakan Persamaan Kimia',
        body: 'Jumlah setiap jenis atom di sisi kiri panah (reaktan) wajib sama dengan di sisi kanan (produk).',
        bullets: [
          '<strong>Aturan Emas:</strong> hanya boleh mengubah <strong>koefisien</strong> (angka besar di depan rumus), DILARANG mengubah angka indeks kecil!',
          'Contoh: <strong>2Mg + O₂ → 2MgO</strong> | <strong>CH₄ + 2O₂ → CO₂ + 2H₂O</strong>.'
        ]
      },
      {
        index: 'Konsep 20.3',
        title: 'Reaksi Eksotermik vs Endotermik',
        body: 'Pemutusan ikatan menyerap energi, sedangkan pembentukan ikatan baru melepaskan energi.',
        bullets: [
          '<strong>Eksotermik (keluar panas):</strong> energi dilepas ke lingkungan → suhu termometer <strong>NAIK</strong> (pembakaran, netralisasi, respirasi).',
          '<strong>Endotermik (masuk panas):</strong> energi diserap dari lingkungan → suhu termometer <strong>TURUN</strong> (fotosintesis, dekomposisi termal, kompres es instan).'
        ]
      },
      {
        index: 'Konsep 20.4',
        title: 'Teori Tumbukan & 4 Faktor Laju Reaksi',
        body: 'Reaksi terjadi ketika partikel bertumbukan cukup keras melampaui Energi Aktivasi (E_a).',
        bullets: [
          '<strong>Menaikkan Suhu:</strong> partikel bergerak lebih cepat → tumbukan lebih sering & lebih berenergi.',
          '<strong>Meningkatkan Konsentrasi / Memperkecil Ukuran Serbuk (Luas Permukaan besar):</strong> frekuensi tumbukan meningkat tajam.',
          '<strong>Katalis:</strong> menyediakan jalur reaksi ber-<em>energi aktivasi lebih rendah</em> tanpa ikut habis bereaksi!'
        ]
      }
    ],
    formula: {
      title: 'Kekekalan Massa & Laju Reaksi Rata-Rata',
      equation: 'Σm_reaktan = Σm_produk   |   Rate = ΔProduk / Δt',
      variables: [
        { symbol: 'Rate', desc: 'Laju reaksi (cm³/s untuk volume gas atau g/s untuk massa)' },
        { symbol: 'E_a', desc: 'Energi aktivasi minimum untuk tumbukan efektif' },
        { symbol: 'Katalis', desc: 'Menurunkan E_a tanpa mengubah jumlah total produk akhir' }
      ],
      example: 'Contoh Cambridge: Jika 60 cm³ gas H₂ terbentuk dalam 30 detik, laju rata-rata reaksi = 60 / 30 = 2,0 cm³/s!'
    },
    diagramTitle: 'Fig. 20.1 — Kurva Laju Reaksi (Serbuk Cepat vs Bongkahan Lambat)',
    diagramSvg: `<svg viewBox="0 0 420 185" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="46" y1="152" x2="390" y2="152" stroke="#1E1713" stroke-width="1.6"/><line x1="46" y1="152" x2="46" y2="20" stroke="#1E1713" stroke-width="1.6"/><path d="M46 152 C70 66, 115 44, 175 44 L372 44" stroke="#B74126" stroke-width="3" fill="none"/><path d="M46 152 C110 112, 195 48, 295 44 L372 44" stroke="#3B5984" stroke-width="2.6" stroke-dasharray="6 3" fill="none"/><text x="155" y="34" fill="#B74126" font-size="10" font-weight="700">Serbuk / Suhu Tinggi (Cepat)</text><text x="276" y="88" fill="#3B5984" font-size="10" font-weight="700">Bongkahan (Lebih Lambat)</text><text x="218" y="174" fill="#4D423A" font-size="10" font-family="monospace" text-anchor="middle">WAKTU REAKSI (t, sekon) →</text></svg>`,
    misconception: {
      myth: '“Menambahkan katalis atau menaikkan suhu akan memperbanyak jumlah total gas produk yang dihasilkan.”',
      truth: 'Katalis dan suhu hanya <strong>mempercepat waktu pencapaian akhir reaksi</strong> — jumlah total gas produk tetap sama persis jika jumlah reaktannya tidak diubah!'
    },
    curiosity: {
      title: 'Enzim Katalase di Hatimu Memecah 40 Juta Molekul Per Detik!',
      body: 'Katalis biologis (enzim) di dalam sel hati memecah hidrogen peroksida beracun (H₂O₂) menjadi air dan oksigen jutaan kali lebih cepat daripada reaksi tanpa katalis!'
    },
    vocab: [
      { en: 'Conservation of Mass', id: 'Kekekalan Massa' },
      { en: 'Exothermic / Endothermic', id: 'Eksotermik / Endotermik' },
      { en: 'Activation Energy', id: 'Energi Aktivasi' },
      { en: 'Catalyst', id: 'Katalis' }
    ],
    labId: 'chem-reactions'
  }
];
