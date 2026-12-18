# Cache, `staleTime`, dan `gcTime`

> **Sesuai video:** Section 25 · lecture 412 (*Understanding & Configuring Query Behaviors - Caching...*).

## Pengantar

Pindah dari daftar ke *View Details* lalu kembali, daftar acara muncul **seketika**. Itu bukan sulap: TanStack Query menyimpan hasil query di cache memakai **query key**, dan memakainya lagi saat komponen dirender ulang.

## Bagaimana cache bekerja

Saat komponen yang memakai query key yang sama tampil lagi, pustaka:

1. langsung memberikan data yang sudah ada di cache (tampil tanpa menunggu), **dan**
2. mengirim request lagi **di latar belakang**; bila datanya berbeda, tampilan diganti diam-diam.

Gambar-gambar acara tetap diunduh ulang oleh browser; itu bukan urusan React Query (kata instruktur, terlihat di tab Network dengan *Slow 3G*).

### Output nyata dari demo (`s02`)

Mengukur request ke `/events` lewat `performance.getEntriesByType('resource')`:

```text
Setelah muat halaman        : /events
Klik View Details, lalu View all Events:
  item terlihat 60 ms setelah kembali : 4
  request daftar                      : /events , /events
```

Item langsung ada (dari cache), namun satu request tambahan tetap dikirim di latar belakang.

## `staleTime`

Menentukan **kapan** request latar belakang itu boleh dikirim lagi. Nilai bawaan `0` (data langsung dianggap basi). Dengan `staleTime: 5000`, jika komponen dirender ulang dalam 5 detik **tidak ada request baru** (terlihat di tab Network):

```jsx
useQuery({
  queryKey: ['events', { max: 3 }],
  queryFn: ...,
  staleTime: 5000,
});
```

## `gcTime`

*Garbage collection time*: berapa lama data cache disimpan sebelum dibuang. Bawaan **5 menit**. Instruktur mencoba `gcTime: 1000`: setelah kembali dari halaman detail (dengan throttling) spinner muncul karena cache sudah dibuang. Ia tidak mempertahankan pengaturan itu; di demo tersisa sebagai komentar `// gcTime: 1000` (tahap `s03`).

## Ringkasan

- Cache dikunci oleh query key; data cache tampil langsung, request latar belakang menyegarkannya.
- `staleTime` (bawaan 0) = kapan data dianggap basi dan boleh di-refetch.
- `gcTime` (bawaan 5 menit) = berapa lama cache disimpan.
