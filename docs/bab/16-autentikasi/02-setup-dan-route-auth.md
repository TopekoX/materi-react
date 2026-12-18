# Setup Proyek dan Route /auth

> **Sesuai video:** Section 23 · lecture 388 (Project Setup & Route Setup).

## Pengantar

Proyek section ini hampir sama dengan hasil akhir section Routing, hanya backend-nya ditambah fitur autentikasi, dan ada komponen **`AuthForm`** (beserta gaya CSS) serta halaman **`Authentication`** baru. Instruktur menyarankan menyelesaikan section Routing lebih dulu agar kode proyek dipahami (di buku ini: Bab 15).

## Menjalankan proyek

Instruktur: di folder backend jalankan `npm install` lalu `npm start`; di terminal terpisah, di folder frontend, `npm install` lalu `npm start`. Backend harus tetap berjalan agar bisa diajak berkomunikasi. (Di buku: `npm run server:bab16` dan `npm run dev`, lihat sub-bab sebelumnya.)

## Menambah route `/auth`

Belum ada konfigurasi route yang menuju halaman autentikasi. Instruktur mengajak pembaca mencobanya sendiri dulu, lalu mengerjakannya bersama di `App.js`:

```jsx
import AuthenticationPage from './pages/Authentication';

{
  path: 'auth',
  element: <AuthenticationPage />,
},
```

Penjelasan:

- Route ini tetap bagian dari **layout root** (agar navigasi di atas tetap tampil), sehingga menjadi **saudara** route Home dan tumpukan route events. Posisinya (misalnya sebelum `newsletter`) tidak penting.
- Path `'auth'` relatif (boleh juga `'/auth'`, tidak bentrok dengan induknya).
- Halaman ini bisa dibuka di `/auth`.

Lalu di `MainNavigation.js`, item daftar `Newsletter` disalin dan dibuat `NavLink` ke `/auth` dengan teks **Authentication** (dengan fungsi `className` untuk status aktif yang sama):

```jsx
<li>
  <NavLink
    to="/auth"
    className={({ isActive }) => (isActive ? classes.active : undefined)}
  >
    Authentication
  </NavLink>
</li>
```

Hasilnya form autentikasi dapat dicapai lewat navigasi. Belum ada logika autentikasi; form hanya berpindah antara mode login dan "create new user" dengan `useState`, yang akan diganti di sub-bab berikut.

> Demo: `/bab16/s02/auth` (tahap resmi *project setup*). Pada berkas resmi tahap ini komponen `AuthForm` masih memakai `useState`, belum query parameter.

## Ringkasan

- Route `auth` ditambahkan sebagai saudara route lain di dalam layout root, plus tautan "Authentication" di navigasi utama.
- Hasilnya baru berupa halaman form; logika autentikasi ditambahkan di sub-bab berikutnya.
