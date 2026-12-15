# Menampilkan List secara Dinamis

> **Sesuai video:** Section 3 · lecture 57 "Outputting List Data Dynamically"

## Pengantar

Aplikasi demo hampir selesai, tetapi kode di bagian **Core Concepts** masih bisa diperbaiki. Di `App`, kita menulis `CoreConcept` empat kali secara manual, karena array punya empat entri. Kelemahannya: **mengetik berulang**, dan juga **bisa rusak** bila sumber data berubah. Misalnya satu entri dikomentari: aplikasi tetap mencoba menampilkan empat elemen sehingga ada elemen yang rusak.

Lebih baik jumlah komponen **diturunkan dari jumlah item di array**: satu `CoreConcept` untuk tiap entri, otomatis.

## JSX bisa menampilkan array

JSX bisa menampilkan **array** nilai yang dapat dirender: array string (misalnya `['Hello', 'World']` tampil sebagai teks tersambung), atau array elemen JSX (misalnya dua paragraf). Tetapi JSX **tidak bisa** menampilkan array objek JavaScript biasa, karena tidak tahu bahwa `image` perlu dibungkus elemen gambar dan seterusnya.

Solusinya: **ubah array objek menjadi array elemen JSX** dengan method **`map`** (ingat Bab 2).

## `map` di JSX

```jsx
<ul>
  {CORE_CONCEPTS.map((conceptItem) => (
    <CoreConcept key={conceptItem.title} {...conceptItem} />
  ))}
</ul>
```

**Pembahasan:**

- `map` menerima fungsi (arrow function) yang dijalankan **untuk tiap item**; parameternya (`conceptItem`, nama bebas) berisi item itu.
- Di dalamnya kita **mengembalikan** komponen `CoreConcept` untuk item itu. Yang sebelumnya kita akses manual lewat indeks kini diperoleh otomatis lewat `map`.
- Seluruh kode manual tadi diganti satu pernyataan ini.

Sekarang jika entri keempat dikomentari, daftar menampilkan **tiga** item, dan jika dikembalikan jadi **empat**, **tanpa mengubah `App`**. Pola ini sangat umum: di aplikasi React kamu akan sering menampilkan **list data**, dan hampir selalu dengan `map`.

## Peringatan `key`

Developer tools menampilkan peringatan: *each child in a list should have a unique "key" prop*. Untuk menghilangkannya, tambahkan prop **`key`** ke komponen di dalam `map`, walau tidak kita pakai di dalam komponen. **`key` prop khusus yang dipahami dan dipakai React**; bisa dipasang pada elemen bawaan maupun komponen kustom. Nilainya harus **mengidentifikasi item list secara unik**, dan React memakainya di balik layar untuk **merender dan memperbarui list secara efisien**. Di sini `title` cukup karena unik tiap item. (Dibahas lebih dalam di bagian lanjutan kursus.)

**Output:** daftar tampil sama seperti sebelumnya, tetapi peringatan hilang.

![Daftar konsep hasil map](../../assets/img/bab03-s-list.png)

## Ringkasan

- Gunakan `array.map(item => <Komponen key=... />)` untuk menampilkan list.
- Berikan `key` unik ke setiap item list.
- Jumlah komponen kini mengikuti jumlah data.
