# Memakai `async` / `await`

> **Sesuai video:** Section 15 · lecture 235 (Using async / await).

## Pengantar

Rantai `.then` berjalan baik, tetapi banyak orang lebih suka `async`/`await` karena terbaca seperti kode biasa.

## Trik di dalam effect

Jangan menulis `useEffect(async () => ...)`; React tidak mendukungnya. Buat fungsi `async` **di dalam** effect, lalu panggil:

```jsx
useEffect(() => {
  async function fetchPlaces() {
    const response = await fetch('http://localhost:3000/places');
    const resData = await response.json();
    setAvailablePlaces(resData.places);
  }

  fetchPlaces();
}, []);
```

Fungsi ini milik kita sendiri, bukan fungsi yang diperlakukan khusus oleh React, jadi boleh `async`. Perilakunya sama dengan sebelumnya, sehingga tidak ada tangkapan layar baru.

## Ringkasan

- Definisikan fungsi `async` di dalam effect dan langsung panggil.
