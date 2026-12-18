# Autentikasi di Aplikasi React

> **Sesuai video:** Section 23 · lecture 386–400 (*Adding Authentication To React Apps*).

## Pengantar

Banyak aplikasi perlu tahu siapa penggunanya: login, logout, dan halaman yang hanya boleh dibuka setelah login. Bab ini menambahkan **autentikasi berbasis token** ke aplikasi acara dari Bab 15: pembuatan pengguna dan login lewat action React Router, menyimpan token dan melampirkannya ke request, mengubah UI sesuai status login, melindungi route, dan logout otomatis saat token kedaluwarsa.

## Cara menjalankan demo

```bash
cd source
npm install
npm run server:bab16        # backend tiruan, port 8080 (jangan bersamaan dengan server:bab15)
npm run dev -- --port 5173 --strictPort
```

Alamat demo berbasis path: `http://localhost:5173/bab16/<tahap>/...`, tahap `s02`–`s09` mengikuti folder resmi `22 Authentication`.

## Catatan jujur

- Demo memakai React Router **v6** seperti kursus (lihat Bab 15).
- Backend kursus (Express, `jsonwebtoken`, `bcryptjs`) dibuat ulang tanpa dependensi di `source/server/bab16-server.js`: JWT HS256 lewat `node:crypto`, kata sandi di-hash dengan `scrypt`, data di memori. Endpoint, kode status, pesan galat, kunci, dan masa berlaku 1 jam meniru kursus.
- Lecture 396 dan 400 berupa artikel tanpa transkrip. Section ini tidak punya lecture ringkasan.
- Pengguna uji di screenshot dibuat di server lokal buku ini (hilang saat server di-restart). Tombol *Delete* tidak diotomasi karena memakai `confirm` bawaan browser.
- `localStorage` menyimpan token yang bisa dibaca skrip apa pun di halaman; kursus memakainya karena sederhana. Untuk produksi, pertimbangkan cookie `HttpOnly` (tambahan dari pengetahuan umum, bukan dari video).

## Sub-bab

- [Cara Kerja Autentikasi](01-cara-kerja-autentikasi.md)
- [Setup Proyek dan Route /auth](02-setup-dan-route-auth.md)
- [Query Parameter untuk Mode Login/Signup](03-query-parameter-mode.md)
- [Action Pembuatan Pengguna](04-action-signup.md)
- [Galat Validasi dan Status Submitting](05-galat-validasi-dan-submitting.md)
- [Menambahkan Login](06-login.md)
- [Menyimpan dan Melampirkan Token](07-menyimpan-dan-memakai-token.md)
- [Menambahkan Logout](08-logout.md)
- [Mengubah UI Berdasarkan Status Login](09-ui-berdasar-status-login.md)
- [Proteksi Route](10-proteksi-route.md)
- [Logout Otomatis dan Kedaluwarsa Token](11-logout-otomatis.md)
- [Kode Lengkap](12-kode-lengkap.md)
