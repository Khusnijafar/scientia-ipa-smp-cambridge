# Physica SMP — Bilingual IPA Fisika SMP Cambridge (Stage 7–9) & OSN

Website pembelajaran **bilingual (Indonesia / English)** IPA Fisika SMP (Kelas VII, VIII & IX) bergaya editorial *Salon d'Automne* (Ochre Gold · Venetian Terracotta · Gallery Arches), memadukan **Cambridge Lower Secondary Science (0893 — Stage 7, 8 & 9)**, **26 video referensi YouTube berbahasa Inggris standar Cambridge/GCSE**, dan **Pusat Pembinaan OSN IPA Fisika SMP** merujuk Buku Resmi Soal OSN SMP 2025 Puspresnas Kemendikdasmen.

- **Situs Live:** https://physica-smp-cambridge.netlify.app
- **Author:** Khusni Ja'far · [Khusni Academy](https://khusniacademy.netlify.app)

## Fitur Utama

- **Bilingual Instan (`ID | EN`)**: Switcher bahasa di bilah navigasi untuk seluruh 7 halaman, 10 bab kurikulum, 68 soal berjenjang, 24 soal OSN + 4 uraian Final, 16 rumus, 48 istilah kamus, dan 16 fakta sains.
- **Salon Video YouTube Cambridge (26 Video EN Terverifikasi)**: Tertanam di setiap bab (Bab 01–10) dari kanal Cognito, FuseSchool, Cambridge IGCSE Physics, dan CrashCourse lengkap dengan panduan simak bilingual.
- **Akademi OSN IPA Fisika SMP ([`osn.html`](osn.html))**: Peta distribusi 7 bidang Fisika OSN 2025, 24 soal pilihan & isian terverifikasi lintas 4 tingkat (OSN-K, OSN-P, Semi Final, Final) dengan Timer Tryout 30 Menit, bedah 4 soal Uraian Final bertahap, dan 12 Rumus Emas OSN.
- **10 Bab IPA Fisika SMP (Kelas VII–IX · Stage 7–9)** lengkap dengan **10 Laboratorium Virtual Interaktif** (termasuk halaman Deep-Dive [`materi/besaran-dan-satuan.html`](materi/besaran-dan-satuan.html) & [`materi/gaya-dan-gravitasi.html`](materi/gaya-dan-gravitasi.html), ditambah lab Kalorimeter Asas Black, Gerak Susul-Menyusul, Hukum Archimedes, dan Sinar Lensa Cembung).
- **Arena Latihan 4 Jenjang ([`latihan.html`](latihan.html))**: 68 soal terstruktur (*Core · Extended · Challenge · Level IV OSN*) lengkap dengan *Hint*, *Mark Scheme*, dan pelacakan progres.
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
