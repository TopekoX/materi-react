# Menangani Event

> **Sesuai video:** Section 3 · lecture 49 "Reacting to Events [Core Concept]"

## Pengantar

Tombol sudah ada; langkah berikutnya membuatnya **melakukan sesuatu saat diklik**. Tujuan akhirnya menampilkan konten berbeda di bawah tombol. Dari sini kita belajar **bereaksi terhadap event**.

## Cara vanilla JavaScript (tidak dipakai di React)

Di JavaScript biasa kamu memilih tombol dengan `querySelector('button')`, lalu memasang pendengar lewat `addEventListener('click', () => {...})`. Itu **kode imperatif**. Di React kita ingin **kode deklaratif** dan tidak berinteraksi dengan DOM secara langsung; kita biarkan React yang mengerjakannya.

## Prop `onClick`

Di React, pendengar event dipasang lewat **prop khusus** pada elemen: **`onClick`**. Ia disebut prop karena elemen bawaan pun pada dasarnya komponen yang sudah disediakan dan dimengerti React. Banyak prop `on...` lain tersedia (ketik `on` lalu Ctrl + Spasi di editor untuk melihat daftarnya), dan tidak semuanya masuk akal untuk semua elemen. `onClick` bisa dipasang di elemen apa saja, bukan hanya tombol (misalnya `li`).

**Nilai prop event adalah sebuah fungsi**, yaitu fungsi yang akan dijalankan ketika event terjadi. Kita bisa mendefinisikan fungsi **di dalam fungsi komponen** (ingat sub-bab Fungsi di Dalam Fungsi di Bab 2), dan fungsi dalam itu hanya bisa dipanggil dari dalam komponen, yang memang cukup untuk kita.

```jsx
export default function TabButton({ children }) {
  function handleClick() {
    console.log('Hello World!');
  }

  return (
    <li>
      <button onClick={handleClick}>{children}</button>
    </li>
  );
}
```

**Pembahasan:**

- `handleClick`: nama bebas, tetapi **konvensi umum** adalah `handle` + nama event. Alternatif yang juga sering: `clickHandler` (nama event dulu, baru `Handler`).
- **Jangan beri tanda kurung** pada `onClick={handleClick}`. Kita mengoper **fungsinya sebagai nilai**, supaya **React yang menjalankannya** nanti saat tombol diklik. Dengan kurung (`handleClick()`), fungsi dijalankan saat baris itu dieksekusi, yaitu saat komponen dirender, bukan saat diklik, dan itu tidak diinginkan. (Ini kelanjutan "fungsi sebagai nilai" dari Bab 2.)

## Output

Buka developer tools lalu klik tombol: muncul "Hello World!" setiap kali klik, dengan penghitung naik di console. Demo tahap ini: `/?demo=bab03-steps&step=event`.

![Klik tombol mencetak Hello World di console](../../assets/img/bab03-s-event.png)

```text
Hello World!
Hello World!   (setiap klik bertambah satu baris)
```

Ini langkah pertama menuju aplikasi yang lebih interaktif.

## Ringkasan

- Event dipasang lewat prop `onClick` (dan prop `on...` lain), bukan `addEventListener`.
- Nilai prop adalah fungsi; operkan namanya **tanpa tanda kurung**.
- Konvensi nama fungsi: `handleClick` atau `clickHandler`.
