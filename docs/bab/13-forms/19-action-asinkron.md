# Action Asinkron

> **Sesuai video:** Section 18 · lecture 276 (Working with Asynchronous Form Actions).

## Pengantar

Kini saatnya menangani kasus sukses: bila data valid, kirim ke backend. Pengiriman butuh waktu, jadi action menjadi **asinkron**. React mendukung ini langsung.

## Konteks `OpinionsContext`

Proyek sudah menyediakan konteks dan provider. Di `OpinionsContextProvider`, opini dimuat dari backend, dan tersedia fungsi `addOpinion` yang mengirim request POST (`async`, memakai `await fetch(...)`). Setelah respons berhasil, opini baru ditambahkan ke awal array `opinions`, sehingga langsung tampil. Di backend ada jeda buatan supaya backend yang lambat bisa disimulasikan (penting nanti).

## Memanggil `addOpinion` dari action

```jsx
import { useActionState, use } from 'react';
import { OpinionsContext } from '../store/opinions-context';

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  async function shareOpinionAction(prevState, formData) {
    const title = formData.get('title');
    const body = formData.get('body');
    const userName = formData.get('userName');

    // ...validasi seperti sebelumnya...

    await addOpinion({ title, body, userName });
    return { errors: null };
  }
  // ...
}
```

Penjelasan:

- `use(OpinionsContext)` adalah hook **`use`** yang baru di React 19. Ia bisa membaca konteks (seperti `useContext`). Instruktur memakainya karena proyek ini sudah React 19. Dari konteks diambil `addOpinion` lewat destructuring.
- Di dalam action, setelah memastikan tidak ada galat, panggil `addOpinion` dengan objek berisi `title`, `body`, dan `userName`.
- Gunakan **`await`** agar form baru "selesai" **setelah** data terkirim. React menunggu promise yang dikembalikan action sebelum menandai form sebagai tersubmit. Ini akan penting untuk status `pending`.
- Karena memakai `await`, action diberi `async`. Action boleh sinkron atau asinkron; keduanya didukung.

### Hasilnya

Setelah mengisi dan menekan Submit, ada jeda sekitar satu detik, form dikosongkan, dan opini baru muncul di daftar. Bila halaman dimuat ulang, opini tetap ada karena benar-benar disimpan di backend. Masalahnya, selama jeda itu pengguna tidak tahu apakah proses berjalan, dan bisa menekan Submit berkali-kali. Itu yang diperbaiki berikutnya.

> Demo: `/?demo=bab13b&step=async`.

## Ringkasan

- Action boleh `async`; React menunggu promise-nya selesai sebelum menyelesaikan form.
- Hook `use()` (React 19) dapat membaca konteks.
- Tanpa umpan balik, jeda saat mengirim membingungkan pengguna.
