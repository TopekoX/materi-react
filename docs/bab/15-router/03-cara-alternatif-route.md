# Cara Alternatif Mendefinisikan Route

> **Sesuai video:** Section 22 · lecture 347 (Exploring an Alternative Way of Defining Routes).

## Pengantar

Array objek route terasa intuitif. Tetapi pada versi React Router yang lama, route didefinisikan dengan **komponen dan JSX**, dan cara itu masih tersedia. Karena Anda mungkin menemuinya di proyek lain, instruktur memperlihatkannya.

## `createRoutesFromElements`

```jsx
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from 'react-router-dom';

const routeDefinitions = createRoutesFromElements(
  <Route>
    <Route path='/' element={<HomePage />} />
    <Route path='/products' element={<ProductsPage />} />
  </Route>
);

const router = createBrowserRouter(routeDefinitions);
```

Penjelasan:

- **`Route`** adalah komponen yang menerima prop `path` dan `element`. Satu baris `<Route path='/' element={<HomePage />} />` setara dengan objek `{ path: '/', element: <HomePage /> }`.
- Instruktur membungkus route di satu `Route` pembungkus (*wrapper*), lalu route-route bersarang di dalamnya.
- **`createRoutesFromElements`** mengubah JSX itu menjadi definisi route, yang lalu diberikan ke `createBrowserRouter` sebagai ganti array objek.

Hasilnya sama: Home tetap tampil dan `/products` tetap berfungsi. Pilihannya sepenuhnya selera; instruktur kembali memakai pendekatan objek dan meng-comment kode JSX tadi.

> Demo: `/bab15/s03/` (tahap resmi *alternative route definitions*; kode objek dan JSX alternatifnya ada dalam komentar).

## Ringkasan

- Dua cara setara: array objek route, atau JSX dengan `Route` + `createRoutesFromElements`.
- Keduanya dikirim ke `createBrowserRouter`; pilih sesuai selera.
