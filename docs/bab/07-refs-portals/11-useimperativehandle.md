# Membuka API Komponen dengan useImperativeHandle

> **Sesuai video:** Section 8 · lecture 143 "Exposing Component APIs via the useImperativeHandle Hook"

## Pengantar

Cara tadi punya kelemahan: `TimerChallenge` harus **tahu** bahwa ref-nya terpasang ke `<dialog>` dan memanggil `showModal`. Di proyek besar, kalau rekanmu mengganti `<dialog>` menjadi `<div>`, kodemu rusak. Lebih baik `ResultModal` **membuka fungsinya sendiri**.

## `useImperativeHandle`

```jsx
  const dialog = useRef();

```

```jsx
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });
```

- Argumen pertama: ref yang diterima (dari `forwardRef`, atau prop `ref` di React 19).
- Argumen kedua: **fungsi** yang mengembalikan objek berisi method/properti yang boleh diakses dari luar. Namanya (`open`) bebas.
- `ResultModal` memakai ref **sendiri** (`dialog`) untuk `<dialog>`, sehingga elemen dalamnya terlepas dari komponen luar.

Sekarang `TimerChallenge` memanggil `dialog.current.open()`, bukan `showModal()`. Pengembang `ResultModal` bebas mengubah isinya asalkan tetap menyediakan `open`.

Hook ini **tidak sering dipakai**; utamakan props. Ia berguna untuk kasus seperti ini agar komponen lebih stabil dan reusable.

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 24: Exposing Component APIs*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- `useImperativeHandle(ref, () => ({ open() {...} }))` menentukan API yang terlihat dari luar.
