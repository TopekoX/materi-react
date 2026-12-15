# Kode Lengkap

Kode lengkap fungsi HTTP dan komponen yang memakainya.


**`src/http.js`**

```js
const BASE = 'http://localhost:3000';

export async function fetchAvailablePlaces() {
  const res = await fetch(`${BASE}/places`);
  const data = await res.json();
  if (!res.ok) throw new Error('Gagal mengambil tempat');
  return data.places;
}

export async function fetchUserPlaces() {
  const res = await fetch(`${BASE}/user-places`);
  const data = await res.json();
  if (!res.ok) throw new Error('Gagal mengambil tempat pengguna');
  return data.places;
}

export async function updateUserPlaces(places) {
  const res = await fetch(`${BASE}/user-places`, {
    method: 'PUT',
    body: JSON.stringify({ places }),
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  if (!res.ok) throw new Error('Gagal memperbarui');
  return data.message;
}
```

**`src/components/AvailablePlaces.jsx`**

```jsx
import { useEffect, useState } from 'react';
import { fetchAvailablePlaces } from '../http.js';

export default function AvailablePlaces({ onSelectPlace }) {
  const [places, setPlaces] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();

  useEffect(() => {
    async function load() {
      setIsFetching(true);
      try {
        setPlaces(await fetchAvailablePlaces());
      } catch (err) {
        setError({ message: err.message });
      }
      setIsFetching(false);
    }
    load();
  }, []);

  if (error) return <p>Error: {error.message}</p>;
  if (isFetching) return <p>Memuat...</p>;

  return (
    <ul>
      {places.map((p) => (
        <li key={p.id}>
          <button onClick={() => onSelectPlace(p)}>{p.title}</button>
        </li>
      ))}
    </ul>
  );
}
```
