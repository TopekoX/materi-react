# Layout dan Nested Routes

> **Sesuai video:** Section 22 · lecture 349 (Layouts & Nested Routes).

## Pengantar

Hampir semua situs punya **bilah navigasi** di atas dan margin yang konsisten pada isi. Mengulangi komponen navigasi di setiap halaman melelahkan makin banyak halaman. Solusinya adalah **layout** yang membungkus semua halaman. Cara membuatnya di React Router mungkin terasa membingungkan di awal: dengan **route pembungkus (parent route)**.

## Komponen navigasi

Komponen `components/MainNavigation.js` (bukan halaman, jadi di folder `components`):

```jsx
import { Link } from 'react-router-dom';

function MainNavigation() {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/products'>Products</Link></li>
        </ul>
      </nav>
    </header>
  );
}
```

Menaruhnya di tiap halaman membuat kita mengulang langkah itu. Menaruhnya di atas atau membungkus `RouterProvider` juga **tidak** berhasil, karena `Link` hanya bekerja bila dirender **di dalam** router.

## Route pembungkus dengan `children`

Dibuat route baru berpath `/` yang elemennya adalah komponen layout, dan route lain menjadi **`children`**-nya:

```jsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/products', element: <ProductsPage /> },
    ],
  },
]);
```

Dan `pages/Root.js`:

```jsx
import { Outlet } from 'react-router-dom';

import MainNavigation from '../components/MainNavigation';
import classes from './Root.module.css';

function RootLayout() {
  return (
    <>
      <MainNavigation />
      <main className={classes.content}>
        <Outlet />
      </main>
    </>
  );
}
```

Penjelasan:

- Route berpath `/` kini menjadi **parent** bagi route di `children`; elemennya (`RootLayout`) menjadi pembungkus.
- **`Outlet`** menandai **tempat elemen route anak dirender**. Awalnya instruktur menulis teks "Root Layout" lalu `<Outlet />` di bawahnya: halaman Home atau Products tampil di bawah teks itu. Lalu teks diganti `MainNavigation`, sehingga navigasi muncul di atas semua halaman, termasuk halaman yang ditambahkan kemudian ke array `children`.
- Layout seperti ini wajar di React Router. Untuk situs lebih kompleks, bisa ada beberapa route akar, misalnya satu untuk `/admin` dengan anak dan layout yang berbeda: **layout bergantung path**.
- Gaya: `Root.module.css` dengan kelas `content` (margin 2rem atas-bawah, `auto` kiri-kanan, `text-align: center`), dan `MainNavigation.module.css` (dari lampiran) dengan kelas `header` dan `list` yang dipasang ke `<header>` dan `<ul>`.

### Output nyata

Navigasi muncul di atas halaman, dan isi halaman dirender di tempat `Outlet`:

![Layout dengan navigasi](../../assets/img/bab15-layout.png)

> Demo: `/bab15/s05/` (tahap resmi *layout wrapper route*).

## Ringkasan

- Layout dibuat dengan route pembungkus yang punya `children`.
- Komponen layout memakai **`<Outlet />`** untuk menandai tempat halaman anak dirender.
- Komponen yang berisi `Link` harus dirender di dalam router, bukan di luar `RouterProvider`.
