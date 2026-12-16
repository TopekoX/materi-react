# Debugger Browser & Breakpoint

> **Sesuai video:** Section 7 · lecture 129 "Using the Browser Debugger & Breakpoints"

## Pengantar

Tidak semua bug memunculkan pesan error. Ada **kesalahan logika**: aplikasi berjalan, tetapi hasilnya salah. Untuk ini kita memakai **breakpoint** di developer tools: eksekusi dihentikan di baris tertentu sehingga nilai sebenarnya bisa diperiksa.

## Gejala

Di `/?demo=bab06&step=string`, ubah *Initial Investment* menjadi `15000`. Angkanya "meledak":

![Angka tabel meledak dan muncul NaN](../../assets/img/bab06-string.png)

```text
1 | $150,002,100 | $900 | $900 | $150,001,200
2 | $1,500,021,009,001,326 | $9,000,126 | ...
```

## Berpikir logis dulu

Bagian mana yang mungkin bertanggung jawab?

- Saat dimuat semuanya benar, jadi fungsi perhitungan dan pembuatan tabel kemungkinan tidak salah.
- Kerusakan hanya terjadi setelah nilai diubah. Jadi curigai pengambilan input: `handleChange` di `App`, tempat state dinaikkan (*lifted up*).

```jsx
[inputIdentifier]: newValue,   // bug
```

## Memasang breakpoint

1. Buka DevTools → tab **Sources** (ada di semua browser modern).
2. Di bawah `localhost` ada folder `src` yang strukturnya sama dengan proyek. Buka `App.jsx` (bila ada dua, pilih yang isinya sama dengan kode aslimu).
3. **Klik nomor baris** di `handleChange` untuk memasang breakpoint.
4. Ubah input. Eksekusi berhenti, halaman meredup, muncul *Paused in debugger*.
5. Arahkan kursor ke variabel (misalnya `newValue`) untuk melihat nilainya.

Tombol kontrol debugger: **masuk ke fungsi** (*step into*), **keluar dari fungsi** (*step out*), dan **lanjut ke pernyataan berikutnya** (*step over*); ada juga *resume* untuk melanjutkan.

Di sini `newValue` terlihat bertanda kutip: **string**. Lalu lepas breakpoint itu dan pasang satu di awal `calculateInvestmentResults` di `investment.js`, kemudian melangkah masuk ke loop. `initialInvestment` juga string, dan pada baris penjumlahan:

```js
investmentValue += interestEarnedInYear + annualInvestment;
```

dua angka ditambahkan ke sebuah **string**, sehingga hasilnya disambung sebagai teks.

!!! note "Tanpa screenshot DevTools"
    Alat yang saya pakai tidak bisa memotret panel DevTools. Sebagai bukti, fungsi `calculateInvestmentResults` versi demo saya jalankan dengan Node, memakai `initialInvestment: '15000'` (string) dan `duration: 3`:

```text
{ year: 1, interest: 900, valueEndOfYear: '150002100', annualInvestment: 1200 }
{ year: 2, interest: 9000126, valueEndOfYear: '1500021009001326', annualInvestment: 1200 }
```

`interest` tetap angka (perkalian mengubah string menjadi angka), sedangkan `valueEndOfYear` bertanda kutip: string.

## Perbaikan

Ubah input menjadi angka sebelum disimpan, dengan menambahkan `+`:

```jsx
  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: +newValue,
    }));
  }
```

**Output** setelah diperbaiki, dengan input `15000`:

![Angka tabel kembali wajar](../../assets/img/bab06-diperbaiki.png)

!!! note
    Di `App.jsx` demo ada `stringBug ? newValue : +newValue` supaya kedua keadaan bisa dibuka.

## Ringkasan

- Kesalahan logika: persempit dulu dengan penalaran, lalu pasang breakpoint.
- Nilai dari `<input>` selalu string; konversi dengan `+`.
