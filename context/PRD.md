# PRD — Personal Portfolio

- Status: keputusan desain disetujui via interview; implementasi **belum dimulai** (menunggu go-ahead).
- Tanggal: 2026-12-02
- Referensi estetika: https://yggdrasil.id/ (mono, text-first, tanpa aset dekoratif)

## 1. Tujuan

Satu situs untuk personal branding, mencari kerja/magang, dan freelance. Konten berbahasa **Inggris**. Estetika minimalis mengikuti referensi: tipografi monospace, whitespace lega, tanpa 3D/animasi/gambar dekoratif.

## 2. Audiens

Recruiter & hiring manager (prioritas), klien freelance, dan siapa pun yang menemukan via socmed/GitHub.

## 3. Halaman (v1)

| Route | Isi |
|---|---|
| `/` | Nama besar + tagline mono, intro singkat, Selected Work (3 project → case study), Latest Writing (3 post), footer kontak |
| `/projects` | List per tahun; tiap item → case study |
| `/projects/[slug]` | Case study: meta (title, year, role, stack, links) + body `Context / What I did / Result` |
| `/writing` | List post, dikelompokkan per tahun |
| `/writing/[slug]` | Post markdown bebas |
| `/about` | Bio + experience + link CV (placeholder) + kontak |
| `/404` | Halaman standar |

Kontak di footer & about: email, LinkedIn, GitHub, Instagram, Threads.

## 4. Konten

100% dummy — judul project pun dummy (bukan nama repo asli), 3 project + 3 post contoh.
Konten hidup sebagai file Markdown di content collections; mengganti konten asli = edit MD, tanpa perubahan kode.

## 5. Stack & teknis

- Astro 7.4.x, output statis, MD content collections (`src/content/projects`, `src/content/writing`) dengan schema frontmatter.
- Node 22.23.5 (`~/.local/share/node-v22.23.5/bin`) — memenuhi engine Astro ≥22.23.4.
- Nol JS framework. Satu-satunya JS: theme toggle inline (~20 baris), persist `localStorage`, ikut `prefers-color-scheme` pada kunjungan pertama, anti-FOUC.
- CSS manual, satu stylesheet, CSS variables untuk dua tema. Tanpa Tailwind.
- Font Inconsolata via `@fontsource` (self-host).
- Palette terang: `#fff` bg / `#000` teks / `#999` muted / `#e6e6e6` border + satu aksen; dark setara.
- Tanpa foto profil, tanpa logo bergambar; favicon monogram SVG sederhana.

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
| 4 | Peta halaman: 4 route + template post + 404 (tabel §3) |
| 5 | Visual: mono untuk semuanya + **theme toggle** terang/gelap |
| 6 | Tiap project punya halaman case study; body `Context / What I did / Result` |
| 7 | Stack: Astro; hosting: GitHub Pages via repo `ree2507.github.io` |
| 8 | Konten 100% dummy di v1 |

## 8. Eksplisit DI LUAR scope v1

- Konten asli (bio, project, post, experience)
- Domain custom
- Halaman talks/stages
- Bilingual / i18n
- CMS, komentar, newsletter, search
- Analytics
- RSS (bisa ditambah nanti ±10 baris)
- SEO lanjutan — kecuali OG tags + sitemap, yang tetap dipasang karena murah

## 9. Rencana verifikasi

- `npm run build` sukses tanpa error.
- Semua route di-serve lokal dan dicek HTTP 200.
- Toggle tema diuji: persist antar reload, default mengikuti system preference.
- Cek visual di 3 lebar viewport (mobile/tablet/desktop).
- Kontras warna & focus state tombol toggle (keyboard).

## 10. Open items

- Konfirmasi go-ahead implementasi + izin membuat repo public `ree2507.github.io` & push.
- Detail konten asli (menyusul dari Rey).
