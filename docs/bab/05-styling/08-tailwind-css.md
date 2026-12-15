# Tailwind CSS

Tailwind adalah pendekatan lain: kita menyusun gaya dari banyak class kecil siap pakai langsung di kode, tanpa menulis file CSS sendiri. Populer karena cepat dan konsisten.


Tailwind menyediakan **class utilitas** kecil (satu class = satu aturan CSS) yang kamu gabungkan langsung di `className`, tanpa menulis file CSS sendiri.

Instalasi pada proyek Vite:

```bash
npm install -D tailwindcss @tailwindcss/vite
```

```js
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({ plugins: [react(), tailwindcss()] });
```

```css
/* index.css */
@import "tailwindcss";
```

```jsx
// Input.jsx
export default function Input({ label, invalid, ...props }) {
  let labelClasses = 'block mb-2 text-xs font-bold tracking-wide uppercase';
  let inputClasses = 'w-full px-3 py-2 leading-tight border rounded shadow';

  if (invalid) {
    labelClasses += ' text-red-400';
    inputClasses += ' text-red-500 bg-red-100 border-red-300';
  } else {
    labelClasses += ' text-stone-300';
    inputClasses += ' text-gray-700 bg-stone-300 border-transparent';
  }

  return (
    <p className="mb-3">
      <label className={labelClasses}>{label}</label>
      <input className={inputClasses} {...props} />
    </p>
  );
}
```

**Pembahasan:**

- `@vitejs/plugin-react` dan `tailwindcss()` keduanya didaftarkan sebagai plugin Vite. `@import "tailwindcss"` memuat utilitasnya, dan Tailwind hanya menghasilkan class yang benar-benar dipakai di kodemu.
- Arti beberapa class: `block` (display block), `mb-2` (margin-bottom 0.5rem), `text-xs` (font kecil), `uppercase`, `w-full` (lebar 100%), `px-3 py-2` (padding horizontal/vertikal), `rounded` (sudut bulat), `text-red-400` (warna teks merah).
- Gaya dinamis dibuat dengan **menyusun string class** secara bersyarat: kita mulai dari class dasar, lalu menambah class sesuai `invalid`. Perhatikan spasi di awal tiap string tambahan (`' text-red-400'`) agar class tidak menempel.
- Kelebihan: cepat, konsisten, tanpa pindah file. Kekurangan: `className` bisa panjang, dan ada kurva belajar nama class.

**Output class hasil render setelah *Sign In* (input tidak valid)** (hasil nyata):

```text
label : block mb-2 text-xs font-bold tracking-wide uppercase text-red-400
input : w-full px-3 py-2 leading-tight border rounded shadow text-red-500 bg-red-100 border-red-300
```

**Output tampilan:**

Tampilan awal Tailwind (sebelum tombol *Sign In* ditekan):

![Form Tailwind, tampilan awal](../../assets/img/bab05-tailwind-awal.png)

Setelah *Sign In* ditekan dengan input kosong, label dan input menjadi merah:

![Form dengan Tailwind CSS](../../assets/img/bab05-tailwind-invalid.png)

!!! note "Styled Components"
    Selain empat teknik di atas, ada pustaka *CSS-in-JS* seperti **styled-components** yang menulis CSS di dalam file JavaScript sebagai komponen. Tidak dibuat demonya di sini; konsepnya serupa: gaya ter-scope dan dinamis lewat props.
