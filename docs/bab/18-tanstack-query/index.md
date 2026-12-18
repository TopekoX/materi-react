# TanStack Query (React Query)

> **Sesuai video:** Section 25 · lecture 408–427 (*React Query / Tanstack Query: Handling HTTP Requests*).

## Pengantar

Hampir setiap aplikasi React mengirim request HTTP: mengambil daftar data, mengirim formulir, mengubah dan menghapus data. Di bab-bab sebelumnya semua itu ditulis sendiri dengan `fetch` + `useEffect` + `useState`. **TanStack Query** (dulu bernama *React Query*; paket `@tanstack/react-query`) adalah pustaka yang mengurus pekerjaan itu: ia mengirim request, menyimpan hasilnya di **cache**, menyegarkannya di latar belakang, dan memberi tahu komponen status *loading*, *error*, dan datanya.

Pustaka ini **tidak wajib**: `useEffect` + `fetch` tetap bisa dipakai. Keuntungannya, kode jauh lebih pendek dan fitur seperti cache, *refetch* saat jendela kembali aktif, *invalidation*, dan *optimistic updating* tersedia tanpa ditulis sendiri.

## Cara menjalankan demo

```bash
cd source
npm install
npm run server:bab18                        # API tiruan, port 3000
npm run dev -- --port 5173 --strictPort     # http://localhost:5173/bab18/s11/events
```

Demo berbentuk path: `/bab18/<tahap>/events`, dengan `<tahap>` = `s01` … `s11` (tanpa tahap = `s11`).

| Tahap | Isi (rujukan folder resmi `24 React Query`) |
|---|---|
| `s01` | proyek awal (`useEffect` + `fetch`) |
| `s02` | `useQuery`, `QueryClientProvider` |
| `s03` | objek konfigurasi query (`staleTime`, `queryKey` dinamis, `signal`) |
| `s04` | query yang dinonaktifkan (`enabled`, `isLoading`) |
| `s05` | `useMutation` untuk membuat acara |
| `s06` | gambar yang bisa dipilih lewat `useQuery`, uji mutasi |
| `s07` | `onSuccess` + `invalidateQueries` |
| `s08` | soal tantangan (halaman detail belum dikerjakan) |
| `s09` | solusi tantangan + `refetchType: 'none'` |
| `s10` | modal konfirmasi hapus, edit, optimistic updating |
| `s11` | selesai: `max` lewat `queryKey`, React Router `loader`/`action`, `useIsFetching` |
| `s99` | buatan buku: `s09` tanpa `refetchType: 'none'` (untuk membandingkan, lecture 421) |

## Catatan jujur

- Backend kursus (Express) **dibuat ulang tanpa dependensi** di `source/server/bab18-server.js` dengan data dan gambar yang sama; data hanya di memori dan kembali ke awal saat server dijalankan ulang. Endpoint dan jeda 1 detik (`GET /events/:id`, `PUT`, `DELETE`) mengikuti backend kursus. Tambahan buku: env `EVENTS_DELAY` (ms) untuk menunda `GET /events`.
- Kursus memakai TanStack Query **v5** saat masih beta (`@beta`); buku memakai v5 rilis stabil (`^5`). Perilaku yang dibahas sama, tetapi ada satu selisih yang terukur (lihat *`refetchType`*).
- Isi "tahap" demo adalah *snapshot* resmi kursus; tahap tertentu bisa sudah memuat kode lecture berikutnya (mis. `s03` sudah memakai `signal`).
- Output angka (jumlah request, waktu) diukur dari demo yang berjalan di browser lewat `performance.getEntriesByType('resource')` dan pembungkus `fetch`.

## Sub-bab

- [Pengantar: Apa dan Mengapa TanStack Query](01-pengantar-apa-mengapa.md)
- [Instalasi dan `useQuery` Pertama](02-instalasi-usequery.md)
- [Cache, `staleTime`, dan `gcTime`](03-cache-staletime-gctime.md)
- [Query Key Dinamis dan Pembatalan Request](04-query-key-dinamis-signal.md)
- [Query yang Dinonaktifkan: `enabled` dan `isLoading`](05-enabled-isloading.md)
- [Mengubah Data dengan `useMutation`](06-usemutation.md)
- [Menanggapi Sukses Mutasi dan `invalidateQueries`](07-onsuccess-invalidate.md)
- [Tantangan: Halaman Detail dan Hapus](08-tantangan-detail-hapus.md)
- [Mematikan Refetch Otomatis: `refetchType`](09-refetchtype.md)
- [Konfirmasi Hapus dan Formulir Edit](10-konfirmasi-hapus-edit.md)
- [Optimistic Updating](11-optimistic-updating.md)
- [Query Key sebagai Input Fungsi Query](12-query-key-sebagai-input.md)
- [React Query dan React Router](13-react-query-react-router.md)
- [Kode Lengkap](14-kode-lengkap.md)
