# Kenapa Immutability Selalu Penting

> **Sesuai video:** Section 4 · lecture 93 "Why Immutability Matters - Always!"

## Pengantar

Hampir selesai, tetapi tombol **Rematch** harus memulai ulang permainan, dan ini mudah dilakukan, sekaligus mengungkap **bug** yang sulit ditemukan yang berkaitan dengan immutability.

## Memulai ulang = mengosongkan `gameTurns`

Permainan dikendalikan oleh state `gameTurns`, **satu-satunya sumber kebenaran (single source of truth)**: darinya kita turunkan papan, pemain aktif, dan pemenang. Jadi mengulang permainan cukup dengan menyetel `gameTurns` ke array kosong; sisanya menyesuaikan otomatis karena diturunkan.

```jsx
function handleRestart() {
  setGameTurns([]);
}

{(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart} />}
```

Di `GameOver`, terima prop `onRestart` dan pakai sebagai `onClick` tombol:

```jsx
export default function GameOver({ winner, onRestart }) {
  /* ... */
  <button onClick={onRestart}>Rematch!</button>
}
```

Pola yang sama seperti sebelumnya: fungsi dioper dari luar komponen ke tombol.

## Bug

Setelah menang lalu menekan rematch, tampak seolah berhasil karena pemain aktif berubah, **tetapi layar game over tetap ada dan papan tidak berubah**. Ada bug, yaitu pada cara kita memperbarui papan:

```jsx
let gameBoard = initialGameBoard;
/* ... */
gameBoard[row][col] = player;
```

`gameBoard` berasal dari `initialGameBoard`, yaitu array berisi array. Seperti yang dibahas, array dan objek adalah **nilai referensi** yang disimpan di memori. Saat kita menetapkan `gameBoard[row][col] = player`, kita mengubah **array asli di memori**. Setelah restart, array itu **tidak ter-reset**, tetapi masih array lama yang sudah diedit. Papan terlepas dari `gameTurns` karena cara kita memperbaruinya.

## Solusi: salinan dalam

Buat salinan `initialGameBoard`, dan harus **deep copy**: tidak hanya array luar tetapi juga array dalam (dengan `map`, seperti di sub-bab sebelumnya):

```jsx
let gameBoard = [...initialGameBoard.map((array) => [...array])];
```

Kini setiap kali menurunkan papan, kita memakai array **baru**, bukan array awal di memori. Setelah menang dan menekan Rematch, permainan dimulai ulang dengan papan kosong, log kosong, dan tidak ada error di konsol.

> **Catatan.** Di proyek ini versi akhirnya memindahkan logika ini ke fungsi `deriveGameBoard` (lecture 96), dengan salinan dalam yang sama.

## Ringkasan

- Satu sumber kebenaran (`gameTurns`) memudahkan reset.
- Jangan pernah mengubah konstanta awal berupa array/objek; selalu salin.
