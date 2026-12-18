# Di Mana useLoaderData Boleh Dipakai

> **Sesuai video:** Section 22 · lecture 362 (More loader() Data Usage) dan 363 (Where Should loader() Code Be Stored?).

## Pengantar

Data loader tidak hanya bisa dibaca di komponen halaman. Instruktur memperlihatkan di mana saja hook ini bekerja, dan bagaimana menata kode loader agar `App.js` tidak membengkak.

## Di komponen lain, tetapi tidak di level lebih tinggi

`useLoaderData` bisa dipakai di `EventsList` (bukan komponen halaman) dengan `const events = useLoaderData();`, tanpa menerima prop `events`. Tidak ada perbedaan teknis antara komponen halaman dan komponen biasa.

Yang **tidak** bisa: membaca data di **route yang lebih tinggi** dari route tempat loader dipasang. Bila di `RootLayout` (route akar) Anda memanggil `useLoaderData()` lalu `console.log(events)`, hasilnya `undefined`, karena loader dipasang pada route yang berada lebih dalam. Aturannya: data loader bisa diakses di **komponen pada route yang sama atau lebih dalam** dari route yang memasang loader. Instruktur mengembalikan kode ke versi semula (membaca di halaman, meneruskan lewat prop).

## Menaruh loader di berkas halaman

Memasang kode loader langsung di `App.js` membuat berkas itu penuh, dan logika pengambilan data untuk halaman Events sebenarnya milik halaman Events. Pola yang direkomendasikan: **ekspor fungsi `loader` dari berkas halaman**.

```jsx
// pages/Events.js
export async function loader() {
  const response = await fetch('http://localhost:8080/events');

  if (!response.ok) {
    // ...
  } else {
    const resData = await response.json();
    return resData.events;
  }
}
```

```jsx
// App.js
import EventsPage, { loader as eventsLoader } from './pages/Events';

{
  path: 'events',
  element: <EventsPage />,
  loader: eventsLoader,
},
```

- Nama `loader` bebas; `as eventsLoader` hanyalah alias agar tidak bentrok bila ada banyak loader.
- Yang diberikan ke properti `loader` adalah **penunjuk** ke fungsi, bukan hasil pemanggilannya.
- Hasilnya: `App.js` tetap ramping, komponen halaman tetap ramping, dan kode pengambil data berada dekat komponen yang membutuhkannya. Instruktur menyebutnya "yang terbaik dari kedua dunia".

> Demo: `/bab15b/s17/events` (tahap resmi *loader in separate file*).

## Ringkasan

- `useLoaderData` bekerja di komponen pada route yang sama atau lebih dalam dari route pemilik loader, bukan di level lebih tinggi.
- Ekspor fungsi loader dari berkas halaman, lalu impor dengan alias di `App.js`.
