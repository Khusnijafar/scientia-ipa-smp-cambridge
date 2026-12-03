# Physica VII — Cambridge Lower Secondary Physics (Kelas VII SMP)

Website pembelajaran Fisika SMP Kelas VII bergaya editorial klasik dan elegan, dirancang mengikuti kerangka kurikulum **Cambridge Lower Secondary Science — Stage 7 Physics (0893)**.

## Fitur Utama

- **Halaman Monograf Deep-Dive Multi-Halaman**: Bab 01 ([`materi/besaran-dan-satuan.html`](materi/besaran-dan-satuan.html)) dan Bab 02 ([`materi/gaya-dan-gravitasi.html`](materi/gaya-dan-gravitasi.html)) hadir dalam format halaman baca mendalam lengkap dengan daftar isi aktif, simulasi interaktif, *Worked Examples*, dan 12 soal evaluasi per bab.
- **6 Unit Pembelajaran Terstruktur (Stage 7 Cambridge 0893)**:
  1. *Scientific Enquiry & Measurement* (`7TW`) — Besaran SI, Alat Ukur Presisi, Kesalahan Paralaks, Variabel Ilmiah
  2. *Forces, Gravity & Weight* (`7Pf`) — Massa vs Berat ($W = m \times g$), Medan Gravitasi, Ruang Hampa, Gaya Seimbang
  3. *Energy Stores, Transfers & Efficiency* (`7Pe`) — 8 Simpanan Energi, 4 Jalur Transfer, Disipasi, Diagram Sankey
  4. *Sound Waves & Echoes* (`7Ps`) — Gelombang Longitudinal, Amplitudo & Frekuensi, Osiloskop, Gema & Sonar
  5. *Electricity & Series Circuits* (`7Pe`) — Aliran Elektron, Simbol Rangkaian Standar Cambridge, Ammeter & Rangkaian Seri
  6. *Earth in Space, Orbits & Eclipses* (`7ESs`) — Pembentukan Tata Surya, Kemiringan Sumbu, Fase Bulan & Gerhana
- **6 Laboratorium Simulasi Interaktif**:
  - Virtual SI Unit & Precision Lab
  - Planetary Gravity & Free-Fall Vacuum Simulator
  - Interactive Sankey Efficiency Studio
  - Live Acoustic Oscilloscope + Web Audio Tone Generator
  - Virtual Series Circuit Bench (animasi elektron & pembacaan Ammeter)
  - Solar System Eclipse & Lunar Phase Orbit Simulator
- **Latihan Soal Berjenjang (*Tiered Cambridge Practice*)**:
  - **Tier I — Core**: Pemahaman konsep dasar, simbol, dan definisi
  - **Tier II — Extended**: Perhitungan kontekstual, grafik, dan analisis sebab-akibat
  - **Tier III — Challenge**: Penalaran *Cambridge Checkpoint*, desain eksperimen (*Thinking & Working Scientifically*), dan soal HOTS
  - Dilengkapi **Hint**, **Mark Scheme / Pembahasan Lengkap**, **Examiner's Note**, dan pelacakan progres otomatis (`localStorage`).
- **Cabinet of Curiosities**: Galeri fakta-fakta menarik Fisika & kisah ilmuwan dunia.
- **Kamus Bilingual Cambridge & Lembar Rumus Siap Cetak**: Istilah Inggris–Indonesia dan ringkasan rumus Stage 7.
- **Mode Belajar Siang (*Warm Ivory*) & Malam (*Midnight Observatory*)**.

## Menjalankan Secara Lokal

Website ini dibangun menggunakan HTML5, CSS3, dan ES Modules murni tanpa dependensi build sehingga sangat cepat dan siap langsung dipublikasikan ke Netlify atau GitHub Pages.

```bash
# Opsi 1: Python HTTP server
python3 -m http.server 8080

# Opsi 2: Node npx serve
npx serve .
```

Lalu buka `http://localhost:8080` di browser Anda.
