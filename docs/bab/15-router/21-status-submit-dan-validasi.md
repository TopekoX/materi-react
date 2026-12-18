# Status Submit dan Validasi

> **Sesuai video:** Section 22 · lecture 376 (Updating the UI State Based on the Submission Status) dan 377 (Validating User Input & Outputting Validation Errors).

## Pengantar

Dua penyempurnaan untuk form: memberi umpan balik saat data sedang dikirim, dan menampilkan galat validasi dari backend tanpa membuang isian pengguna.

## Status pengiriman dengan `useNavigation`

Di backend, pada route `POST` (yang dipicu saat menyimpan acara baru), instruktur menambahkan jeda 1,5 detik. Tanpa umpan balik, pengguna tidak tahu apa yang terjadi, dan bisa saja menekan Save berkali-kali. `useNavigation` yang sudah dikenal juga mencakup pengiriman form: transisi tidak hanya terjadi saat berpindah halaman, tetapi juga saat form dikirim.

```jsx
import { Form, useNavigation } from 'react-router-dom';

function EventForm({ method, event }) {
  const navigation = useNavigation();

  const isSubmitting = navigation.state === 'submitting';

  // ...
  <button disabled={isSubmitting}>
    {isSubmitting ? 'Submitting...' : 'Save'}
  </button>
}
```

- `navigation.state` bernilai `submitting` selama action yang dipicu masih berjalan.
- `isSubmitting` dipakai untuk menonaktifkan tombol Save (dan, bila mau, Cancel) dan mengganti teksnya menjadi *Submitting...*.
- Instruktur juga menambahkan `useNavigate` untuk tombol Cancel (tidak penting di sini). Jeda di backend dihapus lagi setelah demo.

### Output nyata

Setelah menekan Save (server diberi jeda dengan `POST_DELAY=3000`), tombol berubah menjadi *Submitting...* dan dinonaktifkan:

![Tombol Submitting](../../assets/img/bab15b-submitting.png)

> Demo: `/bab15b/s26/events/new` (tahap resmi *form submission useNavigation*). Jalankan server dengan `POST_DELAY=3000 npm run server:bab15`. `POST_DELAY` adalah tambahan buku ini yang menggantikan kebiasaan instruktur mengedit kode backend.

## Validasi dan galat dari backend

Backend memvalidasi input dan, bila ada kesalahan, menjawab dengan status **422** berisi objek dengan `message` dan objek `errors` (kunci per input). Di front-end, atribut HTML bawaan (mis. `required`) mencegah isian kosong, tetapi **jangan hanya mengandalkan validasi sisi klien**: ia bisa dimatikan lewat DevTools. Yang baik adalah memiliki keduanya.

Galat validasi sebaiknya **tidak** ditampilkan sebagai halaman error, karena itu membuang isian pengguna. Pengguna harus tetap di halaman, dengan pesan di atas form. Caranya: action **mengembalikan** (bukan melempar atau me-redirect) respons bila statusnya 422:

```jsx
if (response.status === 422) {
  return response;
}

if (!response.ok) {
  throw json({ message: 'Could not save event.' }, { status: 500 });
}
```

Seperti pada loader, data yang dikembalikan action bisa dipakai di komponen. Hook yang membacanya adalah **`useActionData`** (kembaran `useLoaderData`), yang memberi data dari action **terdekat**, jadi boleh dipakai di `EventForm` walau action didefinisikan untuk halaman yang merendernya:

```jsx
import { useActionData } from 'react-router-dom';

const data = useActionData();

// di dalam <Form>:
{data && data.errors && (
  <ul>
    {Object.values(data.errors).map((err) => (
      <li key={err}>{err}</li>
    ))}
  </ul>
)}
```

Penjelasan:

- `data` baru ada setelah form dikirim dan action mengembalikan sesuatu, jadi diperiksa dulu (`data &&`).
- Respons yang dikembalikan di-*parse* otomatis oleh React Router, sehingga `data` berisi `message` dan `errors`.
- `Object.values(data.errors)` mengulang pesan galat tiap input; `key` diisi pesannya.

Untuk mendemonstrasikannya, instruktur menghapus atribut HTML yang mencegah isian kosong lewat DevTools, lalu menekan Save: pesan galat dari backend tampil di atas form.

### Output nyata

Form dikirim kosong dengan atribut `required` dinonaktifkan (lewat skrip di browser, setara langkah instruktur dengan DevTools). Pesan dari backend tampil di atas form, dan isian tetap di halaman:

![Galat validasi dari backend](../../assets/img/bab15b-validation.png)

> Demo: `/bab15b/s27/events/new` (tahap resmi *validation returning data*).

## Ringkasan

- `useNavigation().state === 'submitting'` untuk menonaktifkan tombol dan mengubah teks saat mengirim.
- Validasi sisi klien dan sisi server sama-sama perlu; galat server tidak melempar error, tetapi dikembalikan dari action.
- `useActionData()` membaca data yang dikembalikan action untuk menampilkan galat di halaman.
