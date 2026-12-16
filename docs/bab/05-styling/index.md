# Styling Komponen React

> **Sesuai video:** Section 6 · lecture 106–125

## Pengantar

Aplikasi yang berfungsi belum cukup, tampilannya juga perlu diatur. Bab ini mengikuti Section 6 kursus dan memakai satu contoh, **form login**, untuk membandingkan vanilla CSS, inline style, CSS Modules, Styled Components, dan Tailwind CSS, termasuk gaya yang berubah saat input tidak valid.

Demo ada di `source/`, jalankan dengan `cd source && npm install && npm run dev`:

| Demo | Teknik |
|---|---|
| `/?demo=bab05-css` | Vanilla CSS (`&step=scope`, `&step=and`) |
| `/?demo=bab05-inline` | Inline style |
| `/?demo=bab05-module` | CSS Modules |
| `/?demo=bab05-styled` | Styled Components (`&step=intro`, `flexible`, `builtin`, `dynamic`) |
| `/?demo=bab05-tailwind` | Tailwind CSS |

```mermaid
flowchart LR
    A[Vanilla CSS] -->|tidak ter-scope| B[Inline style]
    B -->|banyak duplikasi| C[Class bersyarat]
    C -->|butuh scoping| D[CSS Modules]
    D --> E[Styled Components]
    E --> F[Tailwind CSS]
```

## Sub-bab

- [Pengantar Section & Proyek Awal](01-pengantar-proyek-awal.md)
- [Memecah CSS ke Beberapa File](02-memecah-css-ke-beberapa-file.md)
- [CSS Vanilla: Kelebihan dan Kekurangan](03-css-vanilla-kelebihan-dan-kekurangan.md)
- [CSS Vanilla Tidak Ter-scope ke Komponen](04-css-vanilla-tidak-ter-scope-ke-komponen.md)
- [Inline Style](05-inline-style.md)
- [Style Inline Dinamis & Bersyarat](06-style-inline-dinamis-bersyarat.md)
- [Class CSS Dinamis dan Bersyarat](07-class-css-dinamis-dan-bersyarat.md)
- [CSS Modules: CSS yang Ter-scope](08-css-modules-css-yang-ter-scope.md)
- [Mengenal Styled Components](09-mengenal-styled-components.md)
- [Komponen Fleksibel dengan Styled Components](10-komponen-fleksibel-dengan-styled-components.md)
- [Styling Dinamis & Bersyarat dengan Styled Components](11-style-dinamis-dengan-styled-components.md)
- [Styled Components: Pseudo Selector, Nested Rules & Media Query](12-pseudo-selector-nested-media-query.md)
- [Membuat Komponen Reusable & Kombinasi Komponen](13-komponen-reusable-dan-kombinasi.md)
- [Mengenal Tailwind CSS](14-mengenal-tailwind-css.md)
- [Menambahkan & Memakai Tailwind di Proyek React](15-menambahkan-dan-memakai-tailwind.md)
- [Tailwind: Media Query & Pseudo Selector](16-media-query-dan-pseudo-selector-tailwind.md)
- [Styling Dinamis & Bersyarat dengan Tailwind](17-style-dinamis-dengan-tailwind.md)
- [Memigrasikan Aplikasi ke Tailwind](18-migrasi-aplikasi-ke-tailwind.md)
- [Tailwind CSS: Kelebihan dan Kekurangan](19-tailwind-kelebihan-dan-kekurangan.md)
- [Kode Lengkap](20-kode-lengkap.md)
