# `useFormStatus`

> **Sesuai video:** Section 18 · lecture 277 (Updating the UI with useFormStatus()).

## Pengantar

Saat form dikirim, kita ingin tombol Submit dinonaktifkan dan teksnya berubah, juga agar form tidak terkirim dua kali. Ada dua cara: memakai `pending` dari `useActionState`, atau hook khusus **`useFormStatus`** dari `react-dom`. Instruktur memilih `useFormStatus` untuk bagian ini.

## Syarat: dipakai di komponen *di dalam* form

`useFormStatus` **tidak bisa dipanggil di komponen yang berisi form dan action-nya**. Hook ini harus dipanggil di komponen **anak** yang dipakai di dalam `<form>`. Maka instruktur membuat `Submit.jsx`.

```jsx
import { useFormStatus } from 'react-dom';

export default function Submit() {
  const { pending } = useFormStatus();

  return (
    <p className="actions">
      <button type="submit" disabled={pending}>
        {pending ? 'Submitting...' : 'Submit'}
      </button>
    </p>
  );
}
```

Penjelasan:

- Paragraf berisi tombol Submit dipindahkan dari `NewOpinion.jsx` ke komponen ini.
- `useFormStatus()` mengembalikan objek berisi berbagai informasi tentang status form yang membungkus komponen ini (misalnya data yang dikirim; daftar lengkapnya ada di dokumentasi resmi). Yang paling umum dipakai adalah **`pending`**: `true` selama form sedang dikirim.
- `disabled={pending}` menonaktifkan tombol saat pending, dan teksnya berganti menjadi "Submitting...".
- Komponen ini bisa dipakai ulang di form apa pun yang memakai form actions.

Di `NewOpinion.jsx`, cukup letakkan `<Submit />` di dalam form.

### Output nyata

Saat form dikirim (backend didiamkan 4 detik agar sempat difoto):

![Tombol dinonaktifkan dan bertuliskan Submitting...](../../assets/img/bab13b-submitting.png)

Setelah respons datang, form dikosongkan dan opini baru muncul.

> Demo: `/?demo=bab13b&step=status`.

## Ringkasan

- `useFormStatus()` (dari `react-dom`) memberi `pending`; wajib dipanggil di komponen **di dalam** form.
- Cocok dibuat sebagai komponen tombol Submit yang dapat dipakai ulang.
