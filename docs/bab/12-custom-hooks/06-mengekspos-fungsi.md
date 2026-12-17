# Mengekspos Fungsi dari Hook

> **Sesuai video:** Section 16 · lecture 249 (Exposing Nested Functions From The Custom Hook).

## Pengantar

Komponen tidak hanya perlu **membaca** data, tetapi juga **mengubahnya** (memilih dan menghapus tempat). State-nya ada di hook, jadi hook harus membagikan pengubahnya.

## Kode

Tambahkan `setFetchedData` ke nilai kembalian:

```js
return {
  isFetching,
  fetchedData,
  setFetchedData,
  error
}
```

Lalu di `App.jsx`:

```jsx
const {
  isFetching,
  error,
  fetchedData: userPlaces,
  setFetchedData: setUserPlaces
} = useFetch(fetchUserPlaces, []);
```

Dengan alias `setUserPlaces`, fungsi `handleSelectPlace` dan `handleRemovePlace` bisa diaktifkan kembali tanpa diubah isinya.

Kita juga boleh mengekspos fungsi buatan sendiri yang membungkus `setFetchedData`, misalnya untuk menambah validasi. Di sini tidak diperlukan.

## Dependensi `useCallback`

Editor kini memperingatkan bahwa `setUserPlaces` belum ada di dependensi:

```jsx
const handleRemovePlace = useCallback(
  async function handleRemovePlace() {
    // ...
  },
  [userPlaces, setUserPlaces]
);
```

Fungsi pengubah state dijamin React **tidak pernah berubah**, tetapi pemeriksa kode tidak tahu bahwa `setUserPlaces` adalah pengubah state (ia hanya melihat properti dari sebuah objek). Menambahkannya tidak mengubah perilaku, hanya menghilangkan peringatan.

## Apakah komponen lain ikut berubah?

**Tidak.** Tiap pemanggilan hook membuat **salinan state sendiri**, sama seperti `useState` di komponen berbeda.

```mermaid
flowchart TD
    A["App: useFetch(fetchUserPlaces)"] --> S1["state milik App"]
    B["AvailablePlaces: useFetch(...)"] --> S2["state milik AvailablePlaces"]
```

Yang dibagikan adalah **logika**, bukan **data**.

## Output

`step=expose`: dua tempat dipilih. Tiap pilihan mengirim `PUT`, dan daftar "Available Places" tidak terpengaruh:

![Memilih tempat berfungsi lagi](../../assets/img/bab12-ekspos.png)

## Ringkasan

- Hook boleh mengembalikan fungsi, termasuk pengubah state.
- Tiap pemakaian hook punya state terpisah.
- Masukkan pengubah state dari hook ke dependensi agar tidak ada peringatan.
