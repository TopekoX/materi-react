# Action Login/Signup

Mengirim email dan password ke server lalu menyimpan token yang diterima.


```jsx
import { json, redirect } from 'react-router-dom';

export async function action({ request }) {
  const mode = new URL(request.url).searchParams.get('mode') || 'login';
  const fd = await request.formData();

  const res = await fetch(`http://localhost:8080/${mode}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: fd.get('email'), password: fd.get('password') }),
  });

  if (res.status === 422 || res.status === 401) return res; // tampilkan error validasi
  if (!res.ok) throw new Response('Autentikasi gagal', { status: 500 });

  const { token } = await res.json();
  localStorage.setItem('token', token);

  const expiration = new Date();
  expiration.setHours(expiration.getHours() + 1);
  localStorage.setItem('expiration', expiration.toISOString());

  return redirect('/');
}
```

**Penjelasan:** untuk error validasi, `return res` agar komponen membacanya via `useActionData()`. Token disimpan bersama waktu kedaluwarsa.
