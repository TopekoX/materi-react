# Alternatif untuk Lifting State Up

> **Sesuai video:** Section 4 · lecture 95 "An Alternative To Lifting State Up"

## Pengantar

Kita tinggal memastikan `handlePlayerNameChange` dipanggil saat perubahan nama **dikonfirmasi** (tombol Save), dan memakai state `players` untuk menampilkan nama pemenang. Ini adalah alternatif mengangkat state: komponen anak **memberi tahu** leluhur lewat **fungsi yang dioper sebagai prop**.

## Menghubungkan `Player` ke `App`

Di `App`, kirim penunjuk ke fungsi lewat prop `onChangeName` untuk kedua pemain:

```jsx
<Player initialName="Player 1" symbol="X" isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange} />
<Player initialName="Player 2" symbol="O" isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
```

Di `Player`, terima `onChangeName` dan panggil di `handleEditClick`:

```jsx
function handleEditClick() {
  setIsEditing((editing) => !editing);

  if (isEditing) {
    onChangeName(symbol, playerName);
  }
}
```

**Pembahasan:** `handlePlayerNameChange` mengharapkan simbol sebagai parameter pertama dan nama baru sebagai kedua, jadi itulah yang dioper. Karena fungsi ini juga dipanggil saat **mulai** mengedit, kita tambahkan `if (isEditing)`: saat `isEditing` masih `true`, artinya tombol baru saja diklik untuk **berhenti** mengedit, dan barulah kita panggil `onChangeName`.

## Menampilkan nama pemenang

Di bagian yang menurunkan pemenang, alih-alih `winner = firstSquareSymbol` (simbol), pakai state `players` untuk mendapatkan nama dengan **akses properti dinamis** (kurung siku, sintaks standar JavaScript):

```jsx
winner = players[firstSquareSymbol];
```

`firstSquareSymbol` adalah `X` atau `O`, persis kedua properti di `players`. Sekarang jika kamu menang, tampil nama pemain pemenang. Jika kamu mengganti nama (misalnya menjadi "Max") lalu menang, tampil "Max won". Dengan ini permainan selesai dengan semua fitur yang dibutuhkan.

## Output

Menyunting nama pemain, menyimpannya, lalu bermain sampai menang (`/?demo=bab04`):

![Nama pemenang tampil](../../assets/img/bab04-menang.png)

## Ringkasan

- Komponen anak memberi tahu leluhur lewat prop fungsi (`onChangeName`).
- `players[symbol]` mengakses properti secara dinamis.
