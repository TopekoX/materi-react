# Multi-Page SPA dengan React Router

> **Sesuai video:** Section 22 · lecture 342–385 (*Building a Multi-Page SPA with React Router*).

## Pengantar

Aplikasi web biasanya punya banyak halaman (beranda, produk, acara). Pada **SPA** (*Single Page Application*), perpindahan halaman dilakukan oleh JavaScript tanpa memuat ulang browser. **React Router** mengatur hal itu: mencocokkan URL dengan komponen, membuat navigasi, dan, sejak versi 6.4, **memuat dan mengirim data** (loader dan action) untuk tiap halaman.

Bab ini mengikuti urutan section: dasar routing (route, `Link`, layout, `errorElement`, `NavLink`, route dinamis, path relatif), lalu aplikasi acara dengan backend tiruan untuk loader, action, `useFetcher`, dan `defer`.

## Cara menjalankan demo

```bash
cd source
npm install
npm run dev -- --port 5173 --strictPort
npm run server:bab15        # backend tiruan (port 8080), untuk demo bab15b
```

Demo routing memakai **URL berbasis path**, bukan `?demo=`: `http://localhost:5173/bab15/<tahap>/...` (dasar routing, tahap `s02`–`s14`) dan `http://localhost:5173/bab15b/<tahap>/...` (aplikasi acara, tahap `s12`–`s32`). Tahap mengikuti folder resmi kursus (`21 Routing/NN-...`).

## Catatan jujur

- Kursus (dan demo) memakai **React Router v6** (`react-router-dom` 6.x). Di v7 beberapa API berbeda (mis. `defer`); artikel lecture 381 membahasnya tetapi tanpa transkrip.
- Backend kursus (Express) dibuat ulang tanpa dependensi di `source/server/bab15-server.js`, dengan data di memori. Variabel `DELAY`, `POST_DELAY`, dan `FAIL` adalah tambahan buku ini untuk memperlihatkan loading dan galat.
- Karena semua tahap berbagi satu dev server, jembatan `source/src/demos/rr.js` menambahkan `basename` per tahap; selain itu kode kursus tidak diubah. Perubahan kecil pada tahap tertentu dicatat di halaman terkait (`s18`, `s24`/`s25`, `s30`).
- Lecture 381 dan 384 berupa artikel/kuis tanpa transkrip; tidak diuraikan.

## Sub-bab

- [Routing di SPA](01-routing-di-spa.md)
- [Memasang React Router dan Route Pertama](02-route-pertama.md)
- [Cara Alternatif Mendefinisikan Route](03-cara-alternatif-route.md)
- [Berpindah Halaman dengan Link](04-link.md)
- [Layout dan Nested Routes](05-layout-dan-nested-routes.md)
- [Halaman Error dengan errorElement](06-errorelement.md)
- [Menandai Link Aktif dengan NavLink](07-navlink.md)
- [Navigasi Programatik](08-navigasi-programatik.md)
- [Route Dinamis](09-route-dinamis.md)
- [Path Absolut dan Relatif](10-path-absolut-relatif.md)
- [Index Route](11-index-route.md)
- [Proyek Baru dan Latihan](12-proyek-baru-dan-latihan.md)
- [Solusi Latihan](13-solusi-latihan.md)
- [Mengambil Data dengan loader()](14-loader-dasar.md)
- [Di Mana useLoaderData Boleh Dipakai](15-useloaderdata-di-mana.md)
- [Kapan Loader Dijalankan dan useNavigation](16-kapan-loader-dijalankan.md)
- [Respons di Loader](17-respons-di-loader.md)
- [Error Handling di Loader](18-error-handling.md)
- [Route Dinamis dan Loader](19-route-dinamis-loader.md)
- [Mengirim Data dengan action()](20-action-mengirim-data.md)
- [Status Submit dan Validasi](21-status-submit-dan-validasi.md)
- [Memakai Ulang Action](22-pakai-ulang-action.md)
- [useFetcher](23-usefetcher.md)
- [Menunda Pengambilan Data dengan defer](24-defer.md)
- [Ringkasan Section](25-ringkasan.md)
- [Kode Lengkap](26-kode-lengkap.md)
