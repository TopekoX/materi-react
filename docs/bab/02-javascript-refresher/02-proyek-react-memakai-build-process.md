# Proyek React Memakai Build Process

> **Sesuai video:** Section 2 · lecture 14 "React Projects Use a Build Process"

## Pengantar

Perhatikan proyek React contoh di Section 1. Buka file `index.html`-nya: kamu tidak akan menemukan satu pun tag `<script>`. Di `<head>` hanya ada beberapa tag `<meta>` dan `<link>`. Di `<body>` hanya ada tag `<noscript>` yang menampilkan pesan bila pengguna mematikan JavaScript. Kita juga tidak pernah menambahkan tag script ke file itu. Namun aplikasinya **berjalan**, artinya JavaScript dieksekusi. Bagaimana bisa?

Jawabannya: **proyek React memakai build process.** Artinya, **kode yang kamu tulis bukan kode yang dijalankan browser.** Kodemu **diubah di balik layar** sebelum diberikan ke browser.

## Siapa yang melakukan transformasi?

Sebuah **alat yang berjalan di belakang layar**. Kamu bisa melihat jejaknya di `package.json`, file yang mendaftar semua dependensi (library yang dipakai proyek). Di sana ada dua paket yang membentuk library React. Pada proyek contoh instruktur (CodeSandbox, dibuat dengan Create React App) ada juga paket **`react-scripts`**, yang **tidak dijalankan di browser**, melainkan menyediakan alat yang mengambil kodemu, mentransformasikannya, lalu menyuntikkannya ke HTML lewat tag `<script>`.

> Proyek di kursus ini dan di `source/` memakai **Vite**, bukan Create React App, tetapi konsepnya identik: ada alat build di balik layar.

Jika halaman yang berjalan dibuka lewat *developer tools*, kamu akan melihat beberapa tag `<script>` di sana. Tag itu **dibuat dan disisipkan otomatis** oleh proses build. Halaman pratinjau dilayani oleh **development server** yang juga berjalan di belakang layar. Di proyek lokal, kamu harus **menjalankan server itu sendiri**; server itulah yang mengawasi kode sumber, mentransformasikannya, dan menyesuaikan HTML agar memuat kode hasil transformasi.

## Kenapa kode harus diubah? Dua alasan

### Alasan 1: kode React mentah tidak bisa dijalankan browser

React memakai fitur khusus bernama **JSX**: kode mirip HTML yang ditulis di dalam file JavaScript (dipelajari mulai Section 3). JSX **bukan fitur standar JavaScript**. Instruktur menunjukkan: jika kamu menaruh `<div>` di file JavaScript pada proyek JavaScript biasa (tanpa build process) lalu memuat ulang halaman, akan muncul **error** yang menunjuk ke `<div>` itu. Agar sintaks yang sangat penting ini bisa dipakai, kode harus diubah menjadi JavaScript biasa **sebelum** dijalankan browser.

### Alasan 2: kode yang ditulis belum dioptimasi untuk produksi

Kode tulisanmu tidak di-*minify*. **Minification** berarti nama variabel/fungsi dipendekkan untuk mengurangi jumlah kode yang diunduh pengunjung. Kode hasilnya tampak hampir tidak terbaca, bukan kode yang nyaman dikerjakan pengembang, tetapi tetap JavaScript valid dan sekecil mungkin.

## Kabar baiknya

Jika kamu membuat proyek React di CodeSandbox, atau dengan **Create React App** atau **Vite** (seperti di kursus ini), proyek itu **sudah dilengkapi build process**. Tidak ada setup khusus yang harus dilakukan.

Itu juga alasan kamu perlu memasang **Node.js**: bukan hanya untuk perintah `npm` (memasang paket) dan `npx` (membuat proyek), tetapi karena alat build itu **berjalan di atas Node.js** untuk mentransformasi kode React-mu.

## Kembali ke proyek JavaScript biasa

Proyek penyegaran JavaScript di section ini **tidak punya build process**, jadi kita tidak bisa memakai JSX di dalamnya. Instruktur menghapus kode JSX tadi karena memang tidak dibutuhkan di sini.

## Output nyata di project ini

Di proyek `source/` (Vite), perintah `npm run build` menghasilkan folder `dist/`. Cuplikan hasil nyata:

```text
$ npm run build

dist/index.html                  0.34 kB │ gzip:  0.25 kB
dist/assets/App-td_RX3E5.js      0.46 kB │ gzip:  0.24 kB
...
dist/assets/App-DEPZc1Kb.js      5.42 kB │ gzip:  2.23 kB
dist/assets/index-oA7koheU.js  227.01 kB │ gzip: 70.74 kB
✓ built in 870ms
```

**Pembahasan:** `index.html` hasil build kecil (0,34 kB) karena sudah berisi tag `<script>` yang menunjuk ke file hasil gabungan. File `index-....js` (227 kB, 70 kB setelah gzip) berisi React dan kodemu yang digabung dan diperkecil. Nama file memuat kode acak (*hash*) agar browser tahu kapan isinya berubah.

```mermaid
flowchart LR
    A["Kode yang kamu tulis<br/>(JSX, banyak file, import/export)"] --> B["Build process<br/>(Node.js + Vite)"]
    B --> C["JavaScript biasa<br/>(sudah di-minify, digabung)"]
    C --> D[Browser menjalankan]
    B -. menyisipkan .-> E["tag script di index.html"]
```

## Ringkasan

- Proyek React tidak punya tag `<script>` di HTML-nya karena **build process** yang menyisipkannya.
- Build process mentransformasi kode: (1) JSX menjadi JavaScript biasa, (2) minify dan optimasi.
- Alat build butuh Node.js, itulah alasan Node.js harus terpasang.
- Proyek JavaScript biasa (tanpa build process) tidak bisa memakai JSX.
