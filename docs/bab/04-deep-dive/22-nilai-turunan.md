# Lebih Baik Pakai Nilai Turunan & Hindari State yang Tidak Perlu

> **Sesuai video:** Section 4 · lecture 84 "Prefer Computed Values & Avoid Unnecessary State Management"

## Pengantar

Kita susun state `gameTurns` di `App`. Pembaruannya bergantung pada nilai lama, jadi memakai bentuk fungsi dan salinan immutable.

## `handleSelectSquare` di `App`

```jsx
const [gameTurns, setGameTurns] = useState([]);

function handleSelectSquare(rowIndex, colIndex) {
  setGameTurns((prevTurns) => {
    let currentPlayer = 'X';

    if (prevTurns.length > 0 && prevTurns[0].player === 'X') {
      currentPlayer = 'O';
    }

    const updatedTurns = [
      { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
      ...prevTurns,
    ];

    return updatedTurns;
  });
}
```

**Pembahasan:**

- `updatedTurns` adalah **salinan baru** (immutable): kita menyebarkan `prevTurns` ke array baru, dan menambah giliran baru **di depan**, sehingga elemen pertama selalu giliran terakhir.
- Bentuk satu giliran: objek berisi `square` (objek bersarang dengan `row` dan `col`) dan `player` (simbol pemain). Maka `handleSelectSquare` menerima `rowIndex` dan `colIndex`.
- **Jangan memakai `activePlayer` di sini**, walau tampak mudah. Memakainya berarti kita menggabungkan **dua state berbeda** di dalam pembaruan bentuk fungsi yang tujuannya menjamin kita bekerja dengan state terbaru, dan kita tidak punya jaminan itu untuk `activePlayer` (state lain). Cara yang lebih baik: **turunkan** simbol pemain saat ini dari **giliran sebelumnya** (`prevTurns`).
- `currentPlayer` default `'X'`. Jika giliran terbaru (elemen pertama) dimainkan oleh `X`, pemain sekarang `'O'`. Pemeriksaan `prevTurns.length > 0` memastikan kita hanya melihat giliran terakhir kalau memang ada (awalnya array kosong).

Fungsi pembaru state ini cukup panjang, tetapi akan sering kamu temui di proyek React: ia memperbarui state secara immutable dan tidak menggabungkan state berbeda. Kita sekarang selangkah lebih dekat memakai `gameTurns` untuk `Log` maupun `GameBoard`.

## Ringkasan

- Simpan giliran terbaru di depan array.
- Hindari mencampur dua state di dalam satu pembaruan; turunkan nilai dari data yang sama.
