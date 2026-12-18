# Query Key sebagai Input Fungsi Query

> **Sesuai video:** Section 25 · lecture 426 (*Using the Query Key As Query Function Input*).

## Pengantar

Dua hal tersisa di aplikasi: "Recently added events" masih menampilkan **semua** acara (seharusnya hanya beberapa), dan kode query mengulang informasi yang sama di key dan di argumen fungsi. Sub-bab ini membahas keduanya.

## Parameter `max`

Backend menerima `?max=N` dan mengembalikan N acara terakhir. `fetchEvents` diperluas:

```js
export async function fetchEvents({ signal, searchTerm, max }) {
  let url = 'http://localhost:3000/events';

  if (searchTerm && max) {
    url += '?search=' + searchTerm + '&max=' + max;
  } else if (searchTerm) {
    url += '?search=' + searchTerm;
  } else if (max) {
    url += '?max=' + max;
  }

  const response = await fetch(url, { signal: signal });
  // ...
}
```

## Satu sumber kebenaran: query key

Alih-alih menulis `max: 3` dua kali (di key dan di argumen), fungsi query bisa membaca `queryKey` yang disertakan TanStack Query dan meratakan elemen kedua dengan *spread*:

```jsx
useQuery({
  queryKey: ['events', { max: 3 }],
  queryFn: ({ signal, queryKey }) => fetchEvents({ signal, ...queryKey[1] }),
  staleTime: 5000,
});
```

`queryKey[1]` adalah objek `{ max: 3 }`; `...` menyalin propertinya. `FindEventSection` memakai pola sama dengan `queryKey: ['events', { searchTerm: searchTerm }]`; nama properti harus sama dengan yang diharapkan `fetchEvents` (`searchTerm`).

## Hasil

"Recently added events" hanya menampilkan 3 acara (dari 4); pencarian tetap berfungsi dan mengembalikan semua yang cocok karena tidak memakai `max`.

## Ringkasan

- Fungsi query menerima `queryKey`; informasi cukup ditulis sekali di key lalu diteruskan dengan spread.
- Query key yang berbeda (`{ max: 3 }` vs `{ searchTerm }`) menjaga cache tetap terpisah.
