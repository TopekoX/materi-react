# Praktik Terbaik: Memperbarui State Objek secara Immutable

> **Sesuai video:** Section 4 · lecture 81 "Best Practice: Updating Object State Immutably"

## Pengantar

Sekarang tombol-tombol papan harus bekerja: saat diklik, **UI diperbarui** dengan menempatkan simbol pemain pada kotak yang diklik. Maka papan harus menjadi **state**.

## State papan

```jsx
import { useState } from 'react';

export default function GameBoard() {
  const [gameBoard, setGameBoard] = useState(initialGameBoard);

  function handleSelectSquare(rowIndex, colIndex) {
    setGameBoard((prevGameBoard) => {
      const updatedBoard = [...prevGameBoard.map((innerArray) => [...innerArray])];
      updatedBoard[rowIndex][colIndex] = 'X';
      return updatedBoard;
    });
  }
  /* ... */
}
```

**Pembahasan:**

- `initialGameBoard` hanya nilai awal state; setelahnya yang dipakai `gameBoard`.
- `handleSelectSquare` memerlukan **indeks baris** dan **indeks kolom** (untuk tahu kotak mana yang diklik) dan simbol pemain. Simbol belum dipikirkan, sehingga sementara selalu `'X'`.
- Karena papan baru bergantung pada papan lama (informasi kotak yang sudah dipilih tidak boleh hilang), pakai **bentuk fungsi** dari sub-bab sebelumnya: `prevGameBoard` diberikan React otomatis.

## Jangan mengubah state objek/array secara langsung

Kita bisa saja menulis `prevGameBoard[rowIndex][colIndex] = 'X'` lalu me-return-nya, **tetapi itu tidak direkomendasikan**. Sama seperti kamu seharusnya memakai bentuk fungsi untuk state berbasis state lama, sangat dianjurkan bahwa jika state-mu **objek atau array**, kamu **memperbaruinya secara immutable**: **buat salinan** objek/array lama dulu, lalu ubah salinannya.

Alasannya: objek dan array adalah **nilai referensi** di JavaScript (Bab 2). Bila kamu mengubah yang lama secara langsung, kamu mengubah nilai lama di memori **seketika, sebelum pembaruan state terjadwal dijalankan React**. Ini bisa menyebabkan bug dan efek samping aneh bila banyak tempat menjadwalkan pembaruan untuk state yang sama. (Lecture ini melampirkan tautan untuk mempelajari lebih jauh nilai referensi.)

## Salinan dalam (deep copy)

`const updatedBoard = [...prevGameBoard]` membuat array baru berisi elemen lama, tetapi karena elemennya array bersarang, **array dalam juga harus disalin**. Caranya: panggil `map` pada array lama, dan untuk tiap `innerArray` kembalikan array baru yang menyebarkan isinya:

```jsx
const updatedBoard = [...prevGameBoard.map((innerArray) => [...innerArray])];
```

Sekarang `updatedBoard` adalah array baru berisi array-array baru yang menyimpan data yang sama. Ubah kotak yang dimaksud, lalu `return updatedBoard`. Itulah pembaruan state secara **immutable**.

## Menghubungkan ke tombol

`onClick` perlu `rowIndex` dan `colIndex`, jadi pakai trik fungsi anonim dari Bab 3 agar kita yang mengontrol bagaimana `handleSelectSquare` dipanggil:

```jsx
<button onClick={() => handleSelectSquare(rowIndex, colIndex)}>{playerSymbol}</button>
```

Lalu tampilkan `gameBoard` (state), bukan `initialGameBoard`, dalam `map`. Kini kita bisa mengklik tombol dan menaruh beberapa `X`. Belum ada pergantian giliran dan belum ada pemenang. Tetapi pembaruan state benar, dan kamu belajar bahwa **state berupa objek atau array harus diperbarui secara immutable**.

## Output

Beberapa kotak diisi `X` (`/?demo=bab04-game&stage=board`):

![Papan dengan simbol X](../../assets/img/bab04-g-papan-x.png)

## Ringkasan

- Pakai bentuk fungsi untuk state berbasis state lama.
- Salin objek/array (salinan dalam untuk struktur bersarang) sebelum mengubahnya.
- Jangan mengubah nilai referensi lama secara langsung.
