# Action: Mengirim Data

Pasangan loader: *action* menangani pengiriman form dan data ke server.


```jsx
import { Form, redirect } from 'react-router-dom';

export async function action({ request }) {
  const fd = await request.formData();
  const res = await fetch('http://localhost:8080/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: fd.get('title') }),
  });
  if (!res.ok) throw new Response('Gagal menyimpan', { status: 500 });
  return redirect('/events');
}

<Form method="post">
  <input name="title" />
  <button>Simpan</button>
</Form>

{ path: 'new', element: <NewEventPage />, action: action }
```

**Penjelasan:** `<Form>` mengirim ke `action` route tanpa reload. `redirect` pindah halaman setelahnya. `useNavigation().state` bernilai `'submitting'` saat proses.

```mermaid
sequenceDiagram
    participant U as User
    participant R as Router
    participant L as loader/action
    U->>R: klik link / submit
    R->>L: jalankan loader atau action
    L-->>R: data / redirect
    R->>U: render halaman + data
```
