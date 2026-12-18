# Query yang Dinonaktifkan: `enabled` dan `isLoading`

> **Sesuai video:** Section 25 · lecture 415 (*Enabled & Disabled Queries*).

## Pengantar

Pada `FindEventSection`, sebelum pengguna mencari apa pun, pesan "Please enter a search term" seharusnya tampil dan **tidak ada request** yang dikirim. Untuk itu query dapat **dinonaktifkan** dengan opsi `enabled`.

## Kode

```jsx
const [searchTerm, setSearchTerm] = useState();   // awalnya undefined

const { data, isLoading, isError, error } = useQuery({
  queryKey: ['events', { searchTerm: searchTerm }],
  queryFn: ({ signal }) => fetchEvents({ signal, searchTerm }),
  enabled: searchTerm !== undefined,
});
```

- `useState()` tanpa nilai awal membuat `searchTerm` `undefined`, sehingga `enabled` bernilai `false`: query tidak jalan.
- Setelah pengguna mengirim formulir, `searchTerm` terisi (string kosong pun terhitung: `''` mengaktifkan query dan menampilkan semua acara).

## `isLoading` dan `isPending`

Query yang dinonaktifkan dianggap `isPending` (belum ada data), sehingga spinner akan muncul terus. Karena itu komponen ini memakai **`isLoading`**, yang tidak bernilai benar untuk query yang sekadar dinonaktifkan; ia hanya benar saat request benar-benar berjalan.

```jsx
let content = <p>Please enter a search term and to find events.</p>;
if (isLoading) content = <LoadingIndicator />;
```

## Hasil

![Sebelum pencarian: tidak ada request, hanya pesan](../../assets/img/bab18-s04-cari-kosong.png)

Output nyata: setelah memuat halaman, hanya satu request daftar (`/events`, milik "Recently added events"); `/events?search=city` baru muncul setelah tombol Search ditekan.

## Ringkasan

- `enabled: false` menunda query sampai kondisinya terpenuhi.
- Query nonaktif berstatus `isPending`; pakai `isLoading` untuk indikator loading.
