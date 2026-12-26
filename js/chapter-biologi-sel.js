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
    svg: `<svg viewBox="0 0 260 150"><rect width="260" height="150" fill="var(--bg-primary)"/><ellipse cx="90" cy="75" rx="54" ry="38" fill="var(--accent-crimson)" opacity="0.88" stroke="var(--ink-primary)" stroke-width="1.8"/><ellipse cx="90" cy="75" rx="28" ry="16" fill="var(--bg-primary)" opacity="0.32"/><path d="M165 62 C180 50, 210 50, 225 62 C232 68, 232 82, 225 88 C210 100, 180 100, 165 88 C158 82, 158 68, 165 62 Z" fill="var(--accent-crimson)" opacity="0.82" stroke="var(--ink-primary)" stroke-width="1.6"/><path d="M174 75 Q195 66 216 75 Q195 84 174 75 Z" fill="var(--bg-primary)" opacity="0.4"/><text x="90" y="132" fill="var(--ink-secondary)" font-size="9.5" font-family="monospace" text-anchor="middle">TOP VIEW (NO NUCLEUS)</text><text x="195" y="132" fill="var(--ink-secondary)" font-size="9.5" font-family="monospace" text-anchor="middle">BICONCAVE</text></svg>`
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
    svg: `<svg viewBox="0 0 260 150"><rect width="260" height="150" fill="var(--bg-primary)"/><path d="M24 38 L108 38 L108 62 L236 62 L236 88 L108 88 L108 112 L24 112 Z" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="3"/><path d="M36 48 L98 48 L98 69 L224 69 L224 81 L98 81 L98 102 L36 102 Z" fill="var(--accent-cerulean)" fill-opacity="0.25" stroke="var(--accent-cerulean)" stroke-width="1.4"/><circle cx="62" cy="75" r="11" fill="var(--accent-crimson)" opacity="0.85"/><text x="130" y="136" fill="var(--accent-emerald)" font-size="9.5" font-family="monospace" text-anchor="middle">HIGH SURFACE AREA · NO CHLOROPLASTS</text></svg>`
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
    svg: `<svg viewBox="0 0 260 150"><rect width="260" height="150" fill="var(--bg-primary)"/><rect x="86" y="16" width="88" height="114" rx="10" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="3"/><rect x="108" y="34" width="44" height="78" rx="8" fill="var(--accent-cerulean)" fill-opacity="0.24" stroke="var(--accent-cerulean)" stroke-width="1.3"/><circle cx="130" cy="26" r="7" fill="var(--accent-crimson)"/><ellipse cx="97" cy="40" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="97" cy="60" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="97" cy="80" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="97" cy="100" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="163" cy="44" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="163" cy="68" rx="6" ry="3.5" fill="var(--accent-emerald)"/><ellipse cx="163" cy="94" rx="6" ry="3.5" fill="var(--accent-emerald)"/><text x="130" y="144" fill="var(--accent-emerald)" font-size="9.5" font-family="monospace" text-anchor="middle">PACKED CHLOROPLASTS (UPPER LEAF)</text></svg>`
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
    svg: `<svg viewBox="0 0 260 150"><rect width="260" height="150" fill="var(--bg-primary)"/><line x1="60" y1="74" x2="218" y2="74" stroke="var(--accent-gold)" stroke-width="3"/><circle cx="52" cy="74" r="18" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" stroke-width="2"/><circle cx="52" cy="74" r="6" fill="var(--accent-crimson)"/><path d="M35 66 L18 54 M34 74 L14 74 M35 82 L18 94 M46 57 L38 40 M46 91 L38 108" stroke="var(--accent-crimson)" stroke-width="1.8"/><rect x="84" y="65" width="26" height="18" rx="6" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.6"/><rect x="118" y="65" width="26" height="18" rx="6" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.6"/><rect x="152" y="65" width="26" height="18" rx="6" fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-width="1.6"/><path d="M218 74 L240 58 M218 74 L244 74 M218 74 L240 90" stroke="var(--accent-emerald)" stroke-width="2"/><text x="130" y="132" fill="var(--ink-secondary)" font-size="9.5" font-family="monospace" text-anchor="middle">LONG MYELINATED AXON (FAST IMPULSE)</text></svg>`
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
    svg: `<svg viewBox="0 0 260 150"><rect width="260" height="150" fill="var(--bg-primary)"/><rect x="64" y="48" width="132" height="72" rx="8" fill="var(--accent-cerulean)" fill-opacity="0.18" stroke="var(--accent-cerulean)" stroke-width="2.2"/><circle cx="130" cy="88" r="14" fill="var(--accent-crimson)" opacity="0.82"/><path d="M74 48 Q78 26 82 22 M90 48 Q94 26 98 22 M106 48 Q110 26 114 22 M122 48 Q126 26 130 22 M138 48 Q142 26 146 22 M154 48 Q158 26 162 22 M170 48 Q174 26 178 22 M186 48 Q190 26 194 22" stroke="var(--accent-emerald)" stroke-width="2.4" fill="none" stroke-linecap="round"/><text x="130" y="138" fill="var(--accent-cerulean)" font-size="9.5" font-family="monospace" text-anchor="middle">RHYTHMIC CILIA SWEEP MUCUS UP</text></svg>`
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
   STUDIO 11.1: INTERACTIVE PLANT & ANIMAL CELL ORGANELLE INSPECTOR
   ========================================================================== */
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
    const hi = (id) => (selectedId === id ? 'stroke="var(--accent-gold)" stroke-width="3.6"' : '');

    const svgHtml =
      mode === 'plant'
        ? `
          <svg viewBox="0 0 380 230" role="img" aria-label="${en ? 'Interactive plant cell diagram' : 'Diagram interaktif sel tumbuhan'}">
            <rect width="380" height="230" fill="var(--bg-primary)"/>
            <!-- Cell Wall -->
            <rect x="34" y="22" width="312" height="186" rx="26" fill="var(--accent-emerald-soft)" stroke="${selectedId === 'cellwall' ? 'var(--accent-gold)' : 'var(--accent-emerald)'}" stroke-width="${selectedId === 'cellwall' ? 7 : 5}" data-ci-pick="cellwall" style="cursor:pointer"/>
            <!-- Cell Membrane & Cytoplasm -->
            <rect x="46" y="34" width="288" height="162" rx="18" fill="var(--bg-elevated)" stroke="${selectedId === 'membrane' ? 'var(--accent-gold)' : 'var(--accent-crimson)'}" stroke-width="${selectedId === 'membrane' ? 4 : 2}" stroke-dasharray="6 3" data-ci-pick="cytoplasm" style="cursor:pointer"/>
            <rect x="46" y="34" width="288" height="162" rx="18" fill="none" stroke="transparent" stroke-width="10" data-ci-pick="membrane" style="cursor:pointer"/>
            <!-- Large Permanent Vacuole -->
            <ellipse cx="218" cy="118" rx="84" ry="52" fill="var(--accent-cerulean)" fill-opacity="0.24" stroke="${selectedId === 'vacuole' ? 'var(--accent-gold)' : 'var(--accent-cerulean)'}" stroke-width="${selectedId === 'vacuole' ? 3.8 : 2}" data-ci-pick="vacuole" style="cursor:pointer"/>
            <!-- Nucleus -->
            <circle cx="96" cy="90" r="26" fill="var(--accent-crimson)" opacity="0.86" ${hi('nucleus')} data-ci-pick="nucleus" style="cursor:pointer"/>
            <circle cx="92" cy="86" r="8" fill="#FFFBF2" opacity="0.32" pointer-events="none"/>
            <!-- Chloroplasts -->
            <g data-ci-pick="chloroplast" style="cursor:pointer">
              <ellipse cx="94" cy="158" rx="18" ry="9" fill="var(--accent-emerald)" ${hi('chloroplast')}/>
              <ellipse cx="164" cy="54" rx="18" ry="9" fill="var(--accent-emerald)" ${hi('chloroplast')}/>
              <ellipse cx="294" cy="60" rx="17" ry="8.5" fill="var(--accent-emerald)" ${hi('chloroplast')}/>
            </g>
            <!-- Mitochondria -->
            <g data-ci-pick="mitochondria" style="cursor:pointer">
              <ellipse cx="152" cy="172" rx="16" ry="8" fill="var(--accent-gold)" ${hi('mitochondria')}/>
              <ellipse cx="288" cy="172" rx="16" ry="8" fill="var(--accent-gold)" ${hi('mitochondria')}/>
            </g>
            <!-- Ribosomes -->
            <g data-ci-pick="ribosome" style="cursor:pointer" fill="${selectedId === 'ribosome' ? 'var(--accent-gold)' : 'var(--ink-primary)'}">
              <circle cx="132" cy="70" r="3.4"/><circle cx="138" cy="80" r="3.4"/><circle cx="126" cy="128" r="3.4"/><circle cx="136" cy="136" r="3.4"/><circle cx="242" cy="54" r="3.4"/>
            </g>
            <text x="190" y="222" fill="var(--accent-emerald)" font-size="10" font-family="monospace" font-weight="700" text-anchor="middle">${en ? 'PLANT CELL · CLICK ANY ORGANELLE' : 'SEL TUMBUHAN · KLIK ORGANEL MANA SAJA'}</text>
          </svg>
        `
        : `
          <svg viewBox="0 0 380 230" role="img" aria-label="${en ? 'Interactive animal cell diagram' : 'Diagram interaktif sel hewan'}">
            <rect width="380" height="230" fill="var(--bg-primary)"/>
            <!-- Flexible Cell Membrane & Cytoplasm -->
            <path d="M72 68 C108 24, 272 22, 312 68 C346 108, 336 168, 286 190 C230 212, 134 210, 82 184 C42 162, 40 104, 72 68 Z" fill="var(--bg-elevated)" stroke="${selectedId === 'membrane' ? 'var(--accent-gold)' : 'var(--accent-crimson)'}" stroke-width="${selectedId === 'membrane' ? 5 : 3}" data-ci-pick="cytoplasm" style="cursor:pointer"/>
            <path d="M72 68 C108 24, 272 22, 312 68 C346 108, 336 168, 286 190 C230 212, 134 210, 82 184 C42 162, 40 104, 72 68 Z" fill="none" stroke="transparent" stroke-width="12" data-ci-pick="membrane" style="cursor:pointer"/>
            <!-- Nucleus -->
            <circle cx="186" cy="112" r="32" fill="var(--accent-crimson)" opacity="0.86" ${hi('nucleus')} data-ci-pick="nucleus" style="cursor:pointer"/>
            <circle cx="178" cy="104" r="10" fill="#FFFBF2" opacity="0.32" pointer-events="none"/>
            <!-- Mitochondria -->
            <g data-ci-pick="mitochondria" style="cursor:pointer">
              <ellipse cx="108" cy="96" rx="18" ry="9" transform="rotate(-18 108 96)" fill="var(--accent-gold)" ${hi('mitochondria')}/>
              <ellipse cx="272" cy="92" rx="18" ry="9" transform="rotate(20 272 92)" fill="var(--accent-gold)" ${hi('mitochondria')}/>
              <ellipse cx="256" cy="158" rx="18" ry="9" transform="rotate(-14 256 158)" fill="var(--accent-gold)" ${hi('mitochondria')}/>
            </g>
            <!-- Ribosomes -->
            <g data-ci-pick="ribosome" style="cursor:pointer" fill="${selectedId === 'ribosome' ? 'var(--accent-gold)' : 'var(--ink-primary)'}">
              <circle cx="136" cy="64" r="3.6"/><circle cx="146" cy="70" r="3.6"/><circle cx="122" cy="150" r="3.6"/><circle cx="134" cy="158" r="3.6"/><circle cx="236" cy="66" r="3.6"/><circle cx="222" cy="166" r="3.6"/>
            </g>
            <text x="190" y="222" fill="var(--accent-crimson)" font-size="10" font-family="monospace" font-weight="700" text-anchor="middle">${en ? 'ANIMAL CELL · NO CELL WALL OR CHLOROPLASTS' : 'SEL HEWAN · TANPA DINDING SEL & KLOROPLAS'}</text>
          </svg>
        `;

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
          <div class="lab-canvas-wrap">${svgHtml}</div>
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
   STUDIO 11.2: SPECIALISED CELLS EXPLORER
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
          <div class="lab-canvas-wrap">${cell.svg}</div>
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

    // Visual cell scale inside FOV circle (diameter 156px representing FOV shrinking with M)
    const visualPx = Math.max(8, Math.min(138, (spec.actualUm * totalM) / 520));

    let specimenSvg = '';
    if (spec.kind === 'plant') {
      const w = Math.min(140, Math.max(16, visualPx));
      const h = w * 0.56;
      specimenSvg = `
        <rect x="${130 - w / 2}" y="${95 - h / 2}" width="${w}" height="${h}" rx="5" fill="var(--accent-emerald-soft)" stroke="var(--accent-emerald)" stroke-width="2.4"/>
        <circle cx="${130 - w * 0.22}" cy="${95}" r="${Math.max(2.5, h * 0.14)}" fill="var(--accent-crimson)" opacity="0.85"/>
        <ellipse cx="${130 + w * 0.14}" cy="${95}" rx="${w * 0.24}" ry="${h * 0.28}" fill="var(--accent-cerulean)" fill-opacity="0.28"/>
      `;
    } else if (spec.kind === 'animal') {
      const r = Math.min(64, Math.max(8, visualPx * 0.52));
      specimenSvg = `
        <circle cx="130" cy="95" r="${r}" fill="var(--accent-cerulean)" fill-opacity="0.22" stroke="var(--accent-cerulean)" stroke-width="2.2"/>
        <circle cx="130" cy="95" r="${Math.max(2.5, r * 0.28)}" fill="var(--accent-crimson)" opacity="0.85"/>
      `;
    } else if (spec.kind === 'rbc') {
      const r = Math.min(48, Math.max(6, visualPx * 0.55));
      specimenSvg = `
        <circle cx="130" cy="95" r="${r}" fill="var(--accent-crimson)" opacity="0.88" stroke="var(--ink-primary)" stroke-width="1.2"/>
        <circle cx="130" cy="95" r="${r * 0.45}" fill="var(--bg-primary)" opacity="0.35"/>
      `;
    } else {
      const w = Math.min(44, Math.max(6, visualPx * 0.65));
      const h = Math.max(3.5, w * 0.42);
      specimenSvg = `
        <rect x="${130 - w / 2}" y="${95 - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="var(--accent-gold)" stroke="var(--ink-primary)" stroke-width="1.2"/>
      `;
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
            <svg viewBox="0 0 260 198" role="img" aria-label="${en ? 'Microscope field of view' : 'Bidang pandang mikroskop'}">
              <defs>
                <clipPath id="fovClip"><circle cx="130" cy="95" r="76"/></clipPath>
                <filter id="msBlur"><feGaussianBlur stdDeviation="${blurPx.toFixed(2)}"/></filter>
              </defs>
              <rect width="260" height="198" fill="var(--bg-primary)"/>
              <circle cx="130" cy="95" r="78" fill="var(--bg-elevated)" stroke="var(--ink-primary)" stroke-width="3"/>
              <!-- Crosshair -->
              <line x1="54" y1="95" x2="206" y2="95" stroke="var(--border-strong)" stroke-width="0.8" stroke-dasharray="3 3"/>
              <line x1="130" y1="19" x2="130" y2="171" stroke="var(--border-strong)" stroke-width="0.8" stroke-dasharray="3 3"/>
              <!-- Specimen inside circular FOV -->
              <g clip-path="url(#fovClip)" filter="${blurPx > 0.4 ? 'url(#msBlur)' : ''}">${specimenSvg}</g>
              <text x="130" y="190" fill="var(--accent-gold)" font-size="10" font-family="monospace" font-weight="700" text-anchor="middle">FOV · ${totalM}× (${eyepiece}× × ${objective}×)</text>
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
