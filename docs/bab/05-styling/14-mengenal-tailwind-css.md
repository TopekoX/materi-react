# Mengenal Tailwind CSS

> **Sesuai video:** Section 6 · lecture 119 "Introducing Tailwind CSS For React App Styling" dan artikel 120 "Tailwind 3 vs 4"

## Pengantar

**Tailwind CSS** adalah framework CSS untuk proyek web apa pun (tidak khusus React, tetapi cocok dengannya). Idenya: menambahkan banyak **class utilitas kecil** pada elemen untuk menyusun gaya sedikit demi sedikit. Sekilas terlihat penuh dan jelek, tetapi praktis, karena kamu tidak perlu menulis CSS sendiri. Tailwind juga memasang beberapa gaya dasar untuk seluruh dokumen.

## Instalasi: video memakai Tailwind v3

Artikel lecture 120 menyatakan video setelahnya direkam dengan **Tailwind v3**, dan menyarankan versi itu:

```bash
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss@3 init -p
```

Langkah di video: jalankan perintah di atas (matikan dev server dulu), sesuaikan entri `content` di file konfigurasi, lalu isi `index.css` dengan tiga pernyataan Tailwind. CSS lama disalin dulu ke `index-old.css` sebagai cadangan. Langkah persisnya ada di dokumentasi resmi dan bisa berubah dari waktu ke waktu.

!!! note "Demo memakai Tailwind v4"
    Proyek `source/` memakai **v4**. Bedanya: plugin `@tailwindcss/vite` di `vite.config.js`, `@import "tailwindcss";` di CSS, tanpa `tailwind.config.js` dan `content`. Class utilitas yang dipakai di bab ini sama. (Perbedaan ini tambahan dari pengetahuan umum, bukan dari video.)

Setelah CSS lama tidak diimpor, tampilan "rusak" sebagian. Header, label, input, dan tombol masih lumayan karena memakai Styled Components, dan itu pun akan diganti.

## Utility class pada header

`StyledHeader` dikembalikan menjadi `<header>` biasa, lalu diberi class:

| Class | Arti |
|---|---|
| `flex flex-col` | flexbox dengan sumbu utama vertikal |
| `items-center` | anak berada di tengah secara horizontal |
| `mt-8 mb-16` | margin atas 2rem, bawah 4rem |
| `mb-8 w-44 h-44 object-contain` | gambar: margin bawah 2rem, ukuran 11rem, tidak terdistorsi |
| `text-4xl font-semibold tracking-widest` | judul besar, agak tebal, huruf renggang |
| `text-center uppercase text-amber-800` | rata tengah, huruf besar, warna amber |

Ekstensi VS Code **Tailwind CSS IntelliSense** (dari tim Tailwind) sangat membantu karena memberi saran nama class. Tidak perlu menghafal; cari di dokumentasi saat dibutuhkan, lama-lama hafal sendiri. Hasil akhirnya terlihat di sub-bab migrasi.

## Ringkasan

- Tailwind menyusun gaya dari class utilitas.
- Video memakai v3; demo di buku ini v4.
