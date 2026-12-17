# Menangani Error HTTP

> **Sesuai video:** Section 15 · lecture 237 (Importing from Error.jsx, artikel) dan 238 (Handling HTTP Errors).

## Pengantar

Request bisa gagal dengan dua cara:

1. **Tidak sampai**, misalnya jaringan putus atau server mati: `fetch` melempar error.
2. **Sampai, tetapi ditolak**: server menjawab dengan status 4xx/5xx. `fetch` **tidak** melempar error, jadi kita yang harus memeriksanya.

## `response.ok`, `throw`, `try/catch`

`response.ok` bernilai `true` untuk status 2xx. (Di video disebut "200 atau 300-an"; secara teknis hanya 200–299.)

```jsx
const [error, setError] = useState();

// di dalam fetchPlaces:
try {
  const response = await fetch('http://localhost:3000/places');
  const resData = await response.json();

  if (!response.ok) {
    throw new Error('Failed to fetch places');
  }
  setAvailablePlaces(resData.places);
} catch (error) {
  setError({
    message: error.message || 'Could not fetch places, please try again later.',
  });
}

setIsFetching(false);
```

- `throw` membuat kedua jenis kegagalan berakhir di `catch` yang sama.
- `setAvailablePlaces` dipindah ke dalam `try`, karena data hanya ada bila semua langkah berhasil.
- `setIsFetching(false)` di luar `try/catch`: berhasil atau gagal, memuat sudah selesai.
- Ada pesan cadangan kalau `error.message` kosong.

Inilah tiga state yang lazim dipakai bersama: **data**, **loading**, dan **error**.

## Menampilkan error

Berkas `Error.jsx` disediakan di lampiran lecture 237; salin ke folder `components`.

```jsx
export default function Error({ title, message, onConfirm }) {
  return (
    <div className="error">
      <h2>{title}</h2>
      <p>{message}</p>
      {onConfirm && (
        <div id="confirmation-actions">
          <button onClick={onConfirm} className="button">Okay</button>
        </div>
      )}
    </div>
  );
}
```

```jsx
if (error) {
  return <Error title="An error occurred!" message={error.message} />;
}
```

## Output

Untuk mengujinya, instruktur menambahkan huruf `s` berlebih pada URL (`step=error`):

![URL salah menghasilkan 404](../../assets/img/bab11-error.png)

!!! note "Kenapa pesannya sempat kosong di video? (analisis tambahan)"
    Nama komponen `Error` menutupi `Error` bawaan JavaScript **di berkas yang mengimpornya**. Selama `throw new Error('...')` berada di berkas yang sama, `new` memanggil **komponenmu**, dan hasilnya tidak punya `message`. Itu sebabnya muncul pesan cadangan. Setelah `throw` pindah ke `http.js` (lecture 240), yang dipakai kembali `Error` bawaan. Di demo, `throw` sudah ada di `http.js`, sehingga yang tampil `Failed to fetch places`. Cara aman lain: ganti nama importnya, misalnya `ErrorBox`.

## Ringkasan

- Periksa `response.ok`, lempar error, tangkap dengan `try/catch`.
- Kelola data, loading, dan error sekaligus.
