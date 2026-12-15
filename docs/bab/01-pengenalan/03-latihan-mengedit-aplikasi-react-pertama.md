# Latihan: Mengedit Aplikasi React Pertama

Teori lebih mudah dipahami setelah dipraktikkan. Sub-bab ini berisi latihan kecil: menambah satu tombol baru ke aplikasi React yang sudah ada. Kamu belum perlu paham semua kodenya; cukup mengikuti pola yang sudah terlihat. Tujuannya agar kamu merasakan sendiri bahwa mengubah aplikasi React itu tidak serumit kelihatannya.


**Tugas:** pada versi aplikasi yang diperbarui (array `contents` kini punya **entri keempat**), tambahkan **tombol keempat** yang menampilkan konten entri tersebut saat diklik.

Kamu belum belajar React secara formal, tetapi dari contoh tadi pola kodenya sudah terbaca. Cobalah sendiri dulu, lalu cocokkan.

**Langkah 1 — Salin tombol terakhir** dan tempel di akhir `<menu>`, beri teks bebas.

```jsx
<button
  className={activeContentIndex === 2 ? 'active' : ''}
  onClick={() => setActiveContentIndex(2)}
>
  React vs JS
</button>
```

Jika dicoba sekarang, tombol ketiga dan keempat **aktif bersamaan** dan klik tombol baru menampilkan konten tombol ketiga. Penyebabnya: yang disalin ikut membawa logika tombol ketiga (angka `2`).

**Langkah 2 — Ubah logika klik.** `setActiveContentIndex(2)` menjadi `setActiveContentIndex(3)`. Array dimulai dari indeks 0, sehingga item keempat berindeks **3**.

**Langkah 3 — Ubah kondisi class.** `activeContentIndex === 2` menjadi `activeContentIndex === 3`, agar tombol ini hanya ditandai aktif ketika state bernilai 3.

**Hasil akhir:**

```jsx
<button
  className={activeContentIndex === 3 ? 'active' : ''}
  onClick={() => setActiveContentIndex(3)}
>
  React vs JS
</button>
```

**Output (browser)**, sebelum dan sesudah menekan tombol keempat:

![Tab awal dengan empat tombol](../../assets/img/bab01-tab-awal.png)

![Setelah tombol React vs JS diklik](../../assets/img/bab01-tab-keempat.png)

Tidak perlu menyentuh logika lain: daftar di bawah otomatis ikut karena sudah membaca `contents[activeContentIndex]`. Itulah keuntungan pendekatan deklaratif.

!!! note
    Jika belum bisa mengerjakannya sendiri, itu wajar. Kamu memang baru melihat satu contoh dan belum mempelajari React dari dasar.
