# Menghapus Data

> **Sesuai video:** Section 15 · lecture 243 (Deleting Data (via DELETE HTTP Requests)).

## Pengantar

Menghapus dari daftar atas juga harus tersimpan di server. Meski judul lecture menyebut **DELETE**, kode kursus **tidak** memakai method DELETE: backend hanya menerima GET dan PUT, jadi daftar yang sudah disaring dikirim ulang lewat **PUT**.

## Kode

```jsx
const handleRemovePlace = useCallback(
  async function handleRemovePlace() {
    setUserPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current.id)
    );

    try {
      await updateUserPlaces(
        userPlaces.filter((place) => place.id !== selectedPlace.current.id)
      );
    } catch (error) {
      setUserPlaces(userPlaces);
      setErrorUpdatingPlaces({
        message: error.message || 'Failed to delete place.',
      });
    }

    setModalIsOpen(false);
  },
  [userPlaces]
);
```

- `selectedPlace` adalah *ref* berisi tempat yang diklik (pola dari Bab 9).
- `filter` membuang tempat itu, dua kali: untuk tampilan dan untuk dikirim.
- Sama seperti menambah: optimistic, lalu rollback bila gagal.
- `userPlaces` dipakai di dalam fungsi, jadi **wajib** ada di dependensi `useCallback`. Tanpanya, daftar basi yang terkirim.

## Output

Klik sebuah tempat di daftar atas:

![Konfirmasi hapus](../../assets/img/bab11-konfirmasi.png)

Klik **Yes**:

![Tempat terhapus dan daftar baru dikirim](../../assets/img/bab11-hapus.png)

!!! note
    Di kursus modal ini juga punya timer 3 detik dan progress bar (Bab 9). Demo ini menghilangkannya.

## Ringkasan

- Kirim daftar hasil `filter` dengan PUT.
- Sertakan state yang dipakai di dependensi `useCallback`.
