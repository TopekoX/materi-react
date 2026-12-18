# Berpindah Halaman dengan Link

> **Sesuai video:** Section 22 · lecture 348 (Navigating between Pages with Links).

## Pengantar

Sejauh ini kita harus mengetik URL manual untuk pindah halaman, padahal pengguna tidak tahu path apa yang didukung. Yang diharapkan adalah tautan di halaman. Tetapi memakai elemen `<a>` biasa ada masalah tersembunyi.

## Masalah elemen `<a>` biasa

Di `Home.js`:

```jsx
<p>Go to <a href='/products'>the list of products</a>.</p>
```

Tautan tampil dan berfungsi. Namun perhatikan ikon refresh di tab browser saat diklik: ia berkedip. Itu karena **browser mengirim request baru ke server**. Server menyajikan lagi satu halaman HTML SPA itu, sehingga seluruh kode JavaScript dimuat ulang dan **aplikasi React dimulai dari awal**. Itu pekerjaan berlebihan yang mengurangi performa, dan state atau Context seluruh aplikasi **hilang**. Kita kehilangan semua keunggulan SPA.

## Komponen `Link`

React Router menyediakan **`Link`** sebagai pengganti `<a>`:

```jsx
import { Link } from 'react-router-dom';

<p>Go to <Link to='/products'>the list of products</Link>.</p>
```

- Atribut `href` diganti prop **`to`**, tetap berisi path tujuan.
- Di balik layar `Link` merender elemen `<a>`, tetapi ia **mendengarkan klik**, **mencegah perilaku bawaan** browser (mengirim request), lalu mengubah URL tanpa request baru dan memberi tahu React Router agar memuat elemen yang sesuai dengan definisi route.
- Saat diklik, ikon refresh tidak berkedip dan tidak ada HTTP request baru.

Inilah cara yang benar untuk berpindah halaman dengan React Router.

### Output nyata

Home dengan tautan `Link` ke daftar produk:

![Home dengan Link](../../assets/img/bab15-link.png)

> Demo: `/bab15/s04/` (tahap resmi *adding links*).

## Ringkasan

- `<a href>` memicu request baru dan memulai ulang aplikasi; hindari untuk navigasi internal.
- `<Link to="/path">` mengubah URL dan halaman tanpa request, dan state aplikasi tetap terjaga.
