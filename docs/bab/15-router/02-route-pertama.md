# Memasang React Router dan Route Pertama

> **Sesuai video:** Section 22 · lecture 344 (Project Setup & Installing React Router), 345 (Defining Routes), dan 346 (Adding a Second Route).

## Pengantar

Routing tidak ada di dalam React. Menulis router sendiri rumit karena banyak detail dan kasus; karena itu dipakai paket pihak ketiga. Menambah routing adalah proses **tiga langkah**: (1) mendefinisikan route yang didukung (URL mana memuat komponen mana), (2) mengaktifkan router dan memuat definisi itu, dan (3) menyiapkan komponen yang akan dimuat serta cara berpindah antar halaman.

## Proyek dan paket

Instruktur memakai proyek sederhana (lampiran lecture 344, dibuat dengan create-react-app) berisi gaya dasar dan komponen `App` kosong. Proyek ini dipakai untuk memahami dasar-dasar routing, sebelum nanti beralih ke proyek yang lebih realistis. Paket yang dipasang:

```bash
npm install react-router-dom
```

Dokumentasi lengkap ada di `reactrouter.com`.

> **Versi di buku ini.** Kode resmi kursus memakai `react-router-dom` **v6** (`^6.4`), sehingga demo buku ini memasang v6 (bukan v7 terbaru) agar API-nya, misalnya `createBrowserRouter`, `defer`, dan `json`, sama dengan video.

## Langkah 1: mendefinisikan route

Di `App.js`:

```jsx
import { createBrowserRouter } from 'react-router-dom';

import HomePage from './pages/Home';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
]);
```

Penjelasan:

- **`createBrowserRouter`** menerima **array objek definisi route**; setiap objek mewakili satu route. (Ada juga cara alternatif, dibahas di sub-bab berikutnya.)
- **`path`**: path yang mengaktifkan route ini, yaitu bagian setelah domain. Pada `https://example.com/products`, path-nya `/products`; `/` (kosong) adalah path untuk `example.com` saja.
- **`element`**: JSX yang dirender ketika route aktif. Biasanya satu komponen yang mewakili seluruh halaman.
- Komponen halaman ditaruh di folder `pages` (nama bebas; bisa `components` atau `routes`). Ini hanya penanda bahwa komponen di dalamnya dimuat lewat routing. Contoh `pages/Home.js`:

```jsx
function HomePage() {
  return <h1>My Homepage</h1>;
}

export default HomePage;
```

## Langkah 2: mengaktifkan router

Hasil `createBrowserRouter` disimpan di konstanta `router`, lalu diberikan ke komponen **`RouterProvider`**:

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
]);

function App() {
  return <RouterProvider router={router} />;
}
```

`RouterProvider` punya prop khusus `router` yang harus diisi router buatan `createBrowserRouter`. Dengan ini router aktif: ia melihat URL, mencari path yang cocok, dan memuat elemen yang sesuai. Di `localhost:3000` (path kosong, atau `/`), halaman Home tampil.

## Route kedua

Halaman `pages/Products.js` (dummy, `<h1>The Products Page</h1>`) ditambahkan sebagai elemen kedua array:

```jsx
const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/products', element: <ProductsPage /> },
]);
```

Sekarang mengetik `/products` di address bar memuat halaman Products, dan menghapusnya kembali ke Home. Mengetik path yang tidak ada menimbulkan **error** (halaman default buatan React Router); cara menampilkan halaman error yang lebih baik dibahas di sub-bab `errorElement`.

### Output nyata

Home di `/` (tahap `s02`, hanya satu route):

![Halaman Home](../../assets/img/bab15-home.png)

`/products` di tahap `s02` belum didefinisikan, sehingga muncul error default React Router:

![Error default](../../assets/img/bab15-default-error.png)

Setelah route `/products` ditambahkan (tahap `s03`), halamannya tampil:

![Halaman Products](../../assets/img/bab15-products.png)

> Demo: `http://localhost:5173/bab15/s02/` (tahap resmi *route setup*) dan `/bab15/s03/products`. Setiap tahap punya path dasarnya sendiri, misalnya `/bab15/s02/products`.

## Ringkasan

- Pasang `react-router-dom`; buat router dengan `createBrowserRouter([{ path, element }, ...])`.
- Aktifkan dengan `<RouterProvider router={router} />`.
- `path` = bagian URL setelah domain; `element` = JSX yang dirender saat path cocok.
