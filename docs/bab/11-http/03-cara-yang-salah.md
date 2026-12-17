# Cara yang SALAH

> **Sesuai video:** Section 15 · lecture 233 (How NOT To Send HTTP Requests).

## Pengantar

Browser punya fungsi bawaan **`fetch`** untuk mengirim HTTP request (bukan dari React). Di lecture ini instruktur sengaja memakainya di tempat yang salah untuk menunjukkan masalahnya.

## Kode

```jsx
fetch('http://localhost:3000/places')
  .then((response) => response.json())
  .then((resData) => {
    setAvailablePlaces(resData.places);
  });
```

- `fetch(url)` mengirim **GET** dan mengembalikan **promise**: pembungkus nilai yang belum ada tetapi akan ada.
- `.then` pertama menerima objek `response`. `response.json()` mengurai isi JSON, dan itu juga menghasilkan promise.
- `.then` kedua menerima datanya. Backend ini mengirim objek `{ places: [...] }`.
- `await` tidak bisa dipakai langsung di sini: fungsi komponen tidak boleh `async`.

## Masalah: loop tak berujung

Kode itu ada di badan komponen:

```text
render → fetch → setState → render → fetch → ...
```

## Output

`step=loop`. Demo memasang rem darurat di 30 request; tanpa itu request terus dikirim.

![Request yang sama berulang-ulang](../../assets/img/bab11-loop.png)

Gambar tempatnya juga rusak. Penyebabnya dibahas di halaman berikut.

## Ringkasan

- `fetch` mengembalikan promise, dan `response.json()` juga.
- Jangan memanggil `fetch` + `setState` langsung di badan komponen.
