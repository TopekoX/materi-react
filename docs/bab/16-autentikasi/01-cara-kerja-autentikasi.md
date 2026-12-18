# Cara Kerja Autentikasi

> **Sesuai video:** Section 23 · lecture 386 (Module Introduction) dan 387 (How Authentication Works).

## Pengantar

**Autentikasi** berarti sebagian sumber daya di backend (misalnya route tertentu) dilindungi: tidak semua orang boleh mengaksesnya. Aplikasi React harus **membuktikan diri dulu** sebelum diberi izin. Bab ini menambahkan autentikasi ke aplikasi acara dari bab React Router: membuat pengguna, login, menyimpan dan memakai token, logout, mengubah tampilan sesuai status login, melindungi route, dan logout otomatis.

Lecture 386 menyebut isi section: cara kerja autentikasi di aplikasi React, komunikasi dengan backend yang menegakkan autentikasi, *auth persistence* (mengingat apakah pengguna sudah login), logout otomatis setelah jangka waktu tertentu, dan satu-dua konsep routing baru.

## Alur dasarnya

1. Aplikasi mengirim request berisi **kredensial** (email dan password) ke backend.
2. Backend memvalidasi kredensial (atau membuat pengguna baru).
3. Bila valid, backend membalas dengan sesuatu yang **memberi izin** untuk mengakses sumber daya terlindungi.

Apa bentuk balasan itu? Bukan sekadar "ya" atau "tidak". Kalau cuma "ya", klien bisa memalsukannya dengan melampirkan "ya" pada request berikutnya. Maka backend harus membalas dengan sesuatu yang **bisa divalidasi di server** dan membuktikan bahwa izin itu memang pernah diberikan.

Instruktur membahas dua solusi:

- **Sesi di sisi server** (*server-side sessions*): server menyimpan "ya" dan memetakannya ke pengenal unik (ID) yang dikirim ke klien; klien melampirkan ID itu pada request berikutnya. Populer untuk aplikasi *full-stack*, tetapi membutuhkan **keterkaitan erat** antara backend dan frontend karena server menyimpan informasi klien. Pada React, backend biasanya API terpisah yang tidak menyimpan data klien, jadi ini kurang cocok.
- **Token autentikasi**: setelah kredensial valid, server **membuat tetapi tidak menyimpan** sebuah token, yaitu string yang dibuat dengan algoritma tertentu dan memuat informasi. Token dibuat dengan **kunci privat** yang hanya diketahui backend, sehingga hanya backend yang bisa membuktikan keasliannya. Klien melampirkan token itu pada request berikutnya; backend memeriksa dan, bila valid, memberi akses. Inilah yang diimplementasikan di section ini.

## Backend dummy dari kursus

Backend yang disediakan membuat **JSON Web Token (JWT)** dengan sebuah paket pihak ketiga dan kunci sederhana (di dunia nyata kuncinya lebih aman dan tidak ditaruh di kode). Request berikutnya melewati *middleware* buatan instruktur yang memeriksa apakah ada token valid; bila tidak, backend membalas dengan galat. Instruktur mengatakan kode backend tidak perlu dipahami sepenuhnya (bukan fokus kursus React; Node.js dan Express dibahas di kursus lain).

Hal yang perlu dipahami:

- Tidak semua route dilindungi. Mengambil daftar acara bisa tanpa login; **membuat**, **mengubah**, dan **menghapus** acara butuh autentikasi.
- Setelah login, balasan server **berisi token**, bukan ya/tidak.
- Di aplikasi React, token itu harus **disimpan**, **dilampirkan** ke request yang membutuhkan, dan keberadaannya dipakai sebagai **penanda login** (misalnya untuk menampilkan tombol Logout).

```mermaid
sequenceDiagram
    participant R as Aplikasi React
    participant B as Backend
    R->>B: POST /login (email, password)
    B-->>R: { token }
    Note over R: simpan token
    R->>B: DELETE /events/e1 + Authorization: Bearer token
    B-->>R: 200 (token valid) atau 401 (tidak valid)
```

## Backend di demo buku

Backend kursus (Express + `jsonwebtoken` + `bcryptjs`) dibuat ulang tanpa dependensi di `source/server/bab16-server.js` (port 8080, jalankan dengan `npm run server:bab16`). JWT HS256 dibuat dengan `node:crypto` dan kata sandi di-hash dengan `scrypt` (bukan bcrypt); data di memori, jadi pengguna hilang saat server di-restart. Endpoint, kode status (`422`, `401`), pesan galat, kunci `supersecret`, dan masa berlaku token 1 jam sama dengan backend kursus. Karena memakai port yang sama, jangan menjalankan `server:bab15` bersamaan.

Cara menjalankan demo:

```bash
cd source
npm install
npm run server:bab16
npm run dev -- --port 5173 --strictPort
# buka http://localhost:5173/bab16/s09/events
```

Tahap demo mengikuti folder resmi `22 Authentication`: `s02` project setup, `s03` query parameters, `s04` signup, `s05` storing/using token, `s06` logout, `s07` update UI, `s08` route protection, `s09` finished. Seperti di Bab 15, alamatnya berbasis path (`/bab16/<tahap>/...`).

## Ringkasan

- Autentikasi: klien harus membuktikan diri sebelum mengakses sumber daya terlindungi.
- "Ya/tidak" saja tidak aman; server membalas dengan **token** yang hanya bisa divalidasi oleh backend.
- Token disimpan di klien, dilampirkan ke request terlindungi, dan keberadaannya menjadi penanda status login.
