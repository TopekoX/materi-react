# Membuat Custom Hook

Custom hook adalah fungsi buatan sendiri yang memakai hook lain, untuk membungkus logika yang dipakai di banyak komponen, seperti resep yang bisa dipakai di banyak dapur.


Hook adalah fungsi biasa yang boleh memakai hooks lain — cara membagikan **logika stateful**.

```jsx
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

**Penjelasan:** state & efek dibungkus; komponen hanya menerima hasilnya. Tiap pemanggilan hook membuat **state terpisah** (bukan berbagi).
