# Proyek Latihan: Investment Calculator (Pengantar & Tantangan)

> **Sesuai video:** Section 5 · lecture 98 "Module Introduction & A Challenge For You!"

## Pengantar

Section ini adalah tentang **berlatih** konsep esensial React yang sudah dipelajari. Kita membangun satu proyek demo baru: **Investment Calculator** bertenaga React, yang bisa dipakai pengunjung untuk menghitung nilai investasi di masa depan (atau lebih tepatnya beberapa nilai masa depan) untuk parameter investasi tertentu.

Di section ini **tidak ada konsep atau fitur React baru**. Tujuannya agar kamu berlatih bekerja dengan **komponen**, **state**, serta menampilkan **list** dan **konten bersyarat**.

## Tantangan

Tugasmu: coba bangun proyek ini sendiri. Instruktur menyiapkan **proyek awal** (versi lokal dan CodeSandbox). Untuk versi lokal: unduh, ekstrak, jalankan `npm install` lalu `npm run dev`. Di CodeSandbox tidak perlu.

Agar kamu bisa fokus pada React, proyek awal sudah berisi:

- **`index.css`** di folder `src` dengan CSS lengkap, jadi kamu tidak perlu menulis CSS. Di dalamnya juga ada petunjuk tentang komponen yang bisa dibuat (misalnya komponen input pengguna yang mengelompokkan kolom input).
- Folder **`util`** dengan **`investment.js`** yang mengekspor fungsi **`calculateInvestmentResults`** (untuk menurunkan hasil di tabel, sehingga kamu tidak perlu membuat logika perhitungannya) dan objek **`formatter`** (untuk memformat angka menjadi tampilan mata uang).
- Folder **`assets`** dengan satu gambar logo.

Tidak ada satu solusi yang benar; ada banyak kemungkinan solusi. Coba dulu sendiri, tidak masalah bila butuh waktu lama atau belum berhasil, karena itulah inti latihan: gagal, belajar, dan menjadi lebih baik. Mulai sub-bab berikutnya, solusi instruktur dibahas bersama; itu hanya satu dari banyak solusi yang mungkin.

## Demo di project ini

> **Catatan jujur.** File `investment.js` dan CSS dari instruktur tidak saya miliki. Di `source/src/demos/bab04-investment` saya menulis sendiri `calculateInvestmentResults` (bunga tahunan = nilai investasi × persentase pengembalian, lalu nilai bertambah bunga dan investasi tahunan) dan `formatter` (`Intl.NumberFormat` dolar tanpa desimal), plus CSS sederhana. Struktur komponen dan kodenya mengikuti solusi di video. Angkanya karenanya mengikuti rumus saya dan mungkin berbeda tipis dari tampilan video.

Tampilan akhir aplikasi dengan nilai awal (investasi awal 10000, tahunan 1200, pengembalian 6%, durasi 10 tahun), dari `/?demo=bab04-investment`:

![Investment Calculator](../../assets/img/bab04-inv-hasil.png)

## Ringkasan

- Section ini murni latihan komponen, state, list, dan konten bersyarat.
- Kamu mendapat CSS, fungsi perhitungan, dan formatter; tugasmu menyusun komponen dan state.
