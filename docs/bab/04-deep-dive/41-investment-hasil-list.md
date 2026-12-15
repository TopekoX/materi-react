# Menampilkan Hasil dalam List & Menurunkan Nilai Lain

> **Sesuai video:** Section 5 · lecture 104 "Outputting Results in a List & Deriving More Values"

## Pengantar

Setelah hasil benar, kita tampilkan dalam **tabel**, bukan di konsol.

## Struktur tabel

Di `Results`, tampilkan elemen `table` (ada di HTML dan karenanya di JSX) dengan `id="result"` (dicari CSS). Isinya `thead` dengan satu baris judul lima kolom:

- **Year**: tahun hasil itu,
- **Investment Value**: nilai di akhir tahun,
- **Interest (Year)**: bunga yang diperoleh pada tahun itu,
- **Total Interest**: total bunga sepanjang tahun-tahun sampai saat itu,
- **Invested Capital**: total modal yang diinvestasikan sampai tahun itu.

Lalu `tbody` yang barisnya dihasilkan **dinamis dengan `map`** dari array `resultsData`, seperti yang dipelajari di Bab 3:

```jsx
<tbody>
  {resultsData.map((yearData) => {
    const totalInterest =
      yearData.valueEndOfYear - yearData.annualInvestment * yearData.year - initialInvestment;
    const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

    return (
      <tr key={yearData.year}>
        <td>{yearData.year}</td>
        <td>{formatter.format(yearData.valueEndOfYear)}</td>
        <td>{formatter.format(yearData.interest)}</td>
        <td>{formatter.format(totalInterest)}</td>
        <td>{formatter.format(totalAmountInvested)}</td>
      </tr>
    );
  })}
</tbody>
```

**Pembahasan:**

- `map` dijalankan untuk setiap entri `resultsData`. Mengembalikan `tr` dengan **`key`** (di sini `yearData.year`, yang unik per tahun).
- Lima `td` untuk lima kolom. Kolom pertama `yearData.year`; kolom kedua `yearData.valueEndOfYear`. Angka mentah terlihat kurang indah, jadi `formatter` (diimpor dari `investment.js`) memakai metode `format` untuk membuat tampilannya seperti mata uang: `formatter.format(nilai)`.
- Kolom bunga memakai `yearData.interest` (juga diformat).

## Nilai yang dihitung sendiri

**Total bunga** tidak disimpan di data, tetapi bisa dihitung: nilai akhir tahun dikurangi investasi tahunan × jumlah tahun, dikurangi **investasi awal**. Investasi awal juga tidak disimpan, tetapi bisa diturunkan dari **tahun pertama**: nilai akhir tahun pertama dikurangi bunga tahun pertama dan investasi tahunan.

```jsx
const initialInvestment =
  resultsData[0].valueEndOfYear - resultsData[0].interest - resultsData[0].annualInvestment;
```

Ia dihitung di awal komponen `Results`. **Modal total yang diinvestasikan** adalah kebalikan total bunga: nilai akhir tahun dikurangi total bunga.

Setelah disimpan, kelima kolom terisi, dan aplikasi (versi pertama) selesai. Masih ada beberapa masalah potensial yang diperbaiki di sub-bab berikutnya.

## Output

Tabel hasil dengan nilai awal (`/?demo=bab04-investment`):

![Tabel hasil investasi](../../assets/img/bab04-inv-hasil.png)

## Ringkasan

- Tabel baris dinamis lewat `map` dengan `key`.
- `formatter.format` mempercantik angka.
- Nilai seperti total bunga dan modal diturunkan dari data yang ada.
