# Logout Otomatis dan Kedaluwarsa Token

> **Sesuai video:** Section 23 · lecture 398 (Adding Automatic Logout) dan 399 (Managing the Token Expiration). Lecture 400 (*Module Resources*) berupa artikel tanpa transkrip.

## Pengantar

Sejauh ini pengguna tetap login selamanya setelah mendapat token. Tidak realistis: token buatan backend **kedaluwarsa setelah satu jam** (bisa dikonfigurasi, tetapi demi keamanan relatif singkat). Setelah itu token tidak valid, jadi pengguna juga harus **di-logout** dan token dihapus dari `localStorage`, dengan UI menyesuaikan.

## Pemasangan timer di layout root

Banyak cara; pilihan instruktur: `useEffect` di `Root.js`. Layout root adalah komponen pertama yang pasti dimuat untuk semua route (cara ini tidak cocok jika ada beberapa layout root bersaudara).

```jsx
import { useEffect } from 'react';
import { Outlet, useLoaderData, useSubmit } from 'react-router-dom';

function RootLayout() {
  const token = useLoaderData();
  const submit = useSubmit();

  useEffect(() => {
    if (!token) {
      return;
    }

    setTimeout(() => {
      submit(null, { action: '/logout', method: 'post' });
    }, 1 * 60 * 60 * 1000);
  }, [token, submit]);
  // ...
}
```

Penjelasan:

- `useLoaderData()` cukup (tidak perlu `useRouteLoaderData`), karena komponen ini adalah komponen untuk route root yang punya `tokenLoader`.
- Efek bergantung pada `token`. Bila tidak ada token, tidak ada yang dilakukan.
- Bila ada, dipasang timer satu jam (`1 * 60 * 60 * 1000` milidetik, karena `setTimeout` memakai milidetik) yang memanggil `submit` dari **`useSubmit`** untuk mengirim form logout secara programatik: `submit(null, { action: '/logout', method: 'post' })`. `submit` juga menjadi dependensi efek (nilainya tidak berubah).
- Impor `useNavigation` yang tidak terpakai dibuang.

## Kelemahan: timer selalu satu jam

Jika pengguna login, pergi 10 menit, lalu memuat ulang, efek jalan lagi, token ada di `localStorage`, dan timer diatur ulang ke satu jam, padahal token sudah berumur 10 menit dan backend menolaknya dalam 50 menit. Maka perlu menyimpan **waktu kedaluwarsa** yang sebenarnya.

## Menyimpan waktu kedaluwarsa

Di action `Authentication.js`, saat token pertama kali diterima (kita pasti tahu bahwa ia berlaku satu jam):

```jsx
localStorage.setItem('token', token);
const expiration = new Date();
expiration.setHours(expiration.getHours() + 1);
localStorage.setItem('expiration', expiration.toISOString());
```

`setHours(getHours() + 1)` membuat tanggal satu jam ke depan, disimpan di kunci `expiration` dalam format standar (`toISOString()`).

Di `util/auth.js` ditambah fungsi yang menghitung sisa umur token dalam milidetik, dan `getAuthToken` diperluas:

```jsx
export function getTokenDuration() {
  const storedExpirationDate = localStorage.getItem('expiration');
  const expirationDate = new Date(storedExpirationDate);
  const now = new Date();
  const duration = expirationDate.getTime() - now.getTime();
  return duration;
}

export function getAuthToken() {
  const token = localStorage.getItem('token');

  if (!token) {
    return null;
  }

  const tokenDuration = getTokenDuration();

  if (tokenDuration < 0) {
    return 'EXPIRED';
  }

  return token;
}
```

- `getTokenDuration` = waktu kedaluwarsa dikurangi sekarang. Positif berarti token masih berlaku, negatif berarti sudah kedaluwarsa.
- `getAuthToken` mengembalikan string khusus bila kedaluwarsa. Di video string itu ditulis `expired`; di berkas resmi kursus (dan demo ini) menjadi **`'EXPIRED'`** huruf besar. Pemeriksaan "ada token atau tidak" ditaruh lebih dulu: tanpa itu fungsi akan selalu mengembalikan "kedaluwarsa" dan UI tidak diperbarui, jadi tanpa token fungsi mengembalikan `null` (di video tidak mengembalikan apa-apa; di berkas resmi `null`).

Efek di `Root.js` diperbarui memakai itu:

```jsx
useEffect(() => {
  if (!token) {
    return;
  }

  if (token === 'EXPIRED') {
    submit(null, { action: '/logout', method: 'post' });
    return;
  }

  const tokenDuration = getTokenDuration();
  console.log(tokenDuration);

  setTimeout(() => {
    submit(null, { action: '/logout', method: 'post' });
  }, tokenDuration);
}, [token, submit]);
```

- Token yang sudah kedaluwarsa langsung memicu logout, tanpa timer.
- Selain itu, timer memakai **sisa umur token** (`getTokenDuration()`), bukan satu jam penuh. `console.log` ada di kode video untuk melihat sisa waktu saat pengembangan.
- Efek berjalan saat layout root dirender (mis. muat ulang), bukan tiap navigasi, sehingga angka di konsol tidak berubah saat berpindah halaman, tetapi hitungan mundur tetap berjalan.

Terakhir, action logout ikut menghapus kunci `expiration`:

```jsx
export function action() {
  localStorage.removeItem('token');
  localStorage.removeItem('expiration');
  return redirect('/');
}
```

### Output nyata

Di demo `s09` login berhasil menyimpan dua kunci, `expiration` dan `token`, dengan sisa umur sekitar **60 menit**. Menunggu satu jam tidak praktis, jadi uji ini mengubah nilai `expiration` di `localStorage` menjadi 4 detik ke depan lalu memuat ulang:

- Sebelum lewat: navigasi menampilkan `Home, Events, Newsletter, Logout, Sign up` dan token masih ada.
- Sesudah sekitar 5 detik: navigasi menjadi `Home, Events, Newsletter, Authentication, Sign up`, `localStorage` kosong (kunci `token` dan `expiration` hilang), dan pengguna berada di halaman awal.

Artinya timer memicu aksi logout yang sebenarnya, bukan sekadar tampilan. Kasus `'EXPIRED'` (token sudah lewat saat halaman dimuat) memakai cabang kode yang berbeda dan tidak diuji terpisah.

> Demo: `/bab16/s09/auth?mode=login` (tahap resmi *finished*). Server memakai masa berlaku 1 jam seperti kursus; `TOKEN_TTL=<detik> npm run server:bab16` mempersingkat umur token di **server** saja (tanpa mengubah `expiration` di klien).

## Penutup section

Instruktur menutup: aplikasi kini bisa membuat pengguna dan login, UI mengikuti status login, token dilampirkan ke request sehingga acara bisa dihapus bila login, ada timer logout otomatis di belakang layar, logout manual, dan route tertentu dilindungi. Lecture ini adalah yang terakhir di section; tidak ada lecture "Module Summary" bertranskrip.

## Ringkasan

- Timer di `useEffect` layout root memicu `submit(null, { action: '/logout', method: 'post' })`.
- Simpan `expiration` saat login; hitung sisa umur token dengan `getTokenDuration()` agar timer akurat setelah muat ulang.
- `getAuthToken` mengembalikan `null` (tanpa token) atau `'EXPIRED'` (kedaluwarsa); logout juga menghapus `expiration`.
