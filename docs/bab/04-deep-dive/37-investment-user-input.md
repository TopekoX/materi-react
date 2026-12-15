# Memulai Komponen User Input

> **Sesuai video:** Section 5 · lecture 100 "Getting Started with a User Input Component"

## Pengantar

Langkah berikutnya: komponen yang menangani **input pengguna**, karena kita butuh input untuk menghitung data hasil. Sesuai prinsip React, aplikasi dipecah menjadi komponen dengan tanggung jawab masing-masing. Mengambil input pengguna adalah fitur terpisah, jadi dibuat komponen terpisah.

## Struktur

```jsx
export default function UserInput() {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial Investment</label>
          <input type="number" required />
        </p>
        <p>
          <label>Annual Investment</label>
          <input type="number" required />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input type="number" required />
        </p>
        <p>
          <label>Duration</label>
          <input type="number" required />
        </p>
      </div>
    </section>
  );
}
```

**Pembahasan:**

- Dikembalikan `section` (bisa juga `form`, tetapi bekerja dengan elemen form dan input pengguna dibahas lebih dalam di section khusus nanti) dengan `id="user-input"`, ID yang dicari `index.css`.
- `div` ber-`className="input-group"` (kelas di CSS, ditulis `className` seperti di Bab 3) mengelompokkan beberapa pasangan label-input di satu baris. Setiap pasangan dibungkus paragraf.
- Empat input: **investasi awal**, **investasi tahunan** (jumlah yang diinvestasikan tiap tahun setelah investasi awal), **pengembalian yang diharapkan** (tingkat pengembalian per tahun), dan **durasi** (berapa lama investasi ditahan).
- `type="number"` memengaruhi tampilan dan cara kerja input. `required` (ditulis tanpa `={true}`, lebih singkat) mewajibkan nilai diisi.

Selanjutnya, kita butuh logika untuk **mengambil nilai** yang diketik pengguna dan **mencerminkannya kembali** ke input: two-way binding dari sub-bab tentang input di proyek Tic-Tac-Toe.

## Ringkasan

- Komponen `UserInput` mengelompokkan empat input ke dalam `section#user-input`.
- Kelas `input-group` mensejajarkan pasangan label-input.
