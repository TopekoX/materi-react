# `useFormStatus` & `useOptimistic`

Dua hook pelengkap Form Actions: satu untuk mengetahui apakah form sedang dikirim, satu lagi untuk menampilkan hasil sementara sebelum server membalas.


```jsx
import { useFormStatus } from 'react-dom';

function Submit() {
  const { pending } = useFormStatus();   // harus di dalam <form>
  return <button disabled={pending}>{pending ? 'Mengirim...' : 'Kirim'}</button>;
}
```

```jsx
import { useOptimistic } from 'react';

const [optimisticVotes, setOptimisticVotes] = useOptimistic(votes, (prev, delta) => prev + delta);
```

**Penjelasan:** `useFormStatus` membaca status form induk. `useOptimistic` menampilkan nilai sementara selama action berjalan.
