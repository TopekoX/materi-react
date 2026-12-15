# Refs: Mengakses Elemen HTML

## Pengantar

Sampai Bab 6, semua perubahan tampilan kita lakukan lewat **state**: data berubah → React menggambar ulang. Cara ini tepat untuk hampir semua kasus. Tetapi bayangkan kebutuhan kecil: *"ambil isi kolom input saat tombol ditekan"*. Membuat state, `onChange`, dan `value` hanya untuk membaca satu nilai terasa berlebihan.

Untuk situasi seperti itu React menyediakan **ref** (*reference*). Anggap ref sebagai **pegangan** ke sesuatu: kita menitipkan pegangan itu ke sebuah elemen HTML, lalu kapan saja kita bisa memakainya untuk membaca isi elemen atau memanggil fungsinya (misalnya `focus()`), tanpa memicu render ulang.

Di sub-bab ini kamu akan belajar:

- apa itu `useRef` dan cara menghubungkannya ke elemen,
- cara membaca nilai lewat `ref.current`,
- kapan ref adalah pilihan yang tepat.

Kita memakai contoh kecil: kolom nama pemain dengan tombol *Set Name*. Kode demonya ada di `source/src/demos/bab07-player`.

## Kode

```jsx
import { useRef, useState } from 'react';

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? 'unknown entity'}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
```

## Pembahasan per bagian

**`import { useRef, useState } from 'react'`**
`useRef` adalah *hook* bawaan React untuk membuat ref. Aturan hook tetap berlaku: dipanggil di tingkat atas fungsi komponen, bukan di dalam `if` atau fungsi lain. `useState` tetap dipakai, tapi hanya untuk nama yang sudah **disetel** (yang memang perlu tampil di layar).

**`const playerName = useRef();`**
Membuat sebuah objek ref. Saat dibuat, isinya masih kosong: `{ current: undefined }`. Objek yang sama dikembalikan di setiap render, jadi "pegangan" ini tidak hilang ketika komponen dirender ulang.

**`<input ref={playerName} type="text" />`**
Prop `ref` adalah prop khusus. Setelah React membuat elemen `<input>` di DOM, React mengisi `playerName.current` dengan elemen DOM aslinya. Sekarang `playerName.current` adalah `HTMLInputElement` yang sama persis dengan yang kamu dapat dari `document.querySelector('input')`.

**`playerName.current.value`**
Karena `current` adalah elemen DOM asli, kita bisa memakai semua properti DOM-nya. `.value` berisi teks yang saat ini diketik pengguna. Perhatikan: kita membacanya **hanya saat tombol ditekan**, tidak setiap ketukan keyboard.

**`setEnteredPlayerName(...)`**
Nama yang dibaca dari ref kita simpan ke **state**. Ini disengaja: nama itu ditampilkan di judul, jadi perubahannya harus memicu render ulang. Ref saja tidak akan memperbarui layar.

**`playerName.current.value = '';`**
Mengosongkan kolom input secara langsung lewat DOM. Ini contoh manipulasi DOM yang sah dengan ref. Cara ini praktis untuk "mereset" input yang tidak dikontrol state.

**`enteredPlayerName ?? 'unknown entity'`**
Operator `??` memakai nilai kanan hanya jika kiri adalah `null` atau `undefined`. Awalnya state `null`, jadi tampil *unknown entity*.

## Alur kerjanya

```mermaid
sequenceDiagram
    participant U as Pengguna
    participant D as DOM (input)
    participant R as playerName (ref)
    participant S as State
    U->>D: mengetik "Budi"
    Note over R: current menunjuk ke input,<br/>tidak ada render ulang
    U->>D: klik Set Name
    D->>R: handleClick membaca playerName.current.value
    R->>S: setEnteredPlayerName("Budi")
    S-->>D: React menggambar ulang judul
    R->>D: current.value = "" (kolom dikosongkan)
```

## Output

Tampilan awal (`/?demo=bab07-player&mode=ref`):

![Tampilan awal: Welcome unknown entity](../../assets/img/bab07-ref-awal.png)

Setelah mengetik "Budi" dan menekan **Set Name** (hasil nyata dari demo):

![Judul berubah menjadi Welcome Budi dan input kosong](../../assets/img/bab07-ref-sesudah.png)

Nilai yang terbaca langsung dari halaman setelah klik:

```text
Welcome Budi | input="" | Versi ref · fungsi komponen dipanggil: 2 kali
```

Perhatikan angka **2 kali**: render awal ditambah **satu** render akibat `setEnteredPlayerName`. Selama mengetik "Budi" tidak ada render sama sekali, karena ref tidak memicu render.

## Kapan memakai ref untuk elemen?

| Kebutuhan | Pilihan |
|---|---|
| Membaca nilai input sekali (saat submit) | Ref cukup |
| Memfokuskan elemen, scroll, memutar video | Ref (memanggil fungsi DOM) |
| Menampilkan nilai input secara langsung saat diketik | State |

## Ringkasan

- `useRef()` membuat objek `{ current }` yang bertahan antar render.
- Pasang ke elemen dengan prop `ref`; React mengisi `current` dengan elemen DOM.
- Mengubah `ref.current` **tidak** memicu render ulang.
- Data yang perlu tampil di layar tetap disimpan di state.
