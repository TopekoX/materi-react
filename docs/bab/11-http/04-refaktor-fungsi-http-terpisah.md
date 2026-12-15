# Refaktor: Fungsi HTTP Terpisah

Kode pengambilan data sebaiknya dipisahkan dari komponen supaya komponen tetap ringkas dan fungsi HTTP bisa dipakai ulang.


```js
// http.js
export async function fetchPlaces() {
  const res = await fetch('http://localhost:3000/places');
  const data = await res.json();
  if (!res.ok) throw new Error('Gagal mengambil data');
  return data.places;
}
```
