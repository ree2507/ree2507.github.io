# PRD: Personal Portfolio

- Status: v1 dibangun dan live di https://ree2507.github.io (2 Des 2026). Revisi desain keenam diterapkan 3 Des 2026. Konten project sudah asli; blog masih kosong.
- Tanggal: 2026-12-02
- Referensi estetika: https://yggdrasil.id/ (mono, text-first, tanpa aset dekoratif)

## 1. Tujuan

Satu situs untuk personal branding, mencari kerja/magang, dan freelance. Konten berbahasa **Inggris**. Estetika minimalis mengikuti referensi: tipografi monospace, whitespace lega, tanpa 3D/animasi/gambar dekoratif.

## 2. Audiens

Recruiter & hiring manager (prioritas), klien freelance, dan siapa pun yang menemukan via socmed/GitHub.

## 3. Halaman (v1)

| Route | Isi |
|---|---|
| `/` | Foto placeholder + nama lengkap + role + ajakan hire, about (deskripsi, experience, competition, skills, education, languages), ikon sosial di header |
| `/projects` | List per tahun; tiap item → case study |
| `/projects/[slug]` | Case study: meta (title, year, role, stack, links) + body `Context / What I did / Result` |
| `/writing` (Blog) | List post, dikelompokkan per tahun |
| `/writing/[slug]` | Post markdown bebas |
| `/404` | Halaman standar |

Kontak: ikon sosial di header (GitHub, LinkedIn, Instagram, Threads, email reyhandanyahmohammad@gmail.com).

## 4. Konten

Project sudah memakai data asli: Virognosis, Lero Tatari, dan Otomasi Pemilahan Sampah. Belum ada post; halaman blog hanya menampilkan "No post yet". About (bio, experience, skills, education, languages) memakai konten asli dari Rey dan ditulis di `src/pages/index.astro`.
Konten project dan post hidup sebagai file Markdown di content collections; mengganti konten asli = edit MD, tanpa perubahan kode.

## 5. Stack & teknis

- Astro 7.4.x, output statis, MD content collections (`src/content/projects`, `src/content/writing`) dengan schema frontmatter.
- Node 22.23.5 (`~/.local/share/node-v22.23.5/bin`), memenuhi engine Astro ≥22.23.4.
- Nol JS framework. Satu-satunya JS: theme toggle inline (~20 baris), persist `localStorage`, ikut `prefers-color-scheme` pada kunjungan pertama, anti-FOUC.
- CSS manual, satu stylesheet, CSS variables untuk dua tema. Tanpa Tailwind.
- Font Inconsolata via `@fontsource` (self-host).
- Palette terang: `#fff` bg / `#000` teks / `#999` muted / `#e6e6e6` border + satu aksen; dark setara.
- Foto profil: placeholder monogram sampai foto asli ada; tanpa logo bergambar; tanpa favicon.
- Animasi hover ringan pada link (warna + underline), dimatikan untuk `prefers-reduced-motion`.

## 6. Deploy

- Repo **public** `ree2507.github.io` (nama ini menghasilkan URL root `https://ree2507.github.io`).
- GitHub Actions resmi (`withastro/action`), auto-deploy tiap push ke `main`.
- Custom domain: menyusul, tanpa perubahan struktur.

## 7. Keputusan yang sudah dikunci

| # | Keputusan |
|---|---|
| 1 | Tampilan + struktur home mengikuti referensi; blog menyatu dengan portfolio |
| 2 | Blog ditulis sebagai Markdown di repo (bukan platform eksternal) |
| 3 | Bahasa konten: Inggris |
| 4 | Peta halaman: home, projects, writing + template case study/post + 404 (tabel §3) |
| 5 | Visual: mono untuk semuanya + **theme toggle** terang/gelap |
| 6 | Tiap project punya halaman case study; body `Context / What I did / Result` |
| 7 | Stack: Astro; hosting: GitHub Pages via repo `ree2507.github.io` |
| 8 | Konten 100% dummy di v1 |

## 8. Eksplisit DI LUAR scope v1

- Konten asli project dan post
- Domain custom
- Halaman talks/stages
- Bilingual / i18n
- CMS, komentar, newsletter, search
- Analytics
- RSS (bisa ditambah nanti ±10 baris)
- SEO lanjutan, kecuali OG tags + sitemap, yang tetap dipasang karena murah

## 9. Rencana verifikasi

- `npm run build` sukses tanpa error.
- Semua route di-serve lokal dan dicek HTTP 200.
- Toggle tema diuji: persist antar reload, default mengikuti system preference.
- Cek visual di 3 lebar viewport (mobile/tablet/desktop).
- Kontras warna & focus state tombol toggle (keyboard).

## 10. Open items

- Detail konten asli (menyusul dari Rey).
- Foto profil asli (placeholder monogram sementara).
- Link repo untuk Virognosis (menyusul).

## 11. Revisi (2 Des 2026)

- Navbar brand diganti dari "Rey" menjadi "Home".
- Home: sapaan "Hi there, i'm Rey.", nama lengkap, role, afiliasi kampus; foto profil placeholder.
- Link sosial pindah dari footer ke header sebagai ikon; footer tinggal copyright.
- Toggle tema menjadi ikon matahari/bulan.
- Animasi hover pada link.

## 12. Revisi kedua (2 Des 2026)

- Route `/about` dihapus; deskripsi, experience, skills, education dan languages tampil di home.
- Navbar: Home dikelompokkan dengan Projects dan Writing; tautan About dihapus.
- Border kotak pada tombol tema di header dihapus.
- Baris ajakan hire ditambahkan di bawah teks role.
- Experience, skills, education dan languages diisi dari konten Rey dan repo GitHub-nya.

## 13. Revisi ketiga (2 Des 2026)

- Favicon dihapus.
- Email diganti ke alamat asli: reyhandanyahmohammad@gmail.com.
- Home: paragraf about diberi headline "About me", digeser turun, dan diganti dengan bio lengkap.
- Bagian Competition ditambahkan di bawah Experience (Competitive Programming · GEMASTIK XVIII 2025).
- Skills: YOLO dihapus; Hugging Face, LangChain, pandas, NumPy, Matplotlib dan FastAPI ditambahkan; REST APIs diganti FastAPI.
- Selected Work dan Writing dihapus dari home.
- Nav dan judul halaman "Writing" diganti "Blog" (route tetap `/writing/`).
- Role "Open source contributor" diganti "Software Maintainer" di hero dan experience.
- Periode Software Maintainer menjadi Nov 2026 - now, Backend engineer menjadi Oct 2026 - now.
- BPS menjadi Badan Pusat Statistik Provinsi Sulawesi Tengah · Intern, lokasi Palu, Indonesia.
- Competition menjadi Programming Division · GEMASTIK XVIII 2025 · Kemendiktisaintek.
- Deutsch (beginner) ditambahkan.

## 14. Revisi keempat (2 Des 2026)

- Foto profil asli dipasang di hero (`public/profil.jpg`, crop persegi 192px).
- Baris ajakan hire di hero diganti.
- Role experience memakai Title Case: Backend Engineer, Machine Learning Engineer.
- Education menjadi Aug 2023 - now.
- Threads menjadi @reyhandny_; Instagram tetap @reyhandny.
- Bullet Backend Engineer digeneralisasi, tidak lagi menyebut proyek Desa Lero Tatari.
- Projects diisi 3 proyek asli dengan periode dan link repo; 3 proyek dummy dihapus. Frontmatter project memakai `date` (tanggal mulai, untuk grouping dan urutan) dan `period` (rentang tampilan).

## 15. Revisi kelima (3 Des 2026)

- Foto profil diperbesar dari 96px ke 112px (80px di mobile); file crop diperbarui ke 224px.
- Tiga post dummy dihapus; halaman Blog menampilkan "No post yet".

## 16. Revisi keenam (3 Des 2026)

- Foto profil asli dilepas sementara; avatar kembali ke placeholder inisial "RD" berbentuk bulat 112px (80px di mobile).
