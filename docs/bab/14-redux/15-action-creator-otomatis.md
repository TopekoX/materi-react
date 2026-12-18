# Action Creator Otomatis

> **Sesuai video:** Section 20 · lecture 321 (Migrating Everything To Redux Toolkit).

## Pengantar

Karena method reducer bernama `increment`, `decrement`, dan seterusnya, bagaimana men-dispatch action untuknya? Jawabannya: `createSlice` **membuat pengenal action unik secara otomatis** dan menyediakan fungsi **action creator** untuk membuat objek actionnya.

## Mengambil action creator

Setelah store dibuat, ekspor `actions` dari slice:

```js
export const counterActions = counterSlice.actions;

export default store;
```

`counterSlice.actions` adalah objek dengan kunci yang **sama dengan nama method** di `reducers` (`increment`, `decrement`, `increase`, `toggleCounter`). Nilainya bukan method reducer, melainkan **action creator**: fungsi yang bila dipanggil **mengembalikan objek action** dengan properti `type` berisi pengenal unik yang dibuat otomatis. Anda tidak perlu membuat objek action sendiri, mencari pengenal unik, atau takut salah ketik.

## Memakainya di komponen

```jsx
import { counterActions } from '../store/index';

const incrementHandler = () => {
  dispatch(counterActions.increment());
};

const increaseHandler = () => {
  dispatch(counterActions.increase(10)); // { type: SOME_UNIQUE_IDENTIFIER, payload: 10 }
};

const decrementHandler = () => {
  dispatch(counterActions.decrement());
};

const toggleCounterHandler = () => {
  dispatch(counterActions.toggleCounter());
};
```

Penjelasan:

- Action creator **harus dipanggil** (`increment()` dengan tanda kurung), karena ia mengembalikan objek action yang kemudian di-dispatch.
- Untuk data tambahan, **berikan sebagai argumen** action creator (misalnya `increase(10)`). Nilai apa pun boleh (angka, objek). Redux Toolkit menaruhnya di properti bernama **`payload`** (nama bawaan yang tidak bisa diganti). Karena itu di reducer instruktur mengganti `action.amount` menjadi `action.payload`.
- Hasilnya berjalan seperti sebelumnya, tetapi kodenya lebih ringkas, lebih mudah dirawat, dan lebih nyaman bila aplikasi makin kompleks.

### Output nyata

Increment, Increase by 10, lalu Toggle Counter. Perhatikan `type` yang dibuat otomatis: gabungan nama slice dan nama method (`counter/increment`), dan nilai tambahan ada di `payload`:

![Action creator Redux Toolkit](../../assets/img/bab14-toolkit.png)

Log action: `{"type":"counter/increment"}`, `{"type":"counter/increase","payload":10}`, `{"type":"counter/toggleCounter"}`. State: `{"counter":11,"showCounter":false}`.

> Demo: `/?demo=bab14&step=s09`. Format `type` (`nama-slice/nama-method`) tampak di log; video tidak menampilkannya pada saat ini, tetapi muncul lagi di Redux DevTools.

## Ringkasan

- `slice.actions` berisi action creator bernama sama dengan method reducer; panggil untuk mendapatkan objek action.
- `type` unik dibuat otomatis (`nama-slice/nama-method`); data tambahan dikirim lewat argumen dan dibaca dari `action.payload`.
- Hasilnya: tidak ada salah ketik pengenal, tidak ada `if`, tidak ada objek action buatan sendiri.
