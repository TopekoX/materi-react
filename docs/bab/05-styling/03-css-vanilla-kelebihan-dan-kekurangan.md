# CSS Vanilla: Kelebihan dan Kekurangan

> **Sesuai video:** Section 6 · lecture 108 "Styling React Apps with Vanilla CSS - Pros & Cons"

## Pengantar

"Vanilla CSS" berarti CSS biasa tanpa paket atau konvensi tambahan. Sebelum melihat teknik lain, pahami dulu untung-ruginya.

## Kelebihan

- **CSS terpisah dari JSX.** Kode gaya tidak bercampur dengan kode komponen.
- **Ditulis seperti CSS yang sudah kamu kenal**, tanpa konvensi khusus.
- **Mudah dibagi kerja.** Kamu bisa mengerjakan komponen dan JSX, sementara desainer atau rekan lain mengerjakan file CSS-nya.

## Kekurangan

- **Harus bisa CSS** (kecuali ada rekan yang menulisnya).
- **Tidak ter-scope ke komponen.** Aturan CSS yang diimpor bisa mengenai elemen di komponen lain sehingga gaya bisa bentrok. Ini dibuktikan di sub-bab berikutnya.

## Ringkasan

| Kelebihan | Kekurangan |
|---|---|
| Terpisah dari JSX | Perlu menguasai CSS |
| CSS biasa | Aturan berlaku global, bisa bentrok |
| Bisa dikerjakan orang berbeda | |
