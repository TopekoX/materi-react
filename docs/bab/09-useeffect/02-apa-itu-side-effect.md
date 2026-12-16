# Apa Itu Side Effect?

> **Sesuai video:** Section 11 · lecture 179 "What's a \"Side Effect\"? A Thorough Example"

## Pengantar

**Side effect** adalah tugas yang harus dikerjakan aplikasi agar berjalan benar, tetapi **tidak langsung memengaruhi siklus render komponen saat ini**. Tujuan utama fungsi komponen adalah mengembalikan JSX; pekerjaan di luar itu adalah efek samping.

## Contoh: mengurutkan tempat berdasarkan jarak

Kita ingin tempat terdekat muncul lebih dulu. Untuk itu lokasi pengguna harus diambil. Browser menyediakannya lewat objek `navigator` (bukan milik React):

```jsx
navigator.geolocation.getCurrentPosition((position) => {
  const sortedPlaces = sortPlacesByDistance(
    AVAILABLE_PLACES,
    position.coords.latitude,
    position.coords.longitude
  );
});
```

- Browser meminta izin, lalu mengambil lokasi. Ini bisa memakan waktu.
- Karena itu `getCurrentPosition` menerima **callback** yang dipanggil browser setelah lokasi didapat, dengan objek `position` (`position.coords.latitude` dan `.longitude`).

Kode ini side effect: aplikasi membutuhkannya, tetapi tidak berhubungan langsung dengan menghasilkan JSX. Saat callback dipanggil, fungsi `App` sudah lama selesai.

## Ringkasan

- Side effect: pekerjaan yang tidak langsung menghasilkan JSX pada render saat ini.
