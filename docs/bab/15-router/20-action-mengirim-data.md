# Mengirim Data dengan action()

> **Sesuai video:** Section 22 · lecture 373 (Planning Data Submission), 374 (Working with action() Functions), dan 375 (Submitting Data Programmatically).

## Pengantar

Setelah memuat data dengan loader, kini **mengirim data** ke backend. Form *Edit* sudah ada, dan form yang sama dipakai untuk **acara baru** (`NewEvent` hanya me-return `<EventForm />`, kosong). Ketika *Save* diklik, data harus dikirim ke backend tiruan. Ada beberapa pendekatan, tetapi seperti loader untuk memuat data, React Router punya **action untuk mengirim data**.

## Cara manual (yang tidak dipilih)

Fungsi `submitHandler` dengan `event.preventDefault()`, mengambil data lewat *two-way binding* atau ref, mengirim HTTP request sendiri, mengelola state loading dan galat, lalu berpindah halaman dengan `useNavigate`. Bisa dilakukan, tetapi ada cara lebih baik.

## Properti `action` dan komponen `Form`

Seperti `loader`, `action` adalah properti route yang berisi fungsi, dan sebaiknya diekspor dari berkas halaman. Di `NewEvent.js`:

```jsx
import { json, redirect } from 'react-router-dom';

export async function action({ request, params }) {
  const data = await request.formData();

  const eventData = {
    title: data.get('title'),
    image: data.get('image'),
    date: data.get('date'),
    description: data.get('description'),
  };

  const response = await fetch('http://localhost:8080/events', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  });

  if (!response.ok) {
    throw json({ message: 'Could not save event.' }, { status: 500 });
  }

  return redirect('/events');
}
```

Penjelasan:

- Sama seperti loader, action **berjalan di browser** (bukan di backend), jadi API browser tersedia. Ia dipanggil dengan objek berisi `request` dan `params`.
- Di **`EventForm`**: semua input dan textarea harus punya atribut **`name`**, karena nama itulah yang dipakai untuk mengambil nilainya. Elemen `<form>` diganti **komponen `Form`** dari `react-router-dom` (huruf F kapital) dengan `method='post'`:

```jsx
import { Form } from 'react-router-dom';

<Form method='post'>
  ...
</Form>
```

- `Form` mencegah perilaku bawaan browser (mengirim request ke backend) dan **menyerahkan request itu ke action** route. Request ini membawa seluruh data form. Ia juga mendukung method lain seperti `delete` dan `patch`.
- **`await request.formData()`** memberi objek `FormData`; `data.get('title')` mengambil nilai input bernama `title`, dan seterusnya (sama dengan konsep di bab form).
- Objek `eventData` diubah ke JSON dengan `JSON.stringify` dan dikirim dengan header `Content-Type: application/json` agar backend membacanya dengan benar.
- Respons dicek; bila tidak OK, `json(...)` dilempar (menampilkan halaman error, seperti di loader).
- Action harus **didaftarkan** di route: `{ path: 'new', element: <NewEventPage />, action: newEventAction }` (impor dengan alias).
- Pada percobaan pertama, setelah menekan Save terlihat seolah tidak terjadi apa-apa, padahal acara tersimpan (terlihat di halaman Events). Biasanya setelah submit pengguna diarahkan ke halaman lain. Maka action mengembalikan **`redirect('/events')`**. `redirect`, seperti `json`, membuat objek respons; yang ini respons khusus yang mengalihkan pengguna ke path lain, sisanya diurus React Router.

### Output nyata

Form acara baru di `/events/new`:

![Form acara baru](../../assets/img/bab15b-new-event.png)

Setelah disimpan, pengguna dialihkan ke `/events` dan acara baru tampil di daftar:

![Acara baru muncul setelah redirect](../../assets/img/bab15b-after-save.png)

> Demo: `/bab15b/s24/events/new` (tahap resmi *action data submission*). Pada berkas resmi tahap ini `EventForm.js` memakai `<Form>` tetapi lupa mengimpornya dari `react-router-dom`; di demo buku ditambahkan impor `Form` agar tahap bisa dijalankan (hanya itu perubahannya). Backend tiruan menyimpan di memori; data kembali ke awal saat server di-restart.

## Properti `action` pada `Form`

`Form` secara bawaan memicu action pada **route yang sedang aktif**. Untuk memicu action route lain, beri prop **`action`** berisi path route tersebut.

## Mengirim data secara programatik: `useSubmit`

Tombol **Delete** di `EventItem` belum berfungsi. Pertama kita minta konfirmasi dengan `confirm` bawaan browser; bila disetujui, kita ingin memicu sebuah action yang menghapus acara. Membungkus tombol dengan `Form` akan menghilangkan konfirmasi itu. Maka dipakai hook **`useSubmit`**, padanan dari `useNavigate` untuk mengirim data:

```jsx
import { Link, useSubmit } from 'react-router-dom';

function EventItem({ event }) {
  const submit = useSubmit();

  function startDeleteHandler() {
    const proceed = window.confirm('Are you sure?');

    if (proceed) {
      submit(null, { method: 'delete' });
    }
  }
  // ...
}
```

- `submit(data, options)`: argumen pertama adalah data yang dikirim (otomatis dibungkus `FormData`); di sini `null` karena tidak ada data. Argumen kedua berisi pengaturan seperti pada form: `method`, dan `action` untuk menunjuk route lain (tidak perlu karena action ada di route yang sama).
- Action untuk hapus diekspor dari `EventDetail.js` dan dipasang ke route detail:

```jsx
export async function action({ params, request }) {
  const eventId = params.eventId;
  const response = await fetch('http://localhost:8080/events/' + eventId, {
    method: request.method,
  });

  if (!response.ok) {
    throw json({ message: 'Could not delete event.' }, { status: 500 });
  }
  return redirect('/events');
}
```

- `params.eventId` memberi id acara. **`request.method`** dipakai sebagai method request ke backend; instruktur memperlihatkan bahwa ini method dari request klien buatan React Router (di sini `DELETE` karena `submit(..., { method: 'delete' })`). Ia bisa saja menulis `'DELETE'` langsung, tetapi ingin menunjukkan cara mengakses method itu.
- Setelah berhasil, pengguna dialihkan ke `/events`.

Menekan Delete memunculkan konfirmasi; membatalkan tidak melakukan apa-apa, menyetujui menghapus acara dan mengalihkan.

> Demo: `/bab15b/s25/events/e1` (tahap resmi *deleting*). Dialog `confirm` bawaan browser tidak diautomasi di buku ini, jadi tidak ada screenshot untuk langkah hapus.

## Ringkasan

- `action` pada route + komponen `Form` (dengan `name` pada input) menggantikan `onSubmit` manual; baca data dengan `await request.formData()`.
- `redirect('/path')` mengalihkan setelah submit; `json(...)` dilempar untuk error.
- `useSubmit` memicu action secara programatik, mis. untuk menghapus setelah konfirmasi.
