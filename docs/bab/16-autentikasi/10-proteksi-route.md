# Proteksi Route

> **Sesuai video:** Section 23 · lecture 397 (Adding Route Protection). Lecture 396 (*Important: loader()s must return null or any other value*) berupa artikel tanpa transkrip.

## Pengantar

UI sudah menyembunyikan tombol bila belum login, tetapi pengguna masih bisa mengetik `/events/new` langsung dan membuka form-nya. Mengirimnya memang gagal (tidak ada token), tetapi lebih baik **formnya sama sekali tidak bisa dicapai** tanpa login. Itu **proteksi route**.

## `checkAuthLoader`

Sebuah loader yang memeriksa token dan mengalihkan bila tidak ada, ditambahkan di `util/auth.js`:

```jsx
import { redirect } from 'react-router-dom';

export function checkAuthLoader() {
  const token = getAuthToken();

  if (!token) {
    return redirect('/auth');
  }
}
```

Bila tidak ada token, `redirect('/auth')` menghasilkan respons pengalihan ke halaman login (alternatifnya melempar galat agar halaman error tampil). Pada kasus ada token, fungsi tidak mengembalikan apa-apa (`undefined`). Judul artikel lecture 396 mengingatkan bahwa loader **harus mengembalikan `null` atau nilai lain** dan tidak boleh `undefined`; artikel itu tidak punya transkrip, jadi uraian ini berasal dari pengetahuan umum, dan di React Router 6.x versi demo ini `undefined` tidak menimbulkan galat (video juga tidak mengembalikan apa-apa).

## Memasangnya pada route yang butuh perlindungan

Di `App.js`, loader dipasang pada route **edit** dan route **new event**:

```jsx
import { checkAuthLoader, tokenLoader } from './util/auth';

{
  path: 'edit',
  element: <EditEventPage />,
  action: manipulateEventAction,
  loader: checkAuthLoader,
},
...
{
  path: 'new',
  element: <NewEventPage />,
  action: manipulateEventAction,
  loader: checkAuthLoader,
},
```

Kini membuka `/events/new` tanpa login langsung mengalihkan ke `/auth`; bila sudah login, rute dapat dicapai, termasuk dengan mengetik alamatnya.

### Output nyata

Tanpa login, membuka `/bab16/s08/events/new` berakhir di `/bab16/s08/auth`:

![Dialihkan ke /auth](../../assets/img/bab16-redirect-auth.png)

Perhatikan bahwa form tampil dalam mode **signup**: URL pengalihan `/auth` tidak membawa `?mode=...`, dan nilai selain `login` dianggap signup (sub-bab *Query Parameter*).

> Demo: `/bab16/s08/events/new` (tahap resmi *route protection*).

## Ringkasan

- Loader yang memeriksa token dan me-`redirect` melindungi route dari akses langsung via URL.
- Pasang `checkAuthLoader` pada setiap route yang tidak boleh dibuka tanpa login.
