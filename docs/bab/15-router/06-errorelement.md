# Halaman Error dengan errorElement

> **Sesuai video:** Section 22 · lecture 350 (Showing Error Pages with errorElement).

## Pengantar

Mengunjungi path yang tidak ada (misalnya `/abc`) menampilkan halaman error default buatan React Router. Pengunjung bisa salah mengetik atau mengikuti tautan keliru, jadi sebaiknya kita menyiapkan halaman error sendiri.

## Halaman error

`pages/Error.js` (instruktur menyebutnya "error page"):

```jsx
import MainNavigation from '../components/MainNavigation';

function ErrorPage() {
  return (
    <>
      <MainNavigation />
      <main>
        <h1>An error occurred!</h1>
        <p>Could not find this page!</p>
      </main>
    </>
  );
}
```

Agar `main` bergaya sama di halaman error dan layout normal, aturan gaya `main` dipindahkan ke `index.css` (berlaku untuk semua elemen `main`), lalu berkas `Root.module.css` dan kelasnya dihapus.

## Memasang `errorElement`

Properti khusus **`errorElement`** pada definisi route menentukan elemen yang dimuat bila terjadi error:

```jsx
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/products', element: <ProductsPage /> },
    ],
  },
]);
```

Mengapa di route akar, bukan di route products? Ketika URL tidak didukung, React Router **membuat error otomatis** yang naik (*bubble up*) ke definisi route akar. Karena itu `errorElement` dipasang di route `/` itu. Sekarang `/abc` atau path tak didukung lainnya menampilkan halaman error kita. (Nanti dalam section ini ada situasi lain yang bisa melempar error.)

### Output nyata

`/abc` menampilkan halaman error buatan sendiri dengan navigasi tetap tampil:

![Halaman error](../../assets/img/bab15-error.png)

> Demo: `/bab15/s06/abc` (tahap resmi *error route 404*).

## Ringkasan

- `errorElement` menentukan halaman yang tampil saat route (atau anak-anaknya) mengalami error, termasuk path yang tidak ditemukan.
- Pasang di route akar agar error dari mana pun naik ke sana.
