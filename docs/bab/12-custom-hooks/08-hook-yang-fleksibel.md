# Custom Hook yang Fleksibel

> **Sesuai video:** Section 16 · lecture 251 (Creating Flexible Custom Hooks).

## Pengantar

Bagaimana mengembalikan pengurutan **tanpa mengubah** `useFetch`? Karena hook menerima fungsi apa saja, kita cukup membuat fungsi pengambil data yang sekaligus mengurutkan.

## Kode

Tulis di `AvailablePlaces.jsx`, **di luar** komponen:

```jsx
async function fetchSortedPlaces() {
  const places = await fetchAvailablePlaces();

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        places,
        position.coords.latitude,
        position.coords.longitude
      );

      resolve(sortedPlaces);
    });
  });
}
```

dan ganti argumen hook:

```jsx
} = useFetch(fetchSortedPlaces, []);
```

Penjelasannya:

- **`await fetchAvailablePlaces()`** mengambil tempat, atau melempar error bila gagal.
- **`useFetch` mengharapkan Promise**, karena ia menulis `await fetchFn()`.
- **`getCurrentPosition` memakai callback**, bukan Promise. Karena itu ia dibungkus `new Promise(...)` (*promisifying*). Ini pola JavaScript biasa, bukan khusus React.
- **`resolve(sortedPlaces)`** menandai "sudah selesai" dan menentukan nilai yang diterima `await`.
- **`reject`** tidak dipakai di sini.

!!! warning "Batasan (tambahan)"
    Bila pengguna menolak izin lokasi, callback sukses tidak pernah dipanggil, sehingga Promise tidak selesai dan teks "Fetching place data..." tampil terus. Penanganannya: beri `getCurrentPosition` callback kedua yang memanggil `reject`.

## Output

`step=final` (juga tanpa `step`): daftar kembali terurut menurut jarak dari lokasi:

![Terurut menurut jarak, semuanya lewat useFetch](../../assets/img/bab12-akhir.png)

Bandingkan dengan `step=no-sort`: request-nya sama, urutannya berbeda. `useFetch` tidak berubah sama sekali.

Di demo, menambah dan menghapus tempat tetap berfungsi, dan hasilnya bertahan setelah halaman dimuat ulang.

## Ringkasan

- Fleksibilitas hook datang dari parameternya.
- Olahan data bisa digabung ke dalam `fetchFn`.
- API berbasis callback bisa dibungkus menjadi Promise.
