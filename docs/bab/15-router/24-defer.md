# Menunda Pengambilan Data dengan defer

> **Sesuai video:** Section 22 · lecture 380 (Deferring Data Fetching with defer()) dan 382 (Controlling Which Data Should Be Deferred). Lecture 381 (*defer() and json() with React Router v7*) berupa artikel tanpa transkrip.

## Pengantar

Fitur terakhir: **menunda** (*defer*) pengambilan data. Kadang kita ingin memuat halaman **sebelum** datanya siap dan menampilkan sebagian halaman dulu. Contoh: pada halaman Events, tombol *All Events* dan *New Event* seharusnya sudah tampil walau daftar acaranya belum dimuat.

> **Versi.** `defer` ada di React Router **v6** (yang dipakai kursus dan demo ini). Di v7 fungsinya digantikan cara lain; lecture 381 di kurikulum membahas perbedaannya tetapi tanpa transkrip, jadi tidak diuraikan di sini.

Untuk melihatnya, instruktur memperlambat `GET /events` di backend 2 detik. Tanpa `defer`, pindah ke Events membuat kita menunggu tanpa melihat apa pun.

## Langkah-langkah di `Events.js`

1. **Pindahkan pengambilan data ke fungsi `async` terpisah**, `loadEvents`, yang kini juga mem-parse datanya:

```jsx
async function loadEvents() {
  const response = await fetch('http://localhost:8080/events');

  if (!response.ok) {
    throw json({ message: 'Could not fetch events.' }, { status: 500 });
  } else {
    const resData = await response.json();
    return resData.events;
  }
}
```

2. **Loader** memanggil `defer` dan **tidak** meng-`await` promise-nya (kata kunci `async` dibuang dari loader):

```jsx
import { defer } from 'react-router-dom';

export function loader() {
  return defer({
    events: loadEvents(),
  });
}
```

`defer` menerima objek yang membungkus semua request di halaman ini (di sini satu: `events`, nama bebas). Nilainya harus **promise**: `loadEvents()` dipanggil (tanda kurung) dan mengembalikan promise karena fungsinya `async`. Tanpa promise tidak ada yang bisa ditunda. Nilai yang dikembalikan `defer` itulah yang di-return loader.

3. **Komponen** tetap memakai `useLoaderData`, tetapi data kini berupa objek dengan kunci-kunci yang ditunda. Datanya dirender lewat komponen **`Await`**, dibungkus **`Suspense`** dari React:

```jsx
import { Suspense } from 'react';
import { useLoaderData, Await } from 'react-router-dom';

function EventsPage() {
  const { events } = useLoaderData();

  return (
    <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  );
}
```

- `Await` memakai prop **`resolve`** yang diisi salah satu nilai tunda (promise `events`).
- Di antara tag `Await` diberikan **fungsi** yang dijalankan React Router **setelah** data tiba, menerima data yang di-*resolve*; di sinilah daftar dirender.
- **`Suspense`** (dari React, bukan React Router) menampilkan `fallback` selagi data belum ada; instruktur menyebut Suspense akan muncul lagi nanti di kursus pada konteks lain.
- Awalnya muncul error, karena `loadEvents` masih mengembalikan `response`. Itu berfungsi saat `useLoaderData` menerimanya langsung, tetapi tidak lagi bila ada langkah perantara. Solusinya mem-parse di `loadEvents` (`await response.json()` lalu `return resData.events`).

Hasilnya: halaman Events langsung dirender, teks *Loading...* tampil, dan 2 detik kemudian daftar muncul.

### Output nyata

Dengan server `DELAY=2000`, tombol navigasi acara dan teks *Loading...* sudah tampil selagi daftar acara belum ada:

![Defer: fallback loading](../../assets/img/bab15b-defer-loading.png)

> Demo: `/bab15b/s31/events` (tahap resmi *defer introduction*). Jalankan server dengan `DELAY=2000 npm run server:bab15`.

## Dua request dengan kecepatan berbeda (lecture 382)

`defer` paling berguna bila ada beberapa request yang kecepatannya berbeda. Di `EventDetail.js` instruktur menambahkan daftar acara di samping `EventItem`, sehingga halaman ini mengambil dua hal: satu acara (cepat) dan semua acara (lambat karena jeda 2 detik). `loadEvents` disalin, dan fungsi `loadEvent(id)` dibuat; keduanya mem-parse JSON sendiri (`resData.event` dan `resData.events`):

```jsx
export async function loader({ request, params }) {
  const id = params.eventId;

  return defer({
    event: await loadEvent(id),
    events: loadEvents(),
  });
}
```

Komponen memakai `useRouteLoaderData` dan **dua `Await`**, masing-masing dalam `Suspense`-nya sendiri:

```jsx
const { event, events } = useRouteLoaderData('event-detail');

return (
  <>
    <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
      <Await resolve={event}>
        {(loadedEvent) => <EventItem event={loadedEvent} />}
      </Await>
    </Suspense>
    <Suspense fallback={<p style={{ textAlign: 'center' }}>Loading...</p>}>
      <Await resolve={events}>
        {(loadedEvents) => <EventsList events={loadedEvents} />}
      </Await>
    </Suspense>
  </>
);
```

- Setiap `Await` harus dibungkus `Suspense` sendiri; bila satu `Suspense` membungkus keduanya, ia menunggu keduanya sebelum menampilkan apa pun.
- Hasil awalnya: detail acara cepat tampil, sedangkan daftar masih memuat. (Tautan pada daftar bersarang itu rusak karena path relatif; perbaikannya mengubahnya menjadi path absolut di `EventsList`, hal yang tidak terkait `defer`.)
- Masih ada kelemahan: kadang pesan *Loading* untuk detail sempat terlihat sekejap, karena keduanya ditunda. Lebih baik navigasi baru dimulai **setelah** detail selesai dimuat, sementara daftar dimuat sesudah halaman tampil.
- **`await` adalah tuasnya.** Di dalam loader `async`, `await loadEvent(id)` membuat `defer` menunggu data itu sebelum memuat halaman, sedangkan `loadEvents()` tanpa `await` dimuat setelah halaman tampil. Hasilnya: tidak pernah ada teks *Loading* untuk detail.

> Demo: `/bab15b/s32/events/e1` (tahap resmi *finished*; `DELAY=2000` membuat daftar acara terlihat memuat belakangan).

## Ringkasan

- `defer({ kunci: promise })` di loader (tanpa `await`) menunda data; render lewat `<Await resolve>` yang dibungkus `<Suspense fallback>`.
- Dengan `await` pada sebagian data di dalam `defer`, Anda mengatur data mana yang ditunggu sebelum navigasi dan mana yang ditunda.
- Jangan selalu memakai `defer`; pakai bila perlu menampilkan sesuatu sebelum semua data siap.
