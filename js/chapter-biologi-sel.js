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
   DATA: BAB 11 — BIOLOGI SEL, MIKROSKOP, OSMOSIS & KLASIFIKASI (100% ID / EN)
   ========================================================================== */
const ORGANELLES = [
  {
    id: 'nucleus',
    nameId: 'Nukleus (Inti Sel)',
    nameEn: 'Nucleus',
    foundId: 'Hewan & Tumbuhan',
    foundEn: 'Animal & Plant',
    inAnimal: true,
    inPlant: true,
    roleId: 'Pusat kendali seluruh aktivitas sel dan tempat penyimpanan materi genetik (DNA/kromosom) yang diwariskan saat pembelahan sel.',
    roleEn: 'Controls all cellular activities and stores genetic material (DNA / chromosomes) passed on during cell division.',
    tipId: 'Kata kunci Cambridge: “Contains genetic information (DNA) and controls cell activities.”',
    tipEn: 'Cambridge mark-scheme phrase: “Contains genetic information (DNA) and controls cell activities.”'
  },
  {
    id: 'mitochondria',
    nameId: 'Mitokondria',
    nameEn: 'Mitochondria',
    foundId: 'Hewan & Tumbuhan',
    foundEn: 'Animal & Plant',
    inAnimal: true,
    inPlant: true,
    roleId: 'Pusat respirasi seluler aerob (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energi ATP). Sangat melimpah pada sel otot jantung, sel saraf, dan sperma.',
    roleEn: 'Site of aerobic respiration (C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP Energy). Abundant in cardiac muscle, nerve, and sperm cells.',
    tipId: 'Tulis “melepaskan energi (releases energy)”, JANGAN pernah menulis “membuat/menciptakan energi”!',
    tipEn: 'Always write “releases energy”, NEVER “makes/creates energy”!'
  },
  {
    id: 'membrane',
    nameId: 'Membran Sel',
    nameEn: 'Cell Membrane',
    foundId: 'Hewan, Tumbuhan & Bakteri',
    foundEn: 'Animal, Plant & Bacteria',
    inAnimal: true,
    inPlant: true,
    roleId: 'Selaput tipis lentur bersifat semipermeabel (partially permeable) yang mengatur zat apa saja yang boleh masuk dan keluar sel.',
    roleEn: 'Thin flexible partially permeable layer controlling which substances enter and leave the cell.',
    tipId: 'Pada sel tumbuhan, membran sel terletak TEPAT DI SEBELAH DALAM dinding sel!',
    tipEn: 'In plant cells, the cell membrane lies directly INSIDE the rigid cellulose cell wall!'
  },
  {
    id: 'cytoplasm',
    nameId: 'Sitoplasma',
    nameEn: 'Cytoplasm',
    foundId: 'Hewan, Tumbuhan & Bakteri',
    foundEn: 'Animal, Plant & Bacteria',
    inAnimal: true,
    inPlant: true,
    roleId: 'Cairan mirip gel tempat tersuspensinya seluruh organel dan lokasi berlangsungnya sebagian besar reaksi kimia metabolisme sel.',
    roleEn: 'Jelly-like fluid suspending organelles where most cellular metabolic chemical reactions take place.',
    tipId: 'Sekitar 70–80% penyusun sitoplasma adalah air beserta enzim dan ion terlarut.',
    tipEn: 'Roughly 70–80% of cytoplasm is water with dissolved enzymes and mineral ions.'
  },
  {
    id: 'ribosome',
    nameId: 'Ribosom',
    nameEn: 'Ribosomes',
    foundId: 'Hewan, Tumbuhan & Bakteri',
    foundEn: 'Animal, Plant & Bacteria',
    inAnimal: true,
    inPlant: true,
    roleId: 'Butiran sangat kecil (tampak jelas di mikroskop elektron) tempat terjadinya sintesis protein dan enzim berdasarkan instruksi DNA.',
    roleEn: 'Tiny granules (visible under electron microscopes) where proteins and enzymes are synthesised from genetic instructions.',
    tipId: 'Ditemukan di SEMUA sel hidup, termasuk bakteri prokariotik!',
    tipEn: 'Present in EVERY living cell, including prokaryotic bacteria!'
  },
  {
    id: 'cellwall',
    nameId: 'Dinding Sel Selulosa',
    nameEn: 'Cellulose Cell Wall',
    foundId: 'KHUSUS Sel Tumbuhan',
    foundEn: 'Plant Cell ONLY',
    inAnimal: false,
    inPlant: true,
    roleId: 'Lapisan luar kuat berbahan selulosa yang menjaga bentuk tetap sel tumbuhan dan mencegahnya pecah saat tekanan turgor tinggi.',
    roleEn: 'Rigid outer cellulose layer maintaining fixed plant-cell shape and preventing bursting under high turgor pressure.',
    tipId: 'Dinding sel bersifat permeabel penuh (berbeda dengan membran sel yang semipermeabel!).',
    tipEn: 'The cell wall is freely permeable (unlike the partially permeable cell membrane!).'
  },
  {
    id: 'chloroplast',
    nameId: 'Kloroplas',
    nameEn: 'Chloroplasts',
    foundId: 'KHUSUS Sel Tumbuhan (Bagian Hijau)',
    foundEn: 'Plant Cell ONLY (Green Parts)',
    inAnimal: false,
    inPlant: true,
    roleId: 'Mengandung pigmen hijau klorofil yang menyerap energi cahaya Matahari untuk fotosintesis mengubah CO₂ + H₂O menjadi glukosa & O₂.',
    roleEn: 'Contains green chlorophyll pigment trapping sunlight energy for photosynthesis, converting CO₂ + H₂O into glucose & O₂.',
    tipId: 'Ingat: sel rambut akar & bawang di bawah tanah TIDAK memiliki kloroplas karena tidak terkena cahaya!',
    tipEn: 'Note: underground root hair & onion cells have NO chloroplasts because they receive no light!'
  },
  {
    id: 'vacuole',
    nameId: 'Vakuola Sentral Besar',
    nameEn: 'Large Permanent Vacuole',
    foundId: 'KHUSUS Sel Tumbuhan',
    foundEn: 'Plant Cell ONLY',
    inAnimal: false,
    inPlant: true,
    roleId: 'Kantung permanen berisi cairan sel (air, gula, garam mineral) yang mendorong membran ke dinding sel agar tumbuhan berdiri tegak (turgid).',
    roleEn: 'Permanent fluid-filled sac holding cell sap (water, sugars, salts) that pushes against the cell wall to keep stems upright (turgid).',
    tipId: 'Sel hewan kadang memiliki vakuola sangat kecil sementara, tetapi tidak punya vakuola sentral permanen besar.',
    tipEn: 'Animal cells may have tiny temporary vesicles, never a large permanent central vacuole.'
  }
];

const SPECIALISED_CELLS = [
  {
    id: 'rbc',
    tabId: 'Sel Darah Merah',
    tabEn: 'Red Blood Cell',
    originId: 'Hewan · Sistem Sirkulasi',
    originEn: 'Animal · Circulatory System',
    jobId: 'Mengangkut oksigen (O₂) dari paru-paru ke seluruh sel tubuh.',
    jobEn: 'Transports oxygen (O₂) from the lungs to respiring body tissues.',
    adaptId: [
      '<strong>Bentuk cakram bikonkaf:</strong> memperbesar luas permukaan terhadap volume agar difusi O₂ berlangsung sangat cepat.',
      '<strong>Tidak memiliki nukleus saat matang:</strong> menyisakan ruang maksimal bagi pigmen merah <em>hemoglobin</em> pengikat oksigen.',
      '<strong>Lentur & kecil (~7,5 μm):</strong> mudah menyelinap menembus pembuluh kapiler sempit.'
    ],
    adaptEn: [
      '<strong>Biconcave disc shape:</strong> maximises surface-area-to-volume ratio for rapid oxygen diffusion.',
      '<strong>No nucleus when mature:</strong> frees maximum internal volume to pack oxygen-binding <em>haemoglobin</em>.',
      '<strong>Flexible & tiny (~7.5 μm):</strong> squeezes smoothly through narrow single-file capillaries.'
    ],
    img: '../assets/images/ch11-spec-rbc-3d.jpg',
    captionId: 'CAKRAM BIKONKAF · TANPA NUKLEUS · PENUH HEMOGLOBIN',
    captionEn: 'BICONCAVE DISC · NO NUCLEUS · HAEMOGLOBIN-PACKED'
  },
  {
    id: 'roothair',
    tabId: 'Sel Rambut Akar',
    tabEn: 'Root Hair Cell',
    originId: 'Tumbuhan · Epidermis Akar',
    originEn: 'Plant · Root Epidermis',
    jobId: 'Menyerap air (osmosis) dan ion mineral (transpor aktif) dari dalam tanah.',
    jobEn: 'Absorbs water (osmosis) and mineral ions (active transport) from soil.',
    adaptId: [
      '<strong>Tonjolan rambut panjang & ramping:</strong> memperluas bidang sentuh terhadap butiran tanah lembap secara drastis.',
      '<strong>Vakuola besar & dinding tipis:</strong> mempercepat aliran air masuk lewat osmosis.',
      '<strong>TANPA kloroplas:</strong> hidup di dalam tanah gelap tanpa cahaya sehingga tidak melakukan fotosintesis!'
    ],
    adaptEn: [
      '<strong>Long finger-like hair extension:</strong> vastly increases surface area contacting moist soil particles.',
      '<strong>Large vacuole & thin wall:</strong> speeds up inward osmotic water flow.',
      '<strong>NO chloroplasts:</strong> located underground in darkness, so photosynthesis cannot occur!'
    ],
    img: '../assets/images/ch11-spec-roothair-3d.jpg',
    captionId: 'LUAS PERMUKAAN BESAR · VAKUOLA PANJANG · 0 KLOROPLAS',
    captionEn: 'HUGE SURFACE AREA · LONG VACUOLE · ZERO CHLOROPLASTS'
  },
  {
    id: 'palisade',
    tabId: 'Sel Mesofil Palisade',
    tabEn: 'Palisade Cell',
    originId: 'Tumbuhan · Lapisan Atas Daun',
    originEn: 'Plant · Upper Leaf Layer',
    jobId: 'Pusat utama fotosintesis penangkap energi cahaya Matahari di daun.',
    jobEn: 'Primary site of photosynthesis capturing maximum sunlight in leaves.',
    adaptId: [
      '<strong>Berbentuk silinder tegak rapat:</strong> memungkinkan ratusan sel tersusun padat di bawah epidermis atas yang bening.',
      '<strong>Dipenuhi puluhan kloroplas:</strong> memaksimalkan penyerapan cahaya oleh klorofil.',
      '<strong>Vakuola sentral besar:</strong> mendorong kloroplas ke tepi sitoplasma agar lebih dekat ke cahaya.'
    ],
    adaptEn: [
      '<strong>Tall columnar shape packed tightly:</strong> crowds many cells directly beneath the transparent upper epidermis.',
      '<strong>Packed with abundant chloroplasts:</strong> maximises sunlight absorption by chlorophyll.',
      '<strong>Large central vacuole:</strong> pushes chloroplasts toward the outer edge closest to incoming light.'
    ],
    img: '../assets/images/ch11-spec-palisade-3d.jpg',
    captionId: 'SILINDER RAPAT · PADAT KLOROPLAS · FOTOSINTESIS MAKSIMAL',
    captionEn: 'COLUMNAR PACKING · CHLOROPLAST-RICH · MAX PHOTOSYNTHESIS'
  },
  {
    id: 'neuron',
    tabId: 'Sel Saraf (Neuron)',
    tabEn: 'Nerve Cell (Neuron)',
    originId: 'Hewan · Sistem Koordinasi',
    originEn: 'Animal · Nervous System',
    jobId: 'Menghantarkan impuls listrik jarak jauh secara super cepat ke otot & organ.',
    jobEn: 'Carries rapid electrical nerve impulses across long body distances.',
    adaptId: [
      '<strong>Akson sangat panjang:</strong> satu sel tunggal dapat membentang lebih dari 1 meter dari tulang belakang hingga jari kaki!',
      '<strong>Selubung mielin berlemak:</strong> mengisolasi akson sehingga sinyal listrik melesat hingga 120 m/s.',
      '<strong>Ujung dendrit & terminal bercabang:</strong> membentuk ribuan sambungan sinapsis dengan sel lain.'
    ],
    adaptEn: [
      '<strong>Extraordinarily long axon:</strong> a single cell can stretch over 1 metre from spinal cord to foot!',
      '<strong>Fatty myelin sheath insulation:</strong> accelerates electrical conduction up to 120 m/s.',
      '<strong>Branched dendrites & terminals:</strong> form rich synaptic networks with neighbouring cells.'
    ],
    img: '../assets/images/ch11-spec-neuron-3d.jpg',
    captionId: 'AKSON PANJANG BERMIELIN · DENDRIT BERCABANG · IMPULS CEPAT',
    captionEn: 'LONG MYELINATED AXON · BRANCHED DENDRITES · FAST IMPULSE'
  },
  {
    id: 'ciliated',
    tabId: 'Sel Epitel Bersilia',
    tabEn: 'Ciliated Cell',
    originId: 'Hewan · Dinding Trakea',
    originEn: 'Animal · Trachea Lining',
    jobId: 'Menyapu lendir berisi debu & bakteri keluar dari saluran pernapasan.',
    jobEn: 'Sweeps pathogen- and dust-trapping mucus upward out of the airways.',
    adaptId: [
      '<strong>Rambut getar mikroskopis (silia):</strong> berayun berirama ke atas mendorong lendir menjauh dari paru-paru.',
      '<strong>Bekerja sama dengan sel goblet:</strong> sel goblet menghasilkan lendir lengket; sel bersilia menyapunya ke tenggorokan.',
      '<strong>Banyak mitokondria di dekat silia:</strong> memasok energi ATP untuk gerakan menyapu tanpa henti.'
    ],
    adaptEn: [
      '<strong>Microscopic hair-like cilia:</strong> beat rhythmically upward to push mucus away from delicate lungs.',
      '<strong>Pairs with goblet cells:</strong> goblet cells secrete sticky mucus; ciliated cells sweep it to the throat.',
      '<strong>Dense mitochondria beneath cilia:</strong> supply steady ATP energy for continuous sweeping motion.'
    ],
    img: '../assets/images/ch11-spec-ciliated-3d.jpg',
    captionId: 'SILIA BERAYUN BERIRAMA · MENYAPU LENDIR & DEBU TRAKEA',
    captionEn: 'RHYTHMIC CILIA · SWEEPS MUCUS & DUST FROM AIRWAYS'
  }
];

const PROK_EUK_ITEMS = [
  {
    id: 'pe1',
    labelId: 'Bakteri Escherichia coli (DNA melingkar bebas & plasmid)',
    labelEn: 'Escherichia coli bacterium (free circular DNA & plasmids)',
    isProk: true,
    reasonId: 'Prokariotik — tidak memiliki membran inti sejati maupun mitokondria.',
    reasonEn: 'Prokaryote — lacks a membrane-bound nucleus and mitochondria.'
  },
  {
    id: 'pe2',
    labelId: 'Archaebacteria mata air panas 95 °C (OSN-K 2025)',
    labelEn: '95 °C hot-spring Archaebacteria (OSN-K 2025)',
    isProk: true,
    reasonId: 'Prokariotik — uniseluler tanpa membran inti yang tahan habitat ekstrem.',
    reasonEn: 'Prokaryote — unicellular extremophile with no true nuclear membrane.'
  },
  {
    id: 'pe3',
    labelId: 'Ragi roti Saccharomyces cerevisiae (uniseluler, berinti sejati)',
    labelEn: 'Baker’s yeast Saccharomyces cerevisiae (single-celled, true nucleus)',
    isProk: false,
    reasonId: 'Eukariotik (Kingdom Fungi) — meski bersel satu, ragi punya membran inti dan mitokondria!',
    reasonEn: 'Eukaryote (Kingdom Fungi) — even though unicellular, yeast has a true nucleus and mitochondria!'
  },
  {
    id: 'pe4',
    labelId: 'Amoeba proteus di air kolam (uniseluler, bergerak dengan pseudopodia)',
    labelEn: 'Pond-water Amoeba proteus (unicellular, moves with pseudopodia)',
    isProk: false,
    reasonId: 'Eukariotik (Kingdom Protista) — memiliki nukleus sejati bermembran dan vakuola kontraktil.',
    reasonEn: 'Eukaryote (Kingdom Protista) — contains a membrane-bound nucleus and contractile vacuole.'
  },
  {
    id: 'pe5',
    labelId: 'Cyanobacteria (alga biru-hijau, tanpa kloroplas bermembran)',
    labelEn: 'Cyanobacteria (blue-green bacteria, no membrane-bound chloroplasts)',
    isProk: true,
    reasonId: 'Prokariotik — meski berfotosintesis, pigmennya berada pada lipatan membran tanpa kloroplas/inti sejati!',
    reasonEn: 'Prokaryote — although photosynthetic, it lacks both a true nucleus and membrane-bound chloroplasts!'
  },
  {
    id: 'pe6',
    labelId: 'Sel epidermis bawang merah & sel pipi manusia',
    labelEn: 'Onion epidermal cell & human cheek cell',
    isProk: false,
    reasonId: 'Eukariotik (Plantae & Animalia) — nukleus jelas tampak saat diwarnai iodin/metilen biru.',
    reasonEn: 'Eukaryotes (Plantae & Animalia) — clearly show a stained nucleus under a light microscope.'
  }
];

const MICROSCOPE_SPECIMENS = [
  { id: 'onion', nameId: 'Sel Bawang Merah', nameEn: 'Onion Epidermal Cell', actualUm: 120, color: 'var(--accent-emerald)', kind: 'plant' },
  { id: 'cheek', nameId: 'Sel Pipi Manusia', nameEn: 'Human Cheek Cell', actualUm: 55, color: 'var(--accent-cerulean)', kind: 'animal' },
  { id: 'rbc', nameId: 'Sel Darah Merah', nameEn: 'Red Blood Cell', actualUm: 7.5, color: 'var(--accent-crimson)', kind: 'rbc' },
  { id: 'ecoli', nameId: 'Bakteri E. coli', nameEn: 'E. coli Bacterium', actualUm: 2.0, color: 'var(--accent-gold)', kind: 'bacteria' }
];

const KINGDOMS_DATA = [
  {
    id: 'monera',
    tabId: 'Monera (Bakteri & Archaea)',
    tabEn: 'Monera (Bacteria & Archaea)',
    cellTypeId: 'Prokariotik · Uniseluler (1–5 μm)',
    cellTypeEn: 'Prokaryotic · Unicellular (1–5 μm)',
    wallId: 'Eubacteria: Peptidoglikan · Archaebacteria: Tanpa Peptidoglikan',
    wallEn: 'Eubacteria: Peptidoglycan · Archaebacteria: No Peptidoglycan',
    nutritionId: 'Autotrof (Cyanobacteria) & Heterotrof / Kemosintesis',
    nutritionEn: 'Autotrophic (Cyanobacteria) & Heterotrophic / Chemosynthetic',
    examplesId: '<em>Escherichia coli</em>, <em>Lactobacillus bulgaricus</em>, <em>Methanobacterium</em> (Archaea)',
    examplesEn: '<em>Escherichia coli</em>, <em>Lactobacillus bulgaricus</em>, <em>Methanobacterium</em> (Archaea)',
    trapId: '<strong>Kunci OSN-K 2025:</strong> Dalam sistem 3 Domain (Carl Woese), Monera dipisah menjadi Domain <em>Bacteria</em> (Eubacteria) dan Domain <em>Archaea</em> (ekstremofil mata air panas & danau sangat asin)!',
    trapEn: '<strong>OSN-K 2025 Key:</strong> In Carl Woese’s 3-Domain system, Monera splits into Domain <em>Bacteria</em> (Eubacteria) and Domain <em>Archaea</em> (extremophiles in hot springs & hypersaline lakes)!'
  },
  {
    id: 'protista',
    tabId: 'Protista',
    tabEn: 'Protista',
    cellTypeId: 'Eukariotik · Umumnya Uniseluler (sebagian multiseluler sederhana)',
    cellTypeEn: 'Eukaryotic · Mostly Unicellular (some simple multicellular)',
    wallId: 'Beragam (Alga: selulosa; Protozoa: tanpa dinding sel)',
    wallEn: 'Varied (Algae: cellulose; Protozoa: no cell wall)',
    nutritionId: 'Autotrof fotosintetik (Alga) atau Heterotrof (Protozoa)',
    nutritionEn: 'Photosynthetic autotrophs (Algae) or Heterotrophs (Protozoa)',
    examplesId: '<em>Amoeba proteus</em>, <em>Paramecium caudatum</em>, <em>Euglena viridis</em>, <em>Plasmodium</em>',
    examplesEn: '<em>Amoeba proteus</em>, <em>Paramecium caudatum</em>, <em>Euglena viridis</em>, <em>Plasmodium</em>',
    trapId: '<strong>Unik:</strong> <em>Euglena</em> memiliki kloroplas untuk berfotosintesis saat terang sekaligus flagela untuk berenang mencari makan saat gelap!',
    trapEn: '<strong>Unique:</strong> <em>Euglena</em> carries chloroplasts for photosynthesis in light AND a flagellum to swim and feed heterotrophically in the dark!'
  },
  {
    id: 'fungi',
    tabId: 'Fungi (Jamur)',
    tabEn: 'Fungi',
    cellTypeId: 'Eukariotik · Uniseluler (ragi) & Multiseluler berhifa',
    cellTypeEn: 'Eukaryotic · Unicellular (yeast) & Multicellular hyphae',
    wallId: 'KITIN (Chitin — BUKAN selulosa!)',
    wallEn: 'CHITIN (NOT cellulose!)',
    nutritionId: 'Heterotrof Saprofit / Parasit (TIDAK berklorofil — pencernaan ekstraseluler)',
    nutritionEn: 'Heterotrophic Saprotroph / Parasite (NO chlorophyll — extracellular digestion)',
    examplesId: '<em>Rhizopus oryzae</em> (tempe), <em>Saccharomyces cerevisiae</em> (ragi roti), <em>Penicillium</em>',
    examplesEn: '<em>Rhizopus oryzae</em> (tempeh mould), <em>Saccharomyces cerevisiae</em> (baker’s yeast), <em>Penicillium</em>',
    trapId: '<strong>Jebakan Klasik:</strong> Jamur BUKAN tumbuhan! Mereka tidak bisa berfotosintesis dan dinding selnya terbuat dari <em>kitin</em> (bahan yang sama dengan rangka luar serangga!).',
    trapEn: '<strong>Classic Trap:</strong> Fungi are NOT plants! They cannot photosynthesise and build cell walls from <em>chitin</em> (the same polymer in insect exoskeletons!).'
  },
  {
    id: 'plantae',
    tabId: 'Plantae (Tumbuhan)',
    tabEn: 'Plantae (Plants)',
    cellTypeId: 'Eukariotik · Multiseluler berjaringan & organ sejati',
    cellTypeEn: 'Eukaryotic · Multicellular with true tissues & organs',
    wallId: 'SELULOSA (Cellulose)',
    wallEn: 'CELLULOSE',
    nutritionId: 'Autotrof Fotosintetik (berklorofil di dalam kloroplas)',
    nutritionEn: 'Photosynthetic Autotrophs (chlorophyll inside chloroplasts)',
    examplesId: 'Lumut (<em>Bryophyta</em>), Paku (<em>Pteridophyta</em>), <em>Oryza sativa</em> (padi), <em>Mangifera indica</em> (mangga)',
    examplesEn: 'Mosses (<em>Bryophyta</em>), Ferns (<em>Pteridophyta</em>), <em>Oryza sativa</em> (rice), <em>Mangifera indica</em> (mango)',
    trapId: '<strong>Peta Divisi:</strong> Lumut (tak berpembuluh, berspora) → Paku (berpembuluh, berspora) → Tumbuhan Berbiji (Gymnospermae berbiji terbuka & Angiospermae berbunga/berbiji tertutup).',
    trapEn: '<strong>Major Divisions:</strong> Mosses (non-vascular, spores) → Ferns (vascular, spores) → Seed plants (Gymnosperms conifers & Angiosperms flowering plants).'
  },
  {
    id: 'animalia',
    tabId: 'Animalia (Hewan)',
    tabEn: 'Animalia (Animals)',
    cellTypeId: 'Eukariotik · Multiseluler aktif bergerak (sistem saraf & otot)',
    cellTypeEn: 'Eukaryotic · Multicellular motile (nerves & muscles)',
    wallId: 'TIDAK MEMILIKI dinding sel (hanya membran sel)',
    wallEn: 'NO cell wall (cell membrane only)',
    nutritionId: 'Heterotrof Ingestif (menelan & mencerna makanan di dalam tubuh)',
    nutritionEn: 'Ingestive Heterotrophs (internal digestion of food)',
    examplesId: '<em>Panthera tigris</em> (harimau), <em>Apis mellifera</em> (lebah madu), <em>Lumbricus terrestris</em>, <em>Homo sapiens</em>',
    examplesEn: '<em>Panthera tigris</em> (tiger), <em>Apis mellifera</em> (honeybee), <em>Lumbricus terrestris</em> (earthworm), <em>Homo sapiens</em>',
    trapId: '<strong>Klasifikasi Kunci:</strong> Avertebrata (Porifera, Coelenterata, Vermes, Mollusca, Arthropoda, Echinodermata) vs Vertebrata (Pisces, Amphibia, Reptilia, Aves, Mammalia).',
    trapEn: '<strong>Key Split:</strong> Invertebrates (Arthropods, Molluscs, Annelids, etc.) vs Vertebrates (Fish, Amphibians, Reptiles, Birds, Mammals).'
  }
];

const DICHOTOMOUS_CASES = [
  {
    id: 'dc1',
    clueId: 'Spesimen X: Bersel satu, ditemukan di sumber air panas 92 °C, tidak memiliki membran inti, dinding sel tanpa peptidoglikan.',
    clueEn: 'Specimen X: Unicellular, isolated from a 92 °C hot spring, no nuclear membrane, cell wall lacks peptidoglycan.',
    optionsId: ['Archaebacteria (Archaea)', 'Fungi (Ragi)', 'Plantae (Lumut)', 'Protista (Amoeba)'],
    optionsEn: ['Archaebacteria (Archaea)', 'Fungi (Yeast)', 'Plantae (Moss)', 'Protista (Amoeba)'],
    answer: 0,
    explainId: 'Tepat! Tanpa membran inti → Prokariotik (Monera); tanpa peptidoglikan + tahan 92 °C → Archaebacteria!',
    explainEn: 'Exact! No nuclear membrane → Prokaryote; no peptidoglycan + thrives at 92 °C → Archaebacteria!'
  },
  {
    id: 'dc2',
    clueId: 'Spesimen Y: Eukariotik multiseluler berfilamen hifa, berdinding sel KITIN, tidak memiliki klorofil, tumbuh di roti lembap.',
    clueEn: 'Specimen Y: Eukaryotic multicellular hyphae, cell walls made of CHITIN, no chlorophyll, growing on damp bread.',
    optionsId: ['Plantae (Tumbuhan)', 'Fungi (Jamur)', 'Animalia', 'Eubacteria'],
    optionsEn: ['Plantae (Plants)', 'Fungi', 'Animalia', 'Eubacteria'],
    answer: 1,
    explainId: 'Benar! Eukariotik + dinding sel kitin + tanpa klorofil (saprofit) adalah identitas mutlak Kingdom Fungi (mis. Rhizopus)!',
    explainEn: 'Correct! Eukaryotic + chitin cell wall + no chlorophyll (saprotrophic) uniquely identifies Kingdom Fungi (e.g. Rhizopus)!'
  },
  {
    id: 'dc3',
    clueId: 'Spesimen Z: Eukariotik bersel satu di air tawar, memiliki nukleus bermembran, berkloroplas hijau sekaligus bergerak aktif dengan flagela.',
    clueEn: 'Specimen Z: Single-celled freshwater eukaryote with a membrane-bound nucleus, green chloroplasts, and an active flagellum.',
    optionsId: ['Eubacteria', 'Plantae', 'Protista (Euglena)', 'Animalia'],
    optionsEn: ['Eubacteria', 'Plantae', 'Protista (Euglena)', 'Animalia'],
    answer: 2,
    explainId: 'Brilian! Uniseluler + bermembran inti sejati menempatkannya di Kingdom Protista (spesifiknya Euglena viridis)!',
    explainEn: 'Brilliant! Unicellular with a true nucleus places it cleanly in Kingdom Protista (specifically Euglena viridis)!'
  }
];

const INLINE_CHECKS = {
  'ch11-q1': {
    sectionId: 'sec-11-1',
    badge: 'CEK PEMAHAMAN §11.1',
    badgeEn: 'CONCEPT CHECK §11.1',
    question: 'Seorang siswa mengamati sel di bawah mikroskop dan menemukan dinding sel, vakuola besar, nukleus, dan mitokondria — tetapi TIDAK menemukan satu pun kloroplas. Sel apakah yang paling mungkin diamati?',
    questionEn: 'A student views a cell under a microscope and spots a cell wall, large vacuole, nucleus, and mitochondria — yet ZERO chloroplasts. Which cell is it most likely to be?',
    options: [
      'Sel pipi manusia',
      'Sel rambut akar atau sel umbi bawang (sel tumbuhan bawah tanah)',
      'Sel bakteri E. coli',
      'Sel darah merah matang'
    ],
    optionsEn: [
      'A human cheek cell',
      'A root hair cell or onion bulb cell (underground plant cell)',
      'An E. coli bacterial cell',
      'A mature red blood cell'
    ],
    answer: 1,
    explanation: 'Tepat! Dinding sel + vakuola besar + nukleus membuktikan itu sel TUMBUHAN eukariotik, dan ketiadaan kloroplas khas untuk sel tumbuhan di bawah tanah yang tidak terkena cahaya!',
    explanationEn: 'Spot on! Cell wall + large vacuole + nucleus confirm a eukaryotic PLANT cell, while lacking chloroplasts is classic for underground plant cells receiving no light!'
  },
  'ch11-q2': {
    sectionId: 'sec-11-4',
    badge: 'CEK PEMAHAMAN §11.4',
    badgeEn: 'CONCEPT CHECK §11.4',
    question: 'Sebuah sel berdiameter nyata 50 μm diamati pada perbesaran total 400×. Berapakah diameter bayangan sel tersebut pada fotomikrograf dalam milimeter (mm)?',
    questionEn: 'A cell with an actual diameter of 50 μm is viewed at 400× total magnification. What is its image diameter on the photomicrograph in millimetres (mm)?',
    options: ['2,0 mm', '20 mm', '0,2 mm', '200 mm'],
    optionsEn: ['2.0 mm', '20 mm', '0.2 mm', '200 mm'],
    answer: 1,
    explanation: 'Benar! I = A × M = 50 μm × 400 = 20.000 μm. Karena 1 mm = 1.000 μm, maka 20.000 ÷ 1.000 = 20 mm!',
    explanationEn: 'Correct! I = A × M = 50 μm × 400 = 20,000 μm. Dividing by 1,000 gives exactly 20 mm!'
  },
  'ch11-q3': {
    sectionId: 'sec-11-5',
    badge: 'CEK PEMAHAMAN §11.5',
    badgeEn: 'CONCEPT CHECK §11.5',
    question: 'Mengapa selada yang agak layu kembali renyah dan segar setelah direndam di dalam baskom berisi air tawar dingin?',
    questionEn: 'Why do slightly wilted lettuce leaves turn crisp and firm again after soaking in a bowl of cold tap water?',
    options: [
      'Garam keluar dari air masuk ke daun secara difusi',
      'Air tawar (hipotonik) masuk ke vakuola sel daun melalui osmosis sehingga sel kembali turgid',
      'Kloroplas langsung membuat es di dalam sel',
      'Membran sel pecah (lisis) dan mengeras'
    ],
    optionsEn: [
      'Salt diffuses from tap water into the leaf',
      'Hypotonic fresh water enters leaf vacuoles by osmosis, restoring turgor pressure (turgid cells)',
      'Chloroplasts freeze water inside the leaf',
      'Cell membranes burst (lysis) and stiffen'
    ],
    answer: 1,
    explanation: 'Tepat! Air bergerak masuk menembus membran semipermeabel ke dalam vakuola sel daun secara osmosis sehingga tekanan turgor kembali mendorong dinding sel dengan kokoh.',
    explanationEn: 'Exact! Water enters leaf vacuoles across partially permeable membranes by osmosis, restoring turgor pressure against the cellulose cell walls.'
  }
};

const WORKED_EXAMPLES = [
  {
    id: 'we11-1',
    num: 'Contoh Soal 11.1',
    numEn: 'Worked Example 11.1',
    tag: 'Mikroskopi · I = A × M (Konversi mm → μm)',
    tagEn: 'Microscopy · I = A × M (mm → μm Conversion)',
    problem: 'Seorang siswa mengukur panjang gambar sebuah sel palisade pada cetakan fotomikrograf sebesar 36 mm. Jika perbesaran fotomikrograf tersebut adalah 600×, hitunglah panjang sebenarnya sel palisade itu dalam mikrometer (μm)!',
    problemEn: 'A student measures a palisade cell on a printed photomicrograph as 36 mm long. If the photomicrograph magnification is 600×, calculate the cell’s actual length in micrometres (μm)!',
    steps: [
      '<strong>Langkah 1 — Konversi satuan ke μm:</strong> 1 mm = 1.000 μm, sehingga ukuran gambar I = 36 × 1.000 = <strong>36.000 μm</strong>.',
      '<strong>Langkah 2 — Susun rumus Cambridge:</strong> I = A × M → maka <strong>A = I ÷ M</strong>.',
      '<strong>Langkah 3 — Substitusi & hitung:</strong> A = 36.000 μm ÷ 600 = <strong>60 μm</strong>.',
      '<strong>Jawaban Akhir:</strong> Panjang sebenarnya sel palisade adalah <strong>60 μm</strong> (masuk akal untuk sel tumbuhan eukariotik 10–100 μm!).'
    ],
    stepsEn: [
      '<strong>Step 1 — Convert image size to μm:</strong> 1 mm = 1,000 μm, so I = 36 × 1,000 = <strong>36,000 μm</strong>.',
      '<strong>Step 2 — Rearrange Cambridge formula:</strong> I = A × M → <strong>A = I ÷ M</strong>.',
      '<strong>Step 3 — Substitute & calculate:</strong> A = 36,000 μm ÷ 600 = <strong>60 μm</strong>.',
      '<strong>Final Answer:</strong> The palisade cell’s actual length is <strong>60 μm</strong> (right inside the typical 10–100 μm eukaryotic range!).'
    ]
  },
  {
    id: 'we11-2',
    num: 'Contoh Soal 11.2',
    numEn: 'Worked Example 11.2',
    tag: 'Mikroskop Majemuk · Lensa Okuler & Objektif',
    tagEn: 'Compound Microscope · Eyepiece & Objective',
    problem: 'Mikroskop memiliki lensa okuler 10× dan 3 lensa objektif (4×, 10×, 40×). Jika seorang siswa melihat 12 sel bawang berderet melintasi bidang pandang pada perbesaran total 100×, (a) objektif mana yang dipakai, dan (b) kira-kira berapa sel yang tampak jika ia memutar ke objektif 40×?',
    problemEn: 'A microscope has a 10× eyepiece and three objectives (4×, 10×, 40×). A student counts 12 onion cells across the field of view at 100× total magnification. (a) Which objective is in use, and (b) roughly how many cells will span the view when switched to 40×?',
    steps: [
      '<strong>Langkah 1 — Cari objektif awal:</strong> M_total = M_okuler × M_objektif → 100 = 10 × M_objektif → <strong>M_objektif = 10×</strong>.',
      '<strong>Langkah 2 — Hitung perbesaran baru:</strong> Dengan objektif 40×, M_baru = 10 × 40 = <strong>400×</strong> (4× lebih besar daripada 100×).',
      '<strong>Langkah 3 — Prinsip Bidang Pandang (FOV):</strong> Makin besar perbesaran (4× lipat), makin sempit bidang pandang (1/4× lipat), sehingga jumlah sel terlihat = 12 ÷ 4 = <strong>3 sel</strong> (tampak 4× lebih besar dan detail!).',
      '<strong>Jawaban Akhir:</strong> (a) Objektif <strong>10×</strong>; (b) sekitar <strong>3 sel</strong> yang terlihat melintasi bidang pandang pada 400×.'
    ],
    stepsEn: [
      '<strong>Step 1 — Identify initial objective:</strong> M_total = M_eye × M_obj → 100 = 10 × M_obj → <strong>M_obj = 10×</strong>.',
      '<strong>Step 2 — Calculate new magnification:</strong> With the 40× objective, M_new = 10 × 40 = <strong>400×</strong> (4× stronger than 100×).',
      '<strong>Step 3 — Field-of-View (FOV) rule:</strong> Increasing magnification 4× narrows the visible field to 1/4 its width → visible cells = 12 ÷ 4 = <strong>3 cells</strong> (each appearing 4× larger!).',
      '<strong>Final Answer:</strong> (a) <strong>10×</strong> objective; (b) approximately <strong>3 cells</strong> visible across the 400× field.'
    ]
  },
  {
    id: 'we11-3',
    num: 'Contoh Soal 11.3',
    numEn: 'Worked Example 11.3',
    tag: 'Praktikum Osmosis Kentang · Persentase Massa',
    tagEn: 'Potato Osmosis Practical · % Mass Change',
    problem: 'Sebuah silinder kentang bermassa awal 5,00 g direndam dalam larutan sukrosa 0,5 M selama 1 jam, lalu dikeringkan lembut dengan tisu dan ditimbang ulang menjadi 4,40 g. Hitunglah persentase perubahan massanya dan jelaskan alasannya!',
    problemEn: 'A potato cylinder with initial mass 5.00 g is soaked in 0.5 M sucrose solution for 1 hour, gently blotted dry, and re-weighed at 4.40 g. Calculate its percentage mass change and explain why!',
    steps: [
      '<strong>Langkah 1 — Hitung selisih massa (Δm):</strong> Δm = m_akhir − m_awal = 4,40 − 5,00 = <strong>−0,60 g</strong>.',
      '<strong>Langkah 2 — Hitung persentase perubahan:</strong> %Δm = (−0,60 ÷ 5,00) × 100% = <strong>−12%</strong>.',
      '<strong>Langkah 3 — Analisis Osmosis:</strong> Tanda negatif berarti larutan sukrosa 0,5 M bersifat <strong>hipertonik</strong> (potensial air lebih rendah daripada cairan sel kentang), sehingga molekul air keluar dari sel menembus membran semipermeabel secara osmosis.',
      '<strong>Jawaban Akhir:</strong> Perubahan massa = <strong>−12%</strong> karena air keluar dari vakuola secara osmosis (sel menjadi lembek/plasmolisis). Mengapa dikeringkan tisu? Agar air permukaan luar tidak ikut tertimbang!'
    ],
    stepsEn: [
      '<strong>Step 1 — Calculate mass change (Δm):</strong> Δm = m_final − m_initial = 4.40 − 5.00 = <strong>−0.60 g</strong>.',
      '<strong>Step 2 — Calculate percentage change:</strong> %Δm = (−0.60 ÷ 5.00) × 100% = <strong>−12%</strong>.',
      '<strong>Step 3 — Osmotic explanation:</strong> The negative sign proves 0.5 M sucrose is <strong>hypertonic</strong> (lower water potential than potato sap), so water molecules leave the cells across partially permeable membranes by osmosis.',
      '<strong>Final Answer:</strong> Mass change = <strong>−12%</strong> due to outward osmosis (flaccid/plasmolysed cells). Blotting with paper towel removes excess surface liquid for a fair reading!'
    ]
  },
  {
    id: 'we11-4',
    num: 'Contoh Soal 11.4',
    numEn: 'Worked Example 11.4',
    tag: 'Osmosis Medis · Sel Darah Merah vs Bawang Merah',
    tagEn: 'Medical Osmosis · Red Blood Cell vs Onion Cell',
    problem: 'Mengapa pasien rumah sakit diberi cairan infus berupa larutan garam fisiologis 0,9% NaCl (isotonik), dan BUKAN air suling murni (0% NaCl)?',
    problemEn: 'Why do hospital patients receive 0.9% NaCl isotonic saline intravenous drips instead of pure distilled water (0% NaCl)?',
    steps: [
      '<strong>Langkah 1 — Bandingkan konsentrasi air:</strong> Air suling murni (0% NaCl) bersifat sangat <strong>hipotonik</strong> (potensial air jauh lebih tinggi) dibanding sitoplasma sel darah merah.',
      '<strong>Langkah 2 — Prediksi arah osmosis:</strong> Jika air murni masuk ke pembuluh darah, molekul air akan mengalir deras masuk ke dalam sel darah merah melalui membran semipermeabel.',
      '<strong>Langkah 3 — Kontras dengan sel tumbuhan:</strong> Karena sel darah merah (sel hewan) <strong>tidak memiliki dinding sel</strong>, sel akan membengkak hingga pecah (<strong>lisis / hemolisis</strong>) — berakibat fatal!',
      '<strong>Jawaban Akhir:</strong> Larutan 0,9% NaCl bersifat <strong>isotonik</strong> dengan plasma darah, sehingga laju air masuk dan keluar seimbang (neto 0) dan sel darah merah tetap utuh stabil.'
    ],
    stepsEn: [
      '<strong>Step 1 — Compare water potentials:</strong> Pure distilled water (0% NaCl) is strongly <strong>hypotonic</strong> (much higher water potential) than red blood cell cytoplasm.',
      '<strong>Step 2 — Predict osmotic direction:</strong> Injecting pure water would drive water rapidly into red blood cells across their partially permeable membranes.',
      '<strong>Step 3 — Animal vs plant contrast:</strong> Lacking a rigid cell wall, red blood cells would swell and burst (<strong>osmotic lysis / haemolysis</strong>) — which is life-threatening!',
      '<strong>Final Answer:</strong> 0.9% saline is <strong>isotonic</strong> with blood plasma, keeping inward and outward water flow equal (zero net change) so cells stay intact.'
    ]
  },
  {
    id: 'we11-5',
    num: 'Contoh Soal 11.5',
    numEn: 'Worked Example 11.5',
    tag: 'OSN Bio · 5 Kingdom, Archaea & Binomial Nomenklatur',
    tagEn: 'OSN Bio · 5 Kingdoms, Archaea & Binomial Naming',
    problem: 'Ditemukan dua organisme: Organisme P (uniseluler, hidup di kawah belerang 90 °C, tanpa membran inti, dinding sel tanpa peptidoglikan) dan Organisme Q (multiseluler berhifa, punya nukleus sejati, dinding sel kitin, tanpa klorofil). Tentukan kelompok masing-masing dan perbaiki penulisan nama ilmiah “oryza Sativa”!',
    problemEn: 'Two organisms are isolated: Organism P (unicellular, 90 °C sulfur vent, no nuclear membrane, wall lacks peptidoglycan) and Organism Q (multicellular hyphae, true nucleus, chitin cell wall, no chlorophyll). Classify both and fix the scientific name “oryza Sativa”!',
    steps: [
      '<strong>Langkah 1 — Identifikasi Organisme P:</strong> Tidak bermembran inti → Prokariotik; hidup di suhu ekstrem 90 °C & dinding sel tanpa peptidoglikan → <strong>Archaebacteria (Archaea)</strong> (Ref. OSN-K 2025 #4).',
      '<strong>Langkah 2 — Identifikasi Organisme Q:</strong> Bermembran inti → Eukariotik; dinding sel kitin + hifa + tanpa klorofil → <strong>Kingdom Fungi</strong>.',
      '<strong>Langkah 3 — Aturan Binomial Linnaeus:</strong> Genus huruf awal kapital, spesies huruf kecil semua, dicetak miring → “oryza Sativa” salah kapitalisasi pada keduanya!',
      '<strong>Jawaban Akhir:</strong> P = <strong>Archaebacteria</strong>, Q = <strong>Kingdom Fungi</strong>, dan penulisan ilmiah yang benar adalah <strong><em>Oryza sativa</em></strong>.'
    ],
    stepsEn: [
      '<strong>Step 1 — Classify Organism P:</strong> No nuclear membrane → Prokaryote; 90 °C extremophile with non-peptidoglycan wall → <strong>Archaebacteria (Archaea)</strong> (Ref. OSN-K 2025 #4).',
      '<strong>Step 2 — Classify Organism Q:</strong> True nucleus → Eukaryote; chitin wall + hyphae + no chlorophyll → <strong>Kingdom Fungi</strong>.',
      '<strong>Step 3 — Binomial Nomenclature fix:</strong> Capitalise Genus, keep species lowercase, and italicise → “oryza Sativa” reversed both capitalisations!',
      '<strong>Final Answer:</strong> P = <strong>Archaebacteria</strong>, Q = <strong>Kingdom Fungi</strong>, and the correct binomial name is <strong><em>Oryza sativa</em></strong>.'
    ]
  }
];

/* ==========================================================================
   STUDIO 11.1: INTERACTIVE 3D PLANT & ANIMAL CELL ORGANELLE INSPECTOR
   ========================================================================== */
const CELL_HOTSPOTS = {
  plant: {
    cellwall: [21, 73],
    membrane: [79, 29],
    vacuole: [39, 47],
    nucleus: [60, 34],
    chloroplast: [42, 25],
    mitochondria: [26, 52],
    ribosome: [59, 49],
    cytoplasm: [74, 65]
  },
  animal: {
    membrane: [22, 36],
    nucleus: [50, 44],
    ribosome: [40, 33],
    mitochondria: [75, 49],
    cytoplasm: [63, 68]
  }
};

function initCellInspector() {
  const mount = document.getElementById('ciMount');
  const modeBtns = document.querySelectorAll('#ciModeBtns [data-ci-mode]');
  if (!mount) return;

  let mode = 'plant';
  let selectedId = 'chloroplast';

  function draw() {
    const en = isEn();
    const visibleOrgs = ORGANELLES.filter((o) => (mode === 'plant' ? o.inPlant : o.inAnimal));
    if (!visibleOrgs.some((o) => o.id === selectedId)) {
      selectedId = visibleOrgs[0].id;
    }
    const active = visibleOrgs.find((o) => o.id === selectedId) || visibleOrgs[0];
    const coords = CELL_HOTSPOTS[mode];
    const imgSrc = mode === 'plant' ? '../assets/images/ch11-plant-cell-3d.jpg' : '../assets/images/ch11-animal-cell-3d.jpg';
    const imgAlt = mode === 'plant'
      ? (en ? 'Interactive 3D cutaway plant cell diagram' : 'Diagram 3D cutaway interaktif sel tumbuhan')
      : (en ? 'Interactive 3D cutaway animal cell diagram' : 'Diagram 3D cutaway interaktif sel hewan');

    const hotspotsHtml = visibleOrgs
      .map((o) => {
        const pos = coords[o.id];
        if (!pos) return '';
        const lbl = en ? o.nameEn : o.nameId;
        return `<button type="button" class="ci-hotspot ${o.id === active.id ? 'active' : ''}" data-ci-pick="${o.id}" style="left:${pos[0]}%;top:${pos[1]}%" title="${lbl}" aria-label="${lbl}"></button>`;
      })
      .join('');

    mount.innerHTML = `
      <div class="lab-btn-row" style="margin-bottom:16px">
        ${visibleOrgs
          .map(
            (o) => `<button type="button" class="lab-chip ${o.id === active.id ? 'active' : ''}" data-ci-pick="${o.id}">${en ? o.nameEn : o.nameId}</button>`
          )
          .join('')}
      </div>
      <div class="lab-body" style="padding:0;align-items:center">
        <div class="lab-visual">
          <div class="ci-3d-stage">
            <img src="${imgSrc}" alt="${imgAlt}" loading="lazy" />
            ${hotspotsHtml}
            <div class="ci-stage-pill">
              <span>${en ? active.nameEn : active.nameId}</span>
              <span class="ci-stage-pill-tag">${en ? 'Click hotspot' : 'Klik titik organel'}</span>
            </div>
          </div>
        </div>
        <div class="lab-controls">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <span class="mono-tag">${en ? active.foundEn : active.foundId}</span>
          </div>
          <h4 style="font-family:var(--font-serif);font-size:1.45rem;margin:2px 0 0;color:var(--ink-primary)">${en ? active.nameEn : active.nameId}</h4>
          <p style="font-size:0.9rem;color:var(--ink-secondary);line-height:1.65">${en ? active.roleEn : active.roleId}</p>
          <div class="lab-insight">${en ? active.tipEn : active.tipId}</div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-ci-pick]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedId = el.dataset.ciPick;
        draw();
      });
    });
  }

  modeBtns.forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.ciMode;
      modeBtns.forEach((x) => x.classList.toggle('active', x === b));
      draw();
    });
  });

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   STUDIO 11.2: SPECIALISED CELLS 3D EXPLORER
   ========================================================================== */
function initSpecialisedCells() {
  const mount = document.getElementById('specCellMount');
  if (!mount) return;
  let activeId = 'rbc';

  function draw() {
    const en = isEn();
    const cell = SPECIALISED_CELLS.find((c) => c.id === activeId) || SPECIALISED_CELLS[0];
    const bullets = en ? cell.adaptEn : cell.adaptId;

    mount.innerHTML = `
      <div class="lab-btn-row" style="margin-bottom:16px">
        ${SPECIALISED_CELLS.map(
          (c) => `<button type="button" class="lab-chip ${c.id === activeId ? 'active' : ''}" data-sc-pick="${c.id}">${en ? c.tabEn : c.tabId}</button>`
        ).join('')}
      </div>
      <div class="lab-body" style="padding:0;align-items:center">
        <div class="lab-visual">
          <div class="spec-3d-frame">
            <img src="${cell.img}" alt="${en ? cell.tabEn : cell.tabId}" loading="lazy" />
            <div class="spec-3d-caption">${en ? cell.captionEn : cell.captionId}</div>
          </div>
        </div>
        <div class="lab-controls">
          <span class="mono-tag">${en ? cell.originEn : cell.originId}</span>
          <h4 style="font-family:var(--font-serif);font-size:1.38rem;margin:0;color:var(--ink-primary)">${en ? cell.tabEn : cell.tabId}</h4>
          <p style="font-size:0.88rem;color:var(--ink-secondary)"><strong>${en ? 'Primary Job:' : 'Tugas Utama:'}</strong> ${en ? cell.jobEn : cell.jobId}</p>
          <ul class="concept-bullets" style="margin:0">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-sc-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.scPick;
        draw();
      });
    });
  }

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   STUDIO 11.3: PROKARYOTE VS EUKARYOTE CLASSIFIER
   ========================================================================== */
function initProkEukClassifier() {
  const mount = document.getElementById('peClassifierMount');
  const scoreBadge = document.getElementById('peScoreBadge');
  if (!mount) return;
  const answers = {};

  function draw() {
    const en = isEn();
    const correctCount = PROK_EUK_ITEMS.filter((it) => answers[it.id] === it.isProk).length;
    if (scoreBadge) scoreBadge.textContent = `${correctCount} / ${PROK_EUK_ITEMS.length} ${en ? 'Correct' : 'Benar'}`;

    mount.innerHTML = `
      <div class="classifier-items">
        ${PROK_EUK_ITEMS.map((it) => {
          const picked = answers[it.id];
          const answered = picked !== undefined;
          const ok = answered && picked === it.isProk;
          return `
            <div class="clf-row ${answered ? (ok ? 'ok' : 'bad') : ''}">
              <div class="clf-title">${en ? it.labelEn : it.labelId}</div>
              <div class="clf-btns">
                <button type="button" class="lab-chip ${picked === true ? 'active' : ''}" data-pe-id="${it.id}" data-pe-val="prok">${en ? 'Prokaryote' : 'Prokariotik'}</button>
                <button type="button" class="lab-chip ${picked === false ? 'active' : ''}" data-pe-id="${it.id}" data-pe-val="euk">${en ? 'Eukaryote' : 'Eukariotik'}</button>
              </div>
              ${answered ? `<div class="clf-feedback">${ok ? '✓ ' : '✗ '}${en ? it.reasonEn : it.reasonId}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    mount.querySelectorAll('[data-pe-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[btn.dataset.peId] = btn.dataset.peVal === 'prok';
        draw();
      });
    });
  }

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   STUDIO 11.4: INTERACTIVE LIGHT MICROSCOPE & I = A × M SIMULATOR
   ========================================================================== */
function initMicroscopeSimulator() {
  const mount = document.getElementById('microscopeMount');
  if (!mount) return;

  let eyepiece = 10;
  let objective = 40;
  let specId = 'onion';
  let focusVal = 50; // optimal focus = 50

  function draw() {
    const en = isEn();
    const spec = MICROSCOPE_SPECIMENS.find((s) => s.id === specId) || MICROSCOPE_SPECIMENS[0];
    const totalM = eyepiece * objective;
    const imgUm = spec.actualUm * totalM;
    const imgMm = imgUm / 1000;
    const blurPx = Math.abs(focusVal - 50) * 0.16;
    const isSharp = Math.abs(focusVal - 50) <= 4;

    // Realistic optical magnification scale (100x => scale 0.38, 400x => 1.0, 1000x => 1.9)
    const zoomScale = Math.max(0.24, Math.min(2.2, Math.pow(totalM / 400, 0.72)));
    const fovUm = Math.round(180000 / totalM); // ~4500 um at 40x, 1800 at 100x, 450 at 400x, 180 at 1000x
    const scaleBarUm = fovUm >= 1000 ? 500 : fovUm >= 400 ? 100 : 50;
    const scaleBarPx = Math.max(22, Math.min(68, (scaleBarUm / fovUm) * 168));

    let specimenSvg = '';
    if (spec.kind === 'plant') {
      // Iodine-stained tiled onion epidermal brick-wall tissue matrix
      const cells = [];
      const cw = 72;
      const ch = 36;
      for (let row = -3; row <= 3; row++) {
        const xOff = (row % 2) * (cw * 0.5);
        for (let col = -3; col <= 3; col++) {
          const x = 140 + col * cw + xOff - cw / 2;
          const y = 104 + row * ch - ch / 2;
          const nx = x + cw * (0.28 + ((Math.abs(row * 3 + col) % 3) * 0.2));
          const ny = y + ch * 0.52;
          cells.push(`
            <rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="5" fill="#F2E2B1" fill-opacity="0.62" stroke="#8C6214" stroke-width="2.1"/>
            <rect x="${x + 3}" y="${y + 3}" width="${cw - 6}" height="${ch - 6}" rx="3" fill="#FFFDF4" fill-opacity="0.45" stroke="#B68B2D" stroke-width="0.6"/>
            <ellipse cx="${nx}" cy="${ny}" rx="5.5" ry="4.4" fill="#9E4A16" opacity="0.88"/>
            <circle cx="${nx - 1}" cy="${ny - 1}" r="1.6" fill="#592205"/>
          `);
        }
      }
      specimenSvg = `<g transform="translate(140 104) scale(${zoomScale.toFixed(3)}) translate(-140 -104)">${cells.join('')}</g>`;
    } else if (spec.kind === 'animal') {
      // Methylene-blue stained irregular squamous human cheek cells
      const cheekOffsets = [
        [0, 0, 1, 0],
        [-64, -36, 0.88, 28],
        [62, -30, 0.92, -22],
        [-58, 44, 0.84, -35],
        [64, 42, 0.9, 18]
      ];
      const cheeks = cheekOffsets
        .map(
          ([dx, dy, sc, rot]) => `
          <g transform="translate(${140 + dx} ${104 + dy}) rotate(${rot}) scale(${sc})">
            <path d="M-30 -12 C-24 -30, 10 -34, 28 -16 C38 -4, 34 22, 14 30 C-8 36, -32 22, -34 4 Z" fill="#8DC3EB" fill-opacity="0.46" stroke="#2D6A9E" stroke-width="1.6"/>
            <path d="M-22 -8 C-16 -22, 8 -24, 20 -12 C26 -2, 24 14, 10 20 C-6 24, -22 14, -24 2 Z" fill="#C4E3F9" fill-opacity="0.38"/>
            <circle cx="-2" cy="1" r="8.2" fill="#1D4E7A" opacity="0.86"/>
            <circle cx="-4" cy="-1" r="2.6" fill="#0E2A47"/>
            <circle cx="12" cy="-8" r="1.4" fill="#2D6A9E" opacity="0.5"/><circle cx="-14" cy="11" r="1.2" fill="#2D6A9E" opacity="0.5"/>
          </g>`
        )
        .join('');
      specimenSvg = `<g transform="translate(140 104) scale(${zoomScale.toFixed(3)}) translate(-140 -104)">${cheeks}</g>`;
    } else if (spec.kind === 'rbc') {
      // Cluster of shaded biconcave red blood cells
      const rbcs = [
        [0, 0, 14, 14, 0], [-36, -24, 13, 13, 0], [34, -22, 13, 9, 25],
        [-42, 22, 13, 13, 0], [38, 26, 14, 14, 0], [4, -44, 13, 13, 0],
        [-10, 44, 13, 8, -20], [66, 2, 13, 13, 0], [-68, -2, 13, 9, 32]
      ]
        .map(
          ([dx, dy, rx, ry, rot]) => `
          <g transform="translate(${140 + dx} ${104 + dy}) rotate(${rot})">
            <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#msRbcGrad)" stroke="#7F1818" stroke-width="1"/>
            <ellipse cx="0" cy="0" rx="${(rx * 0.44).toFixed(1)}" ry="${(ry * 0.44).toFixed(1)}" fill="#F6B8AE" opacity="0.65"/>
          </g>`
        )
        .join('');
      specimenSvg = `<g transform="translate(140 104) scale(${zoomScale.toFixed(3)}) translate(-140 -104)">${rbcs}</g>`;
    } else {
      // Gram-stained E. coli rod-shaped bacilli
      const rods = [
        [0, 0, -18], [-32, -20, 32], [28, -26, -42], [-24, 28, 12],
        [34, 22, 54], [6, -46, 8], [-54, 4, -64], [58, -4, 22], [-4, 52, -30]
      ]
        .map(
          ([dx, dy, rot]) => `
          <g transform="translate(${140 + dx} ${104 + dy}) rotate(${rot})">
            <path d="M-12 0 Q-20 -4 -26 2 M-12 2 Q-18 6 -25 5" stroke="#9B4D7A" stroke-width="0.7" fill="none" opacity="0.55"/>
            <rect x="-12" y="-4" width="24" height="8" rx="4" fill="#B5497F" stroke="#6E1E49" stroke-width="1"/>
            <line x1="-6" y1="-1.5" x2="6" y2="-1.5" stroke="#F8D2E5" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
          </g>`
        )
        .join('');
      specimenSvg = `<g transform="translate(140 104) scale(${zoomScale.toFixed(3)}) translate(-140 -104)">${rods}</g>`;
    }

    mount.innerHTML = `
      <div class="lab-body" style="padding:0;align-items:center">
        <div class="lab-controls">
          <div class="control-group">
            <label>${en ? 'Specimen Slide' : 'Preparat Spesimen'}</label>
            <div class="lab-chip-group" style="margin-top:6px">
              ${MICROSCOPE_SPECIMENS.map(
                (s) => `<button type="button" class="lab-chip ${s.id === specId ? 'active' : ''}" data-ms-spec="${s.id}">${en ? s.nameEn : s.nameId}</button>`
              ).join('')}
            </div>
          </div>
          <div class="control-group">
            <label>${en ? 'Eyepiece Lens' : 'Lensa Okuler'}: <strong>${eyepiece}×</strong></label>
            <div class="lab-chip-group" style="margin-top:6px">
              ${[5, 10, 15].map((e) => `<button type="button" class="lab-chip ${eyepiece === e ? 'active' : ''}" data-ms-eye="${e}">${e}×</button>`).join('')}
            </div>
          </div>
          <div class="control-group">
            <label>${en ? 'Objective Lens' : 'Lensa Objektif'}: <strong>${objective}×</strong></label>
            <div class="lab-chip-group" style="margin-top:6px">
              ${[4, 10, 40, 100].map((o) => `<button type="button" class="lab-chip ${objective === o ? 'active' : ''}" data-ms-obj="${o}">${o}×</button>`).join('')}
            </div>
          </div>
          <div class="control-group">
            <label>${en ? 'Fine Focus Knob' : 'Pemutar Fokus Halus (Mikrometer)'}: <strong>${isSharp ? (en ? 'Sharp Focus ✓' : 'Fokus Tajam ✓') : (en ? 'Out of Focus' : 'Belum Fokus')}</strong></label>
            <input type="range" id="msFocusSlider" min="10" max="90" value="${focusVal}" />
          </div>
          <div class="lab-readouts">
            <div class="readout-box"><span>${en ? 'Total Mag (M)' : 'Perbesaran (M)'}</span><strong>${totalM}×</strong></div>
            <div class="readout-box"><span>${en ? 'Actual Size (A)' : 'Ukuran Nyata (A)'}</span><strong>${spec.actualUm} μm</strong></div>
            <div class="readout-box"><span>${en ? 'Image Size (I)' : 'Ukuran Gambar (I)'}</span><strong>${imgMm.toFixed(1)} mm</strong></div>
          </div>
          <div class="lab-insight">
            <strong>I = A × M:</strong> ${spec.actualUm} μm × ${totalM} = <strong>${Math.round(imgUm).toLocaleString()} μm</strong> = <strong>${imgMm.toFixed(2)} mm</strong>.
            ${objective >= 40 ? (en ? ' <em>High-power lens: use Fine Focus ONLY!</em>' : ' <em>Objektif tinggi: HANYA putar fokus halus!</em>') : ''}
          </div>
        </div>
        <div class="lab-visual">
          <div class="lab-canvas-wrap">
            <svg viewBox="0 0 280 232" role="img" aria-label="${en ? 'Microscope optical field of view' : 'Bidang pandang optik mikroskop'}">
              <defs>
                <clipPath id="fovClip"><circle cx="140" cy="104" r="84"/></clipPath>
                <filter id="msBlur"><feGaussianBlur stdDeviation="${blurPx.toFixed(2)}"/></filter>
                <radialGradient id="msLight" cx="46%" cy="44%" r="60%">
                  <stop offset="0%" stop-color="#FFFDF5"/>
                  <stop offset="72%" stop-color="#F7EFD6"/>
                  <stop offset="100%" stop-color="#D9CCA8"/>
                </radialGradient>
                <radialGradient id="msRbcGrad" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stop-color="#E56158"/>
                  <stop offset="68%" stop-color="#C22B2B"/>
                  <stop offset="100%" stop-color="#8A1616"/>
                </radialGradient>
              </defs>
              <!-- Dark Optical Microscope Eyepiece Housing -->
              <rect width="280" height="232" rx="12" fill="#1E1713"/>
              <!-- Brass Bezel Ring -->
              <circle cx="140" cy="104" r="90" fill="none" stroke="#C99529" stroke-width="2.5" opacity="0.72"/>
              <circle cx="140" cy="104" r="85" fill="url(#msLight)" stroke="#3A2D25" stroke-width="3"/>
              <!-- Specimen Matrix inside Illuminated Circular FOV -->
              <g clip-path="url(#fovClip)" filter="${blurPx > 0.4 ? 'url(#msBlur)' : ''}">${specimenSvg}</g>
              <!-- Calibrated Ocular Reticle Crosshair & Ticks -->
              <g clip-path="url(#fovClip)" stroke="#1E1713" opacity="0.22">
                <line x1="56" y1="104" x2="224" y2="104" stroke-width="0.7" stroke-dasharray="3 3"/>
                <line x1="140" y1="20" x2="140" y2="188" stroke-width="0.7" stroke-dasharray="3 3"/>
                <line x1="98" y1="100" x2="98" y2="108" stroke-width="1"/>
                <line x1="182" y1="100" x2="182" y2="108" stroke-width="1"/>
              </g>
              <!-- Calibrated Scale Bar Inside Bottom Right of FOV -->
              <g>
                <rect x="${192 - scaleBarPx}" y="158" width="${scaleBarPx}" height="3.2" rx="1.5" fill="#1E1713"/>
                <text x="${192 - scaleBarPx / 2}" y="154" fill="#1E1713" font-size="8.2" font-family="monospace" font-weight="700" text-anchor="middle">${scaleBarUm} μm</text>
              </g>
              <!-- High-Contrast Optical Telemetry Footer -->
              <text x="140" y="210" fill="#FDE08D" font-size="10.2" font-family="monospace" font-weight="700" text-anchor="middle">${totalM}× (${eyepiece}× × ${objective}×) · FOV ≈ ${fovUm.toLocaleString()} μm</text>
              <text x="140" y="224" fill="${isSharp ? '#7CE5BD' : '#F6B8AE'}" font-size="9" font-family="monospace" font-weight="600" text-anchor="middle">${isSharp ? (en ? 'OPTICAL FOCUS LOCKED ✓' : 'FOKUS OPTIK TAJAM ✓') : (en ? 'ADJUST FINE FOCUS KNOB' : 'PUTAR FOKUS HALUS')}</text>
            </svg>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll('[data-ms-spec]').forEach((b) => b.addEventListener('click', () => { specId = b.dataset.msSpec; draw(); }));
    mount.querySelectorAll('[data-ms-eye]').forEach((b) => b.addEventListener('click', () => { eyepiece = Number(b.dataset.msEye); draw(); }));
    mount.querySelectorAll('[data-ms-obj]').forEach((b) => b.addEventListener('click', () => { objective = Number(b.dataset.msObj); draw(); }));
    mount.querySelector('#msFocusSlider').addEventListener('input', (e) => { focusVal = Number(e.target.value); draw(); });
  }

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   STUDIO 11.6: FIVE KINGDOMS ATLAS + DICHOTOMOUS KEY TRAINER
   ========================================================================== */
function initKingdomExplorer() {
  const mount = document.getElementById('kingdomExplorerMount');
  if (!mount) return;
  let activeK = 'monera';
  let activeCaseIdx = 0;
  const caseAnswers = {};

  function draw() {
    const en = isEn();
    const k = KINGDOMS_DATA.find((x) => x.id === activeK) || KINGDOMS_DATA[0];
    const dc = DICHOTOMOUS_CASES[activeCaseIdx];
    const picked = caseAnswers[dc.id];
    const solved = picked !== undefined;
    const isOk = solved && picked === dc.answer;
    const dcOpts = en ? dc.optionsEn : dc.optionsId;

    mount.innerHTML = `
      <div class="lab-btn-row" style="margin-bottom:16px">
        ${KINGDOMS_DATA.map(
          (item) => `<button type="button" class="lab-chip ${item.id === activeK ? 'active' : ''}" data-kg-tab="${item.id}">${en ? item.tabEn : item.tabId}</button>`
        ).join('')}
      </div>

      <div class="lab-readouts" style="grid-template-columns:repeat(auto-fit,minmax(190px,1fr));margin-bottom:14px">
        <div class="readout-box"><span>${en ? 'Cell Type' : 'Tipe Sel'}</span><strong>${en ? k.cellTypeEn : k.cellTypeId}</strong></div>
        <div class="readout-box"><span>${en ? 'Cell Wall' : 'Dinding Sel'}</span><strong>${en ? k.wallEn : k.wallId}</strong></div>
        <div class="readout-box"><span>${en ? 'Nutrition' : 'Cara Makan'}</span><strong>${en ? k.nutritionEn : k.nutritionId}</strong></div>
      </div>

      <p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:12px">
        <strong>${en ? 'Key Examples (Binomial):' : 'Contoh Spesies Kunci:'}</strong> ${en ? k.examplesEn : k.examplesId}
      </p>
      <div class="lab-insight" style="margin-bottom:22px">${en ? k.trapEn : k.trapId}</div>

      <div style="border-top:1px solid var(--border-hairline);padding-top:18px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
          <span class="mono-tag">${en ? 'MINI DICHOTOMOUS KEY IDENTIFIER' : 'LATIHAN KUNCI DETERMINASI DIKOTOMIS'}</span>
          <div class="lab-chip-group">
            ${DICHOTOMOUS_CASES.map(
              (c, i) => `<button type="button" class="lab-chip ${i === activeCaseIdx ? 'active' : ''}" data-dc-idx="${i}">${en ? `Case ${i + 1}` : `Kasus ${i + 1}`}${caseAnswers[c.id] === c.answer ? ' ✓' : ''}</button>`
            ).join('')}
          </div>
        </div>
        <p style="font-size:0.92rem;font-weight:600;color:var(--ink-primary);margin-bottom:12px">${en ? dc.clueEn : dc.clueId}</p>
        <div class="inline-check-opts">
          ${dcOpts
            .map((opt, idx) => {
              let cls = 'inline-opt';
              if (solved) {
                if (idx === dc.answer) cls += ' correct';
                else if (idx === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-dc-opt="${idx}">${opt}</button>`;
            })
            .join('')}
        </div>
        ${solved ? `<div class="inline-check-fb">${isOk ? '✓ ' : '✗ '}${en ? dc.explainEn : dc.explainId}</div>` : ''}
      </div>
    `;

    mount.querySelectorAll('[data-kg-tab]').forEach((b) => b.addEventListener('click', () => { activeK = b.dataset.kgTab; draw(); }));
    mount.querySelectorAll('[data-dc-idx]').forEach((b) => b.addEventListener('click', () => { activeCaseIdx = Number(b.dataset.dcIdx); draw(); }));
    mount.querySelectorAll('[data-dc-opt]').forEach((b) => b.addEventListener('click', () => { caseAnswers[dc.id] = Number(b.dataset.dcOpt); draw(); }));
  }

  onLangChange(draw);
  draw();
}

/* ==========================================================================
   3D ATLAS PLATES — INTERACTIVE PIN ↔ LEGEND HIGHLIGHTING
   ========================================================================== */
function initAtlasPlates() {
  document.querySelectorAll('[data-atlas-block]').forEach((block) => {
    const toggleBtn = block.querySelector('[data-toggle-pins]');
    const updateToggleText = () => {
      if (!toggleBtn) return;
      const hidden = block.classList.contains('pins-hidden');
      const en = isEn();
      toggleBtn.textContent = hidden
        ? (en ? 'Show Numbers' : 'Tampilkan Nomor')
        : (en ? 'Hide Numbers' : 'Sembunyikan Nomor');
    };
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        block.classList.toggle('pins-hidden');
        updateToggleText();
      });
      onLangChange(updateToggleText);
    }

    block.querySelectorAll('[data-atlas-card]').forEach((card) => {
      let pinnedId = '';
      const setActive = (pinId) => {
        card.querySelectorAll('.atlas-pin').forEach((p) => p.classList.toggle('active', p.dataset.pin === pinId));
        card.querySelectorAll('.atlas-key-item').forEach((k) => k.classList.toggle('active', k.dataset.pinRef === pinId));
      };
      const togglePin = (id) => {
        pinnedId = pinnedId === id ? '' : id;
        setActive(pinnedId);
      };

      card.querySelectorAll('.atlas-pin').forEach((pin) => {
        const id = pin.dataset.pin;
        pin.addEventListener('mouseenter', () => setActive(id));
        pin.addEventListener('focus', () => setActive(id));
        pin.addEventListener('click', () => togglePin(id));
      });
      card.querySelectorAll('.atlas-key-item').forEach((item) => {
        const id = item.dataset.pinRef;
        item.addEventListener('mouseenter', () => setActive(id));
        item.addEventListener('focus', () => setActive(id));
        item.addEventListener('click', () => togglePin(id));
      });
      card.addEventListener('mouseleave', () => setActive(pinnedId));
    });
  });
}

/* ==========================================================================
   BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  let rerenderQuiz = () => {};
  let osmosisCleanup = () => {};
  const updateProgress = createChapterProgress({
    unitId: 'bio-cells',
    inlineChecks: INLINE_CHECKS,
    finalSectionId: 'sec-11-8'
  });

  const mountVideos = () => renderVideoSalon('bio-cells', document.getElementById('ch11VideoSalonMount'));
  const mountOsmosis = () => {
    osmosisCleanup();
    osmosisCleanup = mountLab('bio-cells', document.getElementById('mountOsmosisLab'));
  };
  const mountMissions = () => mountLabMissions('bio-cells', document.getElementById('ch11MissionsMount'), { onChange: updateProgress });

  initSharedChrome({
    onProgressReset: () => {
      renderObjectives('bio-cells', updateProgress);
      initInlineChecks(INLINE_CHECKS, updateProgress);
      mountMissions();
      rerenderQuiz();
      updateProgress();
    },
    onLangSwitch: () => {
      renderObjectives('bio-cells', updateProgress);
      mountOsmosis();
      mountMissions();
      mountVideos();
      updateProgress();
    }
  });

  initFontControls();
  initScrollSpy();
  initAtlasPlates();
  renderObjectives('bio-cells', updateProgress);
  initCellInspector();
  initSpecialisedCells();
  initProkEukClassifier();
  initMicroscopeSimulator();
  mountOsmosis();
  mountMissions();
  initKingdomExplorer();
  initInlineChecks(INLINE_CHECKS, updateProgress);
  initWorkedExamples(WORKED_EXAMPLES);
  mountVideos();
  rerenderQuiz = initChapterQuiz('bio-cells', updateProgress);
  updateProgress();
});
