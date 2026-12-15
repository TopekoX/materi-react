# GET via `useEffect`, async/await, Loading & Error

Cara yang benar mengambil data adalah memakai `useEffect`, lengkap dengan tampilan saat memuat dan saat terjadi error, sehingga pengguna tidak melihat layar kosong yang membingungkan.


```jsx
const [places, setPlaces] = useState([]);
const [isFetching, setIsFetching] = useState(false);
const [error, setError] = useState();

useEffect(() => {
  async function fetchPlaces() {
    setIsFetching(true);
    try {
      const response = await fetch('http://localhost:3000/places');
      const data = await response.json();
      if (!response.ok) throw new Error('Gagal mengambil data');
      setPlaces(data.places);
    } catch (err) {
      setError({ message: err.message || 'Terjadi kesalahan' });
    }
    setIsFetching(false);
  }
  fetchPlaces();
}, []);
```

**Penjelasan:**

- Callback `useEffect` tidak boleh `async`; maka dibuat fungsi `async` di dalamnya.
- `try/catch` menangkap error jaringan; `response.ok` menangkap status 4xx/5xx (fetch tidak melempar error untuk itu).
- Tiga state: data, loading, error.

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Sukses: response.ok
    Loading --> Error: gagal
    Sukses --> [*]
    Error --> [*]
```
