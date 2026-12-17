# Mengelola & Mengembalikan State

> **Sesuai video:** Section 16 · lecture 248 (Custom Hook: Managing State & Returning State Values).

## Pengantar

Agar benar-benar berguna, `useFetch` harus mengelola **semua state** yang berkaitan, menerima **fungsi pengambil data** dari luar, dan **mengembalikan** hasilnya ke komponen.

## Kode

```js
import { useEffect, useState } from 'react';

export function useFetch(fetchFn, initialValue) {
  const [isFetching, setIsFetching] = useState();
  const [error, setError] = useState();
  const [fetchedData, setFetchedData] = useState(initialValue);

  useEffect(() => {
    async function fetchData() {
      setIsFetching(true);
      try {
        const data = await fetchFn();
        setFetchedData(data);
      } catch (error) {
        setError({ message: error.message || 'Failed to fetch data.' });
      }

      setIsFetching(false);
    }

    fetchData();
  }, [fetchFn]);

  return {
    isFetching,
    fetchedData,
    error
  }
}
```

Penjelasan per bagian:

- **`isFetching`, `error`, `fetchedData`:** tiga state tadi. Nama `userPlaces` diganti `fetchedData` karena hook ini untuk data apa saja.
- **Parameter `fetchFn`:** fungsi yang mengambil data. Hook tidak perlu tahu URL-nya.
- **Parameter `initialValue`:** nilai sebelum data datang.
- **Pesan `'Failed to fetch data.'`:** dibuat umum.
- **`[fetchFn]`:** `fetchFn` berasal dari luar effect, jadi harus menjadi dependensi. Yang ditulis adalah fungsinya, **tanpa** dipanggil.
- **`return { ... }`:** mengembalikan nilai seperti fungsi biasa. Boleh array atau objek; di sini objek.

## Memakainya di `App.jsx`

```jsx
const {
  isFetching,
  error,
  fetchedData: userPlaces,
} = useFetch(fetchUserPlaces, []);
```

- Tiga state dan `useEffect` di `App` dihapus.
- `fetchUserPlaces` dikirim sebagai **pointer** fungsi, tidak dipanggil.
- `fetchedData: userPlaces` memberi nama alias.

State di dalam hook **menjadi milik komponen yang memakainya**. Saat hook memanggil `setIsFetching(true)`, komponen `App` dirender ulang, sama seperti bila state-nya ditulis langsung di `App`.

Di tahap ini, fungsi pilih dan hapus tempat (serta prop-nya) **dikomentari** dulu, karena keduanya butuh pengubah state yang sekarang ada di dalam hook.

## Mengapa perlu `initialValue`?

Tanpa argumen kedua, `userPlaces` bernilai `undefined` di awal, dan `Places` gagal saat membaca `places.length`.

`step=no-initial`:

![Crash karena data awal undefined](../../assets/img/bab12-tanpa-nilai-awal.png)

(Kotak error itu dibuat oleh demo agar pesannya terlihat di halaman.)

Dengan `useFetch(fetchUserPlaces, [])`, aplikasi normal kembali. `step=hook`: tempat sudah diklik, tetapi belum bisa dipilih dan tidak ada request `PUT`:

![Data diambil oleh hook; memilih tempat belum berfungsi](../../assets/img/bab12-hook.png)

## Error tetap tertangani

`step=error` sengaja memakai alamat salah. Error dari `fetchFn` ditangkap di dalam hook:

![Pesan error dari hook](../../assets/img/bab12-error.png)

## Catatan tambahan: `fetchFn` harus stabil

!!! warning "Bukan dari video"
    Bagian ini tambahan untuk menjelaskan akibat dependensi `[fetchFn]`.

Di kode kursus, `fetchUserPlaces` diimpor dari `http.js`, jadi fungsinya selalu sama. Bila fungsinya dibuat **di dalam komponen**, tiap render menghasilkan fungsi baru, effect jalan lagi, state berubah, render lagi:

```jsx
function InlineApp() {
  async function loadPlaces() {
    return fetchUserPlaces();
  }

  const { isFetching, error, fetchedData } = useFetch(loadPlaces, []);
  // ...
}
```

`step=inline` (demo menghentikan request pada hitungan ke-30):

![Request berulang tanpa henti](../../assets/img/bab12-loop.png)

Solusinya: definisikan fungsi di luar komponen, atau bungkus dengan `useCallback` (Bab 9).

## Ringkasan

- Custom hook menerima parameter dan mengembalikan nilai seperti fungsi biasa.
- `initialValue` membuatnya cocok untuk berbagai bentuk data.
- Perubahan state di hook merender ulang komponen pemakainya.
- `fetchFn` menjadi dependensi effect.
