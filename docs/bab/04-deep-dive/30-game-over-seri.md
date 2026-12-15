# Layar "Game Over" & Memeriksa Seri

> **Sesuai video:** Section 4 · lecture 92 "Tic-Tac-Toe Game: The 'Game Over' Screen & Checking for a Draw"

## Pengantar

Untuk melengkapi aplikasi, kita tambahkan komponen **`GameOver`** yang tampil bila permainan selesai: layar yang menunjukkan siapa yang menang, dan tombol untuk memulai ulang.

## Komponen `GameOver`

```jsx
export default function GameOver({ winner }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      {winner && <p>{winner} won!</p>}
      {!winner && <p>It&apos;s a draw!</p>}
      <p>
        <button>Rematch!</button>
      </p>
    </div>
  );
}
```

- `div#game-over` untuk styling, `h2` "Game Over!".
- Prop `winner` (simbol atau nama pemenang) ditampilkan dalam paragraf "winner won!". Tombol rematch ada di paragraf lain (logikanya menyusul).
- Karena bisa juga **seri**, paragraf pemenang hanya tampil bila `winner` ada, dan bila tidak ada pemenang tampil "It's a draw!". Penulisan `&apos;` dipakai karena konfigurasi proyek memperingatkan kutip tunggal di JSX (secara teknis kutip tunggal sebenarnya sah).

Di `App`, impor `GameOver` dari `./components/GameOver.jsx` dan tampilkan bila ada pemenang; kirim `winner` lewat prop.

## Memeriksa seri

Bagaimana kita tahu permainan seri? Kita sudah memeriksa semua kombinasi kemenangan, jadi kita tahu kalau ada pemenang. **Seri** bila semua kotak sudah terisi, dan kita tahu selalu ada tepat **sembilan kotak**, sehingga paling banyak **sembilan giliran**:

```jsx
const hasDraw = gameTurns.length === 9 && !winner;
```

Seri bila sudah ada sembilan giliran **dan tidak ada pemenang**. Lalu tampilkan layar game over bila ada pemenang **atau** seri:

```jsx
{(winner || hasDraw) && <GameOver winner={winner} />}
```

Tanda kurung memastikan kondisi `winner || hasDraw` dievaluasi lebih dulu. Di `GameOver`, `winner` bisa `undefined` karena layar mungkin muncul akibat seri.

**Hasil:** jika menang, layar "Game Over! X won!". Jika seri, "It's a draw!". Tombol rematch belum berfungsi.

## Output

Layar game over setelah ada pemenang (`/?demo=bab04`):

![Layar Game Over](../../assets/img/bab04-menang.png)

## Ringkasan

- `GameOver` ditampilkan bila `winner || hasDraw`.
- Seri = sembilan giliran tanpa pemenang.
