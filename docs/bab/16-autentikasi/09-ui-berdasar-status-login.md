# Mengubah UI Berdasarkan Status Login

> **Sesuai video:** Section 23 · lecture 395 (Updating the UI Based on Auth Status).

## Pengantar

Kini token bisa diambil, disimpan, dan dihapus. Tampilan sebaiknya menyesuaikan: tombol **Logout** hanya untuk yang sudah login, tautan **Authentication** hanya untuk yang belum, dan **New Event**, **Edit**, serta **Delete** hanya untuk yang sudah login.

## Mengapa tidak cukup memanggil `getAuthToken` di komponen

Memanggil `getAuthToken()` di `MainNavigation` hanya mengevaluasi token **saat komponen dievaluasi ulang**; menghapus token nanti tidak akan memicu evaluasi ulang. Dibutuhkan solusi yang reaktif. React context bisa dipakai, tetapi karena sudah ada React Router, instruktur memakai **loader pada route root**, yang datanya tersedia di semua route di bawahnya. Keuntungan terbesarnya: React Router **mengevaluasi ulang loader** setiap ada navigasi atau pengiriman form (misalnya saat form logout dikirim), sehingga seluruh halaman yang memakai datanya diperbarui otomatis.

## `tokenLoader` di route root

Di `util/auth.js`:

```jsx
export function tokenLoader() {
  return getAuthToken();
}
```

Di `App.js` loader dipasang pada route root, ditambah `id` agar datanya bisa dibaca dari route lain:

```jsx
import { tokenLoader } from './util/auth';

{
  path: '/',
  element: <RootLayout />,
  errorElement: <ErrorPage />,
  id: 'root',
  loader: tokenLoader,
  children: [ ... ],
}
```

## Membaca token di komponen

Dengan `useRouteLoaderData('root')` (dari Bab 15) token didapat di mana pun:

```jsx
// MainNavigation.js
const token = useRouteLoaderData('root');

{!token && (
  <li>
    <NavLink to="/auth?mode=login" ...>Authentication</NavLink>
  </li>
)}
{token && (
  <li>
    <Form action="/logout" method="post">
      <button>Logout</button>
    </Form>
  </li>
)}
```

- Token ada → login; `undefined`/kosong → belum login.
- Tautan Authentication hanya muncul bila **tidak** ada token (`!token`), Logout hanya bila ada token.
- Pola yang sama dipakai di `EventsNavigation.js` (tautan **New Event** hanya jika ada token) dan `EventItem.js` (menu **Edit** dan **Delete** hanya jika ada token).

### Output nyata

Belum login, daftar acara tanpa tombol *New Event* dan navigasi menampilkan *Authentication*:

![UI sebelum login](../../assets/img/bab16-ui-logout.png)

Sudah login: ada *Logout* dan *New Event*:

![UI setelah login](../../assets/img/bab16-ui-login.png)

Halaman detail acara setelah login memperlihatkan *Edit* dan *Delete*:

![Detail setelah login](../../assets/img/bab16-detail-login.png)

> Demo: `/bab16/s07/events` (tahap resmi *update UI*). Pada berkas resmi tahap ini, halaman detail juga menampilkan daftar acara di bawahnya (sisa kode `defer` dari section Routing).

## Ringkasan

- Loader di route root + `id` memberi token ke seluruh aplikasi dan diperbarui otomatis setelah login/logout.
- `useRouteLoaderData('root')` di komponen untuk menampilkan atau menyembunyikan menu.
