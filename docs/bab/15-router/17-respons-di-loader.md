# Respons di Loader

> **Sesuai video:** Section 22 · lecture 366 (Returning Responses in loader()s) dan 367 (Which Kind Of Code Goes Into loader()s?).

## Pengantar

Loader boleh mengembalikan data apa saja: angka, teks, objek, array, atau **objek `Response`**. Pola terakhir ini menghemat kode, dan ada baiknya Anda tahu apa yang boleh dilakukan di dalam loader.

## Mengembalikan `Response`

Di browser, ada konstruktor `Response` bawaan (fitur browser modern):

```js
const res = new Response('any data', { status: 201 });
```

Argumen pertama adalah data, argumen kedua konfigurasi (misalnya `status`). Kode loader ini **tetap berjalan di browser**, bukan di server; hanya saja `Response` didukung browser. Bila loader mengembalikan `Response`, React Router **mengekstrak datanya otomatis** saat Anda memanggil `useLoaderData`.

Sekilas tidak berguna (kenapa tidak langsung return datanya?). Tetapi karena `fetch` mengembalikan promise yang resolve ke **sebuah `Response`**, kita bisa langsung mengembalikannya tanpa mengekstrak data secara manual:

```jsx
export async function loader() {
  const response = await fetch('http://localhost:8080/events');

  if (!response.ok) {
    // ...
  } else {
    return response;
  }
}
```

Di komponen, data yang diterima kini adalah **objek respons backend** (yang punya properti `events`), sehingga komponen mengambil `data.events`:

```jsx
const data = useLoaderData();
const events = data.events;
```

## Kode apa yang boleh di loader?

Loader tampak seperti kode backend, tetapi ia **berjalan di browser**. Artinya Anda boleh memakai **API browser apa pun**: `localStorage`, cookie, dan sebagainya. Satu-satunya batasan: **React Hook tidak bisa dipakai** (misalnya `useState`), karena loader bukan komponen React.

> Demo: `/bab15b/s19/events` (tahap resmi *returning responses*).

## Ringkasan

- Loader bisa mengembalikan `Response`; React Router mengekstrak datanya untuk `useLoaderData`.
- Mengembalikan langsung hasil `fetch` mempersingkat loader.
- Loader berjalan di browser: boleh pakai API browser, tidak boleh pakai Hook React.
