# Kode Lengkap

Kode lengkap hook `useFetch` dan contoh pemakaiannya.


**`src/hooks/useFetch.js`**

```js
import { useEffect, useState } from 'react';

export function useFetch(fetchFn, initialValue) {
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState();
  const [data, setData] = useState(initialValue);

  useEffect(() => {
    async function load() {
      setIsFetching(true);
      try {
        setData(await fetchFn());
      } catch (err) {
        setError({ message: err.message || 'Gagal mengambil data' });
      }
      setIsFetching(false);
    }
    load();
  }, [fetchFn]);

  return { isFetching, error, data, setData };
}
```

**Pemakaian**

```jsx
import { useFetch } from './hooks/useFetch.js';
import { fetchUserPlaces } from './http.js';

export default function UserPlaces() {
  const { isFetching, error, data: places } = useFetch(fetchUserPlaces, []);
  if (error) return <p>{error.message}</p>;
  if (isFetching) return <p>Memuat...</p>;
  return <ul>{places.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
```
