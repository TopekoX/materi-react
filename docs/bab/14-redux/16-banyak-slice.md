# Banyak Slice

> **Sesuai video:** Section 20 · lecture 322 (Working with Multiple Slices).

## Pengantar

Proyek awal ternyata punya komponen lain selain `Counter`: `Header`, `Auth` (form login), dan `UserProfile`. Instruktur memakainya untuk berlatih mengelola **state autentikasi** (apakah pengguna sudah login) yang, tidak seperti counter, memang state lintas komponen. Tidak ada autentikasi sungguhan di sini (itu ada di section tersendiri); cukup beralih antara mode login dan logout.

## Menampilkan komponen lain

Di `App.js`, `App` membungkus beberapa elemen sejajar dengan `Fragment` dan menambahkan `Header` dan `Auth`. Counter tetap dibiarkan agar state counter tetap ada.

Instruktur ingin: item navigasi dan tombol Logout hanya tampil bila sudah login, dan form login digantikan komponen `UserProfile`.

## Slice terpisah untuk autentikasi

Menambah `isAuthenticated` ke slice counter bisa saja berjalan, tetapi secara logika tidak masuk akal; pisahkan perhatian (*separation of concerns*). Karena itu `initialState` diganti nama menjadi `initialCounterState` dan dibuat slice baru:

```js
const initialAuthState = {
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'authentication',
  initialState: initialAuthState,
  reducers: {
    login(state) {
      state.isAuthenticated = true;
    },
    logout(state) {
      state.isAuthenticated = false;
    },
  },
});

export const authActions = authSlice.actions;
```

Pada rekaman instruktur nama slice-nya `auth`; kode resmi yang dipakai demo memakai `'authentication'`. Nama slice hanya menjadi awalan `type` action (`authentication/login`) dan bebas Anda pilih.

## Satu store, peta reducer

Banyak slice tidak berarti banyak store. `configureStore` tetap dipanggil **sekali**, tetapi `reducer` sekarang berupa peta:

```js
const store = configureStore({
  reducer: { counter: counterSlice.reducer, auth: authSlice.reducer },
});

export const counterActions = counterSlice.actions;
export const authActions = authSlice.actions;
```

Reducer-reducer itu otomatis digabung menjadi satu reducer utama.

## Cara membaca state berubah

Karena sekarang ada peta, jalur untuk membaca state memakai **kunci peta** sebagai satu tingkat tambahan:

```jsx
// Counter.js
const counter = useSelector((state) => state.counter.counter);
const show = useSelector((state) => state.counter.showCounter);
```

Kunci pertama (`counter`) memilih slice (state yang dihasilkan reducer slice itu); kunci kedua adalah properti di dalam slice tersebut. Karena itu `state.counter.counter` terlihat aneh tetapi benar: seandainya properti-nya bernama `value`, jalurnya `state.counter.value`. Tanpa perubahan ini, counter tidak tampil lagi, karena `state.counter` kini berupa objek `{ counter, showCounter }`.

Di akhir lecture, instruktur meminta Anda mencoba sendiri menggunakan `authSlice` di `App`, `Header`, dan `Auth`. Pembahasannya ada di sub-bab berikut.

## Ringkasan

- Pecah state berdasarkan perhatian: satu slice untuk counter, satu untuk autentikasi.
- Tetap **satu** `configureStore`; `reducer` diberi peta `{ kunci: slice.reducer }`.
- Membaca state kini melalui kunci peta: `state.<kunci>.<properti>` (mis. `state.auth.isAuthenticated`).
