# Mengambil Nilai: Ref

> **Sesuai video:** Section 17 · lecture 256 (Getting User Input via Refs).

## Pengantar

Cara kedua adalah **ref**: kita menghubungkan elemen DOM input dengan sebuah objek ref, lalu membaca nilainya hanya saat dibutuhkan (misalnya saat submit). Kodenya lebih pendek karena tidak perlu `onChange` dan `value`.

## Langkah-langkah

Instruktur menyalin kode versi state ke `StateLogin.jsx` (agar tetap tersimpan), lalu mengosongkan `Login.jsx` dari state dan handler perubahan.

```jsx
import { useRef } from 'react';

export default function Login() {
  const email = useRef();
  const password = useRef();

  function handleSubmit(event) {
    event.preventDefault();

    const enteredEmail = email.current.value;
    const enteredPassword = password.current.value;

    console.log(enteredEmail, enteredPassword);
  }

  // ...
  // <input id="email" type="email" name="email" ref={email} />
  // <input id="password" type="password" name="password" ref={password} />
}
```

Penjelasan:

- `useRef()` membuat objek ref. Dua ref: satu untuk email, satu untuk password.
- Prop khusus `ref` (didukung semua elemen HTML) menghubungkan elemen input dengan ref tersebut.
- Pada `handleSubmit`, `email.current` berisi elemen DOM input. Elemen input punya properti `value`, sehingga `email.current.value` memberi isi yang sedang diketik.
- Selalu perlu `.current`, karena di sanalah ref menyimpan nilainya.

### Output nyata

![Nilai dari ref tampil di panel log](../../assets/img/bab13-ref.png)

> Demo: `/?demo=bab13&step=refs`.

## Kelebihan dan kekurangan

- **Kelebihan:** kode lebih ringkas, tidak ada fungsi handler perubahan dan tidak ada prop `onChange`/`value`.
- **Kekurangan:** mengosongkan nilai dengan bersih lebih sulit, karena menulis ke DOM lewat ref tidak dianjurkan. Pada form kompleks, Anda juga harus membuat dan menyambungkan banyak ref satu per satu.

Instruktur mengingatkan bahwa topik ref akan dibahas lebih dalam di section khusus.

## Ringkasan

- `useRef` + prop `ref` menghubungkan input dengan sebuah ref; baca nilainya lewat `ref.current.value`.
- Lebih sedikit kode daripada state, tetapi sulit di-reset dan makin merepotkan bila inputnya banyak.
