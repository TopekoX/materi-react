# Dispatch Action dengan useDispatch

> **Sesuai video:** Section 20 · lecture 313 (Dispatching Actions From Inside Components).

## Pengantar

Membaca data sudah bisa. Sekarang kebalikannya: dari komponen, memicu perubahan state dengan men-dispatch action. Untuk itu `react-redux` punya hook **`useDispatch`**.

## Dua tombol dan dua handler

Instruktur menambah dua tombol di `Counter` (dan margin 1rem pada `.counter button` di `Counter.module.css` agar ada jarak), lalu menghubungkannya:

```jsx
import { useSelector, useDispatch } from 'react-redux';

const Counter = () => {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter);

  const incrementHandler = () => {
    dispatch({ type: 'increment' });
  };

  const decrementHandler = () => {
    dispatch({ type: 'decrement' });
  };

  const toggleCounterHandler = () => {};

  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      <div className={classes.value}>{counter}</div>
      <div>
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={decrementHandler}>Decrement</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};
```

Penjelasan:

- `useDispatch()` dipanggil **tanpa argumen** dan mengembalikan fungsi **`dispatch`**. Fungsi inilah yang mengirim action ke store.
- Di tiap handler, `dispatch` dipanggil dengan **objek action** yang punya `type`. Nilai `type` harus **persis sama** dengan pengenal yang ditangani reducer (`'increment'`, `'decrement'`), tanpa salah ketik.
- Tiap handler dipasang ke `onClick` tombolnya.

### Output nyata

Tombol Increment dipencet tiga kali, lalu Decrement sekali. Layar menampilkan 2, dan panel menunjukkan state serta action yang masuk ke store:

![Counter Redux dengan useDispatch](../../assets/img/bab14-dispatch.png)

State pada panel: `{"counter":2}`. Log action (urut dari atas): `{"type":"increment"}` tiga kali, lalu `{"type":"decrement"}`.

> Demo: `/?demo=bab14&step=s04`.

## Ringkasan

- `useDispatch()` memberi fungsi `dispatch`; panggil `dispatch({ type: '...' })` untuk mengirim action.
- `type` harus sama persis dengan yang ditangani reducer.
- Alur lengkap: klik tombol → `dispatch(action)` → reducer → state baru → komponen yang memakai `useSelector` ter-render ulang.
