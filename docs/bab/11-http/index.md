# Mengirim HTTP Request

> **Sesuai video:** Section 15 · lecture 229 (Module Introduction).

## Pengantar

Sampai sekarang data aplikasi hidup di browser. Aplikasi nyata perlu **data bersama**: toko online harus menampilkan barang yang sama ke semua pengunjung dan menerima pesanan mereka. Bab ini mengajarkan cara React berbicara dengan **server** lewat **HTTP request**: mengambil data, menampilkan status memuat dan error, serta menyimpan dan menghapus data.

Proyeknya **PlacePicker**: memilih tempat yang ingin dikunjungi, dengan data dan pilihan disimpan di backend.

## Tentang demo di buku ini

Jalankan **dua** proses dari folder `source/`, di dua terminal:

```bash
npm run server:bab11   # backend tiruan di port 3000
npm run dev            # React (Vite)
```

Lalu buka `/?demo=bab11&step=<tahap>`. Perbedaan dengan video:

- Backend buku ini ditulis sendiri memakai `node:http`, dengan endpoint yang sama. Datanya di memori (hilang saat dimatikan), tempatnya hanya enam, dan gambarnya SVG sederhana.
- Lokasi pengguna **disimulasikan** (Jakarta) agar tidak muncul popup izin. Tambahkan `&lokasi=asli` untuk lokasi asli.
- Panel **REQUEST HTTP** adalah tambahan, pengganti tab *Network*.
- `StrictMode` tidak dipakai secara default, jadi request tidak muncul ganda. Kursus memakainya; tambahkan `&strict=1` untuk mencobanya.

## Sub-bab

- [Jangan Terhubung Langsung ke Database](01-jangan-terhubung-langsung-ke-database.md)
- [Proyek Awal & Backend](02-proyek-awal-dan-backend.md)
- [Cara yang SALAH](03-cara-yang-salah.md)
- [GET Request lewat `useEffect`](04-get-lewat-useeffect.md)
- [Memakai `async` / `await`](05-async-await.md)
- [Loading State](06-loading-state.md)
- [Menangani Error HTTP](07-menangani-error.md)
- [Mengolah Data yang Diterima](08-mengolah-data.md)
- [Merapikan Kode: `http.js`](09-http-js.md)
- [Mengirim Data (PUT)](10-mengirim-data.md)
- [Optimistic Updating](11-optimistic-updating.md)
- [Menghapus Data](12-menghapus-data.md)
- [Latihan: Memuat Pilihan Pengguna](13-memuat-pilihan.md)
- [Kode Lengkap](14-kode-lengkap.md)
