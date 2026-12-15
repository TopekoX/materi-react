# Menampilkan List Multi-Dimensi

> **Sesuai video:** Section 4 · lecture 80 "Rendering Multi-Dimensional Lists"

## Pengantar

Fungsi pemain selesai untuk sekarang, jadi kita lanjut ke blok berikutnya, **papan permainan**: grid tiga kali tiga berisi tombol yang bisa diklik. Kita buat komponen `GameBoard` dan menampilkannya **secara dinamis**, bukan di-hard-code, karena papan perlu diperbarui saat kotak diklik (kotak diisi simbol pemain yang mengkliknya).

## Data papan: array di dalam array

Di luar fungsi komponen (tidak terkait state, hanya konstanta) kita taruh:

```jsx
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
```

Array berisi tiga array, masing-masing tiga nilai. `null` berarti kotak kosong, nanti bisa diisi `'X'` atau `'O'`. Papan kini direpresentasikan sebagai **array multidimensi**.

## `map` bersarang

```jsx
export default function GameBoard() {
  return (
    <ol id="game-board">
      {initialGameBoard.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button>{playerSymbol}</button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
```

**Pembahasan:**

- `ol#game-board` (ID untuk styling). Papan diturunkan dari data lewat `map`, seperti di Bab 3.
- **`map` luar** melewati tiap baris (array dalam). Untuk tiap baris kita menampilkan `li`, dengan `key` yang wajib. Karena tidak ada key unik yang baik, parameter **kedua** `map` dipakai: **indeks** item (`rowIndex`). Biasanya sebaiknya indeks dihindari sebagai key karena terikat ke **posisi**, bukan data (jika dua baris bertukar posisi, indeksnya ikut berubah). Di kasus ini aman karena baris tidak akan bertukar.
- Di dalam tiap `li`, ada `ol` lain, dan di sana **`map` kedua** melewati kolom (nilai di dalam array dalam), menampilkan `li` dengan `key={colIndex}` dan sebuah **`button`**.
- Di dalam tombol kita tampilkan `playerSymbol`: awalnya `null`, dan menampilkan `null` tidak merender apa pun. Nama `col` diganti `playerSymbol` karena lebih jelas.

Di `App.jsx`, impor `GameBoard` dari `./components/GameBoard.jsx` lalu ganti teks placeholder `GAME BOARD` dengan `<GameBoard />` (belum menerima props).

Hasilnya: grid tiga kali tiga dengan tombol-tombol (kursor berubah saat disentuh), tetapi klik belum melakukan apa pun.

## Output

![Papan awal](../../assets/img/bab04-papan-awal.png)

## Ringkasan

- Array bersarang direpresentasikan dengan `map` bersarang.
- Tiap level butuh `key`; indeks boleh dipakai bila urutan tidak berubah.
- `null` tidak menampilkan apa pun.
