# Menyiapkan Proyek Awal

> **Sesuai video:** Section 3 · lecture 36 "Setting Up The Starting Project"

## Pengantar

Setelah paham ide di balik komponen, saatnya menulis kode. Instruktur menyediakan **proyek awal** (starting project), lampiran lecture ini, untuk demo section ini. Ada dua cara memakainya.

## Dua pilihan menjalankan proyek

1. **CodeSandbox**: proyek React siap pakai di browser. Kamu **tidak perlu** menjalankan `npm install` atau `npm run dev`, karena CodeSandbox mengerjakannya.
2. **Lokal**: unduh dan ekstrak berkas zip, lalu buka foldernya dengan editor kode, misalnya Visual Studio Code.

## Langkah lokal

Di terminal sistem, masuk ke folder proyek lalu jalankan:

```bash
npm install
npm run dev
```

- **`npm install`** mengunduh dan memasang paket pihak ketiga yang dibutuhkan, misalnya library React dan **alat build process** yang mengawasi dan mengubah kode React menjadi kode yang berjalan di browser (ingat Bab 1: kode React yang kamu tulis tidak langsung jalan di browser). Cukup dijalankan **sekali**.
- **`npm run dev`** memulai **development server**. Server ini memberi alamat situs pratinjau tempat aplikasi tampil. Biarkan proses ini **tetap berjalan** selama kamu mengerjakan proyek, karena ia mengawasi kodemu dan memuat ulang pratinjau tiap kali kamu menyimpan perubahan.
- Berhenti dengan **Ctrl + C** saat selesai; mulai lagi nanti dengan `npm run dev`.

## Tampilan awal

Proyek awal menampilkan header (gambar, judul, subjudul), daftar konsep, dan bagian contoh, semuanya di satu tempat. Di proyek ini (`source/src/demos/bab03`), halaman akhir bisa dibuka lewat `/?demo=bab03`.

![Tampilan aplikasi demo](../../assets/img/bab03-s-jsx.png)

> **Catatan.** Proyek `source/` memakai **Vite**; instruktur memakai CodeSandbox dan proyek lokal dengan proses yang sama (`npm install`, `npm run dev`). Di Vite, pratinjau biasanya muncul di `http://localhost:5173`.

## Ringkasan

- Pilih CodeSandbox (tanpa instalasi) atau lokal.
- Lokal: `npm install` sekali, lalu `npm run dev` dan biarkan berjalan.
- Ctrl + C menghentikan server.
