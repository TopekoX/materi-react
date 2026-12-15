# Kapan Sebaiknya Memecah Komponen?

> **Sesuai video:** Section 4 · lecture 63 "When Should You Split Components?"

## Pengantar

Mari kembali ke komponen, di proyek demo yang sama. Seberapa besar sebuah komponen sebaiknya? Kemampuan mengenali tempat yang baik untuk komponen baru, dan memecah komponen besar menjadi komponen kecil dengan tanggung jawab terpisah, adalah keterampilan penting bagi setiap developer React.

## Tanda 1: terlalu banyak tanggung jawab

Lihat JSX di `App`. Komponen akar ini melakukan banyak hal:

- merender bagian *core concepts* dan semua itemnya,
- mengelola tombol-tombol tab dan bagian interaktif di bawah,
- mengelola **state** untuk area interaktif itu (`selectedTopic`),
- mengimpor data *core concept* dari `data.js`.

Untuk aplikasi sederhana ini tidak masalah, tetapi **satu komponen yang menangani hal yang begitu berbeda** biasanya pertanda kamu perlu memecahnya menjadi beberapa sub-komponen yang lebih kecil.

## Tanda 2: render ulang yang tidak perlu

Ada tanda lain yang bisa kamu amati langsung. Saat salah satu tombol tab diklik, teks di bagian atas (*"Fundamental/Crucial/Core React concepts..."*) **sesekali berubah**. Sebabnya:

1. State `selectedTopic` dikelola di `App`.
2. Seperti yang dipelajari di Section 3, setiap state berubah, **fungsi komponen pemilik state dieksekusi ulang** supaya React tahu apa yang berubah di JSX.
3. Komponen `Header` dipakai di dalam `App`, sehingga fungsi `Header` **ikut dieksekusi ulang** setiap kali `App` dieksekusi.
4. Di `Header`, kita membuat angka acak, jadi setiap eksekusi ulang menghasilkan kata acak baru.

Itu sinyal bahwa mungkin state `selectedTopic` **dikelola di komponen yang salah**, dan kita perlu memecah `App`. Itulah yang dilakukan di sub-bab berikutnya.

```mermaid
flowchart TD
    S["State selectedTopic di App"] -->|berubah| A["App dieksekusi ulang"]
    A --> H["Header ikut dieksekusi ulang"]
    A --> C["CoreConcepts ikut dieksekusi ulang"]
    H --> R["Kata acak berubah (tidak diinginkan)"]
```

## Ringkasan

- Satu komponen dengan banyak tanggung jawab = kandidat untuk dipecah.
- Bila state berubah, komponen pemilik dan seluruh anaknya dieksekusi ulang; state yang diletakkan terlalu tinggi memicu render yang tidak perlu.
