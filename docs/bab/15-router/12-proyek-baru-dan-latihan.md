# Proyek Baru dan Latihan

> **Sesuai video:** Section 22 · lecture 357 (Onwards to a new Project Setup) dan 358 (Time to Practice: Problem).

## Pengantar

Dasar routing sudah dipelajari. Untuk fitur lanjutan (mengambil dan mengirim data), instruktur memakai proyek baru yang lebih realistis, sekaligus meminta Anda berlatih dulu.

## Proyek baru: dua proyek dalam satu folder

Lampiran lecture 357 berisi dua folder dan satu berkas instruksi:

- **`backend-api`**: **backend tiruan** (aplikasi Node/Express, bukan kode React). Anda tidak perlu menulis apa pun di sini dan tidak harus memahaminya. Tujuannya agar section ini punya backend untuk dipakai (bisa saja memakai layanan publik seperti Firebase, tetapi instruktur membuat API sendiri). Datanya tidak memakai database, melainkan disimpan di berkas `events.json` di folder proyek.
- **`react-frontend`**: aplikasi React yang dikerjakan sepanjang section. Beberapa komponen sudah disediakan dengan gaya bawaan.

Kedua server harus **dijalankan terpisah dan terus berjalan**: di `backend-api`, `npm install` lalu `npm start`; di terminal lain, di `react-frontend`, `npm install` lalu `npm start`. Frontend nanti berkomunikasi dengan backend, jadi backend harus hidup setiap Anda mengerjakan proyek ini.

> **Di buku ini.** Backend itu saya porting menjadi server tanpa dependensi, `source/server/bab15-server.js` (port 8080, perilaku endpoint sama), dijalankan dengan `npm run server:bab15`. Frontend-nya adalah demo `bab15b`.

## Latihan

Di `App.js` proyek `react-frontend` ada **tantangan beberapa langkah** (lihat sub-bab berikut untuk daftar lengkapnya, sesuai solusi). Anda diminta memasang router, membuat definisi route, menambah tautan, dan banyak lagi. Langkah terakhir adalah **tugas bonus** yang memerlukan sesuatu yang belum diajarkan, jadi tidak masalah bila belum berhasil. Instruktur menyarankan mencoba sendiri dulu; solusinya dibahas bersama di lecture berikutnya.

> Demo kerangka tantangan: `/bab15/s13/` (tahap resmi *challenge problem*).

## Ringkasan

- Section ini memakai proyek `react-frontend` dengan backend tiruan `backend-api` yang harus berjalan bersamaan.
- Kerjakan tantangan sendiri sebelum melihat solusinya.
