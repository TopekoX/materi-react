# Merapikan Kode: `http.js`

> **Sesuai video:** Section 15 · lecture 240 (Extracting Code & Improving Code Structure).

## Pengantar

Kode pengambil data dipindah ke berkas pembantu `http.js` (opsional). Komponen jadi lebih ramping dan fungsinya bisa dipakai ulang.

## `http.js`

```js
export async function fetchAvailablePlaces() {
  const response = await fetch('http://localhost:3000/places');
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch places');
  }

  return resData.places;
}
```

## Di `AvailablePlaces`

```jsx
try {
  const places = await fetchAvailablePlaces();
  // urutkan menurut jarak, lalu setAvailablePlaces
} catch (error) {
  // setError
}
```

Fungsi `async` selalu mengembalikan promise, jadi hasilnya di-`await`. Ia bisa melempar error (dari `throw` kita atau dari `fetch`), sehingga pemanggilan tetap di dalam `try`. Tidak ada perubahan tampilan.

## Ringkasan

- Pisahkan urusan HTTP dari komponen.
