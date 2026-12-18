# Membaca dan Dispatch dari Slice Baru

> **Sesuai video:** Section 20 · lecture 323 (Reading & Dispatching From A New Slice).

## Pengantar

Sekarang latihan dari sub-bab sebelumnya dikerjakan bersama: `App` memilih komponen yang tampil berdasarkan status login, `Header` menampilkan navigasi bersyarat, dan tombol *Login* serta *Logout* men-dispatch action dari `authSlice`.

## `App`: Auth atau UserProfile

```jsx
import { useSelector } from 'react-redux';

function App() {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Fragment>
      <Header />
      {!isAuth && <Auth />}
      {isAuth && <UserProfile />}
      <Counter />
    </Fragment>
  );
}
```

`useSelector` dipanggil dengan jalur `state.auth.isAuthenticated` (`auth` adalah kunci di peta reducer, `isAuthenticated` adalah properti slice). Jika belum login, tampil form `Auth`; jika sudah, tampil `UserProfile`.

## `Header`: navigasi bersyarat dan Logout

```jsx
const Header = () => {
  const dispatch = useDispatch();
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  const logoutHandler = () => {
    dispatch(authActions.logout());
  };

  return (
    <header className={classes.header}>
      <h1>Redux Auth</h1>
      {isAuth && (
        <nav>
          <ul>
            <li><a href='/'>My Products</a></li>
            <li><a href='/'>My Sales</a></li>
            <li><button onClick={logoutHandler}>Logout</button></li>
          </ul>
        </nav>
      )}
    </header>
  );
};
```

Karena seluruh navigasi hanya relevan bila sudah login, instruktur membungkus seluruh `<nav>` dengan `isAuth && (...)`, bukan tiap item. Tombol Logout memanggil `logoutHandler` yang men-dispatch `authActions.logout()` (action creator, jadi **dipanggil** dengan tanda kurung).

## `Auth`: Login

```jsx
const Auth = () => {
  const dispatch = useDispatch();

  const loginHandler = (event) => {
    event.preventDefault();

    dispatch(authActions.login());
  };

  return (
    // ...
    <form onSubmit={loginHandler}>
```

Instruktur sengaja tidak membaca atau memvalidasi input (itu bukan urusan Redux; dibahas di bab form). Cukup `onSubmit`, `event.preventDefault()` agar browser tidak mengirim HTTP request, lalu `dispatch(authActions.login())`.

### Output nyata

Sebelum login, form tampil dan `isAuthenticated` bernilai `false`. State kini bertingkat: kunci `counter` dan `auth`.

![Sebelum login](../../assets/img/bab14-auth-logout.png)

Setelah Login ditekan, `UserProfile` menggantikan form dan navigasi (My Products, My Sales, tombol Logout) muncul. Log action: `{"type":"authentication/login"}`, dan `isAuthenticated` menjadi `true`.

![Setelah login](../../assets/img/bab14-auth-login.png)

Menekan Logout kembali ke tampilan awal. Instruktur menutup dengan menegaskan: Anda hanya punya satu store Redux, tetapi hampir pasti punya banyak slice untuk data yang tidak berkaitan.

> Demo: `/?demo=bab14&step=s11` (tahap resmi *reading and dispatching*) dan `s12` (selesai; juga dipakai screenshot). Tahap `s10` hanya menambahkan slice dan peta reducer.

## Ringkasan

- Baca status dari slice lain dengan `state.<kunci>.<properti>`; dispatch dengan `authActions.login()` / `authActions.logout()`.
- Render bersyarat memakai nilai dari store, sama seperti dengan state lokal.
- Satu store, banyak slice untuk perhatian yang berbeda.
