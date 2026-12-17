# Mengolah Data yang Diterima

> **Sesuai video:** Section 15 · lecture 239 (Transforming Fetched Data).

## Pengantar

Data dari server boleh diolah sebelum ditampilkan. Di sini tempat diurutkan menurut **jarak** dari pengguna, memakai `sortPlacesByDistance` dari `loc.js`.

## Kode

```jsx
const places = resData.places;

navigator.geolocation.getCurrentPosition((position) => {
  const sortedPlaces = sortPlacesByDistance(
    places,
    position.coords.latitude,
    position.coords.longitude
  );
  setAvailablePlaces(sortedPlaces);
  setIsFetching(false);
});
```

`getCurrentPosition` juga butuh waktu, tetapi **tidak** menghasilkan promise, sehingga tidak bisa di-`await`; ia memakai *callback*.

Akibatnya `setIsFetching(false)` harus pindah. Kalau tetap di bawah, ia dijalankan **sebelum** lokasi didapat. Jadi sekarang:

- di **dalam callback** setelah data diisi, dan
- di **`catch`** setelah error diisi.

## Output

`step=sorted` (lokasi tiruan Jakarta, jadi Himalaya paling dekat):

![Urut menurut jarak](../../assets/img/bab11-urut.png)

Di browser asli akan muncul permintaan izin lokasi, dan teks memuat bertahan sampai lokasi didapat.

!!! note
    Video tidak menangani kasus pengguna **menolak** izin lokasi; teks memuat akan bertahan. Argumen kedua `getCurrentPosition` bisa dipakai untuk itu (tambahan).

## Ringkasan

- Data boleh diolah sebelum masuk state.
- Akhiri status loading di titik pekerjaan **benar-benar** selesai.
