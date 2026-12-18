# createSlice

> **Sesuai video:** Section 20 · lecture 319 (Adding State Slices).

## Pengantar

Langkah pertama memakai Redux Toolkit adalah mengganti reducer buatan sendiri dengan **`createSlice`**. Fungsi ini menyederhanakan beberapa hal sekaligus: membuat reducer, aksi, dan mengamankan state dari mutasi.

## Memasang paket

Instruktur menghentikan dev server lalu menjalankan:

```bash
npm install @reduxjs/toolkit
```

Paket `redux` boleh dihapus dari `package.json` karena sudah termasuk di dalam Redux Toolkit. Setelah itu dev server dinyalakan lagi.

## Membuat slice

Di `store/index.js`:

```js
import { createSlice } from '@reduxjs/toolkit';

const initialState = { counter: 0, showCounter: true };

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment(state) {
      state.counter++;
    },
    decrement(state) {
      state.counter--;
    },
    increase(state, action) {
      state.counter = state.counter + action.payload;
    },
    toggleCounter(state) {
      state.showCounter = !state.showCounter;
    },
  },
});
```

Penjelasan:

- **Slice** adalah satu potongan state global. Bila ada state yang tidak saling terkait (misalnya status autentikasi dan counter), Anda bisa membuat slice berbeda, bahkan di berkas berbeda. Di sini `counter` dan `showCounter` dianggap berkaitan, jadi cukup satu slice.
- **`name`**: pengenal slice (bebas; di sini `'counter'`).
- **`initialState`**: state awal. Karena nama properti dan variabelnya sama, instruktur memakai sintaks singkat JavaScript modern (`initialState,`).
- **`reducers`**: objek berisi **method**, satu per kasus yang dulu menjadi `if`. Namanya bebas tetapi akan dipakai nanti: `increment`, `decrement`, `increase`, `toggleCounter`.
- Setiap method **dipanggil otomatis oleh Redux** dan menerima **state terbaru** sebagai argumen pertama (dan `action` sebagai argumen kedua bila perlu). Karena method dipilih otomatis sesuai action yang dipicu, **tidak perlu lagi** menulis `if (action.type === ...)`; ini mengurangi kode boilerplate.

## Boleh "memutasi" state di sini

Di dalam method reducer, instruktur menulis `state.counter++`. Ini terlihat memutasi state, padahal sebelumnya dilarang keras. Kuncinya adalah kata *terlihat*: Redux Toolkit secara internal memakai paket **Immer**, yang mendeteksi kode seperti ini, **menyalin state yang ada**, membuat objek state baru, mempertahankan bagian yang tidak diubah, dan menimpa bagian yang diubah secara imutabel. Jadi kode tetap imutabel walau tampak memutasi. Aturan ini hanya berlaku **di dalam method reducer slice**; di komponen biasa mutasi tetap dilarang.

- `increment` dan `decrement` cukup `state.counter++` dan `state.counter--`. Tidak ada keharusan menyalin `showCounter`: bagian yang tidak disentuh dipertahankan.
- Untuk `increase` dibutuhkan data tambahan: method menerima `action` sebagai parameter kedua. Instruktur menulis `state.counter = state.counter + action.payload` (di Redux Toolkit data tambahan disimpan di properti `payload`, nama yang tidak bisa diganti).
- `toggleCounter` membalik `showCounter`.

Slice sudah dibuat, tetapi bagaimana mendaftarkannya ke store dan men-dispatch action ke slice ini? Dua sub-bab berikutnya.

## Ringkasan

- `createSlice({ name, initialState, reducers })` menyatukan state awal dan reducer dalam satu objek.
- Tiap method di `reducers` menggantikan satu cabang `if`; tidak perlu memeriksa `action.type`.
- Di dalam method, "mutasi" aman karena Immer menerjemahkannya menjadi pembaruan imutabel; data tambahan ada di `action.payload`.
