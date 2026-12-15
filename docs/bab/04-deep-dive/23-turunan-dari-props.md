# Menurunkan State dari Props

> **Sesuai video:** Section 4 · lecture 85 "Deriving State From Props"

## Pengantar

Kita pakai state `gameTurns` untuk **menurunkan papan permainan**: papan tetap array berisi array (array multidimensi) yang bisa dihasilkan dari array giliran.

## Kirim `turns` ke `GameBoard`

```jsx
<GameBoard onSelectSquare={handleSelectSquare} turns={gameTurns} />
```

Di `GameBoard`, terima prop `turns`, hapus state papan lama, dan hitung papan:

```jsx
export default function GameBoard({ onSelectSquare, turns }) {
  let gameBoard = initialGameBoard;

  for (const turn of turns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  /* ... map gameBoard ... */
}
```

**Pembahasan:**

- `gameBoard` awalnya `initialGameBoard`, struktur awal yang tidak berubah. Lalu kita menimpa dengan data dari `turns` bila ada. Bila `turns` array kosong, perulangan `for...of` tidak berjalan.
- Setiap giliran berbentuk objek dengan properti `square` dan `player`. Kita **destructure** `square` dan `player` dari `turn`, lalu `row` dan `col` dari `square` (dua kali object destructuring).
- Dengan itu kita menetapkan `gameBoard[row][col]` ke simbol pemain.

Kita tidak mengelola state apa pun di sini. Yang kita lakukan disebut **menurunkan state (deriving state)**: menghasilkan **nilai terhitung** (computed value) dari state yang dikelola di komponen lain (`gameTurns` di `App`). Inilah cara berpikir dan bekerja di React: **kelola state sesedikit mungkin dan turunkan sebanyak mungkin nilai dan informasi dari state itu.**

## Error "cannot set properties of undefined"

Saat dijalankan dan mengklik tombol, papan **menghilang**, dan konsol menampilkan error *cannot set properties of undefined* pada baris di `GameBoard`. Cari penyebabnya: `gameTurns` diperbarui di `handleSelectSquare` memakai `rowIndex` dan `colIndex`, tetapi di `GameBoard` `onSelectSquare` langsung dipakai sebagai `onClick` tombol. **`onClick` tidak memberi data baris dan kolom** (yang diberikan React adalah objek event). Solusinya, seperti di Bab 3, pakai fungsi anonim agar kita mengontrol argumennya:

```jsx
<button onClick={() => onSelectSquare(rowIndex, colIndex)}>{playerSymbol}</button>
```

Sekarang data tiba di `App` dan tersimpan di `gameTurns`, sehingga papan diperbarui dengan benar. Kotak yang sama masih bisa diklik berkali-kali (nanti diperbaiki), dan log juga bisa diisi dengan state ini, yang menjadi latihan di lecture berikutnya.

## Ringkasan

- Nilai turunan (computed value) dihitung dari state/props, tanpa state baru.
- `onClick={() => onSelectSquare(row, col)}` untuk mengirim argumen khusus.
