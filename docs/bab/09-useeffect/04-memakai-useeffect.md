# Menggunakan `useEffect`

> **Sesuai video:** Section 11 · lecture 181 "Using useEffect for Handling (Some) Side Effects"

## Pengantar

**`useEffect`** menjalankan kode efek **setelah** komponen selesai dirender, dan hanya mengulanginya bila dependensinya berubah.

## Dua argumen

```jsx
  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        AVAILABLE_PLACES,
        position.coords.latitude,
        position.coords.longitude
      );

      setAvailablePlaces(sortedPlaces);
    });
  }, []);
```

- Argumen pertama: fungsi berisi kode side effect.
- Argumen kedua: **array dependensi**.
- `useEffect` tidak mengembalikan nilai.

Alurnya: `App` dirender, JSX dikembalikan, **lalu** React menjalankan efek. Setelah state di-set, `App` dirender lagi, tetapi React hanya menjalankan efek lagi bila dependensinya berubah. Array kosong tidak pernah berubah, jadi efek berjalan **sekali**.

| Argumen kedua | Kapan efek dijalankan |
|---|---|
| tidak diberikan | setelah **setiap** render (di sini tetap loop) |
| `[]` | hanya setelah render pertama |

## Teks cadangan

Selagi lokasi dicari, daftar masih kosong, jadi diberi `fallbackText`:

```jsx
        <Places
          title="Available Places"
          places={availablePlaces}
          fallbackText="Sorting places by distance..."
          onSelectPlace={handleSelectPlace}
        />
```

**Output** (`/?demo=bab09&delay=60000` untuk memperlambat lokasi):

![Teks menunggu pengurutan](../../assets/img/bab09-menunggu.png)

**Output** (`/?demo=bab09`), terurut dari Jakarta:

![Tempat terurut berdasarkan jarak](../../assets/img/bab09-terurut.png)

Urutan tergantung lokasi. Di video, menolak izin lokasi membuat aplikasi tidak berfungsi.

## Ringkasan

- `useEffect(fn, deps)` berjalan setelah render; `[]` berarti sekali.
