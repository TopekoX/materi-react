# Berpindah Halaman dengan `Link`

> **Sesuai video:** Section 26 · lecture 432 (*Navigating Between Pages*).

## Pengantar

Mengetik URL manual bukan cara orang bernavigasi. Perlu tautan ke `/about`. Tetapi memilih elemen yang salah membuat aplikasi **keluar dari mode single-page**.

## Pakai `<a>`: halaman dimuat ulang

```jsx
<p><a href="/about">About Us</a></p>
```

Berfungsi, tetapi tiap klik **mengunduh halaman baru** dari server (ikon refresh di browser sebentar berubah jadi tanda silang). Aplikasi tidak lagi single-page.

Next.js ingin mendapatkan keduanya: kunjungan pertama (mis. mengetik URL) dirender di server sehingga halaman sudah jadi; setelah itu navigasi lewat tautan tetap di dalam single-page application dan UI diperbarui dengan JavaScript sisi klien (konten halaman berikutnya tetap dirender di server lalu dikirim ke klien).

## Pakai `Link` dari `next/link`

```jsx
import Link from 'next/link';

<p><Link href="/about">About Us</Link></p>
```

`Link` dipakai untuk tautan **internal** (ke halaman lain di situs yang sama). Ia menerima `href`, juga prop lain seperti `className`. Ikon refresh tidak lagi berubah: tidak ada halaman baru yang dimuat.

## Output nyata

Diuji di browser: sebuah penanda ditaruh di `window`, lalu tautan diklik.

```text
Klik <Link href="/about"> : /about marker=masih-sama        (JS tetap hidup: tanpa reload)
Klik <a href="/blog"> biasa: /blog  marker=undefined         (halaman dimuat ulang)
```

## Ringkasan

- `<a>` ke halaman internal = reload penuh; keluar dari SPA.
- `Link` (`next/link`) = navigasi sisi klien, halaman tetap dirender di server.
