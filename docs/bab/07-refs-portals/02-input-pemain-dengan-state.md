# Pengulangan: Input Pemain dengan State (Two-Way Binding)

> **Sesuai video:** Section 8 · lecture 133 "Repetition: Managing User Input with State" dan artikel 134 "Repetition: Fragments"

## Pengantar

Langkah pertama: membuat nama pemain muncul menggantikan `unknown entity`. Kita coba dulu **tanpa ref**, hanya dengan cara yang sudah dikenal: `useState`.

```jsx
import { useState } from 'react';

export default function PlayerState() {
  const [enteredPlayerName, setEnteredPlayerName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setSubmitted(false);
    setEnteredPlayerName(event.target.value);
  }

  function handleClick() {
    setSubmitted(true);
  }

  return (
    <section id="player">
      <h2>Welcome {submitted ? enteredPlayerName : 'unknown entity'}</h2>
      <p>
        <input
          type="text"
          onChange={handleChange}
          value={enteredPlayerName}
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
```

- `enteredPlayerName` mengikuti setiap ketikan lewat `onChange`, dan dikembalikan ke input lewat `value` (**two-way binding**).
- `submitted` menandai apakah tombol sudah ditekan; tanpa itu nama akan tampil sejak huruf pertama.
- `setSubmitted(false)` di `handleChange` membuat tampilan kembali ke `unknown entity` saat kamu mengetik lagi.

**Output** (`/?demo=bab07&step=name-state`, ketik `Max`, lalu *Set Name*):

![Welcome Max dengan versi state](../../assets/img/bab07-name-state.png)

Hasilnya jalan, tetapi **terlalu banyak kode** hanya untuk membaca nilai input saat tombol ditekan. Ini contoh yang bagus untuk disederhanakan dengan ref.

## Penyegaran: Fragment

Artikel lecture 134 mengulang aturan JSX: **harus ada satu elemen akar**. Dua elemen bersaudara tidak boleh. Membungkus dengan `<div>` bisa, tetapi menambah elemen yang tidak perlu di DOM. Gunakan **Fragment** (`<Fragment>...</Fragment>` atau `<>...</>`) yang tidak merender apa pun.

## Ringkasan

- State + `value` + `onChange` = two-way binding, tetapi boros untuk sekadar membaca nilai sekali.
