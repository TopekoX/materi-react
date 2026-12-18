# Memecah Kode Store dan Ringkasan

> **Sesuai video:** Section 20 · lecture 324 (Splitting Our Code) dan 325 (Summary).

## Pengantar

`store/index.js` kini berisi dua slice dan konfigurasi store. Untuk aplikasi nyata dengan banyak slice, berkas ini akan sangat panjang. Instruktur memecahnya: **satu slice per berkas**, dan `index.js` hanya menggabungkan reducer-nya.

## Satu berkas per slice

`store/counter.js`:

```js
import { createSlice } from '@reduxjs/toolkit';

const initialCounterState = { counter: 0, showCounter: true };

const counterSlice = createSlice({
  name: 'counter',
  initialState: initialCounterState,
  reducers: {
    increment(state) { state.counter++; },
    decrement(state) { state.counter--; },
    increase(state, action) { state.counter = state.counter + action.payload; },
    toggleCounter(state) { state.showCounter = !state.showCounter; },
  },
});

export const counterActions = counterSlice.actions;

export default counterSlice.reducer;
```

`store/auth.js` mengikuti pola yang sama (`createSlice`, `export const authActions = authSlice.actions`, `export default authSlice.reducer`).

Penjelasan:

- Setiap berkas mengimpor `createSlice` sendiri.
- **Default export** berupa `slice.reducer` saja (bukan seluruh slice), karena `index.js` hanya membutuhkan reducernya.
- **Action** diekspor sebagai **named export** dari berkas masing-masing.

`store/index.js` menjadi ramping:

```js
import { configureStore } from '@reduxjs/toolkit';

import counterReducer from './counter';
import authReducer from './auth';

const store = configureStore({
  reducer: { counter: counterReducer, auth: authReducer },
});

export default store;
```

Impor di komponen harus disesuaikan: `counterActions` diambil dari `store/counter`, `authActions` dari `store/auth` (misalnya di `Counter`, `Header`, dan `Auth`). Setelah itu aplikasi berjalan sama. Instruktur menyebut pemecahan ini tidak wajib di proyek sekecil ini, tetapi membantu di aplikasi besar, dan tidak merugikan di sini.

> Demo: `/?demo=bab14&step=s12`.

## Ringkasan Section 20 (lecture 325)

- Redux dipelajari tiga lapis: tanpa React, dengan React tanpa Redux Toolkit, lalu dengan Redux Toolkit (yang sangat disarankan, tetapi penting tahu apa yang terjadi di baliknya karena ada proyek yang hanya memakai Redux).
- Alur inti: store pusat, reducer, action, dan `configureStore` dengan satu reducer utama atau peta reducer.
- Baca data dengan `useSelector`, kirim action dengan `useDispatch`; action boleh membawa data (payload). Komponen class memakai `connect`.
- Redux bisa menggantikan Context, tetapi bukan wajib. Bila Context cukup dan tidak ada masalah kompleksitas atau performa, tidak ada salahnya tetap memakai Context, karena Redux menambah satu library dan memperbesar aplikasi.

## Ringkasan

- Satu slice per berkas; ekspor `slice.reducer` sebagai default dan `slice.actions` sebagai named export.
- `index.js` hanya menggabungkan reducer lewat `configureStore`.
- Setelah dipecah, perbarui impor di komponen sesuai berkas slice masing-masing.
