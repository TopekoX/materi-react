# Menambahkan Logout

> **Sesuai video:** Section 23 · lecture 394 (Adding User Logout).

## Pengantar

Setelah token bisa disimpan dan dipakai, tampilan sebaiknya mengikuti status login (itu sub-bab berikut). Untuk itu dibutuhkan cara **menghapus token** tanpa lewat DevTools: sebuah tombol **Logout**.

## Route `logout` yang hanya berisi action

Instruktur memilih pendekatan yang "merangkul" routing (alternatifnya `onClick` yang menghapus dari `localStorage`). Berkas baru `pages/Logout.js` **tidak berisi komponen**, karena tidak ada halaman logout; ia hanya mengekspor sebuah **action**:

```jsx
import { redirect } from 'react-router-dom';

export function action() {
  localStorage.removeItem('token');
  return redirect('/');
}
```

Action menghapus token lewat `removeItem` lalu mengalihkan pengguna ke halaman awal. Route yang hanya punya action (tanpa komponen) sudah dikenal dari bab routing. Didaftarkan di `App.js`:

```jsx
import { action as logoutAction } from './pages/Logout';

{ path: 'logout', action: logoutAction },
```

## Tombol Logout di navigasi

Di `MainNavigation.js` ditambahkan item daftar berisi tombol, dibungkus `Form` dari React Router yang menargetkan route tadi:

```jsx
import { Form } from 'react-router-dom';

<li>
  <Form action="/logout" method="post">
    <button>Logout</button>
  </Form>
</li>
```

`action="/logout"` mengarahkan pengiriman ke action route `logout`; method `post` tidak berpengaruh di sini. Setelah ditekan, pengguna dialihkan dan token hilang dari `localStorage`.

### Output nyata

Di demo `s07` setelah menekan *Logout*: halaman menjadi `/bab16/s07`, `localStorage.token` bernilai `null`, dan navigasi menampilkan `Home, Events, Newsletter, Authentication`.

> Demo: `/bab16/s06/events` (tahap resmi *logout*, tombol Logout selalu tampil) dan `/bab16/s07/...`.

## Ringkasan

- Logout = route tanpa komponen dengan action yang menghapus token lalu `redirect('/')`.
- Dipicu lewat `<Form action="/logout" method="post">`.
