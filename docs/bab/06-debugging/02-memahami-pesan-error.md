# Memahami Pesan Error React

> **Sesuai video:** Section 7 · lecture 128 "Understanding React Error Messages"

## Pengantar

Aplikasi berjalan normal sampai kamu memasukkan **durasi 0 atau negatif**. Saat itu layar menjadi kosong. Melihat banyak teks merah di console mudah membuat panik, tetapi sebagian besar pesan error React sebenarnya sangat membantu.

## Membaca pesan utama

Di `/?demo=bab06&step=crash`, ubah *Duration* menjadi `0`. Seluruh isi `#root` hilang (jumlah anaknya `0`) dan console berisi (dipotong):

```text
TypeError: Cannot read properties of undefined (reading 'valueEndOfYear')
    at Results (http://localhost:5173/src/demos/bab06/steps/ResultsCrash.jsx:21:40)
    at Object.react_stack_bottom_frame (.../react-dom_client.js:20257:20)
    ...

An error occurred in the <Results> component. Consider adding an error boundary ...
```

- **Pesan utama** muncul di awal: gagal membaca properti `valueEndOfYear` karena objek yang diakses bernilai `undefined`.
- Petunjuk pertama: cari di kode yang mengakses `valueEndOfYear`, yaitu `Results.jsx`.

## Stack trace

Baris-baris `at ...` di bawah pesan adalah **stack trace**: daftar eksekusi kode yang menuju error. Baris teratas menunjuk fungsi `Results`, nomor baris, lalu nomor kolom. Nomor baris biasanya yang paling penting. Baris dari `react-dom` adalah internal React.

## Menelusuri akar masalah

Baris yang ditunjuk itu sendiri **benar**:

```jsx
  const initialInvestment =
    results[0].valueEndOfYear - results[0].interest - results[0].annualInvestment;
```

Masalahnya `results[0]` bernilai `undefined`. Jadi kita telusuri tempat `results` diisi:

```jsx
  const results = [];
  calculateInvestmentResults(input, results);
```

`results` dibuat kosong, lalu **dikirim sebagai argumen** dan diisi dari dalam fungsi:

```js
export function calculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturn, duration }, results) {
  let investmentValue = initialInvestment;

  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    investmentValue += interestEarnedInYear + annualInvestment;
    results.push({
      year: i + 1,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: annualInvestment,
    });
  }
}
```

Elemen hanya ditambahkan di dalam `for`, yang berjalan selama `i < duration`. Bila durasi 0 atau negatif, loop tidak pernah berjalan, array tetap kosong, dan `results[0]` tidak ada.

## Perbaikan: pengaman (*guard*)

```jsx
  if (results.length === 0) {
    return <p className="center">Invalid input data provided.</p>;
  }
```

`return` lebih awal membuat kode di bawahnya tidak dijalankan, sehingga `results[0]` hanya dibaca bila memang ada. Paragraf diberi class `center` untuk tampilan.

**Output** (`/?demo=bab06&step=string`, durasi `0`):

![Pesan Invalid input data provided menggantikan crash](../../assets/img/bab06-invalid.png)

Aplikasi tidak lagi crash, tidak ada error di console, dan pengguna tahu apa yang salah.

## Ringkasan

1. Baca pesan utama, lalu stack trace untuk file dan baris.
2. Baris yang error belum tentu penyebabnya: telusuri dari mana nilai berasal.
3. Lindungi kode dari data kosong.
