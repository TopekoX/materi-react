# Membaca & Mengubah State

Bagaimana komponen membaca data dari store dan meminta perubahan lewat action.


```jsx
import { useSelector, useDispatch } from 'react-redux';

function Counter() {
  const counter = useSelector((state) => state.counter.counter);
  const dispatch = useDispatch();

  return (
    <>
      <p>{counter}</p>
      <button onClick={() => dispatch(counterActions.increment())}>+</button>
      <button onClick={() => dispatch(counterActions.increase(5))}>+5</button>
    </>
  );
}
```

**Penjelasan:** `useSelector` memilih potongan state dan otomatis berlangganan; komponen hanya render ulang jika potongan itu berubah. Payload action masuk sebagai `action.payload`.
