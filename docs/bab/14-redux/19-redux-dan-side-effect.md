# Redux dan Side Effect

> **Sesuai video:** Section 21 · lecture 326 (Module Introduction) dan 327 (Redux & Side Effects (and Asynchronous Code)).

## Pengantar

Section sebelumnya membangun fondasi Redux. Section ini membahas konsep lanjutan: **menangani tugas asinkron** (misalnya HTTP request), **di mana menaruh kodenya**, dan **Redux DevTools** untuk debugging.

## Aturan emas: reducer harus murni

Instruktur mengulang satu aturan terpenting: **fungsi reducer harus murni, bebas side effect, dan sinkron.** Reducer menerima input (state lama dan action) dan menghasilkan output; input yang sama selalu menghasilkan output yang sama, tanpa side effect dan tanpa kode asinkron yang memblokir. Ini berlaku umum, termasuk reducer yang dipakai `useReducer` di React, tidak hanya Redux.

Lalu muncul pertanyaan: bila men-dispatch action memerlukan side effect (misalnya mengirim HTTP request), **di mana kodenya ditaruh**? Reducer jelas bukan tempatnya.

## Dua tempat yang boleh

1. **Di dalam komponen**, dengan `useEffect` seperti yang sudah dipelajari. Redux tidak tahu menahu soal side effect itu; action baru di-dispatch ketika side effect selesai.
2. **Di action creator buatan sendiri.** Kita tidak memakai action creator otomatis dari Redux Toolkit, melainkan menulis sendiri. Redux punya solusi agar action creator semacam itu bisa menjalankan side effect dan kode asinkron **tanpa mengubah reducer**, yang tetap bebas side effect.

Kedua pendekatan akan dipelajari. Untuk itu, instruktur menyiapkan aplikasi React-Redux lain (dua lecture berikutnya mengulang dasar Redux; boleh dilewati bila Anda tidak ingin mengulang, meski dianjurkan).

## Ringkasan

- Reducer **harus** murni, bebas side effect, dan sinkron.
- Side effect/kode async boleh ditaruh di **komponen** (`useEffect`) atau di **action creator buatan sendiri**.
- Section ini memakai aplikasi baru (keranjang belanja) untuk mempraktikkan keduanya.
