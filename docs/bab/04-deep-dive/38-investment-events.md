# Menangani Event & Two-Way Binding

> **Sesuai video:** Section 5 · lecture 101 "Handling Events & Using Two-Way-Binding"

## Pengantar

Untuk mengambil dan menyimpan nilai yang diketik pengguna, kita kelola **state** di komponen `UserInput`.

## Satu state berupa objek

Boleh mengelola empat state terpisah atau satu objek yang menggabungkan semua nilai input. Instruktur memilih objek (keduanya boleh):

```jsx
import { useState } from 'react';

export default function UserInput() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });
  /* ... */
}
```

Nilai awal (default) bebas: 10000, 1200, 6 (persen), dan 10 (tahun). Hasil `useState` di-destructure menjadi `userInput` dan `setUserInput`, nama yang menggambarkan isi state: input dari pengguna.

## Fungsi `handleChange` generik

Alih-alih empat fungsi, satu fungsi generik yang bisa dipakai semua input:

```jsx
function handleChange(inputIdentifier, newValue) {
  setUserInput((prevUserInput) => {
    return {
      ...prevUserInput,
      [inputIdentifier]: newValue,
    };
  });
}
```

**Pembahasan:**

- Ia menerima dua parameter: **pengenal input** (`inputIdentifier`, salah satu dari `initialInvestment`, `annualInvestment`, `expectedReturn`, atau `duration`) dan **nilai baru**.
- Hanya satu dari empat properti yang berubah, dan properti lain tidak boleh hilang, sehingga pembaruan **bergantung pada state lama**: pakai **bentuk fungsi** dan **sebar** (`...prevUserInput`) objek lama ke objek baru, lalu timpa satu properti lewat sintaks kunci dinamis `[inputIdentifier]`.

## Menghubungkan ke input

Jika kita langsung menulis `onChange={handleChange}`, itu tidak akan bekerja: React memanggilnya dengan **satu** argumen, objek event, padahal kita ingin dua argumen (pengenal dan nilai). Gunakan trik fungsi anonim dari Bab 3:

```jsx
<input
  type="number"
  required
  value={userInput.initialInvestment}
  onChange={(event) => handleChange('initialInvestment', event.target.value)}
/>
```

- Pengenal untuk input pertama adalah string `'initialInvestment'`.
- Nilai berasal dari `event.target.value`: objek event (diberikan React ke fungsi anonim yang dioper ke `onChange`) punya `target` yang merujuk ke input, dan `value` adalah nilai yang diketik.
- Prop **`value`** mengembalikan nilai (awal maupun terbaru) ke input.

Ulangi untuk input lain dengan pengenal masing-masing: `annualInvestment`, `expectedReturn`, `duration`. Terakhir, pakai `UserInput` di `App` di bawah `Header`. Karena `Header` dan `UserInput` adalah elemen bersaudara, bungkus dengan Fragment.

Sekarang bagian input muncul dan nilainya bisa diubah. Langkah berikutnya: menghitung hasil dan menampilkannya dalam tabel.

## Ringkasan

- Satu state objek + `handleChange` generik dengan kunci dinamis.
- Fungsi anonim memungkinkan mengirim pengenal dan nilai.
