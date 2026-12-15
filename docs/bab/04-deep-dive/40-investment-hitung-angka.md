# Menghitung Nilai & Menangani Angka dengan Benar

> **Sesuai video:** Section 5 · lecture 103 "Computing Values & Properly Handling Number Values"

## Pengantar

Kita turunkan data hasil dengan `calculateInvestmentResults` di dalam `Results`.

## Menghitung hasil

```jsx
import { calculateInvestmentResults } from '../util/investment.js';

export default function Results({ input }) {
  const resultsData = calculateInvestmentResults(input);
  console.log(resultsData);
  /* ... */
}
```

Prop `input` adalah state input pengguna dan bentuknya cocok dengan yang diharapkan fungsi. (Jika kamu mengelola state dengan cara lain atau memakai nama properti berbeda, buat objek input dengan bentuk yang sesuai terlebih dulu.) Menurunkan nilai dari state adalah sesuatu yang akan sering kamu lakukan di React.

Di konsol kita mendapat **array berisi 10 elemen** (indeks 0 dan seterusnya), satu per tahun. Tiap elemen berisi jumlah yang diinvestasikan pada tahun itu (sama tiap tahun), **bunga tahun itu** (berbeda tiap tahun), dan **nilai investasi di akhir tahun**: investasi awal + investasi tahunan + bunga, termasuk bunga tahun-tahun sebelumnya.

## Bug: angka menjadi string

Setelah mengubah investasi awal, hasilnya **aneh**: bunga terlihat salah, nilai akhir tahun salah, dan mulai suatu titik menjadi *NaN* (bukan angka). Penyebabnya:

> Di JavaScript, **nilai yang diambil dari input selalu bertipe string**, bahkan bila `type="number"`.

Di `calculateInvestmentResults` kita melakukan perhitungan dengan string. Bila salah satu operan operator `+` adalah string, JavaScript **tidak menjumlahkan angka**, melainkan **menyambung (concatenate)** string. Itu menghasilkan angka super panjang yang sebenarnya bukan angka, melainkan string yang disambung. Di tahun pertama, misalnya, 15000 (investasi awal) dan 2100 digabung sebagai teks.

**Output bug nyata** (demo `/?demo=bab04-investment&bug=1`, setelah mengubah investasi awal menjadi 15000):

![Bug: angka disambung sebagai string](../../assets/img/bab04-inv-bug.png)

Baris pertama tabel di demo menjadi `Investment Value $150,002,100` (string "15000" + "2100" dst.), bukan $17,100.

## Perbaikan

Di `App`, tempat nilai dari pengguna disimpan, tambahkan **tanda plus** di depan nilai baru, yang memaksa konversi string menjadi angka:

```jsx
function handleChange(inputIdentifier, newValue) {
  setUserInput((prevUserInput) => ({
    ...prevUserInput,
    [inputIdentifier]: +newValue,
  }));
}
```

Setelah itu bug hilang dan kita mendapat angka yang benar.

**Output setelah perbaikan** (`/?demo=bab04-investment`, investasi awal 15000):

![Perhitungan benar setelah konversi ke angka](../../assets/img/bab04-inv-ubah.png)

Baris pertama tahun 1: `$17,100`, bunga `$900`, total bunga `$900`, modal `$16,200`.

## Ringkasan

- `event.target.value` selalu string; konversi dengan `+nilai` sebelum menghitung.
- Operator `+` pada string menyambung, bukan menjumlah.
