# Error Handling di Loader

> **Sesuai video:** Section 22 · lecture 368 (Error Handling with Custom Errors), 369 (Extracting Error Data & Throwing Responses), dan 370 (The json() Utility Function).

## Pengantar

Pengambilan data bisa gagal. Dengan pendekatan `useEffect` kita menangani galat secara manual. Dengan loader ada beberapa cara; yang terbaik memanfaatkan `errorElement` yang sudah kita kenal.

## Cara 1: mengembalikan data galat

Bila respons tidak OK, loader bisa mengembalikan objek biasa, misalnya `{ isError: true, message: 'Could not fetch events.' }`. Komponen lalu memeriksanya:

```jsx
const data = useLoaderData();

if (data.isError) {
  return <p>{data.message}</p>;
}
```

Hasilnya ramping, dan pembuatan galat ada di loader. Jika URL request sengaja dibuat salah, pesan itu tampil. Instruktur menyebut ini salah satu cara, tetapi ia **tidak memakainya**, karena ada alternatif yang lebih baik.

## Cara 2: melempar error

Loader boleh **`throw`**:

```jsx
throw new Error('Could not fetch events.');
```

Saat error dilempar di loader, React Router **merender `errorElement` terdekat**. `errorElement` bukan hanya untuk path yang tidak ditemukan; ia tampil untuk **error apa pun di kode terkait route**, termasuk loader. Karena error naik ke atas (*bubble up*), cukup satu `errorElement` di route akar:

```jsx
{
  path: '/',
  element: <RootLayout />,
  errorElement: <ErrorPage />,
  children: [ ... ],
},
```

`pages/Error.js` awalnya hanya menampilkan pesan umum. Kini mengunjungi `/events` yang gagal menampilkan halaman error, begitu pula path yang tidak didukung; route lain tetap berfungsi.

## Halaman error yang lebih baik: melempar `Response`

Lampiran lecture 369 menyediakan komponen `PageContent` (membungkus judul dan isi dengan gaya). `ErrorPage` memakainya dengan `title` dan isi paragraf. Untuk **membedakan jenis error** (404 vs error dari loader), loader melempar **Response**, bukan objek biasa:

```jsx
throw new Response(JSON.stringify({ message: 'Could not fetch events.' }), {
  status: 500,
});
```

Di halaman error, hook **`useRouteError`** memberi objek error. Bentuknya bergantung pada yang dilempar:

- Bila yang dilempar **`Response`**, objek itu punya properti **`status`** (di sini 500) dan **`data`** (isi respons).
- Bila yang dilempar objek biasa, objek error adalah objek itu sendiri (tanpa `status` khusus).

Karena itu melempar `Response` memudahkan membuat komponen error yang generik:

```jsx
import { useRouteError } from 'react-router-dom';

function ErrorPage() {
  const error = useRouteError();

  let title = 'An error occurred!';
  let message = 'Something went wrong!';

  if (error.status === 500) {
    message = JSON.parse(error.data).message;
  }

  if (error.status === 404) {
    title = 'Not found!';
    message = 'Could not find resource or page.';
  }

  return (
    <>
      <MainNavigation />
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
}
```

Penjelasan:

- Nilai bawaan `title` dan `message` ditimpa menurut `error.status`. Status **404** adalah bawaan React Router untuk path yang tidak didukung.
- `error.data` masih berupa **JSON string**, sehingga harus di-`JSON.parse` sebelum membaca `.message`.
- Instruktur juga menambahkan `MainNavigation` ke halaman error agar pengguna bisa pergi ke tempat lain setelah error.

## Helper `json()`

Membuat respons manual agak merepotkan. React Router menyediakan **`json`**:

```jsx
import { json } from 'react-router-dom';

throw json({ message: 'Could not fetch events.' }, { status: 500 });
```

`json()` membuat objek respons berisi data **dalam format JSON**. Anda cukup memberikan objek datanya (tidak perlu `JSON.stringify`) dan argumen kedua berisi metadata seperti `status`. Keuntungan di sisi pemakai: tidak perlu `JSON.parse` manual lagi; `error.data.message` langsung bisa dibaca:

```jsx
if (error.status === 500) {
  message = error.data.message;
}
```

### Output nyata

Dengan server yang dijalankan memakai `FAIL=1` (membuat `GET /events` menjawab 500, menggantikan kebiasaan instruktur mengubah URL loader jadi salah), halaman error tampil dengan pesan dari loader:

![Error 500 dari loader](../../assets/img/bab15b-error-500.png)

Path yang tidak ada memunculkan "Not found!":

![Halaman 404](../../assets/img/bab15b-notfound.png)

> Demo: `/bab15b/s20/events` (*error handling*; melempar `Response` + `JSON.parse`; screenshot di atas dari tahap ini) dan `/bab15b/s21/events` (*json helper function*). Catatan jujur: pada berkas resmi tahap `s21`, `ErrorPage` sudah memakai `error.data.message` tetapi `Events.js` masih melempar `Response` mentah (pemanggilan `json()` ada sebagai komentar), sehingga di demo tahap itu pesannya kosong. Kode `json()` pada teks di atas mengikuti video; kode lengkap tahap `s21` tidak diubah. Untuk 500 jalankan server dengan `FAIL=1 npm run server:bab15`. Pada rekaman, instruktur membuat galat dengan mengganti URL di loader; di buku ini, saya memakai variabel `FAIL` di server tiruan agar kode tahap resmi tidak perlu diubah.

## Ringkasan

- Dua pola: mengembalikan data galat (diperiksa di komponen), atau **melempar** error sehingga `errorElement` terdekat tampil.
- Lempar `Response` agar `useRouteError` punya `status` dan `data`; `json()` menyederhanakannya (tanpa `JSON.stringify`/`JSON.parse`).
- Satu `ErrorPage` generik di route akar dapat menangani 404 maupun galat loader.
