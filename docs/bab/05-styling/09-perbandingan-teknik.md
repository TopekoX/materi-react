# Perbandingan Teknik

Setelah mengenal semua teknik, tabel ini membantu memilih yang paling cocok untuk kebutuhanmu.


| Teknik | Ter-scope? | Gaya dinamis | Catatan |
|---|---|---|---|
| CSS biasa | Tidak | Ganti `className` | Paling sederhana, hati-hati bentrok |
| Inline style | Ya (per elemen) | Objek `style` | Tanpa `:hover`/media query |
| CSS Modules | Ya | Ganti `classes.x` | Tetap menulis CSS biasa |
| Tailwind | Ya (utilitas) | Susun string class | `className` panjang |

**Perbandingan hasil tampilan** keempat teknik pada form yang sama (kondisi awal). Hasilnya hampir identik; yang berbeda hanya cara menuliskannya.

| CSS biasa | Inline style |
|---|---|
| ![CSS biasa](../../assets/img/bab05-css-awal.png) | ![Inline style](../../assets/img/bab05-inline-awal.png) |
| **CSS Modules** | **Tailwind** |
| ![CSS Modules](../../assets/img/bab05-module-awal.png) | ![Tailwind](../../assets/img/bab05-tailwind-awal.png) |
