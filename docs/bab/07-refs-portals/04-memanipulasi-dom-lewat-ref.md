# Memanipulasi DOM Lewat Ref

> **Sesuai video:** Section 8 · lecture 136 "Manipulating the DOM via Refs"

## Pengantar

Bagaimana mengosongkan input setelah nama diset? Lewat ref, kita bisa menulis `value` elemen secara langsung.

```jsx
import { useRef, useState } from 'react';

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState('');

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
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

Satu baris baru: `playerName.current.value = '';`.

**Output** (`/?demo=bab07`, setelah *Set Name*, hasil nyata: judul `Welcome Max`, isi input kosong):

![Input dikosongkan setelah nama diset](../../assets/img/bab07-name-clear.png)

## Hati-hati: ini imperatif

React mendorong kode **deklaratif**: biarkan React yang mengurus DOM. Membaca nilai (baris sebelumnya) sudah sedikit melewati batas; **menulisnya** jelas imperatif. Untuk mengosongkan input yang tidak terhubung ke state apa pun, ini masih wajar karena menghemat banyak kode. Tetapi jangan memakai ref untuk membaca dan mengubah segala macam nilai di halaman.

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 21: Accessing DOM Elements with "refs"*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- Ref memungkinkan manipulasi DOM langsung; pakai hemat.
