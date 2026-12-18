# Deploy Aplikasi React

> **Sesuai video:** Section 24 · lecture 401–407 (*Deploying React Apps*).

## Pengantar

Aplikasi hanya berguna jika bisa diakses orang lain. Bab ini membahas cara memindahkan aplikasi dari komputer lokal ke server: langkah-langkah deployment, **lazy loading** (memuat kode hanya saat dibutuhkan), **build produksi**, mengunggah ke static host (contoh: Firebase Hosting), dan **konfigurasi server** untuk routing sisi klien.

## Cara menjalankan demo

```bash
cd source
npm install
npm run server:bab17                        # API tiruan, port 3002
npm run dev -- --port 5173 --strictPort     # http://localhost:5173/bab17/s02/
```

`/bab17/s01/` adalah aplikasi blog tanpa lazy loading, `/bab17/s02/` versi dengan lazy loading. Menguji hasil build: lihat sub-bab *Routing Sisi Server*.

## Catatan jujur

- **Deploy ke Firebase tidak dijalankan** (butuh akun Google dan memublikasikan ke layanan pihak ketiga). Uraian langkahnya dari video dan `firebase.json` resmi.
- Kursus memakai Create React App (`build`), buku memakai Vite (`dist`).
- API jsonplaceholder diganti API tiruan dengan 10 post contoh buatan buku.
- Output nyata: daftar chunk dari `vite build`, berkas JavaScript yang diunduh browser pada build produksi, dan kode status server statis dengan/tanpa fallback `index.html`.

## Sub-bab

- [Pengantar dan Langkah-Langkah Deploy](01-pengantar-dan-langkah-deploy.md)
- [Memahami dan Menerapkan Lazy Loading](02-lazy-loading.md)
- [Membangun Kode untuk Produksi](03-build-produksi.md)
- [Deploy ke Static Site Host (Firebase Hosting)](04-deploy-ke-hosting.md)
- [Routing Sisi Server dan Konfigurasi yang Dibutuhkan](05-routing-sisi-server-dan-konfigurasi.md)
- [Kode Lengkap](06-kode-lengkap.md)
