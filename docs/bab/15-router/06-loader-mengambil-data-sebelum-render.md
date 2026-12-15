# Loader: Mengambil Data Sebelum Render

*Loader* mengambil data sebelum halaman ditampilkan sehingga tidak ada layar kosong sementara data dimuat.


```jsx
import { useLoaderData } from 'react-router-dom';

export async function loader() {
  const res = await fetch('http://localhost:8080/events');
  if (!res.ok) throw new Response('Gagal memuat', { status: 500 });
  const data = await res.json();
  return data.events;
}

function EventsPage() {
  const events = useLoaderData();
  return <ul>{events.map((e) => <li key={e.id}>{e.title}</li>)}</ul>;
}

{ path: 'events', element: <EventsPage />, loader: loader }
```

**Penjelasan:** `loader` dijalankan **sebelum** halaman tampil; hasilnya dibaca dengan `useLoaderData`. Tidak perlu `useEffect`+state loading.
