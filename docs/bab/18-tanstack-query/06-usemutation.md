# Mengubah Data dengan `useMutation`

> **Sesuai video:** Section 25 · lecture 416 (*Changing Data with Mutations*) dan 417 (*Fetching More Data & Testing the Mutation*).

## Pengantar

`useQuery` untuk **mengambil** data. Untuk **mengubah** data di backend (membuat, mengubah, menghapus) dipakai **`useMutation`**. Perbedaan pentingnya: mutasi **tidak berjalan otomatis saat render**, melainkan saat fungsi `mutate` dipanggil, dan hasilnya tidak disimpan di cache (karena itu tidak butuh query key).

## `createNewEvent` dan `useMutation` (416)

Berkas `http.js` terbaru dari kursus memuat `createNewEvent`:

```js
export async function createNewEvent(eventData) {
  const response = await fetch('http://localhost:3000/events', {
    method: 'POST',
    body: JSON.stringify(eventData),
    headers: { 'Content-Type': 'application/json' },
  });
  // ... lempar error bila !response.ok
  const { event } = await response.json();
  return event;
}
```

Di `NewEvent.jsx`:

```jsx
const { mutate, isPending, isError, error } = useMutation({
  mutationFn: createNewEvent,
});

function handleSubmit(formData) {
  mutate({ event: formData });   // backend mengharapkan { event: ... }
}
```

`mutate` mengirim request saat dipanggil. Status dipakai untuk UI: `isPending` mengganti tombol dengan teks "Submitting...", dan `isError` menampilkan `ErrorBlock` ("Failed to create event").

## Uji pertama: error 400

Menekan Create tanpa mengisi apa-apa (atau tanpa memilih gambar) menghasilkan **400 "Invalid data provided."** dari backend:

![Error dari mutasi](../../assets/img/bab18-s05-error-mutasi.png)

## Gambar yang bisa dipilih (417)

Daftar gambar datang dari backend `GET /events/images` dan diambil dengan `useQuery` di `EventForm`:

```jsx
const { data, isPending, isError } = useQuery({
  queryKey: ['events-images'],
  queryFn: fetchSelectableImages,
});
```

`ImagePicker` ditampilkan hanya bila `data` ada; saat pending muncul "Loading selectable images...", saat error `ErrorBlock` ("Failed to load selectable images", "Please try again later."):

![Formulir dengan pilihan gambar](../../assets/img/bab18-s06-pilih-gambar.png)

Setelah semua kolom (termasuk gambar) diisi, event berhasil dibuat di backend, tetapi **belum ada yang terlihat berubah** di layar karena belum ada penanganan sukses; itu topik berikutnya.

## Ringkasan

- `useMutation({ mutationFn })` mengembalikan `mutate`, `isPending`, `isError`, `error`.
- Mutasi hanya jalan saat `mutate(...)` dipanggil; tidak ada query key.
- Data tambahan (gambar) tetap diambil dengan `useQuery`.
