# Action Pembuatan Pengguna

> **Sesuai video:** Section 23 · lecture 390 (Implementing the Auth Action).

## Pengantar

Saatnya autentikasi sungguhan, dimulai dari **membuat pengguna**. Backend dummy punya route `signup` yang memvalidasi email dan password (password minimal 6 karakter), membalas dengan galat bila tidak valid, dan bila valid menyimpan pengguna (di berkas `events.json` pada kursus; di buku ini di memori), membuat token, lalu mengirimnya ke frontend. Request-nya berupa **POST** ke route `signup`.

`AuthForm` sudah memakai komponen `Form` dari React Router (data fetching/submission dari Bab 15), jadi yang dibutuhkan adalah **action** pada route `auth`.

## Action di `Authentication.js`

```jsx
import { json, redirect } from 'react-router-dom';

export async function action({ request }) {
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get('mode') || 'login';

  if (mode !== 'login' && mode !== 'signup') {
    throw json({ message: 'Unsupported mode.' }, { status: 422 });
  }

  const data = await request.formData();
  const authData = {
    email: data.get('email'),
    password: data.get('password'),
  };

  const response = await fetch('http://localhost:8080/' + mode, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(authData),
  });

  if (response.status === 422 || response.status === 401) {
    return response;
  }

  if (!response.ok) {
    throw json({ message: 'Could not authenticate user.' }, { status: 500 });
  }

  // (token disimpan di sub-bab selanjutnya)

  return redirect('/');
}
```

Penjelasan, langkah demi langkah:

1. `request.formData()` memberi data form; `data.get('email')` dan `data.get('password')` membentuk objek `authData`.
2. Request yang dikirim bergantung pada **mode**. Di dalam action `useSearchParams` tidak bisa dipakai (bukan komponen), jadi dipakai konstruktor **`URL`** bawaan browser: `new URL(request.url).searchParams.get('mode')`. Nilai bawaan jika tidak ada: `login` (pilihan instruktur; boleh `signup`).
3. Karena backend mendukung route `/signup` dan `/login`, nilai mode langsung ditempel pada URL (`'http://localhost:8080/' + mode`).
4. Pengguna bisa mengetik mode yang tidak didukung (misalnya `abc`). Maka mode dicek, dan bila bukan `login`/`signup`, dilempar `json({ message: 'Unsupported mode.' }, { status: 422 })` (alternatifnya menganggapnya signup; terserah).
5. Request dikonfigurasi: `method: 'POST'`, header `Content-Type: application/json`, dan `body: JSON.stringify(authData)`. Instruktur sempat salah mengetik `header` (harus **`headers`**), sehingga data tidak terbaca di backend sampai diperbaiki.
6. Respons diperiksa: status **422** (galat validasi) atau **401** (mis. login dengan kredensial tidak valid) **dikembalikan** agar `AuthForm` bisa menampilkan pesannya (data respons diekstrak otomatis oleh React Router). Galat lain **dilempar** sebagai `json(...)` berstatus 500 agar `errorElement` terdekat tampil.
7. Jika semua lolos, pengguna berhasil dibuat; token akan dikelola nanti, jadi untuk sekarang pengguna di-**redirect** ke halaman awal dengan `redirect('/')`.

Terakhir (mudah terlupa): action harus **didaftarkan** pada route di `App.js`:

```jsx
import AuthenticationPage, { action as authAction } from './pages/Authentication';

{ path: 'auth', element: <AuthenticationPage />, action: authAction },
```

Dengan itu, mode *create a new user* bisa dipakai: isi email (mis. `test@test.com`) dan password lebih dari enam karakter, lalu *Save*; pengguna dialihkan karena sukses. Mengulang dengan email yang sama membuat backend mengirim galat autentikasi (422, email sudah ada), tetapi UI belum menampilkan apa-apa; itu topik sub-bab berikut.

> Demo: `/bab16/s04/auth?mode=signup` (tahap resmi *signup*). Di tahap ini token belum disimpan.

## Ringkasan

- Action pada route `auth` membaca form, memilih endpoint (`login`/`signup`) dari query parameter `mode` lewat `new URL(request.url).searchParams`.
- 422/401 dikembalikan (untuk ditampilkan), galat lain dilempar, sukses → `redirect('/')`.
- Jangan lupa mendaftarkan action pada route, dan menulis `headers` (bukan `header`).
