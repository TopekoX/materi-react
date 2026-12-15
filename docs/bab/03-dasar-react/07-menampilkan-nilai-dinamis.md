# Menampilkan Nilai Dinamis

> **Sesuai video:** Section 3 · lecture 41 "Using & Outputting Dynamic Values [Core Concept]"

## Pengantar

Sebelum membuat komponen lagi, kita pelajari cara menampilkan **konten dinamis** di JSX, bukan hanya konten statis. Di komponen `Header`, kita ingin kata "Fundamental" pada teks "Fundamental React concepts..." **berganti secara acak** antara tiga kata: *Fundamental*, *Crucial*, *Core*. Menampilkan konten dinamis sangat sering dibutuhkan di React.

## Data yang disiapkan

Instruktur menyediakan lima baris kode (di `App.jsx`, kemudian dipindah ke `Header.jsx`): daftar kata dan fungsi pembuat angka acak.

```jsx
const reactDescriptions = ['Fundamental', 'Crucial', 'Core'];

function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}
```

`genRandomInt(max)` menghasilkan bilangan bulat acak dari 0 sampai `max`. Dipakai sebagai **indeks acak** ke array `reactDescriptions`.

## Kurung kurawal tunggal: nilai dinamis

Di JSX, **sepasang kurung kurawal** (`{ }`), baik di antara tag elemen maupun sebagai nilai atribut, memberi tahu JSX/React bahwa di sana kita menampilkan **nilai dinamis**. Di dalamnya boleh **ekspresi JavaScript apa pun**; ia dieksekusi dan **hasilnya** yang ditampilkan. Misalnya `{1 + 1}` menampilkan `2`.

```jsx
export default function Header() {
  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {reactDescriptions[genRandomInt(2)]} React concepts you will need for almost any app you are going to build!
      </p>
    </header>
  );
}
```

**Pembahasan:** `genRandomInt(2)` dipanggil dengan 2 karena ada tiga kata (indeks 0, 1, 2), dan indeks terakhir adalah 2. Hasilnya dipakai untuk mengambil kata dari array. Tulis nama fungsi dengan benar (instruktur sempat salah menulis `getRandomInt`, padahal namanya `genRandomInt`).

Teks ini **dibuat ulang setiap halaman dimuat ulang**, karena saat itulah komponen `Header` dibuat dan fungsinya dijalankan React.

## Praktik baik: ekspresi di luar JSX

Kamu boleh menarik ekspresi itu keluar dari JSX dan menyimpannya di variabel atau konstanta, lalu merujuknya:

```jsx
export default function Header() {
  const description = reactDescriptions[genRandomInt(2)];

  return (
    <header>
      <img src={reactImg} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>{description} React concepts you will need for almost any app you are going to build!</p>
    </header>
  );
}
```

Hasilnya sama, tetapi JSX **lebih ramping**. Instruktur menyebut ini umumnya dianggap praktik yang baik.

**Output** (kata awal bisa berbeda tiap muat ulang):

![Header dengan kata acak](../../assets/img/bab03-s-dynamic.png)

## Ringkasan

- `{ }` di JSX = tampilkan hasil ekspresi JavaScript.
- Boleh di antara tag maupun di nilai atribut.
- Sebaiknya hitung nilai di luar JSX, lalu rujuk lewat variabel/konstanta.
