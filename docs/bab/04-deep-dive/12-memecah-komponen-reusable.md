# Pengulangan Konsep: Memecah Komponen & Membuat Komponen Reusable

> **Sesuai video:** Section 4 · lecture 74 "Concept Repetition: Splitting Components & Building Reusable Components"

## Pengantar

Sekarang kita tambahkan tombol **Edit** di samping nama dan simbol pemain, lalu menyadari ada pengulangan markup yang sebaiknya dijadikan komponen. Ini pengulangan konsep dari Section 3, tetapi dalam konteks proyek baru.

## Tombol Edit dan pembungkus

Pembungkus `span` ber-`className="player"` ditambahkan di sekitar `span` nama dan simbol (untuk styling), dan di sebelahnya ada tombol:

```jsx
<li>
  <span className="player">
    <span className="player-name">Player 1</span>
    <span className="player-symbol">X</span>
  </span>
  <button>Edit</button>
</li>
```

Tombol belum melakukan apa pun.

## Kode berulang adalah tanda perlu komponen

Markup pemain **diulang di dua tempat**. Mengulang markup itu mengganggu: bila kita ingin mengubah struktur (misalnya nama kelas dari `player` menjadi `player-info`), kita harus mengubahnya di dua tempat, dan itu cepat memicu error. Karena itu, buat komponen terpisah.

## Komponen `Player`

Buat folder `components` di `src`, lalu file `Player.jsx` (nama bebas, tetapi `Player` menggambarkan tujuannya dengan baik):

```jsx
export default function Player({ name, symbol }) {
  return (
    <li>
      <span className="player">
        <span className="player-name">{name}</span>
        <span className="player-symbol">{symbol}</span>
      </span>
      <button>Edit</button>
    </li>
  );
}
```

Komponen mengembalikan markup yang sebelumnya berulang, dan agar tidak selalu "Player 1" dan "X", dibuat bisa dikonfigurasi lewat **props**: `name` dan `symbol`, dua data yang membentuk seorang pemain.

Di `App.jsx`, hapus blok berulang, impor `Player` dari `./components/Player.jsx`, dan pakai di dalam `ol`:

```jsx
<ol id="players">
  <Player name="Player 1" symbol="X" />
  <Player name="Player 2" symbol="O" />
</ol>
```

Dipakai sebagai **komponen self-closing** karena `Player` tidak memakai prop `children`. Hasilnya tampak sama seperti sebelumnya dan masih statis, tombol belum aktif, tetapi kodenya sudah lebih baik. Kini kita siap membuat tombol itu bekerja.

## Ringkasan

- Markup yang berulang = indikator kuat untuk membuat komponen.
- Props (`name`, `symbol`) membuat komponen bisa dikonfigurasi.
