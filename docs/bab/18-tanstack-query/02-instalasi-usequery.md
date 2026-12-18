# Instalasi dan `useQuery` Pertama

> **Sesuai video:** Section 25 · lecture 411 (*Installing & Using Tanstack Query - And Seeing Why...*).

## Pengantar

Langkah pertama: memasang pustaka dan mengganti `useEffect` + tiga state dengan satu panggilan **`useQuery`**. Hook ini menerima **fungsi query** (yang mengirim request) dan **query key** (pengenal untuk cache), lalu mengembalikan data dan statusnya.

## Instalasi

```bash
npm install @tanstack/react-query
```

(Instruktur memakai tag `@beta` untuk v5; sekarang v5 sudah stabil: `^5`.)

## Memindahkan fungsi `fetchEvents`

Fungsi pengirim request dipindah ke `src/util/http.js` dan diekspor, tanpa `setIsLoading`:

```js
export async function fetchEvents() {
  const response = await fetch('http://localhost:3000/events');

  if (!response.ok) {
    const error = new Error('An error occurred while fetching the events');
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { events } = await response.json();
  return events;
}
```

Poin penting: fungsi query **harus mengembalikan promise** dan **melempar error** untuk respons gagal (`!response.ok`). Pustaka tidak punya logika HTTP sendiri; ia hanya butuh fungsi yang menghasilkan promise (boleh `fetch`, `axios`, apa saja). Objek error diberi `code` dan `info` agar komponen bisa menampilkan pesan dari backend.

## `useQuery` di `NewEventsSection`

State dan `useEffect` dihapus, diganti:

```jsx
import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '../../util/http.js';

const { data, isPending, isError, error } = useQuery({
  queryKey: ['events'],
  queryFn: fetchEvents,
});
```

- `queryFn`: kode yang mengirim request.
- `queryKey`: array pengenal query; dipakai internal untuk cache dan penggunaan ulang. Isinya boleh string, objek, atau array bersarang.
- Hasilnya objek: `data`, `isPending`, `isError`, `error`, `refetch`, dan lainnya.

UI memakai `isPending` untuk indikator *loading* dan `isError` untuk blok error:

```jsx
let content;
if (isPending) content = <LoadingIndicator />;
if (isError) {
  content = (
    <ErrorBlock title="An error occurred"
      message={error.info?.message || 'Failed to fetch events.'} />
  );
}
if (data) {
  content = (
    <ul className="events-list">
      {data.map((event) => (
        <li key={event.id}><EventItem event={event} /></li>
      ))}
    </ul>
  );
}
```

## `QueryClientProvider`

Menjalankan ini langsung memunculkan error *"No QueryClient set, use QueryClientProvider to set one"*. Perbaikannya di `App.jsx`:

```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <RouterProvider router={router} />
</QueryClientProvider>
```

`QueryClient` adalah objek yang menyimpan cache dan konfigurasi; provider membagikannya ke semua komponen.

## Hasil

![Daftar acara dari useQuery](../../assets/img/bab18-s02-daftar-acara.png)

Keuntungan yang langsung terlihat (kata instruktur): pindah ke tab lain lalu kembali **mengirim ulang request** (*refetch on window focus*), sehingga perubahan judul di backend muncul sendiri.

## Ringkasan

- `useQuery({ queryKey, queryFn })` menggantikan `useEffect` + `useState`.
- Fungsi query mengembalikan promise dan melempar error untuk respons gagal.
- `QueryClient` + `QueryClientProvider` wajib di akar aplikasi.
- `isPending`, `isError`, `error`, `data` dipakai untuk menyusun UI.
