# Contoh Lain: `useEffect` Tidak Diperlukan

> **Sesuai video:** Section 11 · lecture 183 "useEffect Not Needed: Another Example"

## Pengantar

Data yang disimpan juga harus dihapus saat tempat dihapus, dan dimuat saat aplikasi dibuka.

## Menghapus dari `localStorage`

```jsx
    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    localStorage.setItem(
      'selectedPlaces',
      JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
    );
```

`filter` membuat array baru; `true` berarti item disimpan, jadi hanya id yang sama dengan `selectedPlace.current` yang dibuang.

## Memuat: cara yang berlebihan

```jsx
  useEffect(() => {
    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    const storedPlaces = storedIds.map((id) =>
      AVAILABLE_PLACES.find((place) => place.id === id)
    );

    setPickedPlaces(storedPlaces);
  }, []);
```

`map` + `find` mengubah id menjadi objek tempat. Cara ini bekerja (`/?demo=bab09&step=redundant`), tetapi **tidak perlu**: tidak seperti `getCurrentPosition`, membaca `localStorage` **sinkron**, hasilnya langsung tersedia.

## Cara yang benar

Jalankan **di luar komponen** (cukup sekali saat berkas dimuat), lalu pakai sebagai nilai awal state:

```jsx
const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const storedPlaces = storedIds.map((id) =>
  AVAILABLE_PLACES.find((place) => place.id === id)
);
```

```jsx
  const [pickedPlaces, setPickedPlaces] = useState(storedPlaces);
```

Tidak ada efek, tidak ada render tambahan.

## Ringkasan

- Operasi sinkron saat start tidak butuh `useEffect`.
