# Pengantar Section & Proyek Awal

> **Sesuai video:** Section 11 · lecture 178 "Module Introduction & Starting Project"

## Pengantar

Bab ini membahas **side effect** (efek samping) di React dan hook **`useEffect`**: apa itu side effect, cara menanganinya, cara mengatur *dependency*, dan yang sama penting, **kapan `useEffect` tidak diperlukan**.

## Proyek PlacePicker

Aplikasi untuk mengumpulkan tempat yang ingin dikunjungi: pilih tempat, lihat daftarnya, dan hapus lewat modal konfirmasi. Proyek awal sudah memakai fitur yang kamu kenal: state, ref, dan modal dengan `useImperativeHandle` (menerima `ref` sebagai prop, tanpa `forwardRef`, karena versi React-nya cukup baru). Berkas pendukungnya:

- `data.js`: data tempat,
- `loc.js`: perhitungan jarak,
- komponen `Places`, `Modal`, `DeleteConfirmation`.

```js
function toRad(value) {
  return (value * Math.PI) / 180;
}

// jarak (km) antara dua titik di bumi (rumus haversine)
function calculateDistance(lat1, lng1, lat2, lng2) {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function sortPlacesByDistance(places, lat, lon) {
  return [...places].sort(
    (a, b) =>
      calculateDistance(a.lat, a.lon, lat, lon) -
      calculateDistance(b.lat, b.lon, lat, lon)
  );
}
```

`sortPlacesByDistance` menerima daftar tempat serta latitude dan longitude pengguna, lalu mengembalikan daftar yang terurut dari yang terdekat.

!!! note "Versi buku ini"
    Berkas proyek instruktur tidak saya miliki. Demo `source/src/demos/bab09` mengikuti penjelasan video, tetapi data tempat (tanpa gambar), rumus jarak, dan gaya tampilan buatan sendiri.

    Lokasi **disimulasikan** (Jakarta, jeda 600 ms) oleh `fake-geolocation.js` supaya tidak muncul popup izin. Kode di halaman tetap memakai `navigator.geolocation` asli; tambahkan `&lokasi=asli` untuk memakai lokasimu.

## Ringkasan

- Proyek: PlacePicker; topik: side effect dan `useEffect`.
