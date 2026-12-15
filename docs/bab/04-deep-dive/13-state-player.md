# Pengulangan Konsep: Bekerja dengan State

> **Sesuai video:** Section 4 · lecture 75 "Concept Repetition: Working with State"

## Pengantar

Kita buat tombol **Edit** bekerja: saat ditekan, nama pemain diganti dengan **kolom input** agar pengguna bisa memperbarui nama. Tombolnya juga harus berubah menjadi **Save** selama input tampil. Itu berarti kita perlu mengelola **state**, yaitu data yang bila berubah memicu pembaruan UI.

## State `isEditing`

Impor `useState` dari React, lalu daftarkan state berisi boolean:

```jsx
import { useState } from 'react';

export default function Player({ name, symbol }) {
  const [isEditing, setIsEditing] = useState(false);
  /* ... */
}
```

`useState` mengembalikan array berisi dua elemen (di-destructure). Nama `isEditing` dan `setIsEditing` mengikuti konvensi, dan nilai awal `false` berarti awalnya kita tidak sedang mengedit, sehingga input tidak tampil.

Instruktur memberi latihan kecil (jeda video) lalu mengerjakannya bersama: tombol memicu fungsi yang mengubah `isEditing` menjadi `true`, dan nama hanya tampil bila `isEditing` `false`, sedangkan jika `true` tampil sebuah input.

## Fungsi penangan

```jsx
function handleEditClick() {
  setIsEditing(true);
}
```

- Fungsi didefinisikan **di dalam fungsi komponen**, karena memakai `setIsEditing`.
- Nama `handleEditClick` mengikuti konvensi `handle` + nama event.
- Dipasang ke tombol dengan `onClick={handleEditClick}`, **tanpa tanda kurung** (React yang menjalankannya nanti saat diklik; dengan kurung, fungsi langsung dijalankan saat render).
- Memanggil fungsi pembaru state menyebabkan React **mengeksekusi ulang komponen `Player`** dan mengevaluasi ulang JSX. Perubahan dicerminkan ke DOM. Komponen `App` (induk) tidak terpengaruh oleh perubahan di komponen anak.

## Konten bersyarat dengan variabel

Karena hanya mengubah state belum mengubah UI, JSX harus memakai `isEditing`. Instruktur memakai variabel (salah satu dari beberapa cara di Bab 3):

```jsx
let playerName = <span className="player-name">{name}</span>;

if (isEditing) {
  playerName = <input type="text" required />;
}

return (
  <li>
    <span className="player">
      {playerName}
      <span className="player-symbol">{symbol}</span>
    </span>
    <button onClick={handleEditClick}>Edit</button>
  </li>
);
```

**Pembahasan:** JSX boleh disimpan di variabel. Awalnya `playerName` berisi `span`. Jika `isEditing` benar (cukup `if (isEditing)`, singkatan dari memeriksa nilai *truthy*), nilainya diganti `input` bertipe teks yang wajib diisi (atribut `required`). Variabel ditampilkan di JSX dengan kurung kurawal.

Hasilnya: klik Edit membuat nama hilang dan input muncul. Belum ada cara menyimpannya, dan input belum berisi nama saat ini. Itu fitur berikutnya; langkah pertama ini hanya membuat komponen interaktif.

## Output

Setelah klik "Edit", input menggantikan nama (`/?demo=bab04-game&stage=isolation`):

![Input muncul setelah Edit diklik](../../assets/img/bab04-g-edit.png)

## Ringkasan

- State boolean `isEditing` menentukan tampilan.
- Fungsi `handleEditClick` mengubah state; JSX bersyarat via variabel.
