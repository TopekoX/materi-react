# Belajar React

Buku online (MkDocs + Material) berbahasa Indonesia untuk belajar React, disusun mengikuti kursus Udemy **"React - The Complete Guide (incl. Next.js, Redux)"** oleh Maximilian Schwarzmüller. Setiap bab membahas kodenya baris demi baris, dilengkapi output nyata, tangkapan layar dari demo di folder `source/`, diagram Mermaid, dan kode lengkap di akhir bab.

## Struktur proyek

```text
.
├── docs/                      # isi buku (Markdown)
│   ├── index.md               # halaman depan
│   ├── bab/NN-slug/           # satu folder per bab
│   │   ├── index.md           # pengantar bab + daftar sub-bab
│   │   └── NN-sub-bab.md      # satu halaman per sub-bab (H1 = judul tanpa nomor)
│   └── assets/img/            # tangkapan layar dari demo (bab03-s-state.png, dst.)
├── source/                    # proyek Vite + React 19 + Tailwind v4 berisi demo tiap bab
│   └── src/demos/<nama>/      # dipilih lewat ?demo=<nama>
├── mkdocs.yml                 # konfigurasi situs + nav
├── requirements.txt           # dependensi MkDocs
└── CLAUDE.md                  # aturan penulisan untuk Claude Code
```

## Menjalankan buku

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

mkdocs serve          # pratinjau di http://127.0.0.1:8000
mkdocs build          # hasil statis di folder site/
```

## Menjalankan demo (`source/`)

```bash
cd source
npm install
npm run dev           # http://localhost:5173
```

Pilih demo lewat query string, contoh `http://localhost:5173/?demo=bab03`. Tambahkan `&strict=1` untuk membungkus demo dengan `<StrictMode>`. Tabel semua demo dan URL-nya ada di `source/README.md`.

## Kebijakan isi: harus sesuai video

Isi tiap bab harus mengikuti video kursus (urutan lecture, contoh, istilah). Sumbernya adalah **transkrip video**. Lecture yang berbentuk artikel, latihan, atau kuis tidak punya transkrip; bagian yang berasal dari sana ditandai sebagai tambahan dari pengetahuan umum. Tiap halaman memuat baris `Sesuai video: Section N · lecture ...` yang menunjuk sumbernya.

## Status bab

| Bab | Section kursus | Status |
| --- | --- | --- |
| 1 Pendahuluan | S1 | Sesuai transkrip |
| 2 Penyegaran JavaScript | S2 | Sesuai transkrip (lecture 20 & 24 artikel: tambahan) |
| 3 Dasar React | S3 | Sesuai transkrip (lecture 39 & 45 tanpa transkrip) |
| 4 Deep Dive & Proyek Latihan | S4 + S5 | Sesuai transkrip (lecture 72 & 97 tanpa transkrip; berkas `investment.js`/CSS instruktur diganti versi sendiri) |
| 5 Styling | S6 | Sesuai transkrip (artikel lecture 120; latihan kode tidak dibahas; demo memakai Tailwind v4) |
| 6 Debugging | S7 | Sesuai transkrip (latihan kode 20 tidak dibahas) |
| 7 Refs & Portals | S8 | Sesuai transkrip (latihan kode 21–25 tidak dibahas) |
| 8 Context & useReducer | S10 | Sesuai transkrip (latihan kode 26–27 tidak dibahas) |
| 9 Side Effects & useEffect | S11 | Sesuai transkrip (lokasi disimulasikan di demo) |
| 10–18 | S13 dst. | **Belum disesuaikan dengan video**: ditulis dari judul lecture dan pengetahuan umum; sedang diganti bertahap |

Bab yang belum diselaraskan akan ditandai ulang setiap kali selesai disesuaikan.

## Lisensi

Lihat berkas `LICENSE`. Materi kursus adalah milik pembuatnya; buku ini adalah catatan belajar pribadi.
