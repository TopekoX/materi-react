# Kapan Loader Dijalankan dan useNavigation

> **Sesuai video:** Section 22 · lecture 364 (When Are loader() Functions Executed?) dan 365 (Reflecting The Current Navigation State in the UI).

## Pengantar

Loader dijalankan **tepat saat navigasi ke halaman itu dimulai**, bukan setelah komponen halaman dirender. Instruktur membuktikannya, lalu menunjukkan satu cara memberi umpan balik kepada pengguna selagi menunggu.

## Membuktikannya dengan jeda di backend

Di backend, pada route `GET /events`, respons dibungkus `setTimeout` 1,5 detik (server di-restart). Dari Home, klik *Events*: **tidak terjadi apa-apa** selama 1,5 detik, baru kemudian halaman berpindah. Itu karena pengambilan data dimulai begitu transisi dimulai, dan secara bawaan React Router **menunggu loader selesai** sebelum merender halaman.

Kelebihan: ketika komponen dirender, data pasti sudah ada, jadi tidak perlu menangani status "belum ada data" di komponen. Kekurangan: ada jeda saat pengguna merasa tidak ada yang terjadi. React Router punya beberapa cara memperbaikinya (satu dibahas sekarang, yang lain di akhir section).

## `useNavigation`

Hook **`useNavigation`** memberi objek navigasi yang menggambarkan keadaan transisi route. Properti terpentingnya **`state`**, string yang bernilai:

- `idle`: tidak ada transisi aktif,
- `loading`: ada transisi dan data sedang dimuat,
- `submitting`: data sedang dikirim (dibahas nanti).

Di `RootLayout`:

```jsx
import { Outlet, useNavigation } from 'react-router-dom';

function RootLayout() {
  const navigation = useNavigation();

  return (
    <>
      <MainNavigation />
      <main>
        {navigation.state === 'loading' && <p>Loading...</p>}
        <Outlet />
      </main>
    </>
  );
}
```

Dari Home ke *Events*, teks "Loading..." tampil selama menunggu. Instruktur menyebut tampilan bisa dibuat lebih bagus (misalnya bilah loading di atas), dan **menghapusnya setelah itu** karena nanti ada solusi lain. Ia juga menegaskan satu hal penting: indikator loading **tidak muncul di halaman tujuan**, tetapi di halaman atau komponen yang **sudah tampil** ketika transisi dimulai. Ini berbeda dari pola `useEffect` dengan state loading terpisah.

Setelah itu `setTimeout` di backend dibuang dan server di-restart.

### Output nyata

Dengan backend yang diberi jeda 3 detik (`DELAY=3000`), setelah mengklik *Events* tampil teks Loading di halaman Home yang masih terlihat:

![Loading lewat useNavigation](../../assets/img/bab15b-loading.png)

> Demo: `/bab15b/s18/` (tahap resmi *user feedback useNavigation*). Jalankan server dengan `DELAY=3000 npm run server:bab15` agar jeda terlihat; tanpa `DELAY`, jedanya 0. Pada berkas resmi tahap ini baris `useNavigation` di `Root.js` sudah dikomentari (instruktur membuangnya setelah demo); di demo buku baris itu diaktifkan kembali agar indikator terlihat.

## Ringkasan

- Loader jalan saat navigasi dimulai; React Router menunggunya selesai sebelum merender halaman.
- `useNavigation().state` bernilai `idle`, `loading`, atau `submitting`, dan dipakai untuk menampilkan umpan balik pada komponen yang sudah tampil (mis. layout).
