# Styling Dinamis & Bersyarat dengan Tailwind

> **Sesuai video:** Section 6 · lecture 123 "Dynamic & Conditional Styling with Tailwind"

## Pengantar

Untuk gaya bersyarat di Tailwind, kita menyusun **string class** sesuai kondisi. Styled Components di `Input.jsx` dihapus; komponennya kembali bernama `Input` dan memakai `<label>` dan `<input>` bawaan. Instruktur melampirkan `Input.jsx` berisi daftar class-nya.

## Class dasar + class bersyarat

Menyalin seluruh daftar class untuk tiap kondisi berulang-ulang. Lebih baik: string dasar berisi yang tidak berubah, lalu tambahkan sisanya lewat `if`:

```jsx
export default function Input({ label, invalid, ...props }) {
  let labelClasses = 'block mb-2 text-xs font-bold tracking-wide uppercase';
  let inputClasses = 'w-full px-3 py-2 leading-tight border rounded shadow';

  if (invalid) {
    labelClasses += ' text-red-400';
    inputClasses += ' text-red-500 bg-red-100 border-red-300';
  } else {
    labelClasses += ' text-stone-300';
    inputClasses += ' text-gray-700 bg-stone-300';
  }

  return (
    <p>
      <label className={labelClasses}>{label}</label>
      <input className={inputClasses} {...props} />
    </p>
  );
}
```

- **Spasi di awal** `' text-red-400'` penting agar tidak menempel dengan class terakhir.
- Pada input, warna teks dan latar ikut dipindahkan dari class dasar ke cabang `else`.
- JSX di bawah tetap ringkas; seluruh logika gaya ada di atas.

**Output class** setelah *Sign In* dengan input kosong (hasil nyata):

```text
LABEL : block mb-2 text-xs font-bold tracking-wide uppercase text-red-400
INPUT : w-full px-3 py-2 leading-tight border rounded shadow text-red-500 bg-red-100 border-red-300
```

![Label dan input invalid dengan Tailwind](../../assets/img/bab05-tailwind-invalid.png)

## Ringkasan

- Simpan class tetap dalam satu string, lalu tambahkan class bersyarat.
