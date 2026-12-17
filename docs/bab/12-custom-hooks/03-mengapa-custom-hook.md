# Mengapa Perlu Custom Hook

> **Sesuai video:** Section 16 · lecture 246 (Revisiting the "Rules of Hooks" & Why To Use Hooks), bagian kedua.

## Pengantar

Komponen membuat JSX bisa dipakai ulang (contohnya `Modal`). Tetapi kode seperti `useEffect` di atas **tidak menghasilkan JSX**, jadi tidak bisa dijadikan komponen. Custom hook adalah cara memakai ulang logika semacam itu.

## Percobaan: fungsi biasa

Cara lazim memakai ulang logika di JavaScript adalah membuat fungsi. Instruktur mencobanya dengan fungsi bernama `fetchData`, lalu membatalkannya. Kira-kira begini (disusun dari penjelasan di video; fungsi ini tidak ada di kode resmi):

```js
async function fetchData() {
  setIsFetching(true);          // setIsFetching milik komponen
  try {
    const places = await fetchUserPlaces();
    setUserPlaces(places);
  } catch (error) {
    setError({ message: error.message || 'Failed to fetch user places.' });
  }
  setIsFetching(false);
}
```

Ini **bukan solusi**, karena:

- Kode yang ingin dibagikan memakai **hook** dan **mengubah state**. Keduanya hanya boleh di komponen (atau hook).
- Di berkas terpisah, `setIsFetching` dan kawan-kawan tidak ada.
- Tidak ada jaminan fungsi biasa hanya dipanggil dari komponen.

## Jawabannya

Custom hook juga fungsi yang dipanggil dari mana saja kita perlu, tetapi **dijamin** dipanggil di tempat yang sah, yaitu di komponen atau hook lain.

## Ringkasan

- Logika tanpa JSX tidak bisa dijadikan komponen.
- Fungsi biasa tidak cukup bila di dalamnya ada hook dan state.
- Custom hook memecahkan keduanya.
