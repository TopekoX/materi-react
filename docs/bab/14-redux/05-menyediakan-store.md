# Menyediakan Store

> **Sesuai video:** Section 20 · lecture 311 (Providing the Store).

## Pengantar

Store sudah dibuat, tetapi React belum tahu keberadaannya. Seperti Context Provider yang dibuat sendiri di bab sebelumnya, `react-redux` menyediakan komponen **`Provider`** untuk membuat store bisa diakses komponen.

## Membungkus aplikasi dengan `Provider`

Instruktur membuka berkas yang me-render komponen akar (`index.js`; di demo ini ada di `Root.jsx` tiap tahap) dan membungkus `App` dengan `Provider`:

```jsx
import { Provider } from 'react-redux';

import store from './store/index';

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

Penjelasan:

- `Provider` diimpor dari **`react-redux`**, bukan dari `redux`.
- Hanya komponen yang dibungkus (beserta anak-anaknya) yang mendapat akses ke Redux. Bila hampir seluruh aplikasi butuh store, pasang di level tertinggi seperti ini; Anda juga boleh membungkus komponen bersarang saja.
- `Provider` perlu tahu **store mana** yang disediakan, karena ia tidak tahu bahwa `store/index.js` menyimpannya. Maka prop **`store`** diisi dengan store hasil impor. Karena hanya ada satu store, ini cukup dilakukan sekali.

Setelah itu tampilan belum berubah. Yang berubah: `App` dan semua komponen anaknya **kini bisa** mengambil data dari store (berlangganan), dan men-dispatch action.

> Demo: `/?demo=bab14&step=s02` memasang `Provider` (tanpa komponen yang memakainya; counter masih statis).

## Ringkasan

- `Provider` dari `react-redux` dengan prop `store={store}` menyediakan store ke komponen di dalamnya.
- Pasang di level tertinggi bila seluruh aplikasi membutuhkan store.
- Tahap ini belum mengubah tampilan; baru membuka jalan bagi komponen untuk membaca dan men-dispatch.
