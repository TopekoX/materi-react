# configureStore

> **Sesuai video:** Section 20 · lecture 320 (Connecting Redux Toolkit State).

## Pengantar

Slice sudah ada, tetapi store masih memakai `createStore` dan reducer lama. Redux Toolkit menyediakan **`configureStore`**, pengganti `createStore` yang jauh lebih mudah bila ada **banyak reducer**.

## Alasan tidak cukup `createStore`

Instruktur menghapus `counterReducer` lama. Sebenarnya Anda bisa memberikan `counterSlice.reducer` ke `createStore`; `.reducer` adalah satu reducer besar yang memanggil method-method slice sesuai action. Tetapi `createStore` hanya menerima **satu** reducer. Bila aplikasi punya banyak slice, Anda harus menggabungkannya, dan di Redux murni ada fungsi `combineReducers` untuk itu. Redux Toolkit membuatnya lebih mudah.

## Memakai `configureStore`

```js
import { createSlice, configureStore } from '@reduxjs/toolkit';

// ... counterSlice

const store = configureStore({
  reducer: counterSlice.reducer,
});

export default store;
```

Penjelasan:

- `configureStore` menerima **objek konfigurasi**, bukan fungsi reducer langsung.
- Properti yang dibutuhkan adalah **`reducer`** (tunggal): Redux tetap membutuhkan **satu reducer utama** yang bertanggung jawab atas state global, baik dengan `createStore` maupun `configureStore`.
- Nilainya bisa **satu reducer** (di sini `counterSlice.reducer`, cukup karena baru ada satu slice), atau **objek (peta) reducer** dengan kunci pilihan Anda; `configureStore` menggabungkannya menjadi satu reducer besar di belakang layar. Opsi peta ini dipakai nanti ketika slice-nya banyak.

Pertanyaan yang tersisa: tanpa `if` buatan sendiri, apa pengenal action yang harus di-dispatch? Jawabannya di sub-bab berikutnya.

## Ringkasan

- `configureStore({ reducer })` adalah pengganti `createStore` dari Redux Toolkit.
- `reducer` boleh satu reducer atau peta reducer yang akan digabung otomatis.
- Tetap hanya ada satu store dan satu reducer utama.
