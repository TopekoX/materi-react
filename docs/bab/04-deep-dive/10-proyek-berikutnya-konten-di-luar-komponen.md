# Menuju Proyek Berikutnya & Tidak Semua Konten Harus di Komponen

> **Sesuai video:** Section 4 · lecture 70 "Onwards To The Next Project & Advanced Concepts", lecture 71 "Not All Content Must Go Into Components", dan lecture 72 "Closer Look: public/ vs assets/ for Image Storage" (artikel)

## Pengantar

Setelah memperkaya proyek pertama dengan banyak konsep dan pola tentang komponen, props, dan JSX, kita mulai proyek berikutnya: **permainan Tic-Tac-Toe**. Sambil membangunnya, kita **mengulang dan memperdalam** konsep esensial, serta menjelajahi konsep yang sedikit lebih lanjut tentang state, menampilkan list, menurunkan data dari state, dan lainnya.

Seperti biasa, proyek awal tersedia sebagai berkas zip (lokal) dan tautan CodeSandbox. Lokal: `npm install` sekali, lalu `npm run dev` untuk server development dengan pratinjau otomatis. Di CodeSandbox kedua perintah itu tidak perlu. Kamu akan melihat situs awal sederhana.

## Tidak semua konten harus masuk komponen

Mulai dengan header sederhana di atas halaman: sebuah gambar dan judul di bawahnya. Pilihan pertama: di `App.jsx`, dalam komponen `App`, kita bisa menulis elemen `header` bawaan dengan `img` dan `h1` "Tic-Tac-Toe". Tapi instruktur **tidak** melakukannya (di `App` hanya diberi paragraf "coming soon" sementara).

Alih-alih, buka **`index.html`**. File ini berisi `div#root` yang dikendalikan React. Karena `index.html` adalah berkas yang **benar-benar dilayani ke pengunjung**, kamu **tetap boleh menambahkan markup** di sana. Bila kamu punya markup statis yang tidak bergantung props atau state yang berubah, tidak harus dijadikan komponen. Mudah lupa bahwa hal ini dibolehkan. Sebagian besar markup dan semua logika memang di komponen, tetapi markup statis seperti header ini boleh ditaruh langsung di `index.html`, di atas `div#root`:

```html
<body>
  <header>
    <img src="game-logo.png" alt="Hand-drawn tic tac toe game board" />
    <h1>Tic-Tac-Toe</h1>
  </header>
  <div id="root"></div>
  <script type="module" src="/src/index.jsx"></script>
</body>
```

> Kode di atas adalah gambaran struktur dari penjelasan instruktur: header statis berada di atas `div#root` yang dikendalikan React.

## Folder `public`

Proyek awal punya folder `public` berisi beberapa gambar. **Semua file di `public` selalu tersedia bagi pengunjung** dan dapat dirujuk dari markup (di komponen maupun di `index.html`) hanya dengan **nama berkasnya**: `game-logo.png`. Berkas-berkas itu disajikan berdampingan dengan `index.html`, di akar aplikasi, sehingga **tidak perlu menyusun path** dan menulis `public/game-logo.png` justru salah. Teks alt: "hand drawn tic tac toe game board" (karena itulah isi gambar). Gaya tampilannya berasal dari aturan di `index.css`.

## `public/` vs `assets/` (lecture 72)

> **Catatan jujur.** Lecture 72 berbentuk artikel tanpa transkrip video, jadi isinya tidak bisa saya baca. Penjelasan berikut dirangkum dari apa yang diterangkan instruktur pada lecture 42 (Bab 3) dan 71, dengan penambahan umum.

- **`src/assets/`**: gambar yang **diimpor** ke file JavaScript (`import img from '...'`) diproses build process (disertakan dalam paket deployment, bisa dioptimasi). Dipakai untuk gambar yang dipakai komponen.
- **`public/`**: berkas yang **dirujuk langsung lewat nama** dan disajikan apa adanya, cocok untuk gambar yang dipakai di `index.html` atau yang tidak perlu diproses.

**Output (demo `/?demo=bab04-steps&step=assets`)**: dua gambar, satu dari `src/assets` (diimpor) dan satu dari `public` (path langsung), tampil sama:

![Gambar dari assets dan public](../../assets/img/bab04-s-assets.png)

## Ringkasan

- Markup statis boleh ditaruh di `index.html`; tidak semua harus komponen.
- File di `public/` dirujuk langsung dengan nama (tanpa `public/` di path).
- Gambar yang diimpor (`src/assets`) diproses build process; gambar di `public/` disajikan apa adanya.
