# Kapan TIDAK Mengangkat State

> **Sesuai video:** Section 4 · lecture 94 "When NOT To Lift State Up"

## Pengantar

Permainan hampir selesai. Satu hal akan lebih baik: bila menang, kita menampilkan "X won" atau "O won". Alangkah baik bila menampilkan **nama pemain** ("Player 1", "Player 2", atau nama hasil edit). Itu berarti `App` butuh informasi nama pemain, sedangkan sekarang nama dikelola dan disimpan di dalam `Player` dan tidak dibagikan.

## Jangan angkat state `playerName`

Pikiran pertama: angkat state `playerName` dari `Player` ke `App`. Itu **salah**, karena:

- State `playerName` dipakai untuk memperbarui input **di setiap ketukan tombol**. Jika dipindah ke `App`, seluruh `App` (dan seluruh papan) akan dievaluasi ulang di setiap ketukan, redundan dan tidak diinginkan.
- `Player` dipakai dua kali, dan tiap komponen harus mengelola namanya sendiri, jadi mengangkatnya juga merepotkan.

Jadi `Player` tetap seperti semula (state `playerName` tetap di sana).

## State baru di `App`

Sebagai gantinya, tambah state baru di `App` yang menyimpan **nama pemain yang sedang berlaku**. Karena nama terikat pada simbol, objek sebagai *map* lebih masuk akal daripada array:

```jsx
const [players, setPlayers] = useState({
  X: 'Player 1',
  O: 'Player 2',
});
```

Fungsi pembaru dipicu hanya saat tombol Save diklik (bukan setiap ketukan):

```jsx
function handlePlayerNameChange(symbol, newName) {
  setPlayers((prevPlayers) => {
    return {
      ...prevPlayers,
      [symbol]: newName,
    };
  });
}
```

**Pembahasan:** karena hanya satu nama yang berubah dan nama pemain lain tidak boleh hilang, pembaruan berbasis state lama dengan **bentuk fungsi**. Kita menyebarkan `prevPlayers` ke objek baru (menyalin properti `X` dan `O`), lalu menimpa satu properti saja, yang kuncinya dihitung secara dinamis lewat **kurung siku**: `[symbol]: newName`. Itu sintaks JavaScript standar untuk kunci properti dinamis. Dengan begitu nama pemain lain tidak berubah.

## Ringkasan

- Jangan mengangkat state yang berubah di setiap ketukan jika itu membuat komponen besar dirender ulang tanpa perlu.
- Buat state terpisah di leluhur yang hanya menyimpan hasil akhir (nama yang disimpan).
- `[kunciDinamis]: nilai` untuk memperbarui satu properti objek.
