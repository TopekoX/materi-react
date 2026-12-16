# Tailwind CSS: Kelebihan dan Kekurangan

> **Sesuai video:** Section 6 · lecture 125 "Tailwind CSS: Pros & Cons"

## Pengantar

Penutup section: kapan Tailwind cocok, dan apa harga yang dibayar.

## Daftar class panjang, tetapi bisa disembunyikan

Banyak developer tidak suka daftar class yang panjang. Namun Tailwind cocok dengan React: class panjang cukup ditulis **sekali** di komponen reusable seperti `Input`, lalu pemakaiannya tetap ringkas.

## Kelebihan

- Tidak harus menguasai CSS.
- Pengembangan cepat; class penting cepat hafal, apalagi dengan ekstensi saran class.
- Tidak ada bentrok gaya, karena kamu tidak menulis aturan global sendiri.
- Sangat bisa dikonfigurasi dan diperluas.

## Kekurangan

- Nilai `className` panjang.
- Mengubah gaya berarti mengedit JSX (tidak ada pemisahan tegas).
- Cenderung muncul banyak komponen pembungkus kecil; tanpa itu, kamu akan banyak salin-tempel.

## Pilihan instruktur

Semua pendekatan punya kelebihan dan kekurangan; pilih sesuai selera. **Untuk kursus ini instruktur sebagian besar tetap memakai vanilla CSS**, agar fokus pada React dan tidak perlu menulis class tambahan.

!!! note "Latihan"
    Section ini ditutup *Coding Exercise 19: Dynamic Styles* (tanpa transkrip).

## Ringkasan

| Teknik | Ter-scope? | Gaya dinamis |
|---|---|---|
| Vanilla CSS | Tidak | class bersyarat |
| Inline style | Ya (per elemen) | objek `style` + ternary |
| CSS Modules | Ya (class) | class bersyarat dari `classes` |
| Styled Components | Ya | props (`$invalid`) |
| Tailwind | Utility class, tanpa aturan global sendiri | susun string class |
