# Mengurangi Pengelolaan State & Mengenali State yang Tidak Perlu

> **Sesuai video:** Section 4 · lecture 87 "Reducing State Management & Identifying Unnecessary State"

## Pengantar

Sebelum menambah fitur, lihat lagi komponen `App`: apakah ada nilai lain yang bisa **dihitung** dan sekarang masih dikelola sebagai state? Ya: **`activePlayer`**.

## `activePlayer` tidak perlu state

Sekilas masuk akal: pemain berganti setiap giliran, dan UI harus berubah (kotak sorot, simbol di papan), jadi tampaknya perlu state. **Tidak.** Ya, kita butuh state untuk memicu pembaruan UI, tetapi kita **sudah punya** state `gameTurns` yang berubah setiap kotak dipilih. Jadi tidak perlu `activePlayer` hanya untuk memicu pembaruan UI. Kita memang butuh **informasi** siapa pemain aktif, tetapi informasi itu bisa diperoleh dari `gameTurns`. Itu sudah kita lakukan di dalam fungsi yang dioper ke `setGameTurns`.

## Fungsi bantu `deriveActivePlayer`

Daripada menyalin logikanya, buat **fungsi bantu di luar fungsi komponen**, karena tidak butuh akses ke state atau data komponen, dan juga tidak perlu dibuat ulang saat komponen dieksekusi ulang:

```jsx
function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}
```

Fungsi menerima `gameTurns` sebagai parameter biasa dan mengembalikan `currentPlayer`. Di komponen:

```jsx
function App() {
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);

  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);

      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];
      return updatedTurns;
    });
  }
  /* ... */
}
```

Walau kodenya hampir sama, kita **tidak bisa menghapus** logika di dalam `setGameTurns`, karena di sana kita harus menurunkan nilai dari **state lama** (bentuk fungsi, alasan sudah dibahas), sedangkan di komponen kita menurunkan dari state **saat ini**. Tetapi duplikasi kode hilang berkat fungsi bantu: di `setGameTurns` kita memanggil `deriveActivePlayer(prevTurns)`.

Hasilnya: `activePlayer` tetap tersedia **tanpa mengelola state tambahan**, dan state `activePlayer` serta `setActivePlayer` bisa dihapus. Inilah yang seharusnya dituju saat menulis kode React: **kelola sesedikit mungkin state dan turunkan sebanyak mungkin nilai**. Permainan tetap berjalan.

## Ringkasan

- Jika informasi bisa diturunkan dari state yang ada, jangan buat state baru.
- Fungsi bantu murni di luar komponen menghindari duplikasi.
