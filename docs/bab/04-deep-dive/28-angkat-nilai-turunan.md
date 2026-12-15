# Mengangkat Nilai Turunan

> **Sesuai video:** Section 4 · lecture 90 "Lifting Computed Values Up"

## Pengantar

Kita sudah punya kombinasi kemenangan. Sekarang tambahkan kode untuk memeriksa, **di setiap giliran**, apakah salah satunya terpenuhi.

## Jangan tambah state `hasWinner`

Pikiran pertama: tambah state `hasWinner` dan di `handleSelectSquare` periksa kombinasi, lalu atur `true` atau `false`. **Tidak perlu.** Itu state yang redundan, karena informasi menang tidaknya bisa **diturunkan dari `gameTurns`**. Kita juga tidak perlu memeriksanya di `handleSelectSquare`, karena fungsi komponen `App` **akan dieksekusi ulang setiap giliran** (kita memperbarui `gameTurns` setiap kotak dipilih). Ini cara berpikir yang benar tentang data dan state di React, dan butuh latihan serta pengalaman.

## Perulangan atas kombinasi

Di fungsi `App`, lewati semua kombinasi kemenangan setiap kali komponen dirender ulang. Untuk tiap kombinasi, kita ingin tahu simbol di tiap dari tiga kotaknya pada papan. Tetapi **papan ada di komponen `GameBoard`**, sedangkan kita membutuhkannya di `App`.

## Solusi: pindahkan kode penurunan papan ke `App`

Potong kode yang menurunkan `gameBoard` dari `GameBoard` dan taruh di `App`, setelah menurunkan pemain aktif. Pindahkan juga konstanta `initialGameBoard` ke luar `App` (misalnya tepat di bawah impor):

```jsx
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActivePlayer(gameTurns);

  let gameBoard = initialGameBoard;

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  /* ... */
}
```

`turns` kini cukup `gameTurns`. Lalu di `GameBoard` kita kirim papan lewat prop **`board`**:

```jsx
<GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
```

dan di `GameBoard` prop `board` menggantikan `turns`:

```jsx
export default function GameBoard({ onSelectSquare, board }) {
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (/* ... */))}
    </ol>
  );
}
```

`GameBoard` menjadi lebih ramping dan tidak lagi menghitung papan. Nilainya tetap dihitung, hanya di komponen lain. Keuntungannya: `gameBoard` tersedia di `App`, sehingga kita bisa mengambil simbol di posisi yang ditentukan kombinasi kemenangan.

## Ringkasan

- Jangan membuat state untuk informasi yang bisa dihitung.
- Bila nilai turunan dibutuhkan lebih tinggi di pohon, pindahkan perhitungannya ke leluhur dan kirim hasilnya lewat props.
