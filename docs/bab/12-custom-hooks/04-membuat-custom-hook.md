# Membuat Custom Hook

> **Sesuai video:** Section 16 · lecture 247 (Creating a Custom Hook).

## Pengantar

Membuat custom hook sama seperti membuat fungsi biasa, dengan satu syarat: **namanya diawali `use`**.

## Membuat berkas

Buat folder `src/hooks/` dan berkas `useFetch.js`. Nama folder dan berkas bebas; yang penting adalah nama fungsinya.

```js
import { useEffect } from 'react';

export function useFetch() {
  useEffect(() => {
    // kode ambil data dipindahkan ke sini
  }, []);
}
```

- **`use` di depan nama** membuat fungsi ini diperlakukan sebagai hook.
- Karena itu `useEffect` boleh dipakai di dalamnya.
- Pilih nama yang tidak bentrok dengan hook bawaan (`useState`, `useEffect`).

## Mengapa nama `use` penting?

Secara JavaScript, `useState` hanyalah fungsi yang bisa dipanggil di mana saja. Aturan hooks ditegakkan oleh **setup proyek** (pemeriksa kode di editor), yang mengenali hook dari awalan `use`:

- `useState` di tempat terlarang diberi garis merah: hook harus dipanggil di komponen React atau custom hook.
- Bila fungsi kita dinamai `fetch` (tanpa `use`), `useEffect` di dalamnya ikut ditandai error.

!!! note "Demo buku ini"
    Proyek di `source/` tidak memasang ESLint, jadi garis merah itu tidak muncul di sini. Penjelasannya berdasarkan video.

## Belum selesai

Effect sudah pindah, tetapi state-nya belum ada, dan fungsi ini belum menghasilkan apa pun. Itu dikerjakan di halaman berikutnya.

## Ringkasan

- Custom hook = fungsi biasa yang namanya diawali `use`.
- Awalan `use` membuat aturan hooks ikut diperiksa.
- Di dalamnya boleh memakai hook lain.
