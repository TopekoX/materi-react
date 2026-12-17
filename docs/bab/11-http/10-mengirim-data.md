# Mengirim Data (PUT)

> **Sesuai video:** Section 15 · lecture 241 (Sending Data with POST Requests).

## Pengantar

Tempat yang dipilih hilang saat halaman dimuat ulang. Sekarang pilihan itu dikirim ke backend. Judul lecture menyebut **POST**, tetapi backend ini meminta **PUT** pada `/user-places`, dan itulah yang dipakai.

## `updateUserPlaces`

```js
export async function updateUserPlaces(places) {
  const response = await fetch('http://localhost:3000/user-places', {
    method: 'PUT',
    body: JSON.stringify({ places }),
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to update user data.');
  }

  return resData.message;
}
```

Argumen kedua `fetch` mengatur request:

- `method`: bawaannya GET, jadi harus ditulis.
- `body`: data yang dikirim. Array JavaScript tidak bisa dilampirkan langsung, maka diubah dengan `JSON.stringify`.
- `headers`: `Content-Type: application/json` memberi tahu backend format datanya.

## Di `App`

```jsx
async function handleSelectPlace(selectedPlace) {
  setUserPlaces((prevPickedPlaces) => {
    // tambahkan selectedPlace di depan (bila belum ada)
  });

  try {
    await updateUserPlaces([selectedPlace, ...userPlaces]);
  } catch (error) {
    // ditangani di halaman berikut
  }
}
```

Kenapa bukan `updateUserPlaces(userPlaces)`? Seperti di Bab 10, state belum berubah di baris berikutnya. Daftar baru harus disusun sendiri. `handleSelectPlace` hanyalah event handler, jadi boleh `async`.

## Kesalahan yang sengaja diperlihatkan

Versi pertama mengirim array mentah: `body: JSON.stringify(places)`. Backend mengharapkan objek berkunci `places`, sehingga prosesnya **crash** dan browser mendapat error koneksi. Di video, server harus dijalankan lagi.

`step=put-wrong` (backend tiruan hanya memutus koneksi, tidak mati):

![Body salah membuat koneksi gagal](../../assets/img/bab11-put-salah.png)

Perhatikan juga: tempatnya **tetap tampil** di daftar atas, padahal server tidak menyimpannya. `{ places }` adalah singkatan `{ places: places }` yang memperbaikinya.

## Output

`step=put`, pilih dua tempat:

![Dua request PUT berhasil](../../assets/img/bab11-put.png)

Setiap kali **seluruh daftar** dikirim. Muat ulang halaman:

![Daftar atas kosong lagi](../../assets/img/bab11-put-reload.png)

Data ada di server, tetapi aplikasi belum **mengambilnya**. Itu dikerjakan di [halaman latihan](13-memuat-pilihan.md).

## Ringkasan

- PUT butuh `method`, `body` JSON, dan `Content-Type`.
- Bentuk body harus persis seperti yang diharapkan backend.
