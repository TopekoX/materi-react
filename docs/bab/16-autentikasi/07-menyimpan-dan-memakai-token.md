# Menyimpan dan Melampirkan Token

> **Sesuai video:** Section 23 · lecture 393 (Attaching Auth Tokens to Outgoing Requests).

## Pengantar

Backend, pada route `signup` dan `login`, membuat token dan mengirimkannya di properti **`token`** pada respons. Di frontend, token itu harus **diambil dan disimpan**, lalu **dilampirkan** pada request ke sumber daya terlindungi.

## Menyimpan token di `localStorage`

Di action `Authentication.js`, sebelum `redirect`:

```jsx
const resData = await response.json();
const token = resData.token;

localStorage.setItem('token', token);
```

Pilihan tempat penyimpanan ada beberapa: di memori, di cookie, atau (cara paling sederhana yang dipilih instruktur) di **`localStorage`**, API browser. Ingat bahwa kode action berjalan di browser, jadi API ini bisa dipakai. Kuncinya `'token'`.

Di DevTools (tab *Application* → *Local Storage*) token yang tersimpan dapat dilihat dan dihapus manual.

## Fungsi pembantu `getAuthToken`

Folder baru `util` (sejajar `components`) berisi `auth.js`:

```jsx
export function getAuthToken() {
  const token = localStorage.getItem('token');
  return token;
}
```

Fungsi sependek ini tampak berlebihan, tetapi nanti akan diperluas (pemeriksaan kedaluwarsa).

## Melampirkan token ke request

Backend menunggu header khusus **`Authorization`** dengan format `Bearer <token>` (kata `Bearer`, satu spasi, lalu token). Di action penghapusan `EventDetail.js`:

```jsx
import { getAuthToken } from '../util/auth';

export async function action({ params, request }) {
  const eventId = params.eventId;

  const token = getAuthToken();
  const response = await fetch('http://localhost:8080/events/' + eventId, {
    method: request.method,
    headers: {
      Authorization: 'Bearer ' + token,
    },
  });
  // ...
}
```

Hal yang sama dilakukan pada action di `EventForm.js` (dipakai bersama untuk tambah dan ubah acara): `headers` yang sudah berisi `Content-Type` ditambah `Authorization: 'Bearer ' + token`, dengan `getAuthToken` diimpor. Dengan demikian token dilampirkan ke semua route yang dilindungi backend: **membuat**, **mengubah**, dan **menghapus** acara. Setelah login, ketiganya berhasil tanpa galat.

### Output nyata

Hasil nyata di demo `s05`: setelah login lewat form (email dan password uji), pengguna dialihkan ke `/bab16/s05`, dan `localStorage` hanya berisi satu kunci, `token`, dengan nilai berupa JWT (diawali `eyJhbGciOiJIUzI1NiIsInR5cCI6...`). Kunci `expiration` belum ada di tahap ini; itu baru ditambahkan di sub-bab *Logout Otomatis*.

> Demo: `/bab16/s05/auth?mode=login` (tahap resmi *storing using token*).

## Ringkasan

- Token disimpan di `localStorage` dengan `localStorage.setItem('token', token)`.
- Helper `getAuthToken()` di `util/auth.js` membacanya.
- Header `Authorization: 'Bearer ' + token` dilampirkan pada request tambah/ubah/hapus acara.
