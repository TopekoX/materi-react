# Jangan Terhubung Langsung ke Database

> **Sesuai video:** Section 15 · lecture 230 (How (Not) To Connect To A Database).

## Pengantar

Bagaimana React mengambil data dari database? Jawaban singkatnya: **tidak secara langsung**. Di antara keduanya harus ada **backend**, program di server milikmu.

## Kenapa tidak boleh langsung

Kode React berjalan di browser pengunjung, jadi **bisa mereka baca**.

- Kalau kredensial database ada di kode itu, siapa pun bisa mengambilnya lalu menghapus atau merusak data.
- Browser juga punya batasan, misalnya tidak bisa bebas mengakses sistem berkas, apalagi berkas bersama di server.

## Jalan yang benar

```mermaid
flowchart LR
    R[React di browser] -- HTTP request --> B[Backend API]
    B --> D[(Database / berkas)]
    B -- HTTP response --> R
```

- Backend menyimpan kredensial dan tidak bisa diakses pengunjung.
- Backend membuka **endpoint**: URL tertentu yang menerima request tertentu. Yang tidak diizinkan ditolak, sehingga kamu mengendalikan apa yang boleh dilakukan pengguna.
- Frontend dan backend adalah proyek terpisah, dan backend boleh memakai bahasa apa pun (PHP, C#, NodeJS, dan lain-lain).
- Framework seperti Next.js atau Remix bisa menggabungkan keduanya dengan tetap menyembunyikan kode backend. Next.js dibahas di bagian lain kursus.

## Ringkasan

- React tidak menyambung langsung ke database.
- Komunikasi lewat HTTP ke backend, yang memegang akses data.
