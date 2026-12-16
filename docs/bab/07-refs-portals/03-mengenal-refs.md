# Mengenal Refs: Mengakses Elemen HTML

> **Sesuai video:** Section 8 · lecture 135 "Introducing Refs: Connecting & Accessing HTML Elements via Refs"

## Pengantar

**Ref** adalah nilai, seperti state atau variabel, tetapi dikelola React secara khusus. Dibuat dengan hook `useRef`, yang seperti hook lain harus dipanggil di dalam komponen (atau custom hook).

## Menghubungkan ref ke elemen

```jsx
import { useRef, useState } from 'react';

export default function PlayerRef() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState('');

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName || 'unknown entity'}</h2>
      <p>
        <input
          ref={playerName}
          type="text"
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
```

- `const playerName = useRef();` membuat ref. Namanya bebas.
- `ref={playerName}`: `ref` adalah prop khusus (seperti `key`) yang didukung elemen bawaan. React menghubungkan elemen itu ke ref.
- Ref **selalu** berupa objek dengan satu properti, **`current`**. Di situlah elemen `<input>` asli disimpan, lengkap dengan semua properti dan method-nya (lihat MDN).
- `playerName.current.value` membaca isi input langsung saat tombol ditekan.
- `handleChange`, `value`, `onChange`, dan `submitted` tidak diperlukan lagi.

Instruktur menampilkan `enteredPlayerName ? ... : 'unknown entity'`, lalu menyebut jalan pintas dengan `??`. Di demo saya memakai `||`, karena `??` hanya menganggap `null`/`undefined` sebagai kosong, sedangkan string kosong tetap ditampilkan.

**Output** (`/?demo=bab07&step=name-ref`):

![Nama tampil setelah tombol ditekan, input tetap berisi](../../assets/img/bab07-name-ref.png)

Sekarang mengetik tidak mengubah apa pun sampai tombol ditekan.

## Ringkasan

- `useRef()` mengembalikan `{ current: ... }`.
- `ref={...}` menghubungkan elemen; cocok untuk membaca nilai input tanpa state per ketikan.
