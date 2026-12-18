# Navigasi Programatik

> **Sesuai video:** Section 22 · lecture 352 (Navigating Programmatically).

## Pengantar

Cara bawaan untuk berpindah halaman adalah memberi pengguna tautan. Tetapi kadang navigasi perlu dipicu **dari dalam kode**, misalnya setelah form dikirim atau setelah timer habis. Untuk itu ada hook `useNavigate`.

## `useNavigate`

```jsx
import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  function navigateHandler() {
    navigate('/products');
  }

  return (
    <>
      <h1>My Home Page</h1>
      <p>
        Go to <Link to='/products'>the list of products</Link>.
      </p>
      <p>
        <button onClick={navigateHandler}>Navigate</button>
      </p>
    </>
  );
}
```

- `useNavigate()` mengembalikan fungsi **`navigate`**; memanggilnya dengan path memindahkan halaman dari kode (secara imperatif).
- Tombol hanya contoh. Instruktur menegaskan **jangan** membuat tombol untuk berpindah halaman; pakai `Link`. Tombol dipakai di sini hanya untuk menunjukkan cara kerjanya: klik memicu fungsi, dan di dalam fungsi itulah kode navigasi dijalankan.

> Demo: `/bab15/s08/` (tahap resmi *navigating programmatically*): tombol *Navigate* membawa ke `/products`.

## Ringkasan

- `const navigate = useNavigate(); navigate('/path')` berpindah halaman dari kode.
- Untuk navigasi biasa tetap pakai `Link`; `useNavigate` untuk kasus seperti setelah submit atau timer.
