# Memindahkan Data ke File Terpisah

> **Sesuai video:** Section 4 · lecture 89 "Outsourcing Data Into A Separate File"

## Pengantar

Kini saatnya memeriksa **apakah ada pemain yang menang**. Ada banyak cara; salah satunya memeriksa **semua kombinasi kemenangan yang mungkin** dan melihat apakah salah satunya terpenuhi, di setiap giliran. Untuk kesederhanaan, kita cek di tiap giliran, walau secara teknis dua-tiga giliran pertama belum bisa ada pemenang.

## Di mana memeriksanya?

Tempat yang baik adalah komponen **`App`**, karena nanti kita ingin menampilkan **layar game over** di atas papan, jadi informasi "permainan selesai" dibutuhkan di sini.

## Kombinasi kemenangan

Semua kombinasi kemenangan didefinisikan sebagai konstanta di luar fungsi komponen: array berisi array, di mana tiap array dalam adalah satu kombinasi, dan tiap kombinasi terdiri dari tiga kotak yang dipilih. Satu kombinasi contoh:

```js
// winning-combinations.js
export const WINNING_COMBINATIONS = [
  [
    { row: 0, column: 0 },
    { row: 0, column: 1 },
    { row: 0, column: 2 },
  ],
  /* ... kombinasi lain: baris, kolom, dua diagonal ... */
];
```

`{ row: 0, column: 0 }` berarti kotak di perpotongan baris pertama dan kolom pertama (indeks mulai 0), lalu `{ row: 0, column: 1 }` kotak kedua pada baris itu, dan seterusnya.

Ada sejumlah kombinasi (3 baris, 3 kolom, 2 diagonal = 8), sehingga instruktur melampirkan berkas `winning-combinations.js` berisi array lengkapnya. Kamu cukup mengunduhnya atau menyalin isinya, lalu di `App.jsx`:

```jsx
import { WINNING_COMBINATIONS } from './winning-combinations.js';
```

> Di proyek ini (`source/src/demos/bab04/winning-combinations.js`) berkas itu ditulis sendiri dengan struktur yang sama, yaitu 8 kombinasi.

## Ringkasan

- Data konstan yang besar lebih baik di berkas terpisah.
- Cek kemenangan dengan membandingkan kombinasi yang mungkin pada setiap giliran.
