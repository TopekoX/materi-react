# React Query dan React Router

> **Sesuai video:** Section 25 · lecture 427 (*React Query & React Router*, ±20 menit).

> Lecture ini hanya masuk akal bila sudah mempelajari `loader` dan `action` React Router (Bab 15). Instruktur menyarankan melewatinya jika belum.

## Pengantar

Aplikasi sudah memakai React Router versi dengan fitur data. Keduanya bisa digabung: React Router memuat data **sebelum** halaman tampil (`loader`) dan menangani pengiriman (`action`), sementara React Query tetap menyediakan cache dan fitur lainnya. Contohnya rute `EditEvent`. Tahap `s11` adalah hasil akhirnya.

## `loader` dengan `fetchQuery`

```jsx
export function loader({ params }) {
  return queryClient.fetchQuery({
    queryKey: ['events', params.id],
    queryFn: ({ signal }) => fetchEvent({ signal, id: params.id }),
  });
}
```

Di luar komponen tidak ada hook, jadi `queryClient.fetchQuery` dipakai (konfigurasinya sama seperti `useQuery`). Promise yang dikembalikan membuat React Router menunggu sebelum merender. Hasilnya masuk cache, sehingga **`useQuery` di komponen tetap dipertahankan** (bukan `useLoaderData`) agar fitur seperti refetch saat fokus tetap ada. Status *pending* di komponen dihapus; blok error sengaja dibiarkan demi singkat.

Di `App.jsx`:

```jsx
import EditEvent, { loader as editEventLoader, action as editEventAction } from './components/Events/EditEvent';

{ path: 'edit', element: <EditEvent />, loader: editEventLoader, action: editEventAction }
```

## `action` sebagai pengganti `useMutation`

```jsx
export async function action({ request, params }) {
  const formData = await request.formData();
  const updatedEventData = Object.fromEntries(formData);
  await updateEvent({ id: params.id, event: updatedEventData });
  await queryClient.invalidateQueries({ queryKey: ['events'] });
  return redirect('../');
}
```

`updateEvent` dipanggil langsung (`useMutation` pada dasarnya hanyalah pembungkus yang menambah info status). Di komponen, `useSubmit` memicu action; hanya method **non-GET** yang memicunya, dan ini *bukan* request HTTP, melainkan pemanggilan fungsi sisi klien:

```jsx
const submit = useSubmit();
function handleSubmit(formData) {
  submit(formData, { method: 'PUT' });
}
```

Catatan: pendekatan ini **tidak lagi memakai optimistic updating**; kode `useMutation` lama hanya dikomentari. Umpan balik ditambah dengan `useNavigation` (`state === 'submitting'` menampilkan "Sending data...").

## `useIsFetching`: indikator global

```jsx
import { useIsFetching } from '@tanstack/react-query';

const fetching = useIsFetching();
<div id="main-header-loading">{fetching > 0 && <progress />}</div>
```

`useIsFetching` mengembalikan jumlah query yang sedang berjalan di seluruh aplikasi (0 = tidak ada), cocok untuk bilah progres global.

## Menghindari request ganda dengan `staleTime`

Setelah membuka Edit, ada dua request ke URL yang sama: dari `loader`, lalu dari `useQuery` di komponen (refetch latar belakang). Itu mubazir, jadi `staleTime: 10000` dipasang di `useQuery` `EditEvent`.

Output nyata dari demo `s11` (memuat halaman detail, lalu klik Edit):

```text
GET /events/e3 sebelum klik Edit: 1, sesudah: 2   → hanya satu request baru (dari loader)
```

Tanpa `staleTime`, `useQuery` akan menambah satu request lagi. Setelah lewat 10 detik dan jendela kehilangan lalu mendapat kembali fokus, data dianggap basi dan di-refetch.

## Ringkasan

- `loader` + `queryClient.fetchQuery`: data dimuat sebelum render dan masuk ke cache; `useQuery` tetap dipakai.
- `action` + `useSubmit` + `redirect` dapat menggantikan `useMutation`, tetapi tanpa optimistic updating.
- `useIsFetching` untuk indikator global; `staleTime` untuk mencegah request ganda.
