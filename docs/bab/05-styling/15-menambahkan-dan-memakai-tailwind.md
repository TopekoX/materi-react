# Menambahkan & Memakai Tailwind di Proyek React

> **Sesuai video:** Section 6 · lecture 121 "Adding & Using Tailwind CSS In A React Project"

## Pengantar

Tailwind bisa dikustomisasi. Di sini dua hal ditambahkan: latar halaman yang hilang, dan **font sendiri**.

## CSS sendiri tetap boleh

Di `index.css`, entri Tailwind dipertahankan dan aturan biasa tetap bisa ditulis, misalnya untuk `body`:

```css
@import "tailwindcss";

/* Tailwind v4: pengganti theme.extend.fontFamily di tailwind.config.js (v3) */
@theme {
  --font-title: Georgia, cursive;
}

body { min-height: 100vh; background: linear-gradient(#27231c, #3b3425); color: #e7e5e4; }
```

## Mendaftarkan font

Di video (v3), font Google Fonts diimpor di `index.html`, lalu didaftarkan di `tailwind.config.js` pada `theme.extend`:

```js
theme: {
  extend: {
    fontFamily: {
      title: ['"Nama Font"', 'cursive'],
    },
  },
},
```

- `fontFamily` adalah nama wajib agar Tailwind menambah daftar font; `title` nama bebas pilihanmu.
- Kutip ganda di dalam kutip tunggal diperlukan untuk nama font seperti ini; `cursive` cadangannya.

Setelah itu tersedia class `font-title`, yang dipasang pada `h1`. Paragraf diberi `text-stone-500`.

Di demo (v4) pendaftarannya lewat `@theme` pada CSS di atas. Demo memakai Georgia, bukan Google Fonts, supaya tidak meminta berkas ke server luar.

## Kekurangan yang mulai terasa

Daftar class menjadi panjang. Kalau itu sangat tidak kamu sukai, Tailwind mungkin bukan pilihan terbaik.

## Ringkasan

- Aturan CSS biasa tetap bisa dipakai bersama Tailwind.
- Kustomisasi menambah class baru, misalnya `font-title`.
