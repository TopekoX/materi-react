# Mengambil Data dengan loader()

> **Sesuai video:** Section 22 · lecture 360 (Data Fetching with a loader()) dan 361 (Using Data From A Loader In The Route Component).

## Pengantar

Fitur terpenting React Router (mulai v6.4) berkaitan dengan **mengambil dan mengirim data**. Kita mulai dengan mengambil data lewat properti **`loader`** pada definisi route.

## Cara lama: `useEffect`

Lampiran lecture 360 berisi `Events.js` yang menggantikan berkas lama di folder `pages`. Isinya kode yang sudah dikenal dari bab HTTP: `useEffect` mengirim request ke backend tiruan, menyimpan galat, data, dan status loading dengan state, lalu merender teks loading, pesan galat, atau daftar acara lewat komponen `EventsList`:

```jsx
function EventsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [fetchedEvents, setFetchedEvents] = useState();
  const [error, setError] = useState();

  useEffect(() => {
    async function fetchEvents() {
      setIsLoading(true);
      const response = await fetch('http://localhost:8080/events');

      if (!response.ok) {
        setError('Fetching events failed.');
      } else {
        const resData = await response.json();
        setFetchedEvents(resData.events);
      }
      setIsLoading(false);
    }

    fetchEvents();
  }, []);

  return (
    <>
      <div style={{ textAlign: 'center' }}>
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      </div>
      {!isLoading && fetchedEvents && <EventsList events={fetchedEvents} />}
    </>
  );
}
```

Tidak ada yang salah dengan kode ini, tetapi ada dua kekurangan yang disebut instruktur:

1. **Banyak kode boilerplate** yang diulang setiap kali mengirim request (bisa dikurangi dengan custom hook, tetapi tetap banyak).
2. **Request baru dikirim setelah halaman dirender.** Seluruh komponen halaman harus dirender dulu. Untuk komponen sederhana tidak masalah, tetapi di aplikasi kompleks dengan banyak komponen anak itu kurang optimal. Lebih baik bila React Router **memulai pengambilan data begitu navigasi dimulai**, lalu merender halaman *dengan* data yang sudah ada.

## Properti `loader`

Properti `loader` pada route menerima sebuah **fungsi**. React Router menjalankannya **sebelum route dirender**, dan di sanalah data diambil. Kode pengambilan data dari `Events.js` dipindah ke sini:

```jsx
{
  path: 'events',
  element: <EventsPage />,
  loader: async () => {
    const response = await fetch('http://localhost:8080/events');

    if (!response.ok) {
      // ditangani di sub-bab Error Handling
    } else {
      const resData = await response.json();
      return resData.events;
    }
  },
},
```

Penjelasan:

- Fungsi dibuat `async` agar bisa memakai `await` (alternatifnya `.then`).
- Tidak ada state yang perlu diisi. **Nilai yang di-`return`** otomatis disediakan oleh React Router ke halaman yang dirender, dan ke komponen lain yang membutuhkannya.
- Backend mengembalikan objek dengan properti `events` yang berisi array acara, karena itu yang dikembalikan `resData.events`.

## Membaca data: `useLoaderData`

Di `EventsPage`, semua state, `useEffect`, dan pengecekan loading/galat dibuang (cara menampilkan loading dan galat akan dibahas lagi):

```jsx
import { useLoaderData } from 'react-router-dom';

function EventsPage() {
  const events = useLoaderData();

  return <EventsList events={events} />;
}
```

- **`useLoaderData()`** memberi data yang dikembalikan loader **terdekat**; maksud "terdekat" dijelaskan di sub-bab berikut.
- Karena fungsi `async`, loader sebenarnya mengembalikan *promise*. React Router otomatis mengambil hasil resolve-nya, jadi Anda selalu menerima data akhir.
- Hasilnya sama seperti sebelumnya, tetapi komponen jauh lebih ramping dan tidak mengelola loading/galat sendiri (untuk sementara).

### Output nyata

`/events` memuat daftar acara dari backend tiruan:

![Daftar acara dari loader](../../assets/img/bab15b-events.png)

> Demo: `/bab15b/s15/events` (tahap resmi *data fetching example*: versi `useEffect`) dan `/bab15b/s16/events` (*added loader*). Backend tiruan harus berjalan: `npm run server:bab15` (port 8080).

## Ringkasan

- `loader` pada route: fungsi yang dijalankan React Router sebelum merender route; nilai return-nya tersedia lewat `useLoaderData()`.
- Komponen jadi ramping, dan data diambil lebih awal (saat navigasi dimulai, bukan setelah render).
- Loader hanya berjalan bila **didaftarkan** di definisi route.
