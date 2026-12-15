# Lifting State Up

> **Sesuai video:** Section 4 · lecture 82 "Lifting State Up [Core Concept]"

## Pengantar

Sekarang kita ingin giliran bergantian antara dua pemain: simbol pemain aktif ditaruh di kotak yang ditekan, dan sebaiknya pemain aktif **disorot**, misalnya dengan garis tepi di sekitar namanya.

Gayanya sudah disiapkan: kelas CSS `highlight-player` dapat ditambahkan ke `ol` pemain, dan kelas **`active`** dipasang pada `li` pemain yang sedang aktif.

## Masalahnya

Informasi "pemain aktif" dibutuhkan di **dua komponen**: `Player` (untuk menambah kelas CSS secara dinamis) dan `GameBoard` (untuk mengetahui simbol yang ditaruh). Karena dua komponen ini terpisah, bagaimana keduanya bisa mengakses informasi itu?

## Solusi: lifting state up

Untuk kasus ini (yang sangat umum), kita **mengangkat state ke atas (lifting state up)**. State tidak dikelola di `GameBoard` maupun `Player`, tetapi di **komponen leluhur terdekat yang bisa mengakses keduanya**, yaitu `App`. `App` lalu **meneruskan informasi pemain aktif ke `Player` dan `GameBoard` lewat props**.

```mermaid
flowchart TD
    App["App: state activePlayer"] -->|isActive| P1[Player X]
    App -->|isActive| P2[Player O]
    App -->|activePlayerSymbol| GB[GameBoard]
    GB -->|onSelectSquare| App
```

## Kode

**`App.jsx`**: state dan fungsi penggantinya:

```jsx
function App() {
  const [activePlayer, setActivePlayer] = useState('X');

  function handleSelectSquare() {
    setActivePlayer((curActivePlayer) => (curActivePlayer === 'X' ? 'O' : 'X'));
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName="Player 1" symbol="X" isActive={activePlayer === 'X'} />
          <Player initialName="Player 2" symbol="O" isActive={activePlayer === 'O'} />
        </ol>
        <GameBoard onSelectSquare={handleSelectSquare} activePlayerSymbol={activePlayer} />
      </div>
    </main>
  );
}
```

**Pembahasan:**

- `activePlayer` awalnya `'X'`. `handleSelectSquare` dipanggil setiap kotak dipilih. State baru bergantung pada lama, sehingga memakai bentuk fungsi dengan ternary: jika `X`, jadi `O`, selain itu `X`.
- `className="highlight-player"` pada `ol` memberi efek sorot.
- Tiap `Player` menerima prop **`isActive`**, benar bila `activePlayer` sama dengan simbolnya.
- `GameBoard` menerima fungsi **`onSelectSquare`** dan **`activePlayerSymbol`**.

**`Player.jsx`**: menambah kelas secara dinamis:

```jsx
export default function Player({ initialName, symbol, isActive }) {
  /* ... */
  return (
    <li className={isActive ? 'active' : undefined}>
      {/* ... */}
    </li>
  );
}
```

**`GameBoard.jsx`**: memanggil fungsi dari luar dan memakai simbol aktif:

```jsx
export default function GameBoard({ onSelectSquare, activePlayerSymbol }) {
  /* ... */
  function handleSelectSquare(rowIndex, colIndex) {
    setGameBoard((prevGameBoard) => {
      const updatedBoard = [...prevGameBoard.map((innerArray) => [...innerArray])];
      updatedBoard[rowIndex][colIndex] = activePlayerSymbol;
      return updatedBoard;
    });

    onSelectSquare();
  }
}
```

Fungsi yang dijalankan dari dalam `GameBoard` sebenarnya didefinisikan di `App`, lewat prop `onSelectSquare`. Hasilnya: pemain aktif disorot dengan garis tepi, klik pertama menaruh `X` dan sorotan berpindah, klik berikutnya menaruh `O`, dan seterusnya bergantian.

Belum selesai: pemenang belum terdeteksi dan kotak yang sama bisa diklik berkali-kali, tetapi ini langkah besar. Yang paling penting, kamu belajar **lifting state up**, konsep yang sangat penting karena akan sering kamu lakukan saat membuat aplikasi React.

## Output

Pemain aktif disorot (`/?demo=bab04-game&stage=lifting`):

![Pemain aktif disorot dan simbol bergantian](../../assets/img/bab04-g-lifting.png)

## Ringkasan

- Bila dua komponen butuh data yang sama, naikkan state ke leluhur terdekat bersama.
- Leluhur meneruskan data lewat props, dan fungsi pembaru lewat prop fungsi.
