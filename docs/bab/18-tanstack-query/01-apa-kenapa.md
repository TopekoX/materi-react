# Apa & Kenapa?

Kenali masalah yang diselesaikan TanStack Query dibanding mengambil data manual, dan alasan banyak tim memakainya.


TanStack Query mengelola **data server**: fetching, caching, sinkronisasi, loading/error otomatis — menggantikan banyak kode `useEffect` + state manual.

```bash
npm install @tanstack/react-query
```

```mermaid
flowchart LR
    C[Komponen] -- useQuery --> Q[Query Cache]
    Q -- stale? --> F[fetch ke server]
    F --> Q
    Q --> C
```
