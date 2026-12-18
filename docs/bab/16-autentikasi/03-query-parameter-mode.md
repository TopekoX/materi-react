# Query Parameter untuk Mode Login/Signup

> **Sesuai video:** Section 23 · lecture 389 (Working with Query Parameters).

## Pengantar

Tombol di `AuthForm` berpindah antara mode *login* dan *create a new user*. Perbedaannya akan penting nanti: di mode login form mengirim request login, di mode pengguna baru mengirim request pembuatan pengguna. Saat ini perpindahan itu memakai `useState` (`isLogin` yang di-toggle). Itu sah, tetapi instruktur menunjukkan alternatif: **query parameter** (disebut juga *search parameter*), yaitu parameter yang ditambahkan di URL setelah tanda tanya, misalnya `?mode=login` atau `?mode=signup`. Path-nya tetap `/auth`, tetapi parameter menentukan tampilan.

Keuntungannya (bukan berarti selalu lebih baik): kita bisa **menautkan langsung** ke halaman dalam mode tertentu, misalnya langsung ke signup.

## Mengganti state dengan query parameter

Di `AuthForm.js`, fungsi *switch handler* dan `useState` dibuang (juga impor `useState`), dan tombol toggle diganti **`Link`**:

```jsx
import { Form, Link, useSearchParams } from 'react-router-dom';

function AuthForm() {
  const [searchParams] = useSearchParams();
  const isLogin = searchParams.get('mode') === 'login';

  return (
    <>
      <Form method="post" className={classes.form}>
        <h1>{isLogin ? 'Log in' : 'Create a new user'}</h1>
        ...
        <div className={classes.actions}>
          <Link to={`?mode=${isLogin ? 'signup' : 'login'}`}>
            {isLogin ? 'Create new user' : 'Login'}
          </Link>
          <button>Save</button>
        </div>
      </Form>
    </>
  );
}
```

Penjelasan:

- `Link` memakai prop `to` berupa path **relatif** yang hanya berisi query (`?mode=...`), sehingga tetap di halaman aktif dan tidak perlu menulis `/auth`.
- **`useSearchParams`** mengembalikan **array** berisi dua elemen: objek untuk membaca query parameter yang sedang aktif, dan fungsi untuk memperbaruinya. Yang dipakai hanya elemen pertama, karena pembaruan dilakukan oleh `Link`.
- `searchParams.get('mode')` mengambil nilai parameter `mode`. Mode login jika nilainya `login`; **nilai lain** (termasuk tidak ada) dianggap mode signup. Variabel dinamai `isLogin` agar kode lain yang dulu memakai state bernama sama tetap berfungsi.
- `Link` menyisipkan mode **kebalikan** dengan template literal: bila sedang login, ke `signup`, dan sebaliknya.

Bagian terakhir pelajaran: tautan di navigasi utama bisa diarahkan ke `/auth?mode=login` agar form tampil dalam mode login secara bawaan.

### Output nyata

Mode login (`/auth?mode=login`):

![Form dalam mode login](../../assets/img/bab16-auth-login.png)

Setelah menekan *Create new user*, URL menjadi `?mode=signup`:

![Form dalam mode signup](../../assets/img/bab16-auth-signup.png)

> Demo: `/bab16/s03/auth?mode=login` (tahap resmi *query parameters*). Catatan jujur: tanpa parameter `mode`, form tampil dalam mode **signup** (nilai selain `login` dianggap signup), seperti yang dijelaskan video.

## Ringkasan

- Query parameter memungkinkan satu route punya beberapa tampilan yang dapat ditautkan langsung.
- `useSearchParams()` → `[searchParams, setSearchParams]`; baca nilai dengan `searchParams.get('mode')`.
- `Link to="?mode=..."` mengganti query tanpa meninggalkan halaman.
