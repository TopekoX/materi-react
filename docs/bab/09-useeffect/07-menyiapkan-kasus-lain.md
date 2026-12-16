# Menyiapkan Kasus Lain: Prop `open`

> **Sesuai video:** Section 11 · lecture 184 "Preparing Another Use-Case For useEffect"

## Pengantar

Proyek awal membuka modal lewat `useImperativeHandle` (fungsi `open`/`close`). Instruktur menggantinya dengan pendekatan berbasis prop, sebagai contoh lain penggunaan `useEffect`.

## Prop `open`

`useImperativeHandle` dan `ref` dihapus. `App` menyimpan state `modalIsOpen` (awalnya `false`), dan memanggil `setModalIsOpen(true/false)` di tempat `open()`/`close()` dipakai. Elemen `<dialog>` punya prop bawaan `open`:

```jsx
import { createPortal } from 'react-dom';

export default function Modal({ open, children }) {

  return createPortal(
    <dialog className="modal" open={open}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}
```

**Output** (`/?demo=bab09&step=open-prop`): modal muncul, tetapi **tanpa backdrop** dan halaman di belakangnya tetap bisa diklik:

![Dialog tanpa backdrop](../../assets/img/bab09-open-prop.png)

Backdrop hanya ditambahkan bila dialog dibuka dengan method `showModal()`.

## Ringkasan

- Atribut `open` tidak sama dengan `showModal()`.
