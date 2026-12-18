# Menanggapi Sukses Mutasi dan `invalidateQueries`

> **Sesuai video:** Section 25 · lecture 418 (*Acting on Mutation Success & Invalidating Queries*).

## Pengantar

Setelah acara dibuat, modal harus tertutup dan daftar di bawahnya harus langsung menampilkan acara baru. Dua alat: opsi **`onSuccess`** pada mutasi dan **`invalidateQueries`** pada `QueryClient`.

## `onSuccess`

`onSuccess` adalah fungsi yang berjalan **hanya jika mutasi berhasil**. Bila navigasi ditaruh di `handleSubmit`, modal akan tertutup meski request gagal, sehingga pesan error tak pernah terlihat. Di `onSuccess`, layar bertahan sampai mutasi benar-benar sukses.

## Membagikan `queryClient`

Agar bisa dipakai di banyak berkas, `QueryClient` dipindah dari `App.jsx` ke `util/http.js`:

```js
import { QueryClient } from '@tanstack/react-query';
export const queryClient = new QueryClient();
```

`App.jsx` mengimpornya untuk `QueryClientProvider`.

## `invalidateQueries`

```jsx
const { mutate, isPending, isError, error } = useMutation({
  mutationFn: createNewEvent,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['events'] });
    navigate('/events');
  },
});
```

`invalidateQueries` menandai data query sebagai basi dan, bila query itu sedang tampil, langsung me-*refetch*-nya. Argumen `queryKey` cocok dengan **semua query yang key-nya memuat** `'events'` (termasuk `['events', { searchTerm }]`), bukan hanya yang persis sama. Opsi `exact: true` membatasi ke kecocokan persis. Karena key sebaiknya menggambarkan data, menginvalidasi semuanya memang yang diinginkan: pencarian pun ikut menampilkan acara baru yang cocok.

## Hasil

Acara "Tech Meetup" muncul di daftar begitu mutasi selesai. Output nyata dari demo `s07`: jumlah request ke `/events` naik dari 1 menjadi 3: satu `POST` (membuat acara) dan satu `GET` hasil refetch otomatis dari `invalidateQueries`, tanpa memuat ulang halaman.

![Acara baru langsung muncul](../../assets/img/bab18-s07-acara-baru.png)

## Ringkasan

- `onSuccess` berjalan hanya saat mutasi sukses; taruh navigasi di sana.
- `queryClient.invalidateQueries({ queryKey })` menandai basi + refetch query yang tampil; key bersifat awalan (cocok sebagian).
