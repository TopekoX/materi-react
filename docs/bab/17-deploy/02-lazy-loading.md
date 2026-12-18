# Memahami dan Menerapkan Lazy Loading

> **Sesuai video:** Section 24 · lecture 403 (Understanding Lazy Loading) dan 404 (Adding Lazy Loading).

## Pengantar

Salah satu cara mengoptimalkan aplikasi sebelum deploy adalah **lazy loading**: memuat potongan kode **hanya saat dibutuhkan**. Instruktur menegaskan bahwa teknik optimasi lain di kursus (seperti `memo` dari section *Behind the Scenes*) bisa dipakai, tetapi di sini ia memperkenalkan teknik baru ini.

## Masalah: semua `import` harus selesai dulu

Setiap berkas mengimpor kode dari berkas lain. Misalnya `Blog.js` mengimpor `useLoaderData` dari `react-router-dom` dan komponen `PostList`. Ketika aplikasi disajikan, semua `import` ini harus di-*resolve* sebelum sesuatu tampil di layar, karena potongan kode saling bergantung. Saat build nanti, semua berkas yang diimpor akan **digabung menjadi satu berkas besar**; tetapi walaupun tidak begitu, semua tetap harus dimuat dulu.

Untuk aplikasi sederhana ini tidak masalah. Namun pada aplikasi besar dengan puluhan atau ratusan route dan komponen, memuat semua kode di awal **memperlambat pemuatan halaman pertama** dan memberi pengalaman pengguna yang buruk. Ide lazy loading: muat komponen tertentu **hanya ketika diperlukan**, bukan di muka. Aplikasi contoh sebenarnya tidak membutuhkannya, tetapi diterapkan agar Anda memahami caranya.

## Menerapkan lazy loading di `App.js`

Tujuan pertama: halaman **Blog** dimuat lazy. Kode halaman Blog (dan semua yang dirujuknya, seperti `PostList`) baru diunduh saat pengguna membuka Blog, bukan ketika mendarat di beranda.

Langkah 1: hapus `import` statis (yang bersifat *eager*, selalu dimuat):

```jsx
// import BlogPage, { loader as postsLoader } from './pages/Blog';
```

Perhatikan: impor itu membawa **dua hal**, komponen halaman dan *loader*. Keduanya harus dimuat lazy.

Langkah 2: **loader** dimuat lazy dengan **`import()` sebagai fungsi**:

```jsx
loader: () => import('./pages/Blog').then((module) => module.loader()),
```

- `import` bisa dipanggil sebagai fungsi, sehingga berkas diimpor **secara dinamis**, saat dibutuhkan, dengan argumen path berkas.
- Hasilnya **promise** (proses asinkron karena kode harus diunduh). Dengan `.then` (alternatif `async/await`) didapat modul yang dimuat, dan dari modul itu dipanggil fungsi `loader`-nya, yang mengembalikan promise berisi respons.
- Fungsi pembungkus ini baru dijalankan saat loader route dieksekusi, yaitu ketika pengguna mencoba membuka halaman Blog.

Langkah 3: **komponen** dimuat lazy dengan **`lazy`** dari React:

```jsx
import { lazy, Suspense } from 'react';

const BlogPage = lazy(() => import('./pages/Blog'));
```

- Fungsi `() => import('./pages/Blog')` sendiri **bukan komponen yang valid**: komponen berbentuk fungsi hanya valid bila mengembalikan JSX, sedangkan fungsi ini mengembalikan promise.
- **`lazy()`** dari React membungkusnya sehingga `BlogPage` bisa dipakai sebagai komponen. Ekspor *default* berkas (`BlogPage`) itulah yang dimuat.
- Karena kode komponen tetap perlu diunduh, komponen harus dibungkus **`Suspense`** (juga dari React). Instruktur mengingatkan `Suspense` sudah dipakai bersama `defer` di Bab 15; secara umum ia komponen yang menunggu konten selesai dimuat sebelum dirender, dan menampilkan `fallback` selama menunggu:

```jsx
element: (
  <Suspense fallback={<p>Loading...</p>}>
    <BlogPage />
  </Suspense>
),
```

Setelah ini aplikasi tetap bekerja seperti semula. Untuk melihat lazy loading: muat ulang di beranda, buka DevTools tab **Network**, kosongkan daftar, lalu klik *Blog*; sebuah berkas JavaScript diunduh secara dinamis, berisi kode loader dan komponen halaman Blog.

## Post individual: dengan `params`

Sebelum lazy loading, mengklik satu post hanya mengirim request data post, tanpa mengunduh kode komponen. Untuk post, langkahnya sama (bisa dicoba sendiri sebagai latihan): impor eager dikomentari, lalu:

```jsx
const PostPage = lazy(() => import('./pages/Post'));

{
  path: ':id',
  element: (
    <Suspense fallback={<p>Loading...</p>}>
      <PostPage />
    </Suspense>
  ),
  loader: (meta) => import('./pages/Post').then((module) => module.loader(meta)),
},
```

Instruktur awalnya mendapat **galat**, karena loader `Post` butuh objek **`params`** dari React Router, sedangkan pembungkus tidak meneruskannya. Solusinya: terima objek yang dikirim React Router (yang berisi kunci `params`) dan **teruskan seluruhnya**: `module.loader(meta)`. Dengan itu chunk kode `Post` diunduh dinamis saat post dibuka. Lazy loading tidak wajib di aplikasi sederhana ini, tetapi sangat berguna pada aplikasi yang kompleks.

### Output nyata

Berikut hasil nyata di build produksi demo `s02` (lihat sub-bab berikut untuk cara membangunnya). Daftar berkas JavaScript yang sudah diunduh browser (dari *Resource Timing*):

```text
Setelah membuka /bab17/s02/ (beranda):
  index-BCvgeXbb.js, App-D4oCD3F9.js, Root-BT8mydc7.js, rr-DYEcKikQ.js, index-CfdSIQIb.js

Setelah klik "Blog" (/bab17/s02/posts):
  ... + Blog-C_1LLvw1.js

Setelah klik "Post contoh nomor 3" (/bab17/s02/posts/3):
  ... + Post-BL46kVgd.js
```

Kode `Blog` baru diunduh saat Blog dibuka, dan `Post` saat sebuah post dibuka. Sebagai pembanding, tahap `s01` (tanpa lazy loading) membuka `/bab17/s01/posts` tanpa mengunduh chunk `Blog`/`Post` terpisah: kodenya sudah ada di bundel awal.

Halaman Blog (data dari API tiruan):

![Daftar post, dimuat lazy](../../assets/img/bab17-blog-lazy.png)

Detail satu post:

![Detail post, dimuat lazy](../../assets/img/bab17-post-lazy.png)

> **Catatan jujur.** Nama berkas di atas ikut berubah tiap build (hash). Demo ini memakai **Vite**, bukan Create React App seperti di video, dan impor `react-router-dom` melalui jembatan `rr.js` (lihat Bab 15). Teks "Loading..." dari `Suspense` tidak saya potret karena API tiruan menjawab terlalu cepat untuk tertangkap. Pada kode resmi tahap akhir, `PostItem` juga menambahkan `<title>` dan `<meta>` (fitur React 19, tidak dibahas di video).

## Kode lengkap tahap akhir

```jsx
// App.jsx (s02)
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// import BlogPage, { loader as postsLoader } from './pages/Blog';
import HomePage from './pages/Home';
// import PostPage, { loader as postLoader } from './pages/Post';
import RootLayout from './pages/Root';

const BlogPage = lazy(() => import('./pages/Blog'));
const PostPage = lazy(() => import('./pages/Post'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'posts',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<p>Loading...</p>}>
                <BlogPage />
              </Suspense>
            ),
            loader: () =>
              import('./pages/Blog').then((module) => module.loader()),
          },
          {
            path: ':id',
            element: (
              <Suspense fallback={<p>Loading...</p>}>
                <PostPage />
              </Suspense>
            ),
            loader: (meta) =>
              import('./pages/Post').then((module) => module.loader(meta)),
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
```

## Ringkasan

- **Lazy loading** = memuat kode hanya saat dibutuhkan, agar muatan awal lebih ringan pada aplikasi besar.
- Loader dimuat lazy dengan `import('./pages/X').then((module) => module.loader(meta))`; teruskan `meta` agar `params` sampai.
- Komponen dimuat lazy dengan `lazy(() => import('./pages/X'))` dan dibungkus `Suspense` berisi `fallback`.
