# Membaca Data dengan useSelector

> **Sesuai video:** Section 20 · lecture 312 (Using Redux Data in React Components).

## Pengantar

Cara mengambil data dari store di komponen fungsi adalah hook milik `react-redux`: **`useSelector`**. Instruktur juga menyebut ada `useStore` untuk akses langsung ke store, tetapi `useSelector` lebih nyaman karena langsung memilih sebagian state.

## Memakai `useSelector`

Di komponen `Counter`:

```jsx
import { useSelector } from 'react-redux';

const Counter = () => {
  const counter = useSelector((state) => state.counter);

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};
```

Penjelasan:

- `useSelector` menerima **sebuah fungsi** yang akan dijalankan oleh React Redux. Fungsi itu menerima **state yang dikelola Redux** dan mengembalikan bagian yang Anda inginkan. Di aplikasi besar, state berisi banyak properti dan objek bersarang, sehingga mengambil hanya sepotong itu sangat berguna. Di sini state hanya `{ counter: 0 }`, jadi `state.counter`.
- Hasilnya disimpan di konstanta `counter` (nama bebas) dan ditampilkan dengan `{counter}`.
- **Langganan otomatis.** Saat memakai `useSelector`, React Redux membuat *subscription* ke store untuk komponen ini. Setiap data yang dipilih berubah, komponen dieksekusi ulang dan mendapat nilai terbaru. Bila komponen dilepas dari DOM (unmount), React Redux juga membersihkan langganannya sendiri.

Hasilnya, layar menampilkan **0** (nilai awal). Pertanyaan berikutnya: bagaimana mengubah data itu?

> Demo: `/?demo=bab14&step=s03`. Panel di bawah halaman menampilkan `{"counter":0}`, sama dengan nilai di layar.

## Ringkasan

- `useSelector(state => ...)` mengambil sepotong state dari store.
- React Redux otomatis membuat dan membersihkan langganan; komponen render ulang saat data yang dipilih berubah.
- `useSelector` hanya membaca; untuk mengubah data dipakai `dispatch`.
