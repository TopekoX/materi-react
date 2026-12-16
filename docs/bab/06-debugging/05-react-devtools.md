# React Developer Tools

> **Sesuai video:** Section 7 · lecture 131 "Using the React DevTools (Browser Extension)"

## Pengantar

**React Developer Tools** adalah ekstensi browser yang memudahkan hidup developer React. Cari "React DevTools", lalu pasang dari halaman ekstensinya. Setelah terpasang, developer tools di tab **non-private** punya dua tab baru:

- **Profiler**: terutama untuk mencari masalah performa; dibahas di section tentang optimasi.
- **Components**: yang dipakai sekarang.

## Tab Components

Ia menampilkan **pohon komponen** aplikasi:

```mermaid
flowchart TD
    App --> Header
    App --> UserInput
    App --> Results
```

Yang bisa dilakukan:

- **Arahkan kursor** ke komponen: bagian UI yang dirender komponen itu disorot di halaman.
- **Ikon roda gigi**: atur tampilan (mode warna, kepadatan, apakah pohon terbuka secara default).
- **Klik komponen**: lihat props-nya. Contoh: `UserInput` menerima `onChange` (fungsi `handleChange`) dan `userInput` (objek).
- **Edit props** dan lihat dampaknya di UI.
- **Hooks**: `App` memakai `useState`; nilainya juga bisa diedit, misalnya `duration` menjadi 12, dan UI langsung berubah.

Aplikasi yang diamati:

![Aplikasi yang komponennya diperiksa di React DevTools](../../assets/img/bab06-awal.png)

!!! note "Tanpa screenshot ekstensi"
    Panel ekstensi tidak bisa dipotret dengan alat yang saya pakai, jadi gambar di atas adalah aplikasinya, bukan panel DevTools. Buka `/?demo=bab06` dan coba sendiri.

!!! note "Latihan"
    Section ditutup *Coding Exercise 20: Fix Errors*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- Tab Components memperlihatkan pohon komponen, props, dan state, serta bisa mengeditnya.
