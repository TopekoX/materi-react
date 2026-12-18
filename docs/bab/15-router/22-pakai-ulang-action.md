# Memakai Ulang Action

> **Sesuai video:** Section 22 · lecture 378 (Reusing Actions via Request Methods).

## Pengantar

Fitur terakhir yang belum berfungsi: **mengedit** acara. Form Edit sudah ada, tetapi mengirimnya menghasilkan error, karena route edit belum punya `action`. Padahal action yang dibutuhkan hampir sama dengan untuk acara baru: data yang sama, hanya URL dan method request yang sedikit berbeda. Maka action dipakai bersama.

## Action dinamis di `EventForm.js`

Action dipindah dari `NewEvent.js` ke `EventForm.js` (bisa juga ke berkas utilitas), dan dibuat dinamis:

```jsx
import { Form, json, redirect } from 'react-router-dom';

export async function action({ request, params }) {
  const method = request.method;
  const data = await request.formData();

  const eventData = {
    title: data.get('title'),
    image: data.get('image'),
    date: data.get('date'),
    description: data.get('description'),
  };

  let url = 'http://localhost:8080/events';

  if (method === 'PATCH') {
    const eventId = params.eventId;
    url = 'http://localhost:8080/events/' + eventId;
  }

  const response = await fetch(url, {
    method: method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(eventData),
  });

  if (response.status === 422) {
    return response;
  }

  if (!response.ok) {
    throw json({ message: 'Could not save event.' }, { status: 500 });
  }

  return redirect('/events');
}
```

Penjelasan:

- `EventForm` menerima prop **`method`** dan memasangnya pada `<Form method={method}>`. `NewEvent` mengirim `method='post'`; `EditEvent` mengirim `method='patch'`.
- Di action, `request.method` memberi method request klien yang dibuat React Router. Dipakai untuk **mengatur method request ke backend**, bukan di-hard-code.
- URL berbeda: untuk acara baru `.../events`; untuk edit `.../events/<id>`, dengan id dari `params.eventId` (nama itu berasal dari segmen `:eventId` di definisi route).
- Pengecekan harus memakai **`'PATCH'` huruf kapital**. Awalnya instruktur menulis `'patch'`, dan edit gagal, karena method pada objek request ternyata huruf besar (terlihat bila `request` di-`console.log`).
- Impor `json` dan `redirect` kini dibutuhkan di `EventForm.js` (tidak lagi di `NewEvent.js`).
- Di `App.js`, impor action dari `components/EventForm` dengan alias (`manipulateEventAction`) lalu pasang pada **dua route**: `new` dan `edit`. Satu action, perilaku sedikit berbeda menurut cara form dikirim.

Setelah ini menambah tanda seru pada judul lalu menyimpan akan memperbarui acara; membuat acara baru dan menghapusnya juga berfungsi.

> Demo: `/bab15b/s28/events/e1/edit` (tahap resmi *reusing action*).

## Ringkasan

- Satu action untuk beberapa route: bedakan perilaku lewat `request.method` dan `params`.
- `method` pada `Form` hanya mengatur method request klien yang diterima action; method ke backend diatur dalam kode action.
- Method pada `request` berhuruf kapital (`POST`, `PATCH`, `DELETE`).
