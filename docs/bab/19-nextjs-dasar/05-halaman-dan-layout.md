# Halaman dan Layout

> **Sesuai video:** Section 26 · lecture 433 (*Working with Pages & Layouts*).

## Pengantar

`page.js` menentukan **isi** halaman. `layout.js` menentukan **cangkang** (*shell*) di sekelilingnya. Keduanya bekerja bersama.

## `layout.js`

Setiap proyek Next.js butuh minimal satu **root layout** di puncak `app`. Layout bersarang juga boleh (mis. `app/about/layout.js` hanya berlaku untuk halaman di folder `about` dan turunannya).

```jsx
import './globals.css'

export const metadata = {
  title: 'NextJS Course App',
  description: 'Your first NextJS app!',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- Komponen ini merender `<html>` dan `<body>`, hal yang tidak biasa di komponen React, tetapi **wajib** di root layout untuk kerangka HTML situs.
- `children` (prop standar React) adalah **isi halaman yang sedang aktif**: sesuai path, `children` = isi `page.js` yang cocok.
- Tidak ada `<head>`: isinya diatur lewat ekspor bernama tercadang **`metadata`**, objek berisi `title`, `description`, dan field lain. Berlaku untuk semua halaman yang tercakup layout itu. Next.js mengisi `<head>` otomatis.
- `import './globals.css'` mengimpor CSS global, tersedia di setiap halaman (cara ini juga jalan di banyak proyek React biasa).

Judul tab pada demo berasal dari `metadata`: tab tertulis "NextJS Course App".

## Ringkasan

- `layout.js` = pembungkus; `page.js` = isi yang disuntikkan lewat `children`.
- Root layout wajib dan merender `<html>` + `<body>`.
- Ekspor `metadata` mengisi `<head>` (judul, deskripsi).
