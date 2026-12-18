# CLAUDE.md

Proyek **Belajar React**: buku MkDocs (Material) berbahasa Indonesia, mengikuti kursus Udemy "React - The Complete Guide (incl. Next.js, Redux)". Balas pengguna dalam bahasa Indonesia; gunakan they/them bila perlu kata ganti orang.

## Perintah

- Build/cek: `NO_MKDOCS_2_WARNING=1 .venv/bin/mkdocs build -d <dir-sementara> 2>&1 | grep -iv "zensical\|│\|^$" | tail -3` (harus tanpa warning).
- Pratinjau buku: `.venv/bin/mkdocs serve`.
- Demo: `cd source && npm install && npm run dev -- --port 5173 --strictPort`, buka `/?demo=<nama>`. Hentikan hanya proses yang kamu mulai (berdasarkan PID).
- Jangan jalankan ulang skrip generator lama (`split2.py`, `intros*.py`): tidak idempoten.

## Struktur

- `docs/bab/NN-slug/` : satu folder per bab, berisi `index.md` + satu halaman per sub-bab. H1 halaman = judul sub-bab **tanpa nomor**. `nav` di `mkdocs.yml` dibuat dari H1 halaman; perbarui bila halaman ditambah/diganti nama, dan hapus berkas yang usang.
- Sidebar: tidak ada tulisan "BAB x", tidak ada nomor pada sub-bab, bab → sub-bab bisa dibuka-tutup dengan panah.
- `docs/assets/img/` : tangkapan layar; dirujuk dari halaman sebagai `../../assets/img/<nama>.png`.
- `source/` : Vite 6 + React 19 + Tailwind v4. `src/main.jsx` memilih demo lewat `?demo=<nama>` memakai `import.meta.glob('./demos/*/App.jsx')`. Demo bertahap memakai `?step=`. Demo Next.js ada di `next-demos/<bab>` (proyek terpisah, port 3100; `npm install && npm run dev`). Tabel demo ada di `source/README.md`; tambahkan baris saat membuat demo baru.

## Aturan penulisan (semuanya wajib)

1. **Isi harus sesuai video.** Ikuti urutan lecture, contoh, nama variabel, dan istilah instruktur, berdasarkan transkrip. Jangan mengarang contoh sendiri. Bila lecture berupa artikel/latihan/kuis (tanpa transkrip), tulis catatan jujur bahwa bagian itu tambahan dari pengetahuan umum. Tiap halaman diawali `> **Sesuai video:** Section N · lecture ...`.
2. Tiap sub-bab dimulai dengan **Pengantar** (apa itu, kenapa dipakai, ramah pemula); tiap `index.md` bab juga punya pengantar.
3. Pembahasan **detail**: setiap blok kode dijelaskan; jangan langsung ke kode.
4. Setiap kode punya **Output nyata** bila perlu (hasil dijalankan sungguhan, bukan karangan) dan **tangkapan layar dari demo di `source/`**. Setiap sub-bab dengan konten visual wajib punya screenshot dari proyek ini.
5. Akhir bab: halaman **Kode Lengkap**. Sertakan ilustrasi (Mermaid atau gambar) bila membantu, dan **Ringkasan** di akhir tiap sub-bab.
6. Jujur soal batasan (mis. demo meniru `setTimeout`, atau demo memakai SVG bukan PNG).

## Memakai ulang kursus: mengambil transkrip (Claude in Chrome)

Kursus Udemy sudah dibuka di tab Chrome milik pengguna. Transkrip tersedia untuk lecture berupa video (`[data-purpose="transcript-cue"]`). Cara yang berhasil: di tab Udemy, pasang helper JS yang mengklik item kurikulum, menunggu ~3,5 detik, mengumpulkan teks cue, menyembunyikan `<main>` dan menaruh transkrip di dalam `<main>`, lalu panggil `get_page_text` (~7K karakter per lecture; batch 3–4 per `browser_batch`). Hanya section yang sedang dibuka yang item kurikulumnya ada di DOM, jadi buka dulu section-nya. Jangan hapus node `course-overview` (merusak halaman) dan jangan `fetch` ke server lokal (membuat tab macet).

Peta bab ↔ section kursus: 1=S1, 2=S2, 3=S3, 4=S4+S5, 5=S6, 6=S7, 7=S8, 8=S10, 9=S11, 10=S13, 11=S15, 12=S16, 13=S17/18, 14=S20/21, 15=S22, 16=S23, 17=S24, 18=S25, 19=S26 bagian 1 (lecture 428–436; S26 dibagi beberapa bab, lecture 437 dst. = Foodies, belum). Section yang belum tercakup: S9, S12, S14, S19, S26 dst. (termasuk S32 TypeScript). Status: Bab 1–19 sudah disesuaikan dengan transkrip (Bab 19 baru sebagian S26).

Klik item kurikulum lewat tombol `button[aria-label^="Play"]` (klik pada item saja tidak memindahkan lecture). Kode resmi kursus: GitHub `academind/react-complete-guide-course-resources`, folder `code/` (penomoran folder berbeda dari nomor section, mis. S13 = `12 Behind the Scenes`).

Catatan scraping: halaman Udemy sering rusak (hanya footer) setelah beberapa lecture; muat ulang URL **tanpa `#overview`**, simpan helper JS di `localStorage` lalu `eval(localStorage.h)`, dan panggil `__restore()` tepat setelah `get_page_text`. Lecture berlabel "Start" (artikel/latihan) tidak punya cue; "Play" dengan 0 cue = gagal muat, ulangi. Pelajaran tambahan: (1) jangan memulihkan `<main>` lewat `innerHTML` (handler React hilang dan klik berikutnya tak memindahkan lecture); sembunyikan anak-anak `<main>` lalu tambahkan `<div>` transkrip di dalamnya, dan pulihkan dengan menghapus div itu; (2) cari tombol berdasarkan judul (`aria-label` diawali `Play <judul>`), bukan indeks, karena lecture yang sedang diputar tidak punya tombol Play sehingga indeks bergeser; (3) hanya satu section terbuka sekaligus, jadi judul yang sama di section lain tidak bentrok; (4) cek hasil `get_page_text`: bila transkrip sama dengan lecture sebelumnya, klik gagal.

## Mengambil screenshot dari demo

1. Jalankan vite, buka `http://localhost:5173/?demo=<nama>` di tab Chrome sendiri.
2. Gunakan aksi `computer` `zoom` dengan `region` (kartu demo `#wrap` lebar 560px → x 497–1069; y dari 10 sampai tinggi kartu + ~24), `save_to_disk: true`, `scale: 0.7`. File tersimpan di `/tmp/claude-chrome-screenshots-*/screenshot-<ts>-<n>.png`; salin ke `docs/assets/img/` dengan nama bermakna (`babNN-...png`).
3. Output teks di artikel harus sama dengan yang tampil di demo.

## React 19

Proyek memakai React 19: `ref` bisa dikirim sebagai prop biasa, dan sintaks `use`/Actions dapat muncul. Sesuaikan penjelasan dengan video (yang memakai versi kursus), dan beri catatan jika ada perbedaan.
