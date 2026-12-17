# Latihan: Memuat Pilihan Pengguna

> **Sesuai video:** Section 15 · lecture 244 (Practice: Fetching Data).

## Pengantar

Bagian terakhir: saat aplikasi dibuka, pilihan yang tersimpan harus dimuat. Polanya persis pengambilan tempat: data, loading, error. Cobalah sendiri sebelum membaca kodenya.

## `fetchUserPlaces`

```js
export async function fetchUserPlaces() {
  const response = await fetch('http://localhost:3000/user-places');
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch user places');
  }

  return resData.places;
}
```

## Di `App`

```jsx
const [isFetching, setIsFetching] = useState(false);
const [error, setError] = useState();

useEffect(() => {
  async function fetchPlaces() {
    setIsFetching(true);
    try {
      const places = await fetchUserPlaces();
      setUserPlaces(places);
    } catch (error) {
      setError({ message: error.message || 'Failed to fetch user places.' });
    }

    setIsFetching(false);
  }

  fetchPlaces();
}, []);
```

Di sini tidak ada callback lokasi, jadi satu `setIsFetching(false)` setelah `try/catch` sudah cukup.

```jsx
{error && <Error title="An error occurred!" message={error.message} />}
{!error && (
  <Places
    title="I'd like to visit ..."
    fallbackText="Select the places you would like to visit below."
    isLoading={isFetching}
    loadingText="Fetching your places..."
    places={userPlaces}
    onSelectPlace={handleStartRemovePlace}
  />
)}
```

## Output

`/?demo=bab11`, setelah memilih dua tempat lalu memuat ulang:

![Pilihan dimuat dari server](../../assets/img/bab11-tersimpan.png)

## Catatan: celah duplikat

!!! warning "Temuan saat menjalankan demo (tidak dibahas di video)"
    Klik tempat yang **sudah dipilih** sekali lagi. State mencegah duplikat, tetapi `updateUserPlaces([selectedPlace, ...userPlaces])` tetap mengirimnya dua kali. Setelah dimuat ulang:

![Tempat tampil dua kali](../../assets/img/bab11-duplikat.png)

Konsol juga memperingatkan `Encountered two children with the same key`. Salah satu perbaikan (tambahan):

```jsx
if (userPlaces.some((place) => place.id === selectedPlace.id)) {
  return; // sudah dipilih, tidak perlu mengirim apa pun
}
```

Letakkan di awal `handleSelectPlace`.

## Ringkasan

- Memuat data tersimpan memakai `useEffect` + loading + error.
- Data yang dikirim ke server harus dijaga sama dengan yang ada di state.
