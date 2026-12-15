# Optimistic Updating

*Optimistic updating* berarti memperbarui tampilan **lebih dulu** seolah berhasil, lalu mengembalikannya jika gagal. Pengguna merasakan aplikasi yang sangat responsif.


Perbarui UI **dulu**, kirim request kemudian; jika gagal, kembalikan.

```jsx
async function handleSelectPlace(place) {
  setUserPlaces((prev) => [place, ...prev]);       // UI langsung berubah
  try {
    await updateUserPlaces([place, ...userPlaces]);
  } catch (err) {
    setUserPlaces(userPlaces);                     // rollback
    setErrorUpdating({ message: err.message });
  }
}
```
