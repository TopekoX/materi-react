# JavaScript di Halaman Web & Perbedaan Proyek React

> **Sesuai video:** Section 2 · lecture 13 "Adding JavaScript To A Page & How React Projects Differ" (+ lecture 11 pengantar section)

## Pengantar

Sebelum belajar React, instruktur lebih dulu menyegarkan JavaScript. Section ini **opsional**: boleh dilewati, dan boleh dibuka kembali nanti bila kamu menemukan bagian JavaScript yang belum kamu pahami. Namun ia **bukan pengganti kursus JavaScript**. Jika kamu sama sekali belum pernah memakai JavaScript, pelajari dasarnya dulu. Bab ini mengulas konsep inti dan fitur modern JavaScript yang paling dibutuhkan untuk menulis kode React.

JavaScript bisa berjalan di banyak lingkungan. Lingkungan asalnya adalah **browser** (dibuat untuk itu di tahun 90-an), tetapi berkat **Node.js** dan **Deno** ia juga bisa berjalan di luar browser. Bahkan aplikasi mobile bisa dibuat dengan JavaScript (misalnya lewat Capacitor, atau lewat **React Native** yang menjadi langkah lanjutan setelah kursus ini). Fokus kursus ini adalah JavaScript **di browser**, tetapi sintaks dan aturannya sama di semua lingkungan.

Sub-bab ini menjawab: **bagaimana JavaScript ditambahkan ke sebuah halaman web**, dan **kenapa proyek React tidak melakukannya dengan cara yang sama**.

## Dua cara memakai tag `<script>`

Ada dua cara, dan keduanya memakai elemen `<script>`:

1. **Inline**: kode ditulis **di antara** tag `<script>` dan `</script>`.
2. **Berkas terpisah**: tag `<script src="...">` mengimpor file JavaScript.

```html
<!-- cara 1: inline -->
<script>
  alert('Hello');
</script>

<!-- cara 2: file terpisah -->
<script src="assets/scripts/app.js"></script>
```

Cara inline biasanya hanya untuk skrip yang sangat pendek, karena cepat membuat file HTML rumit dan sulit dirawat. Proyek yang memakai **file JavaScript terpisah** jauh lebih mudah dikelola.

## Membuat dan memuat file JavaScript

Di proyek contoh instruktur, langkahnya:

1. Dalam folder `assets`, buat sub-folder baru (misalnya `scripts`; namanya bebas).
2. Di dalamnya buat file, misalnya `app.js`. Nama bebas, tetapi **harus berakhiran `.js`** supaya browser dan editor tahu isinya JavaScript (editor memberi *syntax highlighting* dan format yang sesuai).
3. Di file HTML, tambahkan tag `<script>` dengan atribut `src` yang menunjuk ke file itu.

Aturan penting tentang tagnya:

- **Wajib tag pembuka dan penutup.** Tag *self-closing* (`<script src="..." />`) **tidak bisa** dipakai.
- Tag boleh ditaruh **di mana saja**: di `<head>` maupun di `<body>`.

## Atribut `defer`

```html
<script src="assets/scripts/app.js" defer></script>
```

`defer` memastikan skrip **baru dijalankan setelah seluruh dokumen HTML selesai dibaca (di-parse)**. Ini penting bila skripmu bekerja dengan elemen HTML. Tanpa `defer`, skrip yang dimuat sebelum sebuah `<ul>` muncul akan berjalan saat `<ul>` itu belum ada, sehingga mencarinya gagal.

## Atribut `type="module"`

Pada proyek JavaScript modern kamu sering melihat atribut lain, bukan `defer`:

```html
<script type="module" src="assets/scripts/app.js"></script>
```

`type="module"` membuat file diperlakukan sebagai **modul JavaScript**. Ini membuka satu sintaks penting: **`import`** (dan `export`) untuk memakai kode dari satu file di file lain. Pembahasannya ada di sub-bab "import & export".

> **Catatan tambahan (bukan dari video).** Selain itu, skrip bertipe module secara bawaan ditunda seperti `defer`. Perilaku ini bagian dari spesifikasi HTML, bukan ucapan di video.

## Demo di project

Halaman `source/public/bab02/halaman.html` memuat `app.js` dengan `type="module"`; `app.js` mengimpor `apiKey` dari `util.js`, lalu menuliskannya ke halaman:

```html
<script type="module" src="app.js"></script>
```

```js
// util.js
export let apiKey = 'abc123xyz';

// app.js
import { apiKey } from './util.js';
document.getElementById('judul').textContent = 'apiKey dari util.js = ' + apiKey;
```

**Output** (buka `/bab02/halaman.html`):

![Halaman yang diisi oleh app.js yang mengimpor util.js](../../assets/img/bab02-halaman.png)

## Proyek React berbeda

Hal terpenting dari lecture ini, yang menjadi jembatan ke sub-bab berikutnya: pada proyek React **hampir tidak pernah** kamu menambahkan tag `<script>` sendiri. Proyek React hampir selalu memakai **build process** yang **menyisipkan tag `<script>` ke HTML untuk kamu**. Kenapa begitu, dibahas di sub-bab selanjutnya.

## Ringkasan

- JavaScript ditambahkan lewat tag `<script>`: inline atau lewat `src`.
- Tag harus berpasangan (pembuka dan penutup), bebas diletakkan di `<head>` atau `<body>`.
- `defer` menunda eksekusi sampai HTML selesai dibaca.
- `type="module"` mengaktifkan `import`/`export`.
- Di proyek React, tag script disisipkan otomatis oleh build process.
