# Menurunkan Nilai dari Nilai Turunan Lain

> **Sesuai video:** Section 4 · lecture 91 "Deriving Computed Values From Other Computed Values"

## Pengantar

Sekarang, di `App`, kita periksa tiap kombinasi dan ambil simbol dari papan di tiga kotak kombinasi itu.

## Memeriksa kemenangan

```jsx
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
    winner = firstSquareSymbol;
  }
}
```

**Pembahasan:**

- `gameBoard` adalah array multidimensi. `combination[0]` adalah kotak pertama pada kombinasi itu, dan `combination[0].row` serta `.column` dipakai untuk mengakses baris lalu kolom di papan. Hal sama untuk `combination[1]` dan `combination[2]`. Pada iterasi berikutnya perulangan mengambil kombinasi lain.
- Pertama, **`firstSquareSymbol` harus *truthy***, artinya bukan `null`. Bila masih `null`, kotak itu belum dipilih, jadi tidak perlu membandingkan lebih lanjut.
- Lalu bandingkan dengan simbol kotak kedua, dan simbol kotak ketiga. Jika ketiga kondisi terpenuhi, **ketiga kotak berisi simbol yang sama**, jadi kita punya pemenang, dan simbol itulah simbol pemain yang menang.
- `winner` awalnya `undefined` (belum ada pemenang).

## Menampilkan pesan

```jsx
{winner && <p>You won, {winner}!</p>}
<GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
```

Dengan operator `&&` (Bab 3) paragraf hanya tampil jika `winner` *truthy*. Jika kamu menang secara diagonal, tampil pesan, misalnya "You won X" atau "You won O" bila pemain O yang menang. Permainan masih bisa dilanjutkan setelah itu (belum diinginkan), dan UI-nya belum final.

Perhatikan polanya: `winner` diturunkan dari `gameBoard`, yang diturunkan dari `gameTurns`, yaitu **nilai turunan dari nilai turunan lain**, tanpa state tambahan.

## Output

Setelah menang, layar menampilkan pemenang (versi akhir dengan layar game over, `/?demo=bab04`):

![Pemenang terdeteksi](../../assets/img/bab04-menang.png)

## Ringkasan

- Pemenang = ketiga kotak pada satu kombinasi berisi simbol sama dan bukan `null`.
- `winner` diturunkan dari papan, yang diturunkan dari `gameTurns`.
