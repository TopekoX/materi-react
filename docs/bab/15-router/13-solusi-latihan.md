# Solusi Latihan

> **Sesuai video:** Section 22 · lecture 359 (Time to Practice: Solution).

## Pengantar

Solusi dikerjakan bersama, langkah demi langkah. Isinya adalah pengulangan semua dasar routing sebelumnya pada proyek acara (*events*).

## Langkah 1: halaman

Di folder `pages` dibuat `Home.js`, `Events.js`, `EventDetail.js`, `NewEvent.js`, dan `EditEvent.js` (instruktur menghilangkan kata "Page" dari nama berkas karena foldernya sudah bernama `pages`). Masing-masing komponen mengembalikan `<h1>` dummy, misalnya `HomePage`, `EventsPage`, `EventDetailPage`, `NewEventPage`, `EditEventPage`.

## Langkah 2: definisi route

Setelah `npm install react-router-dom`:

```jsx
const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/events', element: <EventsPage /> },
  { path: '/events/:eventId', element: <EventDetailPage /> },
  { path: '/events/new', element: <NewEventPage /> },
  { path: '/events/:eventId/edit', element: <EditEventPage /> },
]);

function App() {
  return <RouterProvider router={router} />;
}
```

Hal-hal yang ditekankan:

- Segmen dinamis memakai `:eventId`. Setelah segmen dinamis boleh ada segmen tetap (`/edit`).
- `/events/new` bisa saja dianggap `eventId` bernilai `new`, tetapi **React Router cukup pintar**: ia memilih path yang lebih spesifik, jadi `/events/new` memuat `NewEventPage`. Urutan definisi tidak menjadi masalah.

## Langkah 3: layout akar

`pages/Root.js`:

```jsx
function RootLayout() {
  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
      </main>
    </>
  );
}
```

Route-route tadi dipindah menjadi `children` dari route `{ path: '/', element: <RootLayout />, children: [...] }`. Path anak diubah menjadi **relatif**, dan route Home menjadi **index route**.

## Langkah 4 dan 5: tautan dan NavLink

Elemen anchor di `MainNavigation` diganti `Link`, lalu `NavLink` dengan `className={({ isActive }) => (isActive ? classes.active : undefined)}`. Tautan Home memakai path **absolut** `to="/"` (selalu kembali ke awal, bukan ditambahkan setelah path aktif), dan juga `to="/events"`. Link Home diberi prop **`end`** agar tidak selalu aktif.

## Langkah 6: daftar acara

Di `Events.js`, array `DUMMY_EVENTS` (`e1: Some event`, `e2: Another event`) di-*map* menjadi `<li key={event.id}>` berisi `<Link to={event.id}>{event.title}</Link>`. Tautan memakai path **relatif** `event.id`, ditambahkan setelah path aktif (`/events`).

## Langkah 7: `useParams`

Di `EventDetail.js`:

```jsx
const params = useParams();

return (
  <>
    <h1>EventDetailPage</h1>
    <p>Event ID: {params.eventId}</p>
  </>
);
```

## Langkah 8 (bonus): layout bersarang untuk `/events`

Route baru dengan `path: 'events'` (relatif) dan elemen `EventsRootLayout` (di `pages/EventsRoot.js`): ia mengembalikan `<EventsNavigation />` dan `<Outlet />`. Semua route `events` dijadikan `children`-nya dengan path relatif (`''`/index, `:eventId`, `new`, `:eventId/edit`), dan `EventsNavigation` diberi `NavLink` dengan `end` pada tautan pertama. Hasilnya: navigasi khusus acara tampil di bawah navigasi utama, hanya pada route yang berawalan `/events`.

> Demo: `/bab15/s14/` (tahap resmi *challenge solution*).

## Ringkasan

- Latihan merangkum: route dasar, route dinamis, layout akar, index route, `NavLink` dengan `end`, tautan relatif, `useParams`, dan layout bersarang.
- Layout bersarang: route induk dengan `children` dan `<Outlet />` pada komponen layoutnya.
