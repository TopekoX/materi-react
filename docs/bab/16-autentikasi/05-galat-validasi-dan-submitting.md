# Galat Validasi dan Status Submitting

> **Sesuai video:** Section 23 · lecture 391 (Validating User Input & Outputting Validation Errors).

## Pengantar

Action sudah mengembalikan respons 422/401 bila ada masalah, tetapi pengguna belum melihat apa-apa. Ini sama dengan yang dipelajari di Bab 15, sehingga solusinya memakai hook yang sudah dikenal: `useActionData` dan `useNavigation`.

## Menampilkan galat di `AuthForm.js`

```jsx
import { Form, Link, useSearchParams, useActionData, useNavigation } from 'react-router-dom';

function AuthForm() {
  const data = useActionData();
  const navigation = useNavigation();

  const [searchParams] = useSearchParams();
  const isLogin = searchParams.get('mode') === 'login';
  const isSubmitting = navigation.state === 'submitting';

  return (
    <Form method="post" className={classes.form}>
      <h1>{isLogin ? 'Log in' : 'Create a new user'}</h1>
      {data && data.errors && (
        <ul>
          {Object.values(data.errors).map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}
      {data && data.message && <p>{data.message}</p>}
      ...
      <button disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Save'}
      </button>
    </Form>
  );
}
```

Penjelasan:

- `useActionData()` memberi data yang dikembalikan action, hanya bila action mengembalikan sesuatu selain redirect, yaitu saat status 422 atau 401. Data ini memuat informasi masalah autentikasinya.
- Di bawah `<h1>`: bila `data` ada **dan** memiliki objek `errors`, `Object.values(data.errors)` (fungsi bawaan JavaScript) mengulang semua pesan galat dan memetakannya ke `<li>` dengan `key` berupa pesannya.
- Bila `data.message` ada, pesan itu juga ditampilkan.
- `useNavigation().state === 'submitting'` menjadi `isSubmitting`, dipakai untuk menonaktifkan tombol dan mengubah teksnya menjadi *Submitting...* (seperti di Bab 15).
- Dengan email baru, tombol berubah menjadi *Submitting...* lalu pengguna dialihkan: proses *signup* lengkap.

### Output nyata

Password yang terlalu pendek (`12345`), dikirim dari mode signup. Pesan berasal dari backend:

![Password terlalu pendek](../../assets/img/bab16-validasi-password.png)

Membuat pengguna dengan email yang sudah ada (backend membalas 422):

![Email sudah ada](../../assets/img/bab16-email-ada.png)

> Demo: `/bab16/s04/auth?mode=signup`. Kedua pesan di atas ditampilkan dua kali sebagai paragraf terpisah: `errors.*` (daftar) dan `message` umum, persis seperti kode video.

## Ringkasan

- `useActionData` + `Object.values(data.errors)` menampilkan galat validasi dari backend tanpa membuang halaman.
- `useNavigation().state === 'submitting'` untuk status tombol.
- Proses *signup* kini lengkap; langkah berikutnya login.
