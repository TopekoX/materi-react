# Form Actions (React 19)

React 19 menambahkan **Form Actions**, cara baru yang lebih ringkas mengelola pengiriman form, validasi, dan status kirim.


```jsx
import { useActionState } from 'react';

function signupAction(prevState, formData) {
  const email = formData.get('email');
  const errors = [];
  if (!email.includes('@')) errors.push('Email tidak valid');

  if (errors.length > 0) return { errors, enteredValues: { email } };
  return { errors: null };
}

function Signup() {
  const [formState, formAction, pending] = useActionState(signupAction, { errors: null });

  return (
    <form action={formAction}>
      <input name="email" defaultValue={formState.enteredValues?.email} />
      {formState.errors && <ul>{formState.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      <button disabled={pending}>Daftar</button>
    </form>
  );
}
```

**Penjelasan:**

- `action={fn}` pada `<form>` otomatis memanggil fungsi dengan `FormData`, **tanpa** `preventDefault`, dan form direset setelah sukses.
- `useActionState` mengelola state hasil action dan `pending`.
- `defaultValue` mempertahankan input yang sudah diketik saat ada error.

```mermaid
flowchart LR
    F[Form action] --> A[signupAction]
    A -->|error| S1[State: errors + enteredValues]
    A -->|ok| S2[State: errors null]
    S1 --> UI
    S2 --> UI
```
