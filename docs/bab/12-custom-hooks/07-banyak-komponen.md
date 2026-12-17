# Memakai Hook di Banyak Komponen

> **Sesuai video:** Section 16 · lecture 250 (Using A Custom Hook in Multiple Components).

## Pengantar

Selain membuat komponen lebih ramping, manfaat custom hook adalah **berbagi** logika. `AvailablePlaces` punya pola yang sama, jadi bisa memakai `useFetch` juga.

## Kode

```jsx
import { useFetch } from '../hooks/useFetch.js';

export default function AvailablePlaces({ onSelectPlace }) {
  const {
    isFetching,
    error,
    fetchedData: availablePlaces,
  } = useFetch(fetchAvailablePlaces, []);

  if (error) {
    return <Error title="An error occurred!" message={error.message} />;
  }

  return (
    <Places
      title="Available Places"
      places={availablePlaces}
      isLoading={isFetching}
      loadingText="Fetching place data..."
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
```

- Argumennya `fetchAvailablePlaces` dan `[]`.
- `setFetchedData` tidak diambil karena komponen ini tidak mengubah data.
- Import `useState` dan `useEffect` tidak diperlukan lagi.

## Yang hilang: pengurutan

Kode pengurutan berdasarkan jarak disisihkan dulu, karena hook hanya menjalankan `fetchFn` lalu menyimpan hasilnya.

## Output

`step=no-sort`: tempat tampil sesuai urutan dari server, belum menurut jarak:

![Daftar belum diurutkan](../../assets/img/bab12-tanpa-urut.png)

## Ringkasan

- Satu hook dipakai dua komponen, masing-masing dengan state sendiri.
- Langkah tambahan (mengurutkan) belum punya tempat. Diselesaikan di halaman berikutnya.
