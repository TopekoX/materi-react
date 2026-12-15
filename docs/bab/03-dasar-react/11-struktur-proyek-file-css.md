# Struktur Proyek & File CSS

> **Sesuai video:** Section 3 · lecture 46 "Best Practice: Storing Components in Files & Using a Good Project Structure" dan lecture 47 "Storing Component Style Files Next To Components"

## Pengantar

Sampai sekarang semua komponen (`Header`, `CoreConcept`, `App`) berada di satu file `App.jsx`. Secara teknis berjalan, tetapi **tidak disarankan**: makin banyak komponen, file makin besar dan makin sulit mencari serta mengerjakan komponen tertentu. Satu file berisi beberapa komponen hanya pengecualian langka, yaitu bila dua komponen sangat berkaitan dan **tidak mungkin dipakai di tempat lain**.

## Satu komponen, satu file

Pola umum: buat subfolder **`components`** di dalam `src` (tidak wajib, tetapi sangat umum). Setiap komponen punya file **bernama sama dengan komponennya**, berekstensi `.jsx`.

**`src/components/Header.jsx`**: potong fungsi `Header` dari `App.jsx`, bersama `reactDescriptions` dan `genRandomInt` yang dipakainya, dan tambahkan `export`:

```jsx
import reactImg from '../assets/react-core-concepts.png';

const reactDescriptions = ['Fundamental', 'Crucial', 'Core'];

function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  /* ... */
}
```

Agar bisa dipakai file lain, fungsi harus **diekspor**: *named export* atau *default export*. Di kebanyakan proyek React dipakai **default export**, tetapi terserah kamu.

**`App.jsx`**: tambahkan impor (nama berawalan kapital):

```jsx
import Header from './components/Header.jsx';
```

Impor gambar dipindahkan ke `Header.jsx` karena di sanalah gambar dipakai, dan **path-nya harus disesuaikan**: file kini berada di subfolder, jadi naik satu tingkat dulu dengan `../` ke folder `src`, baru masuk `assets`.

Lakukan hal sama untuk **`CoreConcept.jsx`**: pindahkan fungsinya, tambahkan `export default`, lalu `import CoreConcept from './components/CoreConcept.jsx'` di `App.jsx`. Tampilan tetap sama, tetapi setiap komponen sudah punya file sendiri, yaitu praktik terbaik.

## File CSS di samping komponen

Bagian lain yang bisa dipecah adalah **gaya**. CSS sudah disiapkan instruktur (kursus ini bukan kursus CSS). Kamu bisa memecah `index.css` menjadi CSS khusus komponen, misalnya `Header.css` di samping `Header.jsx`, supaya kode yang berkaitan berdekatan. Pindahkan semua aturan yang diawali `header` dari `index.css` ke `Header.css`.

Jika hanya dipindah, **gaya hilang**, karena React dan setup proyek **tidak otomatis menyertakan** file CSS itu. Seperti `index.css`, yang disertakan lewat `import` di `index.jsx`, file CSS komponen juga harus **diimpor**, biasanya **di dalam file komponen pemiliknya**:

```jsx
import './Header.css';
```

Berkat build process, impor ini diproses dan CSS-nya dimasukkan ke halaman.

### Peringatan: gaya tidak ter-scope

Mengimpor CSS di file komponen **tidak membatasi** gayanya pada komponen itu. Jika kamu menambah elemen `header` bawaan di tempat lain (misalnya di `App.jsx`, dengan `<h1>hello world</h1>` di dalamnya), ia **tetap terkena gaya** `header` itu, walau bukan bagian komponen `Header`. Memecah CSS tetap bermanfaat karena jelas gaya mana milik komponen mana dan mudah diubah, tetapi sadari batasan ini. Nanti di kursus ada solusi untuk membatasi gaya (CSS Modules, dll. di Bab 5).

### Subfolder per komponen

Opsional (selera pribadi): buat subfolder **`Header`** di `components` dan pindahkan `Header.jsx` dan `Header.css` ke sana, sehingga semua file milik satu komponen mudah ditemukan. Akibatnya:

- impor di `App.jsx` menjadi `./components/Header/Header.jsx`;
- impor gambar di `Header.jsx` naik **dua** tingkat: `../../assets/react-core-concepts.png`.

Struktur akhir:

```text
src/
├── assets/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.css
│   ├── CoreConcept.jsx
│   └── TabButton.jsx
├── App.jsx
├── data.js
├── index.css
└── index.jsx
```

![Tampilan setelah semua dipecah ke file](../../assets/img/bab03-s-dynamic.png)

## Ringkasan

- Satu komponen per file, di folder `components`, nama file = nama komponen.
- Ekspor di file komponen, impor di pemakai; sesuaikan path relatif (`../`).
- CSS komponen harus diimpor sendiri dan **tidak ter-scope** otomatis.
