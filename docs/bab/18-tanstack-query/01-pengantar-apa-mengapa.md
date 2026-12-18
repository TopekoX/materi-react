# Pengantar: Apa dan Mengapa TanStack Query

> **Sesuai video:** Section 25 · lecture 408 (*Module Introduction*), 409 (*Project Setup & Overview*), 410 (*React Query: What & Why?*).

## Pengantar

Sebelum memakai pustaka baru, penting memahami masalah yang ia selesaikan. Sub-bab ini menjelaskan apa itu TanStack Query, proyek yang dipakai sepanjang bab, dan kenapa `useEffect` + `fetch` terasa merepotkan.

## Apa itu TanStack Query?

TanStack Query adalah nama baru dari **React Query**. Pustaka ini membantu **mengirim request HTTP dari dalam aplikasi React** dan menjaga tampilan tetap sinkron dengan data di backend. Yang dibahas di bab ini (lecture 408): mengambil data (GET) dan mengubahnya (POST/PUT/DELETE), konfigurasi, cara kerja cache (termasuk membatalkan dan mengubahnya), dan *optimistic updating*.

## Proyek yang dipakai (lecture 409)

Proyeknya terdiri dari dua bagian:

- **Frontend**: aplikasi React (komponen sudah jadi, termasuk `Header`, `Modal`, `ErrorBlock`, `EventForm`) bernama *React Events*.
- **`backend/`**: server Node + Express dalam satu `app.js`. Instruktur menjalankan `npm install` di kedua folder, `npm start` di backend, dan `npm run dev` di frontend.

Di buku ini backend itu diganti server tanpa dependensi (`npm run server:bab18`, port 3000); lihat catatan di halaman bab.

Kursus memakai TanStack Query **v5** (saat itu beta). Dokumentasi resmi adalah rujukan terbaik untuk detailnya.

## Kenapa tidak cukup `useEffect`? (lecture 410)

Komponen awal `NewEventsSection` memakai pola yang sudah dikenal:

```jsx
const [data, setData] = useState();
const [error, setError] = useState();
const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  async function fetchEvents() {
    setIsLoading(true);
    // ... fetch, tangani error, setData(events)
    setIsLoading(false);
  }
  fetchEvents();
}, []);
```

Pola ini jalan, tetapi:

1. **Boilerplate**: tiap komponen yang butuh data mengulang tiga state dan satu effect.
2. Custom hook bisa merapikan, tetapi masih **kurang fitur**: tidak ada *refetch* saat pengguna kembali ke tab browser, dan tidak ada **cache** (data yang sudah ada di memori tidak dipakai lagi saat berpindah dari *View Details* kembali ke daftar).

TanStack Query menyediakan semuanya.

## Ringkasan

- TanStack Query = React Query (v5 di kursus); mengurus request, cache, dan sinkronisasi data.
- Tidak wajib, tetapi mengurangi kode dan menambah fitur (refetch otomatis, cache).
- Proyek: frontend *React Events* + backend Express (di buku: server tiruan port 3000).
