# `useQuery`

`useQuery` mengambil data dan otomatis memberikan status memuat, error, dan hasil, sambil menyimpan hasilnya di cache.


```jsx
import { useQuery } from '@tanstack/react-query';

const { data, isPending, isError, error } = useQuery({
  queryKey: ['events', { search }],
  queryFn: ({ signal }) => fetchEvents({ signal, search }),
  staleTime: 5000,
  gcTime: 30000,
  enabled: search !== undefined,
});
```

**Penjelasan:**

- `queryKey`: identitas cache. Key berbeda → data terpisah; array dengan objek ikut memicu refetch saat nilai berubah.
- `queryFn`: fungsi pengambil data; `signal` memungkinkan pembatalan request.
- `staleTime`: berapa lama data dianggap segar (tidak refetch). `gcTime`: berapa lama cache disimpan setelah tak dipakai.
- `enabled: false` menunda query (mis. menunggu input).
