# Dasar Next.js: Routing Berbasis File

> **Sesuai video:** Section 26 · lecture 428–436 (bagian pertama dari *A (Pretty Deep Dive) Introduction to Next.js*).

## Pengantar

Sampai Bab 18 semua aplikasi adalah React sisi klien (*client-side*): browser mengunduh JavaScript lalu merender halaman. **Next.js** adalah *framework* di atas React yang membuat aplikasi **fullstack**: tampilan tetap ditulis dengan React, tetapi sebagian dirender di **server** dan menyatu dengan backend dalam satu proyek.

Section 26 sangat panjang (79 lecture, ±6 jam), jadi dibagi beberapa bab. Bab ini mencakup bagian awalnya, sebuah proyek kecil untuk memahami dasar: membuat proyek, **routing berbasis folder** (App Router), `page.js` dan `layout.js`, komponen `Link`, mengorganisasi komponen, dan **rute dinamis**. Aplikasi *Foodies* (lecture 437 dst.) akan dibahas di bab berikutnya.

## Cara menjalankan demo

Next.js butuh proyek sendiri, jadi demo bukan di `source/` (Vite) melainkan di `next-demos/bab19/`:

```bash
cd next-demos/bab19
npm install
npm run dev          # http://localhost:3100
```

Rute: `/`, `/about`, `/blog`, `/blog/post-1` (atau slug apa pun).

## Catatan jujur

- Kursus memakai **Next.js 14.0.3 + React 18**; buku memakai **Next.js 15 + React 19**. Satu perbedaan nyata: di Next 15 `params` pada halaman dinamis adalah *Promise* (lihat sub-bab *Rute Dinamis*). Selebihnya sama.
- Kode demo diambil dari tahap resmi `04-configuring-dynamic-routes` (folder `25 NextJS App Router Introduction`), dengan dua penyesuaian: `await params` dan `console.log('executing')` yang ditambahkan seperti di video.
- Instruktur membuat proyek dengan `npx create-next-app`. Perintah itu **tidak dijalankan** di buku; proyek dipasang dari tahap resmi yang sudah jadi. Pilihan yang diambil di video dijelaskan di sub-bab 2.
- Lecture 435 (*Reserved Filenames*) berupa artikel tanpa transkrip; isinya tambahan dari pengetahuan umum.
- Output nyata: log server dev, kode status HTTP, tabel rute dari `next build`, dan uji perilaku `Link` vs `<a>` di browser.

## Sub-bab

- [Pengantar: Apa Itu Next.js](01-pengantar-nextjs.md)
- [Membuat Proyek Next.js](02-membuat-proyek.md)
- [Routing Berbasis File dan Server Component](03-routing-berbasis-file.md)
- [Berpindah Halaman dengan `Link`](04-link.md)
- [Halaman dan Layout](05-halaman-dan-layout.md)
- [File Khusus, Komponen Kustom, dan Struktur Folder](06-file-khusus-dan-komponen.md)
- [Rute Dinamis dan Parameter](07-rute-dinamis.md)
- [Kode Lengkap](08-kode-lengkap.md)
