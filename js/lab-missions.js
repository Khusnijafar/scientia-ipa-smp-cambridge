/* ==========================================================================
   Scientia SMP — Misi Lab Virtual (60 Guided Bilingual Inquiry Missions)
   3 progressive experimental verification missions for each of the 20 labs.
   ========================================================================== */
import { store, saveStore, isEn, updateHeaderMastery } from './shared.js';

export const LAB_MISSIONS = {
  measurement: [
    {
      id: 'm-measurement-1',
      tier: 'Core',
      titleId: 'Misi 1 · Konversi Kelajuan SI',
      titleEn: 'Mission 1 · SI Speed Conversion',
      taskId: 'Pada Lab Pengukuran (atau konverter satuan Bab 01), ubah kelajuan <strong>72 km/jam</strong> ke satuan SI <strong>m/s</strong>. Berapa hasil eksaknya?',
      taskEn: 'Using the Unit Converter in Chapter 01, convert <strong>72 km/h</strong> into the SI unit <strong>m/s</strong>. What is the exact reading?',
      optionsId: ['10 m/s', '20 m/s', '25,9 m/s', '36 m/s'],
      optionsEn: ['10 m/s', '20 m/s', '25.9 m/s', '36 m/s'],
      answer: 1,
      explainId: 'Tepat! Membagi 72 km/jam dengan faktor 3,6 menghasilkan tepat 20 m/s (karena 72.000 m / 3.600 s = 20 m/s).',
      explainEn: 'Exact! Dividing 72 km/h by 3.6 gives precisely 20 m/s (72,000 m / 3,600 s = 20 m/s).'
    },
    {
      id: 'm-measurement-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Eksperimen Paralaks 90°',
      titleEn: 'Mission 2 · 90° Parallax Experiment',
      taskId: 'Geser sudut pandang mata di Simulator Paralaks ke kanan/kiri (+25° / −25°), lalu kembalikan ke <strong>0° tegak lurus</strong>. Apa yang terjadi pada kesalahan paralaks di sudut 0°?',
      taskEn: 'Shift the eye viewing angle in the Parallax Simulator left/right (±25°), then return to <strong>0° perpendicular</strong>. What happens to parallax error at 0°?',
      optionsId: ['Kesalahan paralaks menjadi 0,0 cm (bacaan paling akurat)', 'Bacaan selalu lebih besar +0,4 cm', 'Nilai presisi hilang sama sekali', 'Garis ukur berubah satuan menjadi mm'],
      optionsEn: ['Parallax error drops to 0.0 cm (most accurate reading)', 'Reading always overshoots by +0.4 cm', 'Precision disappears completely', 'The scale automatically switches to mm'],
      answer: 0,
      explainId: 'Benar! Memposisikan mata tegak lurus (90°) sejajar tanda skala meniadakan kesalahan paralaks (0,0 cm).',
      explainEn: 'Correct! Aligning your eye perpendicularly (90°) directly above the scale mark eliminates parallax error (0.0 cm).'
    },
    {
      id: 'm-measurement-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Koreksi Zero Error',
      titleEn: 'Mission 3 · Correcting Zero Error',
      taskId: 'Aktifkan <strong>Zero Error (+0,4 cm)</strong> pada alat ukur. Jika mistar terbaca <strong>5,8 cm</strong>, berapakah panjang benda sebenarnya setelah dikoreksi?',
      taskEn: 'Enable <strong>Zero Error (+0.4 cm)</strong> on the bench. If the scale reads <strong>5.8 cm</strong>, what is the true corrected object length?',
      optionsId: ['6,2 cm', '5,4 cm', '5,8 cm', '5,0 cm'],
      optionsEn: ['6.2 cm', '5.4 cm', '5.8 cm', '5.0 cm'],
      answer: 1,
      explainId: 'Brilian! Panjang sebenarnya = Bacaan − Zero Error = 5,8 − (+0,4) = 5,4 cm.',
      explainEn: 'Brilliant! True length = Observed reading − Zero Error = 5.8 − (+0.4) = 5.4 cm.'
    }
  ],

  gravity: [
    {
      id: 'm-gravity-1',
      tier: 'Core',
      titleId: 'Misi 1 · Massa vs Berat di Bulan',
      titleEn: 'Mission 1 · Mass vs Weight on the Moon',
      taskId: 'Atur massa benda ke <strong>50 kg</strong>, lalu klik preset <strong>Bulan (1,6 N/kg)</strong>. Berapa berat (W) benda tersebut di Bulan?',
      taskEn: 'Set object mass to <strong>50 kg</strong> and select <strong>Moon (1.6 N/kg)</strong>. What is the object’s weight (W) on the Moon?',
      optionsId: ['50 N (sama dengan massanya)', '80 N', '490 N', '16 N'],
      optionsEn: ['50 N (same as mass)', '80 N', '490 N', '16 N'],
      answer: 1,
      explainId: 'Tepat! W = m × g = 50 kg × 1,6 N/kg = 80 N — sementara massanya tetap 50 kg!',
      explainEn: 'Spot on! W = m × g = 50 kg × 1.6 N/kg = 80 N — while mass remains unchanged at 50 kg!'
    },
    {
      id: 'm-gravity-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Tabung Ruang Hampa (Vacuum)',
      titleEn: 'Mission 2 · Vacuum Free-Fall Tube',
      taskId: 'Ubah mode tabung dari <strong>Dengan Udara</strong> menjadi <strong>Ruang Hampa (Vacuum)</strong> lalu lepaskan bola besi &amp; bulu. Apa yang kamu amati?',
      taskEn: 'Switch the drop tube from <strong>With Air</strong> to <strong>Vacuum (No Air)</strong> and release both hammer/ball &amp; feather. What do you observe?',
      optionsId: ['Bola besi tetap tiba jauh lebih dulu', 'Bulu melayang diam di atas', 'Keduanya jatuh berdampingan dan menyentuh dasar bersamaan', 'Keduanya jatuh lebih lambat daripada di udara'],
      optionsEn: ['The metal ball still arrives far earlier', 'The feather floats motionless at the top', 'Both fall side by side and hit the bottom simultaneously', 'Both fall slower than in air'],
      answer: 2,
      explainId: 'Tepat! Di ruang hampa tidak ada hambatan udara, sehingga gravitasi mempercepat keduanya pada laju identik.',
      explainEn: 'Correct! With zero air resistance in a vacuum, gravity accelerates both objects at the exact same rate.'
    },
    {
      id: 'm-gravity-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Berat Ekstrem di Jupiter',
      titleEn: 'Mission 3 · Extreme Weight on Jupiter',
      taskId: 'Tetap pada massa <strong>50 kg</strong>, pindah ke <strong>Jupiter (24,8 N/kg)</strong>. Bandingkan berat di Jupiter terhadap berat di Bumi (490 N)!',
      taskEn: 'Keep mass at <strong>50 kg</strong> and switch to <strong>Jupiter (24.8 N/kg)</strong>. How does the weight compare to Earth (490 N)?',
      optionsId: ['1.240 N (~2,5× lebih berat daripada di Bumi)', '248 N (setengah berat di Bumi)', '490 N (identik dengan Bumi)', '2.480 N (5× lebih berat)'],
      optionsEn: ['1,240 N (~2.5× heavier than on Earth)', '248 N (half of Earth weight)', '490 N (identical to Earth)', '2,480 N (5× heavier)'],
      answer: 0,
      explainId: 'Benar! W = 50 × 24,8 = 1.240 N (~2,53× berat di Bumi) karena medan gravitasi Jupiter jauh lebih kuat.',
      explainEn: 'Right! W = 50 × 24.8 = 1,240 N (~2.53× Earth weight) due to Jupiter’s much stronger gravitational field.'
    }
  ],

  energy: [
    {
      id: 'm-energy-1',
      tier: 'Core',
      titleId: 'Misi 1 · Audit Lampu Pijar vs LED',
      titleEn: 'Mission 1 · Filament Bulb vs LED Audit',
      taskId: 'Atur Input ke <strong>200 J</strong>, lalu klik preset <strong>Lampu Pijar (10%)</strong> dan bandingkan dengan <strong>Lampu LED (75%)</strong>. Berapa energi panas terbuang pada Lampu Pijar?',
      taskEn: 'Set Total Input to <strong>200 J</strong>, then compare <strong>Filament Bulb (10%)</strong> vs <strong>Modern LED (75%)</strong>. How much energy is wasted as heat in the filament bulb?',
      optionsId: ['20 J', '150 J', '180 J', '50 J'],
      optionsEn: ['20 J', '150 J', '180 J', '50 J'],
      answer: 2,
      explainId: 'Tepat! Hanya 10% (20 J) menjadi cahaya berguna, sehingga 90% = 180 J terbuang sebagai panas!',
      explainEn: 'Exact! Only 10% (20 J) becomes useful light, leaving 90% = 180 J wasted as thermal dissipation!'
    },
    {
      id: 'm-energy-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Kekekalan Energi pada Sankey',
      titleEn: 'Mission 2 · Energy Conservation in Sankey',
      taskId: 'Atur Total Input ke <strong>500 J</strong> dan Efisiensi ke <strong>80%</strong>. Berapa pasangan (Energi Berguna, Energi Terbuang) pada diagram Sankey?',
      taskEn: 'Set Total Input to <strong>500 J</strong> and Efficiency to <strong>80%</strong>. What pair of (Useful, Wasted) energy appears on the Sankey diagram?',
      optionsId: ['400 J berguna & 100 J terbuang', '350 J berguna & 150 J terbuang', '400 J berguna & 0 J terbuang', '80 J berguna & 420 J terbuang'],
      optionsEn: ['400 J useful & 100 J wasted', '350 J useful & 150 J wasted', '400 J useful & 0 J wasted', '80 J useful & 420 J wasted'],
      answer: 0,
      explainId: 'Benar! 80% × 500 = 400 J berguna + 100 J terbuang = tepat 500 J (Hukum Kekekalan Energi).',
      explainEn: 'Correct! 80% × 500 = 400 J useful + 100 J wasted = exact 500 J input (Conservation of Energy).'
    },
    {
      id: 'm-energy-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Mengapa Efisiensi Tidak Pernah >100%?',
      titleEn: 'Mission 3 · Why Can Efficiency Never Exceed 100%?',
      taskId: 'Coba geser slider Efisiensi hingga batas maksimumnya di lab. Mengapa tidak ada mesin nyata yang mencapai efisiensi di atas 100%?',
      taskEn: 'Slide Efficiency up to its lab maximum. Why can no real device ever achieve efficiency above 100%?',
      optionsId: ['Karena energi tidak dapat diciptakan dari ketiadaan (Hukum Kekekalan Energi)', 'Karena baterai selalu habis di bawah 100 V', 'Karena gaya gravitasi memotong separuh energi', 'Karena diagram Sankey hanya muat 100 piksel'],
      optionsEn: ['Because energy cannot be created out of nothing (Law of Conservation of Energy)', 'Because batteries drop below 100 V', 'Because gravity removes half of all energy', 'Because Sankey arrows cannot exceed 100 pixels'],
      answer: 0,
      explainId: 'Tepat! Energi berguna tidak pernah dapat melebihi total energi input, dan gesekan/hambatan selalu membuang sebagian kecil panas.',
      explainEn: 'Spot on! Useful energy output can never exceed total energy input, and real friction always dissipates some thermal waste.'
    }
  ],

  thermal: [
    {
      id: 'm-thermal-1',
      tier: 'Core',
      titleId: 'Misi 1 · Kesetimbangan Kalorimeter',
      titleEn: 'Mission 1 · Calorimeter Equilibrium',
      taskId: 'Pada pengaturan awal (<strong>Aluminium</strong>, Air 1,8 kg @ 25 °C, Logam 2,8 kg @ 165 °C), ke arah manakah kalor mengalir hingga setimbang?',
      taskEn: 'At default settings (<strong>Aluminium</strong>, Water 1.8 kg @ 25 °C, Metal 2.8 kg @ 165 °C), which way does thermal energy flow until equilibrium?',
      optionsId: ['Dari air dingin ke logam panas', 'Dari logam panas (165 °C) ke air dingin (25 °C) sampai suhu sama', 'Tidak ada aliran kalor karena massa berbeda', 'Suhu akhir menjadi tepat 165 °C'],
      optionsEn: ['From cold water to hot metal', 'From hot metal (165 °C) to cooler water (25 °C) until temperatures equalise', 'Zero heat flows because masses differ', 'Final temperature stays at 165 °C'],
      answer: 1,
      explainId: 'Benar! Kalor selalu mengalir spontan dari benda bersuhu lebih tinggi ke suhu lebih rendah hingga tercapai suhu setimbang (Asas Black).',
      explainEn: 'Correct! Thermal energy always flows spontaneously from hotter to cooler bodies until thermal equilibrium is reached.'
    },
    {
      id: 'm-thermal-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Bandingkan Aluminium vs Tembaga',
      titleEn: 'Mission 2 · Compare Aluminium vs Copper',
      taskId: 'Biarkan semua massa &amp; suhu tetap, lalu ganti chip logam dari <strong>Aluminium (c = 0,90)</strong> menjadi <strong>Tembaga (c = 0,39)</strong>. Bagaimana suhu akhir campurannya?',
      taskEn: 'Keep all masses &amp; temperatures fixed, then switch the metal chip from <strong>Aluminium (c = 0.90)</strong> to <strong>Copper (c = 0.39)</strong>. What happens to the final equilibrium temperature?',
      optionsId: ['Suhu akhir TURUN karena kalor jenis Tembaga jauh lebih kecil', 'Suhu akhir NAIK drastis', 'Suhu akhir tetap sama persis', 'Air langsung mendidih 100 °C'],
      optionsEn: ['Final temperature DROPS because Copper has a much lower specific heat capacity', 'Final temperature RISES sharply', 'Final temperature stays identical', 'The water immediately boils at 100 °C'],
      answer: 0,
      explainId: 'Tepat! Karena c Tembaga lebih kecil dari Aluminium, pada massa & suhu awal sama Tembaga menyimpan energi kalor lebih sedikit.',
      explainEn: 'Exact! Because Copper has a lower specific heat capacity than Aluminium, the same mass at the same temperature stores less thermal energy.'
    },
    {
      id: 'm-thermal-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Konversi Suhu Akhir ke Kelvin (SI)',
      titleEn: 'Mission 3 · Final Temperature in Kelvin (SI)',
      taskId: 'Amati readout <strong>Suhu Akhir (SI)</strong> di lab. Jika suhu campuran setimbang terbaca <strong>50 °C</strong>, berapa nilainya dalam satuan SI Kelvin?',
      taskEn: 'Check the <strong>Final Temp (SI)</strong> readout in the lab. If equilibrium temperature is <strong>50 °C</strong>, what is it in SI Kelvin?',
      optionsId: ['223 K', '323 K', '50 K', '373 K'],
      optionsEn: ['223 K', '323 K', '50 K', '373 K'],
      answer: 1,
      explainId: 'Benar! T(K) = t(°C) + 273 = 50 + 273 = 323 K.',
      explainEn: 'Right! T(K) = t(°C) + 273 = 50 + 273 = 323 K.'
    }
  ],

  kinematics: [
    {
      id: 'm-kinematics-1',
      tier: 'Core',
      titleId: 'Misi 1 · Waktu Susul-Menyusul Dasar',
      titleEn: 'Mission 1 · Classic Interception Time',
      taskId: 'Atur jarak awal <strong>d₀ = 28 m</strong>, kelajuan depan <strong>v₁ = 6 m/s</strong>, dan pengejar <strong>v₂ = 8 m/s</strong>. Setelah berapa detik pengejar berhasil menyusul?',
      taskEn: 'Set initial gap <strong>d₀ = 28 m</strong>, leading speed <strong>v₁ = 6 m/s</strong>, and chaser <strong>v₂ = 8 m/s</strong>. After how many seconds does interception occur?',
      optionsId: ['7 detik', '14 detik', '28 detik', '4 detik'],
      optionsEn: ['7 seconds', '14 seconds', '28 seconds', '4 seconds'],
      answer: 1,
      explainId: 'Tepat! t = d₀ / (v₂ − v₁) = 28 / (8 − 6) = 14 sekon! Kelajuan relatif pengejar adalah 2 m/s.',
      explainEn: 'Spot on! t = d₀ / (v₂ − v₁) = 28 / (8 − 6) = 14 seconds at a relative closing speed of 2 m/s.'
    },
    {
      id: 'm-kinematics-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Jarak Tempuh S₁ & S₂ Saat Bertemu',
      titleEn: 'Mission 2 · Distances S₁ & S₂ at Catch-Up',
      taskId: 'Pada konfigurasi Misi 1 (d₀ = 28 m, v₁ = 6 m/s, v₂ = 8 m/s), berapakah jarak tempuh benda pengejar <strong>S₂</strong> saat tepat menyusul?',
      taskEn: 'Using Mission 1 settings (d₀ = 28 m, v₁ = 6 m/s, v₂ = 8 m/s), what total distance <strong>S₂</strong> has the chaser travelled at interception?',
      optionsId: ['84 m', '112 m', '56 m', '140 m'],
      optionsEn: ['84 m', '112 m', '56 m', '140 m'],
      answer: 1,
      explainId: 'Benar! S₂ = v₂ × t = 8 × 14 = 112 m (dan S₁ = 6 × 14 = 84 m; selisihnya 112 − 84 = tepat 28 m!).',
      explainEn: 'Correct! S₂ = 8 × 14 = 112 m (while S₁ = 6 × 14 = 84 m; difference 112 − 84 = exact 28 m gap!).'
    },
    {
      id: 'm-kinematics-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Kapan Pengejar Gagal Menyusul?',
      titleEn: 'Mission 3 · When Can the Chaser Never Catch Up?',
      taskId: 'Turunkan slider <strong>v₂</strong> hingga lebih kecil atau sama dengan <strong>v₁</strong> (mis. v₁ = 8 m/s, v₂ = 6 m/s). Apa kesimpulan fisikanya?',
      taskEn: 'Lower <strong>v₂</strong> so it is less than or equal to <strong>v₁</strong> (e.g. v₁ = 8 m/s, v₂ = 6 m/s). What happens physically?',
      optionsId: ['Pengejar tidak akan pernah menyusul karena jarak justru tetap atau makin lebar', 'Pengejar tetap menyusul dalam waktu setengahnya', 'Kedua benda berhenti seketika', 'Kecepatan relatif bertambah dua kali lipat'],
      optionsEn: ['The chaser never catches up because the gap stays fixed or widens', 'The chaser still catches up in half the time', 'Both objects stop immediately', 'Relative speed doubles'],
      answer: 0,
      explainId: 'Tepat! Syarat mutlak menyusul adalah v₂ > v₁ agar kelajuan relatif penutupan jarak bernilai positif.',
      explainEn: 'Right! Catching up strictly requires v₂ > v₁ so the relative closing speed is positive.'
    }
  ],

  fluids: [
    {
      id: 'm-fluids-1',
      tier: 'Core',
      titleId: 'Misi 1 · Persen Volume Terapung',
      titleEn: 'Mission 1 · Submerged Volume Percentage',
      taskId: 'Pilih cairan <strong>Air Murni (1.000 kg/m³)</strong> dan atur massa jenis balok ke <strong>800 kg/m³</strong>. Berapa persen volume balok yang tercelup di bawah permukaan?',
      taskEn: 'Choose <strong>Pure Water (1,000 kg/m³)</strong> and set block density to <strong>800 kg/m³</strong>. What percentage of the block sits submerged?',
      optionsId: ['20% tercelup', '50% tercelup', '80% tercelup', '100% tenggelam ke dasar'],
      optionsEn: ['20% submerged', '50% submerged', '80% submerged', '100% sunk to the bottom'],
      answer: 2,
      explainId: 'Tepat! Bagian tercelup = ρ_benda / ρ_fluida = 800 / 1.000 = 80% (persis prinsip gunung es!).',
      explainEn: 'Exact! Submerged fraction = ρ_object / ρ_fluid = 800 / 1,000 = 80% (just like icebergs!).'
    },
    {
      id: 'm-fluids-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Melayang (Neutral Buoyancy)',
      titleEn: 'Mission 2 · Achieving Neutral Buoyancy',
      taskId: 'Pada cairan <strong>Minyak (800 kg/m³)</strong>, geser massa jenis balok sampai kondisinya tepat <strong>Melayang (Neutral Buoyancy)</strong>. Di angka berapa itu terjadi?',
      taskEn: 'Select <strong>Oil (800 kg/m³)</strong> and adjust block density until it achieves exact <strong>Neutral Buoyancy</strong>. At what density does this occur?',
      optionsId: ['400 kg/m³', '800 kg/m³ (sama persis dengan massa jenis fluida)', '1.000 kg/m³', '1.200 kg/m³'],
      optionsEn: ['400 kg/m³', '800 kg/m³ (exactly matching the fluid density)', '1,000 kg/m³', '1,200 kg/m³'],
      answer: 1,
      explainId: 'Benar! Benda melayang tepat saat ρ_benda = ρ_fluida sehingga gaya apung Archimedes sama persis dengan berat benda.',
      explainEn: 'Correct! Neutral buoyancy occurs when ρ_object = ρ_fluid so upward upthrust exactly equals downward weight.'
    },
    {
      id: 'm-fluids-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Kapal dari Sungai ke Laut',
      titleEn: 'Mission 3 · Ship Sailing From River to Sea',
      taskId: 'Atur balok di <strong>1.025 kg/m³</strong> dalam Air Murni (tenggelam!), lalu klik preset <strong>Air Laut (1.030 kg/m³)</strong>. Apa yang berubah?',
      taskEn: 'Set the block to <strong>1,025 kg/m³</strong> in Pure Water (sinks!), then switch fluid to <strong>Seawater (1,030 kg/m³)</strong>. What happens?',
      optionsId: ['Balok naik terapung karena gaya apung Air Laut lebih besar', 'Balok makin berat dan makin cepat tenggelam', 'Massa jenis balok berkurang menjadi 800 kg/m³', 'Tidak ada perubahan sama sekali'],
      optionsEn: ['The block rises to float because denser Seawater gives greater upthrust', 'The block sinks faster', 'Block density drops to 800 kg/m³', 'Nothing changes at all'],
      answer: 0,
      explainId: 'Brilian! Garam terlarut meningkatkan massa jenis air laut (1.030 > 1.025 kg/m³) sehingga gaya apung meningkat dan balok terapung!',
      explainEn: 'Brilliant! Dissolved salt raises seawater density (1,030 > 1,025 kg/m³), increasing buoyant force so the block floats!'
    }
  ],

  sound: [
    {
      id: 'm-sound-1',
      tier: 'Core',
      titleId: 'Misi 1 · Nada Tinggi vs Jumlah Gelombang',
      titleEn: 'Mission 1 · Higher Pitch vs Wave Count',
      taskId: 'Bandingkan preset <strong>Rendah (260 Hz)</strong> dengan <strong>Tinggi (780 Hz)</strong> pada osiloskop. Bagaimana perubahan tampilan gelombangnya?',
      taskEn: 'Compare <strong>Low (260 Hz)</strong> vs <strong>High (780 Hz)</strong> on the oscilloscope. How does the displayed waveform change?',
      optionsId: ['Gelombang jauh lebih rapat (3× lebih banyak puncak di layar)', 'Tinggi puncak (amplitudo) naik 3× lipat', 'Gelombang menjadi datar lurus', 'Gelombang makin renggang'],
      optionsEn: ['Waves pack much closer (3× more crests across the screen)', 'Wave height (amplitude) triples', 'The trace flattens completely', 'Waves spread further apart'],
      answer: 0,
      explainId: 'Tepat! Frekuensi menentukan pitch (tinggi nada): 780 Hz = 3 × 260 Hz sehingga jumlah gelombang per detik naik 3× lipat.',
      explainEn: 'Correct! Frequency controls pitch: 780 Hz = 3 × 260 Hz, packing three times as many waves per second on screen.'
    },
    {
      id: 'm-sound-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Kenyaringan (Amplitudo)',
      titleEn: 'Mission 2 · Loudness vs Amplitude',
      taskId: 'Biarkan frekuensi tetap di <strong>440 Hz</strong>, lalu geser slider <strong>Amplitudo</strong> dari 20% ke 95%. Besaran apakah yang berubah?',
      taskEn: 'Keep frequency fixed at <strong>440 Hz</strong>, then drag <strong>Amplitude</strong> from 20% to 95%. Which property changes?',
      optionsId: ['Tinggi puncak gelombang & kenyaringan suara meningkat, namun tinggi nada (pitch) tetap', 'Tinggi nada berubah naik 1 oktaf', 'Frekuensi ikut naik menjadi 880 Hz', 'Panjang gelombang memendek separuh'],
      optionsEn: ['Wave height & loudness increase, while pitch stays identical', 'Pitch jumps up one octave', 'Frequency doubles to 880 Hz', 'Wavelength halves'],
      answer: 0,
      explainId: 'Benar! Amplitudo hanya mengatur kenyaringan (loudness/energi), sedangkan frekuensi mengatur tinggi-rendah nada (pitch).',
      explainEn: 'Spot on! Amplitude strictly governs loudness (wave energy), whereas frequency governs pitch.'
    },
    {
      id: 'm-sound-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Menghitung Panjang Gelombang Bunyi',
      titleEn: 'Mission 3 · Calculating Sound Wavelength',
      taskId: 'Jika cepat rambat bunyi di udara <strong>v = 340 m/s</strong> dan kamu memilih frekuensi sekitar <strong>680 Hz</strong> di osiloskop, berapakah panjang gelombangnya (λ = v / f)?',
      taskEn: 'Taking speed of sound in air as <strong>v = 340 m/s</strong> and setting the oscillator near <strong>680 Hz</strong>, what is the wavelength (λ = v / f)?',
      optionsId: ['2,0 m', '0,5 m', '1,0 m', '340 m'],
      optionsEn: ['2.0 m', '0.5 m', '1.0 m', '340 m'],
      answer: 1,
      explainId: 'Brilian! λ = v / f = 340 / 680 = 0,5 m.',
      explainEn: 'Brilliant! λ = v / f = 340 / 680 = 0.5 m.'
    }
  ],

  optics: [
    {
      id: 'm-optics-1',
      tier: 'Core',
      titleId: 'Misi 1 · Posisi Spesial s = 2f',
      titleEn: 'Mission 1 · The Special s = 2f Position',
      taskId: 'Atur titik fokus lensa <strong>f = 15 cm</strong> dan jarak benda <strong>s = 30 cm</strong> (tepat 2f). Bagaimana sifat dan jarak bayangannya (s′)?',
      taskEn: 'Set focal length <strong>f = 15 cm</strong> and object distance <strong>s = 30 cm</strong> (exact 2f). What are the image distance (s′) and properties?',
      optionsId: ['s′ = 30 cm — Nyata, terbalik, sama besar (M = 1×)', 's′ = 15 cm — Maya, tegak, diperkecil', 'Bayangan tak terhingga', 's′ = 60 cm — Diperbesar 2×'],
      optionsEn: ['s′ = 30 cm — Real, inverted, same size (M = 1×)', 's′ = 15 cm — Virtual, upright, diminished', 'Image at infinity', 's′ = 60 cm — Magnified 2×'],
      answer: 0,
      explainId: 'Tepat! Di s = 2f, berlaku 1/s′ = 1/15 − 1/30 = 1/30 → s′ = 30 cm (nyata, terbalik, sama besar).',
      explainEn: 'Exact! At s = 2f, 1/s′ = 1/15 − 1/30 = 1/30 → s′ = 30 cm (real, inverted, identical size).'
    },
    {
      id: 'm-optics-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Mode Kaca Pembesar (Lup)',
      titleEn: 'Mission 2 · Magnifying Glass Mode',
      taskId: 'Tetap pada <strong>f = 15 cm</strong>, geser benda lebih dekat ke lensa hingga <strong>s = 10 cm (s &lt; f)</strong>. Bayangan jenis apa yang terbentuk?',
      taskEn: 'Keep <strong>f = 15 cm</strong> and move the object inside the focal point to <strong>s = 10 cm (s &lt; f)</strong>. What kind of image forms?',
      optionsId: ['Nyata, terbalik, diperkecil di belakang lensa', 'Maya, tegak, diperbesar (3×) di sisi yang sama dengan benda', 'Tidak ada sinar yang melewati lensa', 'Nyata, tegak, sama besar'],
      optionsEn: ['Real, inverted, diminished behind the lens', 'Virtual, upright, magnified (3×) on the same side as the object', 'No light rays pass through the lens', 'Real, upright, same size'],
      answer: 1,
      explainId: 'Benar! 1/s′ = 1/15 − 1/10 = −1/30 → s′ = −30 cm (tanda minus berarti maya, tegak, diperbesar 3× — prinsip kerja Lup!).',
      explainEn: 'Correct! 1/s′ = 1/15 − 1/10 = −1/30 → s′ = −30 cm (negative sign means virtual, upright, 3× magnified — a magnifying glass!).'
    },
    {
      id: 'm-optics-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Benda Tepat di Titik Fokus (s = f)',
      titleEn: 'Mission 3 · Object Exactly at Focus (s = f)',
      taskId: 'Geser jarak benda hingga tepat sama dengan titik fokus (<strong>s = 15 cm, f = 15 cm</strong>). Bagaimana arah sinar bias setelah melewati lensa?',
      taskEn: 'Move the object directly onto the focal point (<strong>s = 15 cm, f = 15 cm</strong>). How do the refracted rays emerge?',
      optionsId: ['Sinar keluar sejajar sehingga bayangan terbentuk di tak terhingga (∞)', 'Sinar memantul balik ke benda', 'Bayangan mengecil menjadi titik di lensa', 'Perbesaran menjadi tepat 1×'],
      optionsEn: ['Rays emerge parallel so the image forms at infinity (∞)', 'Rays reflect straight back to the object', 'Image shrinks to a dot inside the lens', 'Magnification becomes exactly 1×'],
      answer: 0,
      explainId: 'Tepat! Prinsip ini dipakai pada lampu sorot/senter untuk memancarkan berkas sinar paralel jauh ke depan.',
      explainEn: 'Right! Spotlights and torches use this exact principle to project a parallel beam of light.'
    }
  ],

  electricity: [
    {
      id: 'm-electricity-1',
      tier: 'Core',
      titleId: 'Misi 1 · Arus di Setiap Titik Rangkaian Seri',
      titleEn: 'Mission 1 · Current Around a Series Loop',
      taskId: 'Pasang <strong>2 Sel (3,0 V)</strong> dan <strong>2 Lampu</strong> dengan saklar <strong>Tertutup (ON)</strong>. Bandingkan pembacaan Ammeter 1 dan Ammeter 2!',
      taskEn: 'Set <strong>2 Cells (3.0 V)</strong> and <strong>2 Lamps</strong> with the switch <strong>Closed (ON)</strong>. Compare Ammeter 1 and Ammeter 2 readings!',
      optionsId: ['Ammeter 1 dan Ammeter 2 tepat sama besar (arus tidak “habis” dipakai lampu)', 'Ammeter 2 membaca separuh dari Ammeter 1', 'Ammeter 2 selalu membaca 0 A', 'Ammeter 2 dua kali lebih besar'],
      optionsEn: ['Ammeter 1 and Ammeter 2 read identically (current is never “used up”)', 'Ammeter 2 reads half of Ammeter 1', 'Ammeter 2 always reads 0 A', 'Ammeter 2 reads double'],
      answer: 0,
      explainId: 'Benar! Pada rangkaian seri hanya ada satu lintasan elektron sehingga kuat arus sama besar di seluruh titik rangkaian.',
      explainEn: 'Correct! A series loop offers only one path for charge, so electric current is identical everywhere around the loop.'
    },
    {
      id: 'm-electricity-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Menambah Lampu pada Seri',
      titleEn: 'Mission 2 · Adding More Series Lamps',
      taskId: 'Biarkan baterai tetap <strong>2 Sel (3,0 V)</strong>, lalu tambah jumlah lampu dari <strong>1 Lampu → 3 Lampu</strong>. Apa yang terjadi pada arus dan kecerahan lampu?',
      taskEn: 'Keep voltage fixed at <strong>2 Cells (3.0 V)</strong> and increase lamps from <strong>1 Lamp → 3 Lamps</strong>. What happens to current and brightness?',
      optionsId: ['Hambatan total bertambah → arus turun → semua lampu makin redup', 'Arus bertambah 3× lipat dan lampu makin terang', 'Lampu pertama terang, lampu ketiga mati', 'Tegangan baterai otomatis melonjak ke 9 V'],
      optionsEn: ['Total resistance rises → current drops → all lamps glow dimmer', 'Current triples and lamps get brighter', 'First lamp glows brightly, third stays off', 'Battery voltage automatically rises to 9 V'],
      answer: 0,
      explainId: 'Tepat! Menambah beban seri memperbesar hambatan total R_total = R₁ + R₂ + R₃ sehingga arus I = V / R mengecil.',
      explainEn: 'Exact! Adding series lamps increases total resistance R_total = R₁ + R₂ + R₃, reducing current I = V / R.'
    },
    {
      id: 'm-electricity-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Saklar Terbuka (Open Circuit)',
      titleEn: 'Mission 3 · Opening the Circuit Switch',
      taskId: 'Klik saklar <strong>Terbuka (OFF)</strong>. Mengapa aliran elektron berhenti serentak di seluruh kabel bahkan sebelum lampu?',
      taskEn: 'Switch to <strong>Open (OFF)</strong>. Why do electrons halt everywhere in the wire simultaneously, even before the first lamp?',
      optionsId: ['Rangkaian tidak lagi tertutup sehingga celah udara memutus aliran muatan di seluruh loop', 'Baterai langsung kosong seketika', 'Lampu menyerap semua elektron', 'Hambatan kabel turun menjadi 0 Ω'],
      optionsEn: ['The loop is broken so the air gap prevents continuous charge flow anywhere around the circuit', 'The battery drains instantly', 'The lamps absorb all electrons', 'Wire resistance drops to 0 Ω'],
      answer: 0,
      explainId: 'Benar! Arus listrik memerlukan lintasan penghantar tertutup utuh agar elektron dapat bergerak serempak.',
      explainEn: 'Right! Electric current requires a complete closed conducting loop for electrons to flow around the circuit.'
    }
  ],

  space: [
    {
      id: 'm-space-1',
      tier: 'Core',
      titleId: 'Misi 1 · Geometri Gerhana Matahari',
      titleEn: 'Mission 1 · Solar Eclipse Alignment',
      taskId: 'Klik preset <strong>Gerhana Matahari (180°)</strong> di simulator. Urutan posisi benda langit manakah yang memicu Gerhana Matahari?',
      taskEn: 'Click <strong>Solar Eclipse (180°)</strong> in the simulator. Which celestial alignment produces a Solar Eclipse?',
      optionsId: ['Matahari — Bulan — Bumi (fase Bulan Baru)', 'Matahari — Bumi — Bulan (fase Bulan Purnama)', 'Bulan membentuk sudut 90° terhadap Bumi', 'Bumi berada di antara Bulan dan Venus'],
      optionsEn: ['Sun — Moon — Earth (New Moon phase)', 'Sun — Earth — Moon (Full Moon phase)', 'Moon at 90° quadrature to Earth', 'Earth between Moon and Venus'],
      answer: 0,
      explainId: 'Tepat! Bulan berada tepat di antara Matahari dan Bumi sehingga bayangan umbra Bulan jatuh ke permukaan Bumi.',
      explainEn: 'Correct! The Moon passes directly between the Sun and Earth, casting its dark umbra onto Earth’s surface.'
    },
    {
      id: 'm-space-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Gerhana Bulan (0°)',
      titleEn: 'Mission 2 · Lunar Eclipse Alignment (0°)',
      taskId: 'Geser sudut orbit ke <strong>0° (Gerhana Bulan)</strong>. Fase Bulan apakah yang selalu terjadi saat Gerhana Bulan?',
      taskEn: 'Move the orbital slider to <strong>0° (Lunar Eclipse)</strong>. Which Moon phase always accompanies a Lunar Eclipse?',
      optionsId: ['Bulan Baru (New Moon)', 'Bulan Purnama (Full Moon)', 'Kuartir Pertama (First Quarter)', 'Bulan Sabit Tua'],
      optionsEn: ['New Moon', 'Full Moon', 'First Quarter', 'Waning Crescent'],
      answer: 1,
      explainId: 'Benar! Pada 0°, Bumi berada di tengah antara Matahari dan Bulan (fase Purnama) sehingga Bulan masuk ke kerucut bayangan Bumi.',
      explainEn: 'Spot on! At 0°, Earth sits between the Sun and Moon (Full Moon), immersing the Moon inside Earth’s shadow.'
    },
    {
      id: 'm-space-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Kuartir Pertama (90°)',
      titleEn: 'Mission 3 · First Quarter Geometry (90°)',
      taskId: 'Klik preset <strong>Kuartir Pertama (90°)</strong>. Berapa bagian permukaan Bulan yang tampak terang dari Bumi pada posisi sudut 90° ini?',
      taskEn: 'Click <strong>First Quarter (90°)</strong>. How much of the Moon’s Earth-facing disc appears illuminated at 90°?',
      optionsId: ['Tepat separuh (50%) sisi wajah Bulan tampak terang', 'Seluruh lingkaran Bulan (100%)', 'Gelap seluruhnya (0%)', 'Tiga perempat gelap dengan gerhana total'],
      optionsEn: ['Exactly half (50%) of the Earth-facing disc is lit', 'The entire disc (100%)', 'Completely dark (0%)', 'Three-quarters dark with a total eclipse'],
      answer: 0,
      explainId: 'Tepat! Disebut “Kuartir Pertama” karena Bulan telah menempuh 1/4 orbitnya, dan separuh wajahnya yang menghadap Bumi tersinari Matahari.',
      explainEn: 'Right! Called “First Quarter” because the Moon is 1/4 around its orbit, showing half of its Earth-facing disc illuminated.'
    }
  ],

  'bio-cells': [
    {
      id: 'm-biocells-1',
      tier: 'Core',
      titleId: 'Misi 1 · Sel Tumbuhan di Air Murni (0%)',
      titleEn: 'Mission 1 · Plant Cell in Pure Water (0%)',
      taskId: 'Pilih <strong>Sel Tumbuhan</strong> dan atur garam luar ke <strong>0% (Air Murni)</strong>. Mengapa sel tumbuhan menjadi <em>turgid</em> dan tidak pecah?',
      taskEn: 'Select <strong>Plant Cell</strong> and set external salt to <strong>0% (Pure Water)</strong>. Why does the plant cell become <em>turgid</em> without bursting?',
      optionsId: ['Dinding sel selulosa yang kuat menahan tekanan turgor air yang masuk', 'Air tidak masuk ke dalam sel tumbuhan', 'Kloroplas memompa seluruh air keluar', 'Nukleus mengeras menjadi tulang'],
      optionsEn: ['Its rigid cellulose cell wall resists the inward osmotic turgor pressure', 'Water cannot enter plant cells', 'Chloroplasts pump all water back out', 'The nucleus hardens into bone'],
      answer: 0,
      explainId: 'Benar! Dinding sel selulosa membuat sel tumbuhan tetap kokoh (turgid) saat air masuk melalui osmosis.',
      explainEn: 'Correct! The tough cellulose cell wall keeps the plant cell firm (turgid) as water enters by osmosis.'
    },
    {
      id: 'm-biocells-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Plasmolisis di Garam Pekat (10%)',
      titleEn: 'Mission 2 · Plasmolysis in 10% Salt',
      taskId: 'Tetap pada <strong>Sel Tumbuhan</strong>, geser konsentrasi garam luar ke <strong>10% (Hipertonik)</strong>. Ke mana arah neto molekul air?',
      taskEn: 'Keep <strong>Plant Cell</strong> active and slide salt concentration up to <strong>10% (Hypertonic)</strong>. Which way does net water move?',
      optionsId: ['Air keluar dari vakuola menuju larutan garam pekat sehingga membran terlepas (plasmolisis)', 'Air mengalir deras masuk ke vakuola', 'Garam berubah menjadi kloroplas', 'Volume sel tetap identik'],
      optionsEn: ['Water exits the vacuole into the salty solution, pulling the membrane away (plasmolysis)', 'Water rushes into the vacuole', 'Salt converts into chloroplasts', 'Cell volume stays unchanged'],
      answer: 0,
      explainId: 'Tepat! Osmosis memindahkan air dari daerah potensial air tinggi (dalam sel) ke potensial air rendah (garam pekat 10%) → plasmolisis.',
      explainEn: 'Exact! Osmosis moves water from high water potential (inside cell) to lower water potential (10% brine) → plasmolysis.'
    },
    {
      id: 'm-biocells-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Kontras Sel Hewan di 0% Air Murni',
      titleEn: 'Mission 3 · Animal Cell Contrast in 0% Water',
      taskId: 'Ganti tipe sel ke <strong>Sel Hewan</strong> pada konsentrasi garam <strong>0%</strong>. Mengapa kondisinya sangat berbahaya dibanding sel tumbuhan?',
      taskEn: 'Switch to <strong>Animal Cell</strong> at <strong>0%</strong> external salt. Why is this condition dangerous compared to a plant cell?',
      optionsId: ['Sel hewan tidak punya dinding sel sehingga membengkak dan pecah (lisis)', 'Sel hewan langsung berfotosintesis terlalu cepat', 'Sel hewan mengkerut menjadi kering', 'Sel hewan berubah menjadi sel prokariotik'],
      optionsEn: ['Animal cells lack a cell wall, so excessive water intake makes them swell and burst (lysis)', 'Animal cells photosynthesise too fast', 'Animal cells shrivel dry', 'Animal cells become prokaryotic'],
      answer: 0,
      explainId: 'Brilian! Inilah alasan cairan infus medis harus isotonik (~0,9% NaCl), bukan air suling murni!',
      explainEn: 'Brilliant! This is why hospital IV drips must be isotonic saline rather than pure distilled water!'
    }
  ],

  'bio-plants': [
    {
      id: 'm-bioplants-1',
      tier: 'Core',
      titleId: 'Misi 1 · Temukan Faktor Pembatas',
      titleEn: 'Mission 1 · Spotting the Limiting Factor',
      taskId: 'Naikkan <strong>Intensitas Cahaya</strong> hingga 100%, tetapi turunkan <strong>Kadar CO₂</strong> serendah mungkin. Faktor apakah yang kini membatasi laju fotosintesis?',
      taskEn: 'Raise <strong>Light Intensity</strong> to 100% while dropping <strong>CO₂ Concentration</strong> very low. Which factor now limits photosynthesis rate?',
      optionsId: ['Konsentrasi CO₂ (cahaya sudah berlebih)', 'Intensitas cahaya', 'Kadar gas oksigen', 'Kecepatan angin'],
      optionsEn: ['CO₂ concentration (light is already abundant)', 'Light intensity', 'Oxygen gas level', 'Wind speed'],
      answer: 0,
      explainId: 'Benar! Meskipun cahaya maksimal, tanaman tidak dapat menyusun glukosa lebih cepat jika bahan baku CO₂ kurang.',
      explainEn: 'Correct! Even at maximum light, plants cannot build glucose faster when raw material CO₂ is scarce.'
    },
    {
      id: 'm-bioplants-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Bahaya Suhu Ekstrem (>45 °C)',
      titleEn: 'Mission 2 · Extreme Heat Danger (>45 °C)',
      taskId: 'Atur Cahaya dan CO₂ tinggi, lalu geser <strong>Suhu Lingkungan</strong> melewati <strong>45 °C</strong>. Mengapa gelembung O₂ langsung anjlok menuju nol?',
      taskEn: 'Keep Light and CO₂ high, then slide <strong>Temperature</strong> past <strong>45 °C</strong>. Why do O₂ bubbles plummet toward zero?',
      optionsId: ['Enzim fotosintesis mengalami denaturasi (bentuk sisi aktif rusak akibat panas)', 'Klorofil membeku menjadi es', 'Air berubah menjadi gas CO₂', 'Daun menghasilkan lebih banyak glukosa tanpa O₂'],
      optionsEn: ['Photosynthetic enzymes denature (their active site shape is permanently damaged by heat)', 'Chlorophyll freezes solid', 'Water turns into CO₂ gas', 'Leaves make more glucose without releasing O₂'],
      answer: 0,
      explainId: 'Tepat! Fotosintesis dikendalikan oleh enzim yang terdenaturasi pada suhu terlalu tinggi (~45–50 °C).',
      explainEn: 'Spot on! Photosynthesis is enzyme-controlled, and extreme heat denatures those enzymes.'
    },
    {
      id: 'm-bioplants-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Optimasi Rumah Kaca (Greenhouse)',
      titleEn: 'Mission 3 · Greenhouse Optimisation',
      taskId: 'Cari kombinasi Cahaya, CO₂, dan Suhu yang menghasilkan laju gelembung O₂ <strong>maksimum</strong> di simulator. Berapa kisaran suhu optimumnya?',
      taskEn: 'Find the combination of Light, CO₂, and Temperature producing <strong>maximum</strong> O₂ bubble output. What is the optimum temperature zone?',
      optionsId: ['Sekitar 5 °C (sangat dingin)', 'Sekitar 25–30 °C dengan cahaya & CO₂ tinggi', 'Di atas 50 °C', '0 °C dalam gelap total'],
      optionsEn: ['Around 5 °C (very cold)', 'Around 25–30 °C with high light & CO₂', 'Above 50 °C', '0 °C in total darkness'],
      answer: 1,
      explainId: 'Benar! Petani rumah kaca modern menjaga suhu ~25–30 °C, menambah lampu tumbuh, dan memperkaya CO₂ untuk hasil panen puncak.',
      explainEn: 'Right! Commercial greenhouses maintain ~25–30 °C with supplemental lighting and CO₂ enrichment for peak yield.'
    }
  ],

  'bio-human': [
    {
      id: 'm-biohuman-1',
      tier: 'Core',
      titleId: 'Misi 1 · Suasana Asam Lambung (Pepsin)',
      titleEn: 'Mission 1 · Acidic Stomach (Pepsin)',
      taskId: 'Geser slider <strong>pH Tabung Uji</strong> ke <strong>pH 2</strong>. Enzim manakah yang bekerja paling aktif di kondisi asam kuat ini?',
      taskEn: 'Drag <strong>Test Tube pH</strong> to <strong>pH 2</strong>. Which digestive enzyme peaks in this strongly acidic environment?',
      optionsId: ['Pepsin (memecah protein di lambung)', 'Amilase ludah', 'Lipase usus halus', 'Empedu hati'],
      optionsEn: ['Pepsin (digests protein in the stomach)', 'Salivary amylase', 'Intestinal lipase', 'Liver bile'],
      answer: 0,
      explainId: 'Tepat! Lambung menyekresi HCl (pH ~2) yang sekaligus membunuh kuman dan menyediakan pH optimum untuk Pepsin.',
      explainEn: 'Correct! Stomach HCl (pH ~2) kills swallowed pathogens while creating the ideal optimum pH for Pepsin.'
    },
    {
      id: 'm-biohuman-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · pH Netral Mulut (Amilase)',
      titleEn: 'Mission 2 · Neutral Mouth pH (Amylase)',
      taskId: 'Geser <strong>pH Tabung Uji</strong> ke <strong>pH 7</strong>. Apa yang terjadi pada aktivitas <strong>Amilase</strong> vs <strong>Pepsin</strong>?',
      taskEn: 'Slide <strong>Test Tube pH</strong> to <strong>pH 7</strong>. Compare the activity of <strong>Amylase</strong> vs <strong>Pepsin</strong>!',
      optionsId: ['Amilase bekerja optimum memecah amilum, sedangkan Pepsin praktis tidak aktif', 'Pepsin mencapai puncak, Amilase mati', 'Keduanya 100% aktif bersamaan', 'Keduanya terdenaturasi total'],
      optionsEn: ['Amylase peaks digesting starch, while Pepsin is practically inactive', 'Pepsin peaks while Amylase stops', 'Both work at 100% simultaneously', 'Both completely denature'],
      answer: 0,
      explainId: 'Benar! Setiap enzim memiliki kisaran pH optimum sempit; saat makanan turun ke lambung (pH 2), amilase ludah berhenti bekerja.',
      explainEn: 'Exact! Each enzyme has a narrow optimum pH window; once chewed food enters acidic stomach juice, salivary amylase stops.'
    },
    {
      id: 'm-biohuman-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Mengapa pH Terlalu Ekstrem Menghentikan Enzim?',
      titleEn: 'Mission 3 · Why Does Extreme pH Halt Enzymes?',
      taskId: 'Geser pH ke <strong>pH 12–13 (basa kuat)</strong> dan perhatikan kurva enzim. Apa penyebab hilangnya aktivitas enzim secara ilmiah?',
      taskEn: 'Slide pH up to <strong>pH 12–13 (strong alkali)</strong> and inspect the enzyme curves. What causes activity to drop to zero?',
      optionsId: ['Ikatan protein enzim terganggu sehingga sisi aktif berubah bentuk (denaturasi)', 'Substrat makanan menguap menjadi gas', 'Suhu tabung otomatis turun ke 0 °C', 'Enzim berubah menjadi sel darah merah'],
      optionsEn: ['Protein bonds break so the enzyme active site changes shape (denaturation)', 'Food substrates evaporate into gas', 'Tube temperature automatically drops to 0 °C', 'Enzymes transform into red blood cells'],
      answer: 0,
      explainId: 'Brilian! Baik suhu ekstrem maupun pH ekstrem mengubah bentuk 3D sisi aktif sehingga substrat tidak lagi cocok (Lock & Key gagal).',
      explainEn: 'Brilliant! Extreme pH or heat alters the 3D active site so the substrate can no longer fit (Lock & Key fails).'
    }
  ],

  'bio-nervous': [
    {
      id: 'm-bionervous-1',
      tier: 'Core',
      titleId: 'Misi 1 · Mekanika Fleksi Lengan (45°)',
      titleEn: 'Mission 1 · Arm Flexion Mechanics (45°)',
      taskId: 'Pada mode <strong>Otot Antagonis</strong>, geser sudut siku ke <strong>45° (Fleksi)</strong>. Pasangan status otot manakah yang tepat?',
      taskEn: 'In <strong>Arm Muscles</strong> mode, slide the elbow angle to <strong>45° (Flexion)</strong>. Which muscle pair state is accurate?',
      optionsId: ['Bisep berkontraksi (memendek), Trisep relaksasi (memanjang)', 'Bisep relaksasi, Trisep berkontraksi', 'Keduanya mendorong tulang secara bersamaan', 'Keduanya relaksasi penuh'],
      optionsEn: ['Biceps contracts (shortens), Triceps relaxes (lengthens)', 'Biceps relaxes, Triceps contracts', 'Both push the forearm bone simultaneously', 'Both relax completely'],
      answer: 0,
      explainId: 'Tepat! Otot hanya bisa menarik — saat siku ditekuk, bisep berkontraksi menarik tulang lengan bawah ke atas sementara trisep relaksasi.',
      explainEn: 'Correct! Muscles can only pull — bending the elbow requires the biceps to contract while the triceps relaxes.'
    },
    {
      id: 'm-bionervous-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Adu Kecepatan Refleks vs Sadar',
      titleEn: 'Mission 2 · Reflex vs Voluntary Speed Test',
      taskId: 'Pindah ke tab <strong>Lengkung Refleks</strong> (Bermielin 100 m/s), bandingkan tombol <strong>Refleks Spinal</strong> dengan <strong>Gerak Sadar</strong>. Mengapa Refleks jauh lebih cepat (~30 ms vs ~209 ms)?',
      taskEn: 'Switch to <strong>Reflex Arc</strong> (Myelinated 100 m/s) and compare <strong>Spinal Reflex</strong> vs <strong>Voluntary</strong>. Why is the reflex far faster (~30 ms vs ~209 ms)?',
      optionsId: ['Lintasan lebih pendek melalui interneuron Sumsum Tulang Belakang tanpa menunggu proses sadar Otak', 'Impuls refleks berjalan lewat aliran darah', 'Gerak sadar tidak memakai neuron motorik', 'Otot tidak bergerak pada gerak sadar'],
      optionsEn: ['Shorter path routed through a Spinal Cord relay neuron without waiting for conscious Brain processing', 'Reflex impulses travel through the bloodstream', 'Voluntary actions skip motor neurons', 'Muscles do not contract in voluntary actions'],
      answer: 0,
      explainId: 'Benar! Memotong jalur langsung lewat interneuron sumsum tulang belakang menghemat ~180 milidetik untuk melindungi tangan dari luka bakar!',
      explainEn: 'Spot on! Bypassing conscious brain decisions via a spinal relay neuron saves ~180 ms to protect your hand from burns!'
    },
    {
      id: 'm-bionervous-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Peran Selubung Mielin',
      titleEn: 'Mission 3 · Role of the Myelin Sheath',
      taskId: 'Pada mode <strong>Lengkung Refleks</strong>, ubah insulasi akson dari <strong>Bermielin (100 m/s)</strong> menjadi <strong>Tanpa Mielin (10 m/s)</strong> lalu klik <em>Beri Rangsang</em>. Apa dampaknya?',
      taskEn: 'In <strong>Reflex Arc</strong> mode, toggle insulation from <strong>Myelinated (100 m/s)</strong> to <strong>Unmyelinated (10 m/s)</strong> and trigger the impulse. What changes?',
      optionsId: ['Waktu tanggap melambat tajam dari ~30 ms menjadi ~165 ms karena konduksi listrik melambat 10×', 'Refleks menjadi 10× lebih cepat', 'Impuls berubah arah dari otot ke kulit', 'Waktu tanggap tidak terpengaruh sama sekali'],
      optionsEn: ['Response time slows sharply from ~30 ms to ~165 ms because electrical conduction is 10× slower', 'The reflex becomes 10× faster', 'The impulse reverses from muscle to skin', 'Response time is unaffected'],
      answer: 0,
      explainId: 'Brilian! Selubung mielin berperan sebagai isolator lemak yang mempercepat lompatan impuls listrik sepanjang akson.',
      explainEn: 'Brilliant! The fatty myelin sheath insulates axons and dramatically speeds up electrical impulse transmission.'
    }
  ],

  'bio-genetics': [
    {
      id: 'm-biogenetics-1',
      tier: 'Core',
      titleId: 'Misi 1 · Persilangan Klasik Aa × Aa',
      titleEn: 'Mission 1 · Classic Heterozygous Cross Aa × Aa',
      taskId: 'Pilih Induk 1 = <strong>Aa</strong> dan Induk 2 = <strong>Aa</strong> pada Punnett Square. Berapa persentase keturunan yang memiliki fenotipe <strong>resesif (aa)</strong>?',
      taskEn: 'Set Parent 1 = <strong>Aa</strong> and Parent 2 = <strong>Aa</strong> in the Punnett Square. What percentage of offspring show the <strong>recessive (aa)</strong> phenotype?',
      optionsId: ['25% (rasio fenotipe 3 dominan : 1 resesif)', '50%', '75%', '0%'],
      optionsEn: ['25% (3 dominant : 1 recessive phenotype ratio)', '50%', '75%', '0%'],
      answer: 0,
      explainId: 'Tepat! Dari 4 kotak (AA, Aa, Aa, aa), hanya 1 dari 4 (25%) berfenotipe resesif aa.',
      explainEn: 'Exact! Out of 4 boxes (AA, Aa, Aa, aa), exactly 1 in 4 (25%) expresses the recessive aa trait.'
    },
    {
      id: 'm-biogenetics-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Uji Silang (Test Cross Aa × aa)',
      titleEn: 'Mission 2 · Test Cross (Aa × aa)',
      taskId: 'Atur Induk 1 = <strong>Aa</strong> dan Induk 2 = <strong>aa</strong>. Bagaimana rasio fenotipe keturunan yang muncul di diagram?',
      taskEn: 'Set Parent 1 = <strong>Aa</strong> and Parent 2 = <strong>aa</strong>. What offspring phenotype ratio appears?',
      optionsId: ['50% Dominan (Aa) : 50% Resesif (aa) — rasio 1 : 1', '100% Dominan', '75% Dominan : 25% Resesif', '100% Resesif'],
      optionsEn: ['50% Dominant (Aa) : 50% Recessive (aa) — 1 : 1 ratio', '100% Dominant', '75% Dominant : 25% Recessive', '100% Recessive'],
      answer: 0,
      explainId: 'Benar! Test cross Aa × aa selalu menghasilkan 1 : 1 (50% : 50%), dipakai ahli genetika untuk mengecek induk heterozigot.',
      explainEn: 'Correct! An Aa × aa test cross always yields 1 : 1 (50% : 50%), used to identify heterozygous parents.'
    },
    {
      id: 'm-biogenetics-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Pembawa Sifat (Carrier) AA × aa',
      titleEn: 'Mission 3 · Carrier Offspring (AA × aa)',
      taskId: 'Silangkan homozigot dominan <strong>AA × aa</strong>. Mengapa 100% keturunan F₁ berfenotipe dominan meski membawa alel resesif?',
      taskEn: 'Cross homozygous parents <strong>AA × aa</strong>. Why do 100% of F₁ offspring display the dominant phenotype despite carrying a recessive allele?',
      optionsId: ['Semua F₁ bergenotipe heterozigot (Aa), sehingga alel dominan A menutupi ekspresi alel resesif a', 'Alel resesif a langsung hilang saat fertilisasi', 'Semua F₁ bergenotipe AA', 'Rasio keturunan menjadi 3 : 1'],
      optionsEn: ['All F₁ offspring are heterozygous (Aa), so dominant allele A masks recessive allele a', 'Recessive allele a disappears during fertilisation', 'All F₁ offspring are AA', 'Offspring follow a 3 : 1 ratio'],
      answer: 0,
      explainId: 'Brilian! Itulah Hukum I Mendel: seluruh F₁ seragam heterozigot (Aa) dan sifat resesif dapat muncul kembali di generasi F₂.',
      explainEn: 'Brilliant! That is Mendel’s Law of Dominance: all F₁ are uniform Aa carriers whose hidden recessive trait can reappear in F₂.'
    }
  ],

  'chem-matter': [
    {
      id: 'm-chemmatter-1',
      tier: 'Core',
      titleId: 'Misi 1 · Perubahan Wujud Air (120 °C)',
      titleEn: 'Mission 1 · States of Water (120 °C)',
      taskId: 'Geser <strong>Suhu Sampel Air</strong> dari −10 °C menuju <strong>120 °C</strong>. Bagaimana perubahan susunan partikel yang terlihat pada kotak simulasi?',
      taskEn: 'Slide <strong>Water Temperature</strong> from −10 °C up to <strong>120 °C</strong>. How does particle arrangement change inside the chamber?',
      optionsId: ['Dari rapat teratur (padat) → acak rapat (cair) → berjauhan melesat bebas (gas)', 'Partikel membesar ukurannya menjadi 3× lipat', 'Jumlah partikel bertambah 10× lipat', 'Partikel berhenti bergerak pada 120 °C'],
      optionsEn: ['From ordered close lattice (solid) → close random (liquid) → far apart fast-moving (gas)', 'Individual particles grow 3× larger', 'Particle count multiplies 10×', 'Particles stop moving at 120 °C'],
      answer: 0,
      explainId: 'Tepat! Kenaikan suhu menambah energi kinetik dan mengubah jarak/keteraturan partikel tanpa mengubah ukuran molekul H₂O.',
      explainEn: 'Exact! Heating adds kinetic energy, changing particle spacing and freedom without altering H₂O molecule size.'
    },
    {
      id: 'm-chemmatter-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Menghitung Faktor Retensi (R_f)',
      titleEn: 'Mission 2 · Calculating Retention Factor (R_f)',
      taskId: 'Atur <strong>Jarak Noda Pewarna</strong> menjadi <strong>6,0 cm</strong> (dengan batas pelarut tetap 10,0 cm). Berapakah nilai R_f yang terbaca?',
      taskEn: 'Set <strong>Chromatography Dye Distance</strong> to <strong>6.0 cm</strong> (solvent front fixed at 10.0 cm). What R_f value appears?',
      optionsId: ['0,60', '1,67', '6,00', '0,40'],
      optionsEn: ['0.60', '1.67', '6.00', '0.40'],
      answer: 0,
      explainId: 'Benar! R_f = d_zat / d_pelarut = 6,0 / 10,0 = 0,60 (selalu bernilai antara 0 dan 1!).',
      explainEn: 'Correct! R_f = d_spot / d_solvent = 6.0 / 10.0 = 0.60 (always strictly between 0 and 1!).'
    },
    {
      id: 'm-chemmatter-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Tafsir Kelarutan dari R_f Tinggi',
      titleEn: 'Mission 3 · Interpreting High R_f Solubility',
      taskId: 'Bandingkan noda pada <strong>2,5 cm (R_f = 0,25)</strong> dengan <strong>8,5 cm (R_f = 0,85)</strong>. Zat manakah yang lebih mudah larut dalam pelarut (fase gerak)?',
      taskEn: 'Compare a spot at <strong>2.5 cm (R_f = 0.25)</strong> vs <strong>8.5 cm (R_f = 0.85)</strong>. Which dye is more soluble in the mobile solvent?',
      optionsId: ['Zat R_f = 0,85 karena terbawa pelarut jauh lebih tinggi ke atas kertas', 'Zat R_f = 0,25 karena tertinggal di bawah', 'Keduanya tidak larut sama sekali', 'Nilai R_f tidak berkaitan dengan kelarutan'],
      optionsEn: ['The R_f = 0.85 dye because the solvent carries it much higher up the paper', 'The R_f = 0.25 dye because it stayed near the bottom', 'Neither dye dissolves at all', 'R_f has no link to solubility'],
      answer: 0,
      explainId: 'Brilian! Makin larut suatu pigmen dalam pelarut (dan makin lemah tarikan ke kertas), makin tinggi jarak rambat & nilai R_f-nya!',
      explainEn: 'Brilliant! Greater solubility in the mobile solvent carries a pigment further up the strip, yielding a higher R_f!'
    }
  ],

  'chem-atoms': [
    {
      id: 'm-chematoms-1',
      tier: 'Core',
      titleId: 'Misi 1 · Konfigurasi Natrium (Z = 11)',
      titleEn: 'Mission 1 · Sodium Shell Structure (Z = 11)',
      taskId: 'Atur Nomor Atom <strong>Z = 11 (Na)</strong>. Berapa susunan kulit elektron, golongan, dan jumlah neutronnya (A = 23)?',
      taskEn: 'Set Atomic Number <strong>Z = 11 (Na)</strong>. What are its electron shells, group, and neutron count (A = 23)?',
      optionsId: ['Kulit 2, 8, 1 · Golongan 1 · 12 neutron', 'Kulit 2, 9 · Golongan 9 · 11 neutron', 'Kulit 2, 8, 2 · Golongan 2 · 23 neutron', 'Kulit 8, 3 · Golongan 3 · 12 neutron'],
      optionsEn: ['Shells 2, 8, 1 · Group 1 · 12 neutrons', 'Shells 2, 9 · Group 9 · 11 neutrons', 'Shells 2, 8, 2 · Group 2 · 23 neutrons', 'Shells 8, 3 · Group 3 · 12 neutrons'],
      answer: 0,
      explainId: 'Tepat! 11 elektron mengisi kulit 2, 8, 1 → 1 elektron valensi (Golongan 1), 3 kulit (Periode 3), dan n⁰ = 23 − 11 = 12!',
      explainEn: 'Exact! 11 electrons fill 2, 8, 1 → 1 valence electron (Group 1), 3 shells (Period 3), and n⁰ = 23 − 11 = 12!'
    },
    {
      id: 'm-chematoms-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Mengapa Neon (Z = 10) & Argon (Z = 18) Stabil?',
      titleEn: 'Mission 2 · Why Are Neon (Z = 10) & Argon (Z = 18) Inert?',
      taskId: 'Geser slider ke <strong>Z = 10 (Ne)</strong> lalu <strong>Z = 18 (Ar)</strong>. Kesamaan apakah yang membuat kedua Gas Mulia ini sangat stabil (tak reaktif)?',
      taskEn: 'Slide to <strong>Z = 10 (Ne)</strong> then <strong>Z = 18 (Ar)</strong>. What shared feature makes both Noble Gases chemically unreactive?',
      optionsId: ['Kulit terluarnya terisi penuh 8 elektron (oktet stabil)', 'Tidak memiliki neutron di inti', 'Hanya memiliki 1 elektron valensi', 'Semua elektron berada di kulit pertama'],
      optionsEn: ['Their outermost shell is completely full with 8 electrons (stable octet)', 'They have zero neutrons in the nucleus', 'They have only 1 valence electron', 'All electrons sit in the first shell'],
      answer: 0,
      explainId: 'Benar! Kulit terluar yang penuh (2 untuk He, 8 untuk Ne/Ar) membuat Gas Mulia tidak perlu melepas, menerima, atau berbagi elektron.',
      explainEn: 'Correct! A full outer shell (2 for He, 8 for Ne/Ar) means Noble Gases have no tendency to lose, gain, or share electrons.'
    },
    {
      id: 'm-chematoms-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Pembentukan Ion Klorida (Z = 17)',
      titleEn: 'Mission 3 · Forming a Chloride Ion (Z = 17)',
      taskId: 'Geser ke <strong>Z = 17 (Cl)</strong> dengan konfigurasi <strong>2, 8, 7</strong>. Agar mencapai oktet stabil (2, 8, 8), apa yang dilakukan atom Klorin?',
      taskEn: 'Move to <strong>Z = 17 (Cl)</strong> with shells <strong>2, 8, 7</strong>. To attain a full outer shell (2, 8, 8), what does Chlorine do?',
      optionsId: ['Menerima 1 elektron membentuk ion negatif Cl⁻', 'Melepas 7 elektron membentuk ion Cl⁷⁺', 'Menambah 1 proton ke dalam inti', 'Melepas 1 neutron agar stabil'],
      optionsEn: ['Gains 1 electron to form a negative Cl⁻ anion', 'Loses 7 electrons to form Cl⁷⁺', 'Adds 1 proton into its nucleus', 'Loses 1 neutron to stabilise'],
      answer: 0,
      explainId: 'Brilian! Jauh lebih mudah menangkap 1 elektron (→ Cl⁻) daripada melepas 7 elektron — itulah sebabnya Halogen Golongan VII sangat reaktif!',
      explainEn: 'Brilliant! Gaining 1 electron (→ Cl⁻) takes far less energy than losing 7 — making Group 7 Halogens highly reactive!'
    }
  ],

  'chem-acids': [
    {
      id: 'm-chemacids-1',
      tier: 'Core',
      titleId: 'Misi 1 · Titik Netralisasi Tepat (pH 7)',
      titleEn: 'Mission 1 · Exact Neutralisation Point (pH 7)',
      taskId: 'Atur <strong>Volume HCl</strong> dan <strong>Volume NaOH</strong> menjadi sama besar (mis. <strong>25 mL &amp; 25 mL</strong>). Warna indikator universal dan pH apakah yang muncul?',
      taskEn: 'Set <strong>HCl Volume</strong> and <strong>NaOH Volume</strong> equally (e.g. <strong>25 mL &amp; 25 mL</strong>). What Universal Indicator colour and pH appear?',
      optionsId: ['Hijau · pH 7,0 (Netral — larutan garam NaCl + H₂O)', 'Merah pekat · pH 1,0', 'Ungu · pH 14,0', 'Oranye · pH 3,0'],
      optionsEn: ['Green · pH 7.0 (Neutral — NaCl salt + H₂O)', 'Deep Red · pH 1.0', 'Purple · pH 14.0', 'Orange · pH 3.0'],
      answer: 0,
      explainId: 'Tepat! Jumlah ion H⁺ dan OH⁻ tepat setimbang membentuk air murni netral (pH 7, hijau) beserta garam dapur NaCl.',
      explainEn: 'Spot on! Equal H⁺ and OH⁻ ions neutralise completely into neutral water (pH 7, green) plus aqueous NaCl.'
    },
    {
      id: 'm-chemacids-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Kelebihan Basa Kuat (NaOH)',
      titleEn: 'Mission 2 · Excess Strong Alkali (NaOH)',
      taskId: 'Atur <strong>HCl = 10 mL</strong> dan <strong>NaOH = 45 mL</strong>. Perubahan warna dan sifat larutan apakah yang teramati?',
      taskEn: 'Set <strong>HCl = 10 mL</strong> and <strong>NaOH = 45 mL</strong>. What colour and solution nature appear?',
      optionsId: ['Biru/Ungu · Basa/Alkali (pH > 11) karena ion OH⁻ berlebih', 'Merah · Asam Kuat (pH < 2)', 'Hijau · Netral', 'Bening tak berwarna'],
      optionsEn: ['Blue/Purple · Alkaline (pH > 11) due to excess OH⁻ ions', 'Red · Strong Acid (pH < 2)', 'Green · Neutral', 'Completely colourless'],
      answer: 0,
      explainId: 'Benar! Kelebihan NaOH menyisakan konsentrasi ion OH⁻ tinggi sehingga pH melonjak di atas 11 (biru–ungu).',
      explainEn: 'Correct! Excess NaOH leaves abundant OH⁻ ions, pushing the mixture above pH 11 (blue–purple).'
    },
    {
      id: 'm-chemacids-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Netralisasi Asam Lambung',
      titleEn: 'Mission 3 · Neutralising Excess Stomach Acid',
      taskId: 'Mulai dari kondisi asam kuat (<strong>HCl = 40 mL, NaOH = 10 mL</strong>). Langkah apa yang wajib dilakukan untuk mengembalikan larutan tepat ke pH 7?',
      taskEn: 'Start in strong acid (<strong>HCl = 40 mL, NaOH = 10 mL</strong>). What exact adjustment brings the solution cleanly back to pH 7?',
      optionsId: ['Tambah basa NaOH sebesar +30 mL (menjadi total 40 mL)', 'Tambah lagi asam HCl sebanyak 30 mL', 'Kurangi NaOH menjadi 0 mL', 'Naikkan HCl ke 50 mL'],
      optionsEn: ['Add +30 mL more NaOH alkali (bringing NaOH to 40 mL total)', 'Add 30 mL more HCl acid', 'Reduce NaOH to 0 mL', 'Increase HCl to 50 mL'],
      answer: 0,
      explainId: 'Brilian! Menyamakan mol/volume basa terhadap asam menetralkan seluruh kelebihan H⁺ menjadi pH 7,0 (prinsip kerja tablet antasida!).',
      explainEn: 'Brilliant! Matching alkali to acid neutralises all excess H⁺ back to pH 7.0 (the exact principle behind antacid tablets!).'
    }
  ],

  'chem-reactivity': [
    {
      id: 'm-chemreact-1',
      tier: 'Core',
      titleId: 'Misi 1 · Pemindahan Besi dalam CuSO₄',
      titleEn: 'Mission 1 · Iron in Copper(II) Sulfate',
      taskId: 'Pilih logam <strong>Fe</strong> dan larutan <strong>CuSO₄ (Biru)</strong> di meja uji. Pengamatan manakah yang membuktikan reaksi pemindahan terjadi?',
      taskEn: 'Select metal <strong>Fe</strong> and solution <strong>CuSO₄ (Blue)</strong> on the bench. Which observation proves displacement occurred?',
      optionsId: ['Larutan biru memudar jadi hijau pucat, muncul lapisan Tembaga merah bata & suhu naik', 'Tidak ada reaksi sama sekali karena besi di bawah tembaga', 'Muncul nyala api ungu di permukaan air', 'Terbentuk kristal perak berkilau'],
      optionsEn: ['Blue solution fades to pale green, reddish-brown Copper coats the iron & temperature rises', 'No reaction because Iron ranks below Copper', 'A lilac flame erupts on the surface', 'Shiny silver crystals grow on the strip'],
      answer: 0,
      explainId: 'Tepat! Fe > Cu dalam Deret Reaktivitas, sehingga Fe + CuSO₄ → FeSO₄ (hijau pucat) + Cu↓ (merah bata) + kalor!',
      explainEn: 'Exact! Fe outranks Cu in the Reactivity Series, driving Fe + CuSO₄ → FeSO₄ (pale green) + Cu↓ (red-brown) + heat!'
    },
    {
      id: 'm-chemreact-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Mengapa Tembaga Diam di Asam HCl?',
      titleEn: 'Mission 2 · Why Does Copper Not React With HCl?',
      taskId: 'Uji logam <strong>Cu</strong> dan <strong>Ag</strong> dalam <strong>Asam HCl Encer</strong>, lalu bandingkan dengan <strong>Mg</strong>. Mengapa Cu &amp; Ag tidak menghasilkan gelembung gas H₂?',
      taskEn: 'Test <strong>Cu</strong> and <strong>Ag</strong> in <strong>Dilute HCl Acid</strong>, then compare with <strong>Mg</strong>. Why do Cu &amp; Ag produce zero H₂ bubbles?',
      optionsId: ['Cu dan Ag berada di BAWAH Hidrogen dalam Deret Reaktivitas sehingga tak mampu mendesak H⁺', 'Asam HCl tidak mengandung hidrogen', 'Cu hanya bereaksi dengan air dingin', 'Suhu ruangan terlalu tinggi'],
      optionsEn: ['Cu and Ag sit BELOW Hydrogen in the Reactivity Series and cannot displace H⁺ ions', 'Dilute HCl contains no hydrogen', 'Cu only reacts with cold water', 'Room temperature is too warm'],
      answer: 0,
      explainId: 'Benar! Hanya logam di atas Hidrogen (K, Na, Ca, Mg, Al, Zn, Fe) yang dapat mendesak gas H₂ dari asam encer.',
      explainEn: 'Correct! Only metals above Hydrogen (K, Na, Ca, Mg, Al, Zn, Fe) can displace H₂ gas from dilute acids.'
    },
    {
      id: 'm-chemreact-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Eksperimen “Pohon Perak” (Cu + AgNO₃)',
      titleEn: 'Mission 3 · The “Silver Tree” Test (Cu + AgNO₃)',
      taskId: 'Celupkan batang <strong>Cu</strong> ke larutan <strong>AgNO₃ (Bening)</strong>. Meskipun Tembaga tak bereaksi dengan HCl, mengapa ia BEREAKSI dengan AgNO₃ dan mengubah larutan jadi biru?',
      taskEn: 'Dip <strong>Cu</strong> into <strong>AgNO₃ (Clear)</strong>. Even though Copper ignores HCl, why DOES it react with AgNO₃ and turn the solution blue?',
      optionsId: ['Karena Tembaga (Cu) lebih reaktif daripada Perak (Ag), membentuk ion Cu²⁺ biru & endapan kristal Ag', 'Karena Perak lebih reaktif daripada Tembaga', 'Karena nitrat selalu berwarna biru sebelum reaksi', 'Karena air menguap habis'],
      optionsEn: ['Because Copper (Cu) outranks Silver (Ag), forming blue Cu²⁺ ions & metallic Ag crystals', 'Because Silver outranks Copper', 'Because all nitrates start blue', 'Because all the water evaporates'],
      answer: 0,
      explainId: 'Brilian! Cu berada di bawah H tetapi di ATAS Ag (Cu > Ag), sehingga Cu + 2AgNO₃ → Cu(NO₃)₂ (biru) + 2Ag↓!',
      explainEn: 'Brilliant! Cu sits below H yet ABOVE Ag (Cu > Ag), driving Cu + 2AgNO₃ → Cu(NO₃)₂ (blue) + 2Ag↓!'
    }
  ],

  'chem-reactions': [
    {
      id: 'm-chemrates-1',
      tier: 'Core',
      titleId: 'Misi 1 · Efek Serbuk (Luas Permukaan)',
      titleEn: 'Mission 1 · Effect of Powder (Surface Area)',
      taskId: 'Biarkan Suhu 30 °C &amp; Konsentrasi 2,0 M, lalu klik <strong>Bongkahan → Serbuk</strong>. Bagaimana perubahan Laju Awal dan Total Gas Akhirnya?',
      taskEn: 'Keep Temp 30 °C &amp; Conc 2.0 M, then toggle <strong>Lumps → Powder</strong>. What happens to Initial Rate and Total Gas Yield?',
      optionsId: ['Laju awal naik tajam (~1,8× lebih curam), tetapi total gas akhir tetap 60 cm³', 'Total gas akhir naik menjadi 120 cm³', 'Laju awal melambat separuh', 'Kurva menjadi garis datar di 0 cm³'],
      optionsEn: ['Initial rate jumps (~1.8× steeper), yet final gas yield stays 60 cm³', 'Total gas yield doubles to 120 cm³', 'Initial rate drops by half', 'Curve flattens at 0 cm³'],
      answer: 0,
      explainId: 'Tepat! Memecah padatan jadi serbuk memperluas permukaan tumbukan sehingga reaksi lebih cepat selesai, tanpa menambah total produk!',
      explainEn: 'Exact! Powdering increases exposed surface area for more frequent collisions, finishing faster with the same 60 cm³ total yield!'
    },
    {
      id: 'm-chemrates-2',
      tier: 'Experiment',
      titleId: 'Misi 2 · Menambah Katalis (+ Catalyst)',
      titleEn: 'Mission 2 · Adding a Catalyst',
      taskId: 'Klik tombol <strong>+ Katalis</strong> pada simulator. Secara Teori Tumbukan, bagaimana katalis mempercepat laju reaksi?',
      taskEn: 'Toggle <strong>+ Catalyst</strong> in the simulator. According to Collision Theory, how does a catalyst speed up the reaction?',
      optionsId: ['Menyediakan jalur reaksi ber-energi aktivasi (E_a) lebih rendah tanpa ikut habis bereaksi', 'Memanaskan larutan hingga 100 °C', 'Menambah massa reaktan pembatas 2× lipat', 'Menghilangkan seluruh tumbukan partikel'],
      optionsEn: ['Provides an alternative pathway with lower activation energy (E_a) without being used up', 'Heats the flask to 100 °C', 'Doubles the limiting reactant mass', 'Stops particle collisions'],
      answer: 0,
      explainId: 'Benar! Katalis menurunkan E_a sehingga persentase tumbukan efektif melonjak tajam.',
      explainEn: 'Correct! Lowering activation energy E_a lets a far greater fraction of particle collisions succeed.'
    },
    {
      id: 'm-chemrates-3',
      tier: 'Challenge',
      titleId: 'Misi 3 · Reaksi Tercepat Maksimum',
      titleEn: 'Mission 3 · Peak Reaction Speed Combo',
      taskId: 'Aktifkan <strong>Serbuk + Katalis</strong>, naikkan Suhu ke <strong>75 °C</strong> dan Konsentrasi ke <strong>4,0 M</strong>. Apa yang tetap TIDAK berubah pada puncak grafik?',
      taskEn: 'Enable <strong>Powder + Catalyst</strong>, set Temp to <strong>75 °C</strong> and Concentration to <strong>4.0 M</strong>. What single property on the graph stays UNCHANGED?',
      optionsId: ['Batas plateau volume gas akhir tetap 60 cm³ karena jumlah reaktan pembatas sama', 'Kemiringan awal grafik tetap datar', 'Waktu selesai reaksi tetap lambat', 'Suhu kembali ke 15 °C'],
      optionsEn: ['The final plateau stays fixed at 60 cm³ because the limiting reactant amount is unchanged', 'Initial gradient stays flat', 'Completion time remains slow', 'Temperature drops back to 15 °C'],
      answer: 0,
      explainId: 'Brilian! Jebakan klasik ujian Cambridge: faktor laju hanya memengaruhi SEBERAPA CEPAT plateau tercapai, bukan tinggi plateau produk!',
      explainEn: 'Brilliant! Classic Cambridge exam insight: rate factors only change HOW FAST the plateau is reached, never its final height!'
    }
  ]
};

export function getLabMissionStats() {
  const allIds = Object.values(LAB_MISSIONS).flat().map((m) => m.id);
  const completed = allIds.filter((id) => Boolean(store.completedMissions?.[id])).length;
  return { total: allIds.length, completed };
}

export function mountLabMissions(labId, container, { onChange } = {}) {
  if (!container) return;
  const missions = LAB_MISSIONS[labId];
  if (!missions || !missions.length) {
    container.innerHTML = '';
    return;
  }

  let activeIdx = 0;
  // Auto-select first incomplete mission if some are already completed
  const firstPending = missions.findIndex((m) => !store.completedMissions?.[m.id]);
  if (firstPending >= 0) activeIdx = firstPending;

  let lastAttempt = null; // { missionId, selected, correct }

  function render() {
    const en = isEn();
    const doneCount = missions.filter((m) => Boolean(store.completedMissions?.[m.id])).length;
    const allDone = doneCount === missions.length;
    const m = missions[activeIdx];
    const isSolved = Boolean(store.completedMissions?.[m.id]);
    const opts = en ? m.optionsEn : m.optionsId;
    const attempt = lastAttempt && lastAttempt.missionId === m.id ? lastAttempt : null;

    const tabsHtml = missions
      .map((item, idx) => {
        const solved = Boolean(store.completedMissions?.[item.id]);
        return `
          <button type="button" class="mission-tab ${idx === activeIdx ? 'active' : ''} ${solved ? 'solved' : ''}" data-m-tab="${idx}">
            <span class="mission-tab-status">${solved ? '✓' : idx + 1}</span>
            <span>${en ? `Mission ${idx + 1}` : `Misi ${idx + 1}`} · ${item.tier}</span>
          </button>
        `;
      })
      .join('');

    const optsHtml = opts
      .map((opt, idx) => {
        let cls = 'mission-opt';
        if (isSolved && idx === m.answer) cls += ' correct';
        else if (attempt && attempt.selected === idx && !attempt.correct) cls += ' wrong';
        return `
          <button type="button" class="${cls}" data-m-opt="${idx}" ${isSolved ? 'disabled' : ''}>
            <span class="mission-opt-letter">${String.fromCharCode(65 + idx)}</span>
            <span>${opt}</span>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (isSolved) {
      feedbackHtml = `
        <div class="mission-feedback success">
          <strong>✓ ${en ? 'Mission Verified!' : 'Misi Lab Terverifikasi!'}</strong>
          <p>${en ? m.explainEn : m.explainId}</p>
        </div>
      `;
    } else if (attempt && !attempt.correct) {
      feedbackHtml = `
        <div class="mission-feedback retry">
          <strong>✕ ${en ? 'Not quite yet — test it in the simulator above!' : 'Belum tepat — coba uji ulang pada simulator di atas!'}</strong>
          <p>${en ? 'Adjust the controls described in the mission prompt, check the live readouts, and choose again.' : 'Atur ulang slider atau tombol pada simulator di atas sesuai arahan misi, amati hasil bacaannya, lalu pilih kembali.'}</p>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lab-missions-panel ${allDone ? 'all-complete' : ''}">
        <div class="lab-missions-head">
          <div>
            <span class="lab-missions-kicker">${en ? 'GUIDED INQUIRY · VIRTUAL LAB MISSIONS' : 'EKSPERIMEN TERPANDU · MISI LAB VIRTUAL'}</span>
            <h4>${en ? 'Complete 3 Lab Verification Missions' : 'Selesaikan 3 Misi Praktikum Virtual'}</h4>
          </div>
          <div class="lab-missions-badge-row">
            <span class="lab-missions-count ${allDone ? 'done' : ''}">${doneCount}/${missions.length} ${en ? 'Completed' : 'Tuntas'}</span>
            ${doneCount > 0 ? `<button type="button" class="mission-reset-btn" id="resetChapterMissions">${en ? 'Reset' : 'Ulangi'}</button>` : ''}
          </div>
        </div>

        <div class="mission-tabs" role="tablist">${tabsHtml}</div>

        <div class="mission-body">
          <div class="mission-title-row">
            <span class="mono-tag">${m.tier.toUpperCase()}</span>
            <h5>${en ? m.titleEn : m.titleId}</h5>
          </div>
          <p class="mission-prompt">${en ? m.taskEn : m.taskId}</p>
          <div class="mission-opts">${optsHtml}</div>
          ${feedbackHtml}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-m-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeIdx = parseInt(btn.dataset.mTab, 10);
        lastAttempt = null;
        render();
      });
    });

    container.querySelectorAll('[data-m-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = parseInt(btn.dataset.mOpt, 10);
        const correct = sel === m.answer;
        lastAttempt = { missionId: m.id, selected: sel, correct };
        if (correct) {
          if (!store.completedMissions) store.completedMissions = {};
          store.completedMissions[m.id] = true;
          saveStore();
          updateHeaderMastery();
          if (typeof onChange === 'function') onChange();
        }
        render();
      });
    });

    const resetBtn = container.querySelector('#resetChapterMissions');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        missions.forEach((item) => {
          if (store.completedMissions) delete store.completedMissions[item.id];
        });
        activeIdx = 0;
        lastAttempt = null;
        saveStore();
        updateHeaderMastery();
        if (typeof onChange === 'function') onChange();
        render();
      });
    }
  }

  render();
}
