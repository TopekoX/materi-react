# Penyempurnaan Akhir & Memperbaiki Komponen

> **Sesuai video:** Section 4 · lecture 96 "Final Polishing & Improving Components"

## Pengantar

Secara fungsi permainan sudah selesai. Kini kita rapikan kodenya, terutama `App` yang berisi banyak logika. Logika itu semua diperlukan, tetapi bisa dibersihkan.

## `deriveWinner`

Seperti `deriveActivePlayer`, blok penentu pemenang dipindahkan ke fungsi di luar komponen. Ia butuh papan dan data pemain sebagai parameter, dan mengembalikan `winner` (nama pemenang atau `undefined`):

```jsx
function deriveWinner(gameBoard, players) {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
    }
  }

  return winner;
}
```

Di `App`: `const winner = deriveWinner(gameBoard, players);` (konstanta karena tidak ditimpa).

## `deriveGameBoard`

Idenya sama untuk papan: fungsi di luar komponen (boleh bahkan di berkas lain, tetapi di sini disimpan di berkas yang sama karena berkaitan erat):

```jsx
function deriveGameBoard(gameTurns) {
  let gameBoard = [...INITIAL_GAME_BOARD.map((array) => [...array])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }

  return gameBoard;
}
```

Di `App`: `const gameBoard = deriveGameBoard(gameTurns);`. Komentar lama dihapus, dan `App` jauh lebih mudah dibaca.

## Konstanta `PLAYERS` dan penamaan

Tambahkan konstanta di bawah impor:

```jsx
const PLAYERS = {
  X: 'Player 1',
  O: 'Player 2',
};
```

Dipakai sebagai nilai awal state `players`, dan di `Player` (`initialName={PLAYERS.X}` dan `PLAYERS.O`), sehingga tidak perlu meng-hard-code "Player 1" dan "Player 2" di dua tempat. Nama `initialGameBoard` juga diubah menjadi `INITIAL_GAME_BOARD` (huruf besar, kata dipisah garis bawah) agar seragam dengan gaya konstanta umum aplikasi; itu tidak wajib tetapi memperjelas.

Permainan tetap berjalan, termasuk bila pemain kedua menang. Selain mendapat pengalaman dengan komponen dan state, kamu mempelajari banyak pola penting dan konsep yang sedikit lebih lanjut yang harus diketahui setiap developer React.

## Ringkasan

- Pindahkan logika turunan ke fungsi bantu di luar komponen.
- Konstanta bersama (`PLAYERS`, `INITIAL_GAME_BOARD`) menghindari nilai yang di-hard-code berulang.
