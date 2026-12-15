# Bekerja dengan Fragment

> **Sesuai video:** Section 4 · lecture 62 "Working with Fragments"

## Pengantar

Ada satu hal penting lain tentang menulis JSX. Di `App.jsx`, kita mengembalikan sebuah `div` yang berisi `header` dan `main`. Apakah `div` itu perlu? Kalau tidak ada aturan CSS yang membutuhkannya, bukankah sebaiknya dihapus? Mari lihat apa yang terjadi.

## Error: JSX harus punya satu elemen induk

Jika `div` dihapus, muncul error: *JSX expressions must have one parent element*. Kita mengembalikan **dua elemen bersaudara**, bukan satu elemen yang membungkus dua anak.

Mudah dipahami dengan membandingkannya dengan fungsi biasa: di JavaScript, kamu **tidak bisa mengembalikan dua nilai** dengan membungkusnya dalam tanda kurung dan memisahkannya per baris. JSX hanyalah gula sintaks untuk `React.createElement` (sub-bab sebelumnya), sehingga dua potongan JSX bersaudara berarti **dua nilai**, dan itu tidak boleh. Karena itu diperlukan satu elemen pembungkus agar secara teknis hanya satu nilai yang dikembalikan, dan di dalamnya tersimpan nilai-nilai lain (bayangkan seperti objek atau array pembungkus).

Konsekuensinya: ada `div` tambahan di struktur DOM. Kalau kamu periksa dengan developer tools, `div` itu terlihat. Itu bukan masalah besar, tetapi elemen tambahan yang tidak perlu di DOM sebaiknya dihindari.

## Solusi: komponen `Fragment`

React menyediakan komponen khusus **`Fragment`**, pembungkus yang dipakai bila butuh satu komponen akar untuk elemen bersaudara **tanpa merender elemen sungguhan** ke layar.

```jsx
import { Fragment } from 'react';

function App() {
  return (
    <Fragment>
      <Header />
      <main>
        <h2>Time to get started!</h2>
      </main>
    </Fragment>
  );
}
```

Tidak ada error, dan tidak ada `div` ekstra di DOM. (`div#root` yang tersisa berasal dari `index.html`.)

### Bentuk singkat

Proyek React modern (seperti yang disediakan instruktur) mendukung sintaks yang lebih pendek: **tag kosong**.

```jsx
function App() {
  return (
    <>
      <Header />
      <main>
        <h2>Time to get started!</h2>
      </main>
    </>
  );
}
```

Tag kosong `<>...</>` adalah alternatif untuk `Fragment` yang dikenali React, tanpa perlu `import`. Tetap penting mengenal `Fragment` untuk proyek lama yang belum mendukung sintaks singkat.

**Output (DOM hasil render, `/?demo=bab04-steps&step=fragment`)**: `h2` dan `p` bersaudara tanpa pembungkus tambahan:

![DOM hasil render dengan Fragment](../../assets/img/bab04-s-fragment.png)

## Ringkasan

- Komponen harus mengembalikan satu nilai, jadi elemen bersaudara butuh satu pembungkus.
- `Fragment` (atau `<>...</>`) membungkus tanpa menambah elemen ke DOM.
