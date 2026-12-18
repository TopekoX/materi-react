# Query Key Dinamis dan Pembatalan Request

> **Sesuai video:** Section 25 · lecture 413 (*Dynamic Query Functions & Query Keys*) dan 414 (*The Query Configuration Object & Aborting Requests*).

## Pengantar

Bagian "Find your next event!" mencari acara berdasarkan kata kunci. Query-nya bergantung pada input pengguna, jadi **query key harus ikut berubah**; kalau tidak, hasil pencarian akan bercampur di cache dengan query lain.

## `fetchEvents` yang fleksibel (413)

```js
export async function fetchEvents({ signal, searchTerm }) {
  let url = 'http://localhost:3000/events';
  if (searchTerm) {
    url += '?search=' + searchTerm;
  }
  const response = await fetch(url, { signal });
  // ... sama seperti sebelumnya
}
```

Parameter `?search=` hanya ditambahkan bila `searchTerm` bernilai benar.

## Query key berbeda

Di `FindEventSection`, kata kunci disimpan dengan `useState` (bukan hanya `ref`, karena mengubah ref tidak merender ulang komponen) dan dimasukkan ke key:

```jsx
const searchElement = useRef();
const [searchTerm, setSearchTerm] = useState();

const { data, isLoading, isError, error } = useQuery({
  queryKey: ['events', { searchTerm: searchTerm }],
  queryFn: ({ signal }) => fetchEvents({ signal, searchTerm }),
});

function handleSubmit(event) {
  event.preventDefault();
  setSearchTerm(searchElement.current.value);
}
```

Fungsi query dibungkus fungsi anonim agar bisa meneruskan `searchTerm`. Key `['events', {...}]` berbeda dari `['events']` milik `NewEventsSection`, sehingga masing-masing punya cache sendiri.

## Mengapa muncul `[object Object]`? (414)

Setelah perubahan di atas, bagian "Recently added events" rusak: URL berisi `search=[object Object]`. Penyebabnya, TanStack Query selalu memanggil fungsi query dengan **satu objek** `{ queryKey, signal, ... }`. `fetchEvents` yang dipakai langsung (`queryFn: fetchEvents`) menerima objek itu sebagai argumen, lalu `searchTerm` tidak ada. Dengan destrukturisasi `{ signal, searchTerm }` objek bawaan itu tetap cocok (ia punya `signal`), sehingga `NewEventsSection` cukup memakai `queryFn: fetchEvents`.

## `signal`: membatalkan request

`signal` adalah `AbortSignal`. Diteruskan ke `fetch(url, { signal })`, request bisa dibatalkan oleh TanStack Query, misalnya saat komponen ditinggalkan sebelum respons tiba.

## Hasil

Pencarian "city" hanya mengirim `/events?search=city` dan menampilkan satu acara (cocok di judul, lokasi, atau deskripsi):

![Hasil pencarian "city"](../../assets/img/bab18-s04-hasil-cari.png)

Output nyata: `request: /events , /events?search=city`.

## Ringkasan

- Query key harus memuat semua nilai yang memengaruhi hasil query.
- Fungsi query menerima `{ queryKey, signal }` dari TanStack Query; destrukturisasi `signal` dan teruskan ke `fetch`.
- Bungkus fungsi query dengan fungsi anonim bila perlu mengirim data tambahan.
