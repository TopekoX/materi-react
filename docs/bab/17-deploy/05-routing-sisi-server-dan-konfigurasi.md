# Routing Sisi Server dan Konfigurasi yang Dibutuhkan

> **Sesuai video:** Section 24 · lecture 407 (Server-side Routing & Required Configuration).

## Pengantar

Pada `firebase init` kita ditanya apakah situs dikonfigurasi sebagai **single-page application**, dan dijawab Yes. Mengapa itu penting? Ini jebakan yang harus dipahami, dan sering luput karena penyedia hosting lain **tidak** selalu menanyakannya.

## Navigasi terjadi di browser

Navigasi antar halaman (klik "Blog", dan seterusnya) disediakan **React Router**, yaitu paket yang bagian dari proyek React kita. Kode yang mengevaluasi URL dan memuat komponen berjalan **di browser**: namanya saja `react-router-dom`, paket sisi klien. Proyek ini tidak punya kode yang berjalan di server.

Mengklik tautan berjalan di browser. Tetapi bagaimana bila pengguna **mengetik URL**, misalnya `domain/posts`? Itu juga memuat halaman Blog, tetapi jangan dianggap pasti. Secara teknis, ketika pengguna mengetik URL, browser **mengirim request ke server** (selalu, karena browser harus meminta situs untuk alamat itu). Server membalas dengan HTML dan JavaScript aplikasi. Bila yang diminta bukan hanya domain utama tetapi juga path seperti `/posts`, path itu **ikut sampai ke server** pada request awal. Secara bawaan server mencoba menemukan respons yang cocok dengan path itu, misalnya mencari folder bernama `posts`. Server tidak punya logika sisi server untuk path itu, sehingga **gagal menemukan berkas yang cocok**.

Yang seharusnya dilakukan server: **selalu mengembalikan HTML yang sama dan kode JavaScript yang sama**, sehingga path yang diminta dapat di-*resolve* di sisi klien oleh kode React Router. Namun perilaku bawaan bukan itu.

## Konfigurasi: kembalikan `index.html` untuk semua path

Menjawab **Yes** pada pertanyaan *single-page app* membuat Firebase menulis konfigurasi (aturan `rewrites` pada `firebase.json`, lihat sub-bab sebelumnya) yang membuat server **selalu mengirim `index.html`**, apa pun path yang diminta. Berkas itu lalu meminta JavaScript yang sama, dan React Router di klien memilih halaman. Hasilnya **routing sisi klien**, bukan routing sisi server.

Jika penyedia hosting Anda tidak menanyakan hal ini, Anda harus menyiapkan sendiri **aturan pengalihan (redirect/rewrite)** yang meneruskan semua request ke `index.html`. Karena itu penting memahami beda routing sisi klien dan sisi server.

```mermaid
flowchart TD
  U[Pengguna mengetik domain/posts] --> S[Server menerima request path /posts]
  S -->|tanpa konfigurasi SPA| N[Mencari berkas/folder posts → 404]
  S -->|dengan rewrite ** → /index.html| I[Mengirim index.html + JS]
  I --> R[React Router di browser membuka halaman Blog]
```

### Output nyata

Hasil build (folder `dist`) disajikan dengan `server/spa-server.js`, server statis kecil buatan buku. Tanpa `SPA=1` ia berperilaku seperti server statis biasa; dengan `SPA=1` ia mengirim `index.html` bila berkas tidak ada (setara aturan `rewrites` Firebase). Kode status tiap path, dari `curl`:

```text
Server statis biasa (port 5180)           Dengan SPA=1 (port 5181)
/                     -> 200              /                     -> 200
/bab17/s02/           -> 404              /bab17/s02/           -> 200
/bab17/s02/posts      -> 404              /bab17/s02/posts      -> 200
/bab17/s02/posts/3    -> 404              /bab17/s02/posts/3    -> 200
```

Server biasa menjawab `404 Not Found: /bab17/s02/posts` untuk path yang diketik langsung (berbeda dengan mengklik tautan, yang tetap bekerja). Dengan `SPA=1`, path yang sama memuat aplikasi dan menampilkan halaman Blog dengan benar (dilihat di browser: daftar post dan detail post 3 tampil).

Menjalankannya:

```bash
cd source
npx vite build --outDir /tmp/dist17          # atau: npm run build  (folder dist)
npm run server:bab17                         # API tiruan, port 3002
node server/spa-server.js /tmp/dist17 5180   # server biasa: path langsung → 404
SPA=1 node server/spa-server.js /tmp/dist17 5181   # dengan fallback ke index.html
```

> **Catatan jujur.** `spa-server.js` adalah alat bantu buku ini, bukan bagian dari kursus; ia hanya meniru efek aturan *rewrite*. Perilaku Firebase asli tidak diuji karena deploy tidak dijalankan. Perilaku server statis "biasa" di sini adalah perilaku server buatan sendiri, bukan semua penyedia hosting.

## Ringkasan

- React Router berjalan di browser, tetapi saat URL diketik langsung, request (beserta path) dikirim ke server.
- Server harus mengembalikan `index.html` yang sama untuk semua path, agar routing diselesaikan di klien.
- Bila hosting tidak menanyakannya, atur sendiri aturan rewrite/redirect semua path ke `index.html`.
