# StrictMode

StrictMode adalah "pengawas" yang hanya aktif saat pengembangan untuk membantu menemukan bug tersembunyi. Kadang perilakunya mengejutkan (misalnya fungsi berjalan dua kali), jadi penting dipahami.


`StrictMode` adalah pembungkus pengembangan yang membantu menemukan bug tersembunyi. Pasang di titik masuk aplikasi.

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

**Output console** pada versi benar saat dibungkus StrictMode, setelah dua kali menekan tombol (hasil nyata):

```text
[render] ShoppingList dirender, jumlah item = 1      <- render awal
[render] ShoppingList dirender, jumlah item = 1      <- klik 1 (dijalankan dua kali)
[render] ShoppingList dirender, jumlah item = 1
[render] ShoppingList dirender, jumlah item = 2      <- klik 2 (dijalankan dua kali)
[render] ShoppingList dirender, jumlah item = 2
[render] ShoppingList dirender, jumlah item = 3
[render] ShoppingList dirender, jumlah item = 3
```

**Bukti yang bisa dilihat di layar** (demo `source/src/demos/bab06-strict`). Komponen menghitung berapa kali fungsinya dipanggil. Tanpa StrictMode (`/?demo=bab06-strict`), setelah tombol diklik dua kali fungsi dipanggil **3 kali** (1 render awal + 2 klik):

![Tanpa StrictMode, fungsi dipanggil 3 kali](../../assets/img/bab06-strict-off.png)

Dengan StrictMode (`/?demo=bab06-strict&strict=1`), skenario yang sama menghasilkan **6 kali** (tiap render dijalankan dua kali):

![Dengan StrictMode, fungsi dipanggil 6 kali](../../assets/img/bab06-strict-on.png)

Hitungan klik di kedua gambar sama (2). Hanya jumlah pemanggilan fungsi yang berbeda, dan itu hanya terjadi saat development.

**Pembahasan:**

- Di mode pengembangan, StrictMode **sengaja memanggil fungsi komponen dua kali** untuk tiap render agar efek samping yang tidak sengaja ketahuan (render yang benar tidak bergantung pada jumlah pemanggilan).
- Fungsi komponen harus **murni**: untuk props dan state yang sama, hasilnya sama dan tidak mengubah apa pun di luar dirinya.
- Hanya terjadi di development; build produksi tidak melakukannya. Jadi dua log per render **bukan bug**.
- Catatan: pada pengamatan di atas, log render pertama saat halaman dimuat hanya tercatat satu kali di tool pembaca console; di console browser biasa pemanggilan kedua tampil redup.
