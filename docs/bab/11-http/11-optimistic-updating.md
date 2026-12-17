# Optimistic Updating

> **Sesuai video:** Section 15 · lecture 242 (Using Optimistic Updating).

## Pengantar

**Optimistic updating** berarti memperbarui tampilan **lebih dulu**, seolah request pasti berhasil, lalu mengirimnya. Terasa instan, tanpa spinner. Syaratnya, kalau gagal perubahan **dikembalikan**.

Alternatifnya: menunggu request selesai baru memperbarui state, tetapi itu perlu indikator loading agar aplikasi tidak terlihat macet. Instruktur memilih cara optimistic. Cara ini tidak selalu bisa: saat **mengambil** data, kita memang harus menunggu.

## Rollback dan pesan error

```jsx
const [errorUpdatingPlaces, setErrorUpdatingPlaces] = useState();

// di handleSelectPlace:
try {
  await updateUserPlaces([selectedPlace, ...userPlaces]);
} catch (error) {
  setUserPlaces(userPlaces); // kembalikan ke daftar lama
  setErrorUpdatingPlaces({
    message: error.message || 'Failed to update places.',
  });
}
```

`userPlaces` di sini masih daftar **sebelum** penambahan, tepat untuk rollback. Karena itu tidak memakai bentuk fungsi.

Tanpa pesan, pilihan yang tiba-tiba hilang akan membingungkan. Maka ditampilkan modal:

```jsx
function handleError() {
  setErrorUpdatingPlaces(null);
}

<Modal open={errorUpdatingPlaces} onClose={handleError}>
  {errorUpdatingPlaces && (
    <Error
      title="An error occurred!"
      message={errorUpdatingPlaces.message}
      onConfirm={handleError}
    />
  )}
</Modal>
```

- `onConfirm` menutup lewat tombol **Okay**; `onClose` menutup lewat tombol `Esc`.
- Syarat `errorUpdatingPlaces &&` wajib: isi modal selalu ikut dievaluasi, dan tanpa error, `.message` akan gagal dibaca.

## Output

`step=rollback` (URL PUT sengaja salah):

![Modal error dan daftar kembali kosong](../../assets/img/bab11-rollback.png)

Request dijawab 404, tempat batal ditambahkan, dan modal muncul.

## Ringkasan

- Perbarui UI dulu, kembalikan bila gagal.
- Selalu jelaskan kepada pengguna kenapa perubahan dibatalkan.
