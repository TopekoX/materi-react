# Proyek Baru: Langkah Awal Tic-Tac-Toe

> **Sesuai video:** Section 4 · lecture 73 "New Project: First Steps Towards Our Tic-Tac-Toe Game"

## Pengantar

Kita mulai mengerjakan permainan utamanya. Pada game yang sudah jadi, ada **tiga blok bangunan**: area untuk melihat dan mengedit **nama pemain**, **papan permainan** utama, dan **log** di bawah papan yang menampilkan giliran yang sudah dimainkan. Kita mulai dari area pemain.

## Kerangka di `App`

```jsx
function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <li>
            <span className="player-name">Player 1</span>
            <span className="player-symbol">X</span>
          </li>
          <li>
            <span className="player-name">Player 2</span>
            <span className="player-symbol">O</span>
          </li>
        </ol>
        GAME BOARD
      </div>
      LOG
    </main>
  );
}
```

**Pembahasan:**

- `main` membungkus blok-blok. Di dalamnya `div#game-container` (ID dipakai `index.css`) akan berisi area pemain dan papan permainan, sedangkan log berada di luar `div`, hanya demi styling.
- Daftar pemain memakai **ordered list** (`ol#players`), karena urutan secara teknis penting (pemain pertama, lalu kedua); itu detail semantik kecil.
- Tiap pemain adalah `li` berisi `span` untuk nama (class **`player-name`**, ditulis sebagai `className`, Bab 3) dan `span` untuk simbol (`player-symbol`). Setiap pemain punya simbol sendiri, yaitu `X` dan `O`, yang tampil di papan saat kotak dipilih.
- Teks "Player 1" dan "Player 2" masih **di-hard-code**; segera dibuat dinamis.

Ini belum area pemain yang lengkap, tetapi sudah awal. Langkah berikutnya: membuat nama dinamis dan tombol **Edit** yang menampilkan input untuk mengubah nama.

## Output

Area utama berlatar hitam dengan dua pemain di bagian atas (tahap setelah komponen `Player` dibuat, `/?demo=bab04-game&stage=isolation`):

![Area pemain](../../assets/img/bab04-g-edit.png)

## Ringkasan

- Tiga blok: pemain, papan, log; kita mulai dari pemain.
- Struktur memakai `main`, `div#game-container`, `ol#players`, dan `className` untuk kelas CSS.
