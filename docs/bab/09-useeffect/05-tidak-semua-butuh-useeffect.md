# Tidak Semua Side Effect Butuh `useEffect`

> **Sesuai video:** Section 11 · lecture 182 "Not All Side Effects Need useEffect"

## Pengantar

Memakai `useEffect` tanpa perlu dianggap praktik buruk, karena menambah siklus eksekusi. Contohnya: menyimpan pilihan ke browser.

## Menyimpan ke `localStorage`

```jsx
  function handleSelectPlace(id) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_PLACES.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    if (storedIds.indexOf(id) === -1) {
      localStorage.setItem('selectedPlaces', JSON.stringify([id, ...storedIds]));
    }
  }
```

- `localStorage` milik browser; data bertahan walau halaman dimuat ulang.
- Nilai harus **string**: `JSON.stringify` untuk menyimpan, `JSON.parse` untuk membaca.
- `|| []` sebagai cadangan bila belum ada data.
- Yang disimpan hanya **id**, id baru diletakkan di depan.
- `indexOf(id) === -1` mencegah id ganda.

Ini juga side effect, tetapi **tidak perlu** `useEffect`:

- hook **tidak boleh** dipanggil di dalam fungsi, `if`, dan sejenisnya (harus di level teratas komponen),
- kode ini hanya berjalan saat pengguna mengklik, bukan pada tiap render, jadi tidak ada loop.

`useEffect` diperlukan untuk mencegah loop, atau bila kode hanya bisa berjalan setelah komponen dirender minimal sekali.

**Output** (`/?demo=bab09`), setelah memilih Mount Bromo lalu Himalayan Peaks: `localStorage.selectedPlaces` bernilai `["p3","p5"]`.

![Dua tempat dipilih](../../assets/img/bab09-favorit.png)

## Ringkasan

- Side effect di event handler tidak membutuhkan `useEffect`.
