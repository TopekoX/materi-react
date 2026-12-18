# Latihan: Slice UI

> **Sesuai video:** Section 21 · lecture 328 (Refresher / Practice: Part 1/2), bagian pertama.

## Pengantar

Proyek awal (lampiran) berisi komponen React untuk toko kecil: tombol *My Cart*, daftar produk, dan keranjang, tetapi tombolnya belum berfungsi. Instruktur membuat Anda berlatih Redux dulu sebelum menambahkan HTTP. Target: tombol **My Cart** membuka/menutup keranjang; **Add to Cart** menambah item (bila sudah ada, kuantitasnya naik); tombol **+** dan **−** mengubah kuantitas (bila kuantitas 1 dan ditekan −, item dihapus); dan badge pada My Cart ikut berubah. Instruktur menyarankan mencoba sendiri dengan jeda video, lalu mengerjakannya bersama.

## Memasang Redux

Hentikan dev server, lalu pasang **dua** paket (instruktur sempat lupa `react-redux`, jadi ingatlah memasang keduanya):

```bash
npm install @reduxjs/toolkit react-redux
```

Di folder `src/store` dibuat `index.js`, `ui-slice.js`, dan `cart-slice.js`. Dua slice dipisah: satu untuk logika antarmuka (toggle keranjang), satu untuk isi keranjang. Tidak wajib dipisah, tetapi menjaga kode tetap mudah dikelola.

## `ui-slice.js`

```js
import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartIsVisible: false },
  reducers: {
    toggle(state) {
      state.cartIsVisible = !state.cartIsVisible;
    },
  },
});

export const uiActions = uiSlice.actions;

export default uiSlice;
```

Penjelasan: slice bernama `ui` dengan satu state `cartIsVisible`, dan satu method `toggle` yang membalik nilainya (aman ditulis seperti memutasi karena Immer). Slice-nya diekspor sebagai default, `uiActions` sebagai named export.

## `store/index.js`

```js
import { configureStore } from '@reduxjs/toolkit';

import uiSlice from './ui-slice';
import cartSlice from './cart-slice';

const store = configureStore({
  reducer: { ui: uiSlice.reducer, cart: cartSlice.reducer },
});

export default store;
```

Instruktur langsung memakai peta reducer walau baru satu slice (slice kedua datang sebentar lagi). Perhatikan bahwa pada tahap ini ia mengekspor **slice** utuh sebagai default (berbeda dari bab sebelumnya yang mengekspor `slice.reducer`), jadi `index.js` memakai `uiSlice.reducer`.

Lalu pada `index.js` akar aplikasi, `App` dibungkus `<Provider store={store}>`, sama seperti sebelumnya.

## Menghubungkan tombol My Cart

Di `CartButton`:

```jsx
const dispatch = useDispatch();

const toggleCartHandler = () => {
  dispatch(uiActions.toggle());
};

// ...
<button className={classes.button} onClick={toggleCartHandler}>
```

`uiActions.toggle` adalah action creator, jadi **dipanggil** `toggle()` sebelum di-dispatch. Lalu di `App`, keranjang ditampilkan secara bersyarat dari state:

```jsx
const showCart = useSelector((state) => state.ui.cartIsVisible);

// ...
<Layout>
  {showCart && <Cart />}
  <Products />
</Layout>
```

Jalur `state.ui.cartIsVisible` memakai kunci `ui` dari peta reducer. Setelah dev server dinyalakan ulang, klik *My Cart* menampilkan/menyembunyikan keranjang.

## Ringkasan

- Pasang `@reduxjs/toolkit` dan `react-redux`; buat slice `ui` untuk toggle keranjang.
- Pakai peta reducer di `configureStore` sejak awal agar mudah menambah slice.
- `dispatch(uiActions.toggle())` memicu perubahan; `useSelector(state => state.ui.cartIsVisible)` mengendalikan tampilan.
