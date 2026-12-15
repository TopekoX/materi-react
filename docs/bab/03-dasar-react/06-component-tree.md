# Component Tree

> **Sesuai video:** Section 3 · lecture 40 "How React Handles Components & How It Builds A 'Component Tree'"

## Pengantar

Setelah punya komponen pertama, penting memahami **bagaimana isi komponen itu bisa sampai ke layar**. Dari sini terlihat cara React bekerja di balik layar, dan itu menjelaskan banyak aturan yang kamu jalani (huruf kapital, `createRoot`, dan lainnya).

## Langkah 1: periksa source halaman

Jika kamu membuka *view source* halaman yang berjalan, kamu **tidak menemukan** header maupun konten situs di sana: tidak ada gambar, judul, apa pun. Hanya ada metadata dan **satu file JavaScript yang dimuat**, yaitu `index.jsx` (yang sudah diubah). Itu konsisten dengan `index.html` di proyek yang juga memuat `index.jsx`; file `index.html` itulah yang dilayani ke pengunjung.

## Langkah 2: titik masuk aplikasi

`index.jsx` mengimpor komponen `App` dari `App.jsx` (yang diekspor di sana). **`import` dan `export` adalah fitur JavaScript biasa, bukan khusus React.**

```jsx
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const entryPoint = document.getElementById('root');
ReactDOM.createRoot(entryPoint).render(<App />);
```

> Kode di atas adalah gambaran dari penjelasan instruktur. Di `source/src/main.jsx` bentuknya `createRoot(document.getElementById('root')).render(...)`, dengan pilihan demo.

**Pembahasan:**

- Di sini ada JSX **yang tidak dikembalikan oleh fungsi**, melainkan dipakai **sebagai nilai/argumen** untuk method `render`. Ini **pengecualian penting**; hampir selalu JSX dipakai di dalam fungsi komponen. File ini adalah **titik masuk (entry point)**, tempat aplikasi React "menyala".
- **`createRoot`** (dari library **React DOM**, bagian dari React) menerima **elemen HTML yang sudah ada** di `index.html`, bukan dibuat React. Di sini `div` dengan `id="root"`, dipilih lewat `getElementById`.
- **`render`** dipanggil pada objek hasil `createRoot`. React lalu **menyuntikkan komponen `App` ke dalam elemen itu**, bersama seluruh isinya, termasuk komponen bertingkat (nested) dan isi mereka.

Itu sebabnya di tab *Elements* developer tools kamu melihat jauh lebih banyak daripada struktur HTML awal: semua elemen yang tampil ada **di dalam `div#root`**.

## Pohon komponen (component tree)

`createRoot` + `render` merender **satu komponen akar** (`App`), yang boleh berisi sebanyak apa pun komponen bersarang, yang masing-masing boleh berisi komponen anak lagi. Hasilnya hierarki yang sering disebut **pohon komponen**.

```mermaid
flowchart TD
    root["div#root di index.html"] --> App
    App --> Header
    App --> main["main (elemen bawaan)"]
```

**Komponen kustommu tidak muncul di DOM.** Di DOM hanya ada elemen HTML bawaan, misalnya `header` (huruf kecil), bukan komponen `Header` (kapital), dan tidak ada `App`. Pohon komponen hanya **dianalisis oleh React**, yang menggabungkan semua JSX dari semua komponen menjadi DOM akhir. Kamu mendapat kenyamanan bekerja dengan blok-blok terpisah, bukan satu file raksasa.

![Aplikasi yang membentuk component tree](../../assets/img/bab03-tab-jsx.png)

## Kenapa nama komponen harus berawalan kapital?

- Elemen bawaan (`div`, `img`, `header`) berawalan **huruf kecil**. Komponen buatan sendiri atau pengembang lain **wajib berawalan huruf kapital**, supaya React tahu itu bukan elemen bawaan.
- Ini mencegah **benturan nama**, misalnya `header` huruf kecil vs. komponen bernama `header`.
- Ini juga mengubah **cara React memperlakukannya**: elemen bawaan dirender sebagai **node DOM**, sedangkan komponen kustom adalah **fungsi yang dieksekusi** React. React mengambil nilai kembaliannya (JSX), lalu terus menganalisis sampai hanya tersisa elemen bawaan, yang kemudian dirender ke layar.

## Ringkasan

- Browser menerima halaman hampir kosong; React merender konten lewat `createRoot(...).render(<App />)`.
- Hasil analisis React adalah pohon komponen; yang masuk ke DOM hanya elemen bawaan.
- Huruf kapital membedakan komponen kustom dari elemen bawaan.
