# Route Dinamis dan Loader

> **Sesuai video:** Section 22 · lecture 371 (Dynamic Routes & loader()s) dan 372 (The useRouteLoaderData() Hook & Accessing Data From Other Routes).

## Pengantar

Setelah daftar acara, kita memuat **detail satu acara**. Ada dua hal baru: loader perlu tahu id dari URL (tanpa `useParams`), dan satu loader bisa dipakai bersama oleh beberapa route.

## Link dan halaman detail

Di `EventsList`, elemen anchor diganti `Link` dengan path **relatif**:

```jsx
<Link to={event.id}>
```

Path itu ditambahkan setelah path aktif (`/events`), sehingga menuju route detail (yang merupakan anak route `events`). Di `EventDetail`, halaman menampilkan komponen `EventItem` (sudah disediakan, lengkap dengan gaya) dan membutuhkan prop `event`, sehingga detail acara harus dimuat dulu.

## Loader dengan parameter

Instruktur memilih loader (bukan `useParams` + `useEffect`). Masalahnya: Hook tidak bisa dipakai di loader. Solusinya, React Router memanggil loader dengan **objek** berisi:

- **`request`**: objek request (bisa dipakai membaca URL, query parameter, dsb.),
- **`params`**: objek dengan semua parameter route, sama seperti hasil `useParams`.

```jsx
export async function loader({ request, params }) {
  const id = params.eventId;

  const response = await fetch('http://localhost:8080/events/' + id);

  if (!response.ok) {
    throw json(
      { message: 'Could not fetch details for selected event.' },
      { status: 500 }
    );
  } else {
    return response;
  }
}
```

Penjelasan:

- `params.eventId` mengikuti nama segmen dinamis pada definisi route (`:eventId`).
- Respons dicek dulu; bila galat, `json(...)` dilempar dengan status 500; bila sukses, `response` dikembalikan.
- **Loader harus didaftarkan** di definisi route (mudah terlupa): properti `loader` pada route detail, dengan alias impor (`eventDetailLoader`). Sekadar mengekspor fungsi loader tidak berpengaruh karena React Router tidak mencarinya otomatis.
- Di komponen: `const data = useLoaderData();` lalu `<EventItem event={data.event} />`, karena backend menaruh data acara pada properti `event`.

## Memakai satu loader untuk beberapa route

Tombol *Edit* di `EventItem` diganti `Link to="edit"` (relatif, ditambahkan ke route aktif), menuju halaman Edit Event yang menampilkan `EventForm`. Form itu harus terisi data acara yang diedit, artinya halaman Edit juga butuh data yang sama dengan halaman detail. Dua route terpisah biasanya butuh dua loader, tetapi kodenya bisa dipakai bersama dengan **route pembungkus tanpa elemen**:

```jsx
{
  path: ':eventId',
  id: 'event-detail',
  loader: eventDetailLoader,
  children: [
    { index: true, element: <EventDetailPage /> },
    { path: 'edit', element: <EditEventPage /> },
  ],
},
```

- Route induk berpath `:eventId` **tidak punya `element`** (tidak ada layout bersama); gunanya hanya menaruh `loader` di satu tempat. Fitur route bersarang juga bisa dipakai untuk berbagi loader, bukan hanya komponen layout.
- Route anak: halaman detail sebagai `index`, dan `edit`. Path gabungannya tetap `/events/:eventId` dan `/events/:eventId/edit`.
- Loader dijalankan untuk kedua route; datanya bisa dibaca di komponen pada route yang sama atau lebih dalam.

## `useRouteLoaderData`

Membaca dengan `useLoaderData` di halaman Edit menghasilkan error. Sebabnya, `useLoaderData` mencari data dari route **tempat komponen itu dimuat** (di sini route `edit`), yang tidak punya loader sendiri. Untuk mengakses data loader di route **induk**, route induk diberi properti **`id`** (bebas, misalnya `event-detail`), lalu dipakai hook **`useRouteLoaderData(id)`**:

```jsx
import { useRouteLoaderData } from 'react-router-dom';

const data = useRouteLoaderData('event-detail');
// ...
<EventItem event={data.event} />   // di halaman detail
<EventForm event={data.event} />   // di halaman edit
```

`useRouteLoaderData` bekerja seperti `useLoaderData`, tetapi menerima **id route** sebagai argumen. Di `EventForm`, prop `event` dipakai untuk mengisi nilai awal input lewat `defaultValue` (dengan pengecekan `event ? event.title : ''`, dan seterusnya untuk image, date, dan description), sehingga form terisi data yang dimuat.

### Output nyata

Halaman detail acara (data dari loader dengan `params.eventId`):

![Detail acara](../../assets/img/bab15b-detail.png)

Halaman Edit, form terisi dari loader induk (`useRouteLoaderData`):

![Form edit terisi](../../assets/img/bab15b-edit.png)

> Demo: `/bab15b/s22/events/e1` (*dynamic routes loader*) dan `/bab15b/s23/events/e1/edit` (*useRouteLoaderData*).

## Ringkasan

- Loader menerima `{ request, params }`; gunakan `params` sebagai pengganti `useParams`.
- Loader harus didaftarkan lewat properti `loader` pada route.
- Route pembungkus tanpa `element` bisa dipakai hanya untuk berbagi loader; baca datanya dengan `useRouteLoaderData(id)` dari route anak.
