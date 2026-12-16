# React Strict Mode

> **Sesuai video:** Section 7 · lecture 130 "Understanding React's Strict Mode"

## Pengantar

**`StrictMode`** adalah komponen bawaan React yang membantu menangkap jenis bug tertentu lebih awal. Ia dibungkuskan di sekitar komponen lain.

## Bug yang disiapkan

Instruktur memindahkan array `results` ke **luar** fungsi komponen, tepat di bawah import:

```jsx
const results = [];

export default function Results({ input }) {
  calculateInvestmentResults(input, results);
```

Semuanya tampak baik saat dimuat. Tetapi begitu input diubah, tabel terus bertambah panjang:

![Tabel menjadi dua kali lebih panjang setelah input diubah](../../assets/img/bab06-global.png)

Jumlah baris sebelum dan sesudah mengubah input (hasil nyata): `before 10 after 20`. Console dipenuhi error key ganda:

```text
Encountered two children with the same key, `1`. Keys should be unique so that components maintain their identity across updates. [...]
```

## Mengaktifkan StrictMode

Biasanya di berkas masuk (`index.jsx`), membungkus `App`, walau boleh juga hanya sebagian komponen (misalnya `Results` saja):

```jsx
import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

(Di proyek `source/`, pembungkusan ini diaktifkan dengan `&strict=1` di URL.)

Salah satu hal terpenting yang dilakukan StrictMode: **setiap fungsi komponen dijalankan dua kali**. Ini hanya saat development; build produksi tidak melakukannya (menjalankan dua kali sedikit memengaruhi performa).

**Output** `/?demo=bab06&step=global&strict=1`, baru dimuat tanpa mengubah apa pun: sudah 20 baris.

![Dengan StrictMode, tabel langsung ganda saat dimuat](../../assets/img/bab06-strict.png)

StrictMode tidak memperbaiki bug dan tidak langsung memberi tahu penyebabnya, tetapi **memunculkan masalah seketika**.

## Akar masalah

Fungsi komponen dijalankan ulang setiap state induk berubah, tetapi kode di luar fungsi hanya dijalankan **sekali**. Jadi array yang sama di memori terus diisi dan tidak pernah dikosongkan.

## Perbaikan

Kembalikan array ke dalam komponen agar dibuat baru setiap eksekusi:

```jsx
export default function Results({ input }) {
  const results = [];
  calculateInvestmentResults(input, results);
```

Di demo, versi yang sudah diperbaiki dengan StrictMode tetap 10 baris.

## Ringkasan

- StrictMode menjalankan komponen dua kali (hanya di development) agar bug cepat terlihat.
- Jangan menyimpan data yang berubah di luar komponen.
