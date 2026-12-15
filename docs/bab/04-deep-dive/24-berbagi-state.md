# Berbagi State di Antar Komponen

> **Sesuai video:** Section 4 · lecture 86 "Sharing State Across Components"

## Pengantar

Apakah kamu berhasil mengerjakan latihannya (menampilkan `gameTurns` di `Log`)? Mari kita kerjakan bersama.

## `Log` menerima `turns`

```jsx
export default function Log({ turns }) {
  return (
    <ol id="log">
      {turns.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.player} selected {turn.square.row},{turn.square.col}
        </li>
      ))}
    </ol>
  );
}
```

**Pembahasan:**

- Prop `turns` dipetakan (dengan `map`) ke daftar `li`. Tiap giliran memiliki `square` dan `player`, jadi log berbunyi pemain mana memilih kotak mana (dengan koordinat `row`, `col`). Koma di antara keduanya hanya teks biasa, bukan sintaks khusus.
- **`key`** wajib untuk list dinamis. Di sini kombinasi baris dan kolom unik untuk tiap giliran, karena kombinasi itu hanya bisa dipilih sekali (saat ini kamu masih bisa klik kotak yang sama berkali-kali, tetapi akan segera diperbaiki).
- `key` dibuat dengan **template literal** JavaScript: tanda **backtick** (`` ` ``), bukan kutip tunggal, dan sintaks `${...}` untuk memasukkan nilai ke dalam string secara dinamis. Ini sintaks JavaScript, bukan React (lecture ini melampirkan tautan untuk mempelajarinya).

Di `App`, kirim state:

```jsx
<Log turns={gameTurns} />
```

Sekarang, setiap kali kotak dipilih, entri log baru muncul di bawah. Satu state, `gameTurns`, kini memperbarui **dua bagian UI berbeda**: papan dan log.

## Output

Papan setelah beberapa klik dan log di bawahnya (demo akhir, `/?demo=bab04`):

![Papan tengah permainan beserta log](../../assets/img/bab04-tengah.png)

## Ringkasan

- Satu state di leluhur bersama dipakai banyak komponen lewat props.
- `key` dari kombinasi baris dan kolom dengan template literal.
