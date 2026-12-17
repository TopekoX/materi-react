# Loading State

> **Sesuai video:** Section 15 · lecture 236 (Handling Loading States).

## Pengantar

Di jaringan lambat, pengguna melihat "No places available." padahal data masih di perjalanan. Kita perlu membedakan **sedang memuat** dari **memang kosong**. Di video jaringan diperlambat lewat DevTools: tab *Network*, throttling **Slow 3G**.

## Kode: state `isFetching`

```jsx
const [isFetching, setIsFetching] = useState(false);

useEffect(() => {
  async function fetchPlaces() {
    setIsFetching(true);
    const response = await fetch('http://localhost:3000/places');
    const resData = await response.json();
    setAvailablePlaces(resData.places);
    setIsFetching(false);
  }

  fetchPlaces();
}, []);
```

Di antara kedua `setIsFetching` bisa berlalu beberapa detik. Nilainya diteruskan:

```jsx
<Places
  title="Available Places"
  places={availablePlaces}
  isLoading={isFetching}
  loadingText="Fetching place data..."
  fallbackText="No places available."
  onSelectPlace={onSelectPlace}
/>
```

## Komponen `Places`

```jsx
{isLoading && <p className="fallback-text">{loadingText}</p>}
{!isLoading && places.length === 0 && <p className="fallback-text">{fallbackText}</p>}
{!isLoading && places.length > 0 && <ul className="places">{/* ... */}</ul>}
```

Hanya satu dari tiga tampilan itu yang muncul.

## Output

`/?demo=bab11&step=loading&delay=30000` (parameter `delay` menahan respons backend):

![Teks memuat](../../assets/img/bab11-loading.png)

Panel masih "(belum ada)" karena request belum dijawab.

## Ringkasan

- Sertakan state loading bersama data.
- Cek `isLoading` sebelum memutuskan daftar kosong.
