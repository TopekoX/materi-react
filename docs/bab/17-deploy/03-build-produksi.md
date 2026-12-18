# Membangun Kode untuk Produksi

> **Sesuai video:** Section 24 · lecture 405 (Building the Code For Production).

## Pengantar

Setelah kode dioptimalkan dengan lazy loading, langkah berikutnya adalah **build untuk produksi**, sebelum mengunggah ke server.

## Mengapa perlu build

Kode yang kita tulis adalah kode **untuk pengembangan**: mudah dibaca, dan kadang memakai fitur yang tidak didukung langsung oleh browser, misalnya **JSX**. Kode itu harus ditransformasi sebelum disajikan kepada pengguna. Saat pengembangan, kita juga mendapat versi yang sudah ditransformasi: server pengembangan (`npm start`) mengubah kode **secara langsung** saat kita menulis.

Untuk diunggah, kode juga ingin **dioptimalkan**. Caranya: hentikan server pengembangan lalu jalankan skrip lain. Pada proyek bawaan Create React App (yang dipakai di video), itu skrip **`build`**:

```bash
npm run build
```

Perintah ini membuat **bundel kode** yang sangat dioptimalkan dan siap diunggah. Hasilnya folder **`build`** (di video), dan **isi folder itulah** yang harus di-deploy. Di dalam folder `static` terdapat berkas JavaScript yang dioptimalkan: **potongan (chunk) yang dimuat secara dinamis** untuk lazy loading, dan **chunk utama** yang diunduh di awal. Chunk utama berisi semua kode yang Anda tulis ditambah kode paket pihak ketiga, termasuk pustaka React sendiri. Isinya tidak mudah dibaca, tetapi valid dan dapat dijalankan.

## Di buku ini: Vite

Proyek buku memakai **Vite**, bukan Create React App, jadi perintahnya `npm run build` (menjalankan `vite build`) dan hasilnya masuk folder **`dist`** (bukan `build`). Konsepnya sama: JSX ditransformasi, kode digabung dan diminimalkan, dan setiap `import()` dinamis menjadi chunk terpisah.

### Output nyata

Berikut cuplikan hasil `vite build` pada proyek `source/` (hanya baris yang relevan; folder keluaran dialihkan lewat `--outDir`, dan karena proyek memuat semua demo buku, ukuran chunk utama mencakup demo-demo lain):

```text
vite v6.4.6 building for production...
✓ 1311 modules transformed.
dist/index.html                       0.37 kB │ gzip:  0.25 kB
dist/assets/Post-BL46kVgd.js          0.56 kB │ gzip:  0.34 kB
dist/assets/Blog-C_1LLvw1.js          0.44 kB │ gzip:  0.30 kB
dist/assets/index-BCvgeXbb.js       229.84 kB │ gzip: 71.57 kB
✓ built in 3.10s
```

`Blog-*.js` dan `Post-*.js` adalah chunk lazy demo `s02`; berkas `index-BCvgeXbb.js` adalah chunk utama yang diunduh di awal. Perhatikan nama berkas yang mengandung *hash*: berubah setiap isi berubah, sehingga browser tidak memakai cache lama.

> **Catatan jujur.** Baris-baris di atas disaring dari keluaran asli (ada juga berkas CSS dan chunk demo lain), dan dua baris diringkas dengan memotong awalan path. Angka ukuran khusus untuk proyek buku ini, bukan untuk aplikasi blog saja.

## Ringkasan

- Kode pengembangan perlu ditransformasi dan dioptimalkan sebelum diunggah.
- `npm run build` membuat bundel produksi (`build` di Create React App, `dist` di Vite); yang di-deploy adalah **isi** folder itu.
- Hasil build memuat chunk utama dan chunk lazy yang dimuat dinamis.
