# Styling Komponen React

Aplikasi yang berfungsi saja belum cukup, tampilannya juga harus enak dilihat. Bab ini membandingkan beberapa cara memberi gaya pada komponen React (CSS biasa, inline style, CSS Modules, dan Tailwind) beserta kelebihan, kekurangan, dan hasil nyatanya.


Bab ini membahas berbagai cara memberi gaya pada komponen React. Kita memakai satu contoh yang sama: **form login** dengan validasi sederhana (email harus mengandung `@`, password minimal 6 karakter). Saat tombol *Sign In* ditekan dan input tidak valid, label dan input harus berubah warna menjadi merah.

Semua contoh berjalan. Kodenya ada di folder `source/src/demos/` dan dibuka dengan `cd source && npm install && npm run dev`:

| Demo | Teknik | URL |
|---|---|---|
| `bab05-scope` | CSS biasa tidak ter-scope | `/?demo=bab05-scope` |
| `bab05-css` | CSS biasa + class dinamis | `/?demo=bab05-css` |
| `bab05-inline` | Inline style | `/?demo=bab05-inline` |
| `bab05-module` | CSS Modules | `/?demo=bab05-module` |
| `bab05-tailwind` | Tailwind CSS | `/?demo=bab05-tailwind` |

## Sub-bab

- [Memecah CSS ke Beberapa File](01-memecah-css-ke-beberapa-file.md)
- [CSS Vanilla: Kelebihan dan Kekurangan](02-css-vanilla-kelebihan-dan-kekurangan.md)
- [CSS Vanilla Tidak Ter-scope ke Komponen](03-css-vanilla-tidak-ter-scope-ke-komponen.md)
- [Inline Style](04-inline-style.md)
- [Style Inline Dinamis & Bersyarat](05-style-inline-dinamis-bersyarat.md)
- [Class CSS Dinamis dan Bersyarat](06-class-css-dinamis-dan-bersyarat.md)
- [CSS Modules: CSS yang Ter-scope](07-css-modules-css-yang-ter-scope.md)
- [Tailwind CSS](08-tailwind-css.md)
- [Perbandingan Teknik](09-perbandingan-teknik.md)
- [Kode Lengkap](10-kode-lengkap.md)
