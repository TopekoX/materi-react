# Kode Lengkap

Kode lengkap contoh daftar dan pembuatan event memakai TanStack Query.


**`util/http.js`**

```js
export async function fetchEvents({ signal, searchTerm }) {
  let url = 'http://localhost:3000/events';
  if (searchTerm) url += '?search=' + encodeURIComponent(searchTerm);

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Gagal mengambil events');
  return (await res.json()).events;
}

export async function createNewEvent(eventData) {
  const res = await fetch('http://localhost:3000/events', {
    method: 'POST',
    body: JSON.stringify(eventData),
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error('Gagal membuat event');
  return (await res.json()).event;
}
```

**`main.jsx`**

```jsx
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App.jsx';

export const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

**`Events.jsx`**

```jsx
import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from './util/http.js';

export default function Events() {
  const [searchTerm, setSearchTerm] = useState();
  const input = useRef();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['events', { searchTerm }],
    queryFn: ({ signal }) => fetchEvents({ signal, searchTerm }),
    enabled: searchTerm !== undefined,
  });

  return (
    <>
      <form onSubmit={(e) => { e.preventDefault(); setSearchTerm(input.current.value); }}>
        <input ref={input} placeholder="Cari event" />
        <button>Cari</button>
      </form>

      {isLoading && <p>Memuat...</p>}
      {isError && <p>{error.message}</p>}
      {data && <ul>{data.map((e) => <li key={e.id}>{e.title}</li>)}</ul>}
    </>
  );
}
```

**`NewEvent.jsx`**

```jsx
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createNewEvent } from './util/http.js';
import { queryClient } from './main.jsx';

export default function NewEvent() {
  const navigate = useNavigate();
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createNewEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      navigate('/events');
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    mutate({ event: Object.fromEntries(new FormData(e.target)) });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" required />
      <button disabled={isPending}>{isPending ? 'Mengirim...' : 'Buat'}</button>
      {isError && <p>{error.message}</p>}
    </form>
  );
}
```
