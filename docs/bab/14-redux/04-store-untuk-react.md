# Store untuk Aplikasi React

> **Sesuai video:** Section 20 · lecture 309 (Preparing a new Project) dan 310 (Creating a Redux Store for React).

## Pengantar

Setelah paham dasarnya, instruktur memindahkan contoh counter ke aplikasi React. Langkahnya: siapkan proyek, pasang dua paket, lalu buat store di berkas terpisah.

## Proyek awal dan paket yang dipasang

Proyek awal (lampiran lecture 309) berisi beberapa komponen; yang dipakai pertama adalah komponen **Counter** (tampilan nilai counter dan tombol *Toggle Counter*). Setelah `npm install` dan menjalankan dev server, instruktur menghentikan server untuk memasang dua paket:

```bash
npm install redux react-redux
```

- **`redux`**: Redux itu sendiri, yang tidak tahu apa-apa tentang React.
- **`react-redux`**: jembatan agar aplikasi React mudah terhubung ke store dan reducer, misalnya berlangganan komponen ke store dengan mudah.

## Berkas store

Instruktur membuat folder `store` di dalam `src` dan berkas `index.js` (konvensi, bukan keharusan) lalu mengulang apa yang dilakukan sebelumnya. Ia sempat meminta Anda mencoba sendiri dulu:

```js
import { createStore } from 'redux';

const counterReducer = (state = { counter: 0 }, action) => {
  if (action.type === 'increment') {
    return {
      counter: state.counter + 1,
    };
  }

  if (action.type === 'decrement') {
    return {
      counter: state.counter - 1,
    };
  }

  return state;
};

const store = createStore(counterReducer);

export default store;
```

Perbedaan dari contoh Node:

- Karena kembali di React, impor memakai sintaks `import ... from`. Instruktur menyebut bisa `import Redux from 'redux'` atau mengambil bagian tertentu seperti `{ createStore }`.
- Tidak ada `subscribe` dan `dispatch` di berkas ini. Komponen React yang akan membaca dan men-dispatch; `react-redux` mengurus langganannya.
- Store di-*export* sebagai default agar bisa dipakai di luar berkas ini. Pertanyaan berikutnya: bagaimana *menyediakan* store itu ke aplikasi?

> Demo tahap ini: kode `store/index.js` di atas sama dengan tahap `s03` dan `s04`. Lihat `/?demo=bab14&step=s03`.

## Ringkasan

- Pasang `redux` dan `react-redux`; keduanya berbeda tugas.
- Taruh kode Redux di `src/store/index.js` (konvensi); store dibuat sekali, lalu di-export.
- Subscribe dan dispatch tidak dilakukan di berkas store, melainkan lewat `react-redux` di komponen.
