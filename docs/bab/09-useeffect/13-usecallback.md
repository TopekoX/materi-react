# Hook `useCallback`

> **Sesuai video:** Section 11 · lecture 191 "The useCallback Hook"

## Pengantar

**`useCallback`** menyimpan sebuah fungsi di memori React sehingga tidak dibuat ulang tiap render.

## Membungkus `handleRemovePlace`

```jsx
  const handleRemovePlace = useCallback(function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setModalIsOpen(false);

    const storedIds = JSON.parse(localStorage.getItem('selectedPlaces')) || [];
    localStorage.setItem(
      'selectedPlaces',
      JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
    );
  }, []);
```

- Argumen pertama: fungsi yang dibungkus; nilai kembaliannya adalah fungsi yang stabil.
- Argumen kedua: dependensi, aturannya sama seperti `useEffect`: isi dengan prop/state yang dipakai. Fungsi pengubah state, `localStorage`, dan `JSON` tidak perlu, jadi `[]`.

**Output** (`/?demo=bab09&step=use-callback`, `setModalIsOpen(false)` masih dimatikan): setelah 10 detik hanya satu `TIMER SET`.

Instruktur lalu mengaktifkan lagi `setModalIsOpen(false)` dan tetap mempertahankan `useCallback` sebagai pengaman.

## Ringkasan

- Pakai `useCallback` untuk fungsi yang menjadi dependensi efek.
