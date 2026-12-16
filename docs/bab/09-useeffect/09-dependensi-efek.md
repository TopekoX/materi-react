# Memahami Dependensi Efek

> **Sesuai video:** Section 11 · lecture 186 "Understanding Effect Dependencies" dan artikel 187 "Fixing a Small Bug"

## Pengantar

**Dependensi efek** adalah nilai **prop atau state** yang dipakai di dalam fungsi efek, yaitu nilai yang perubahannya membuat komponen dieksekusi lagi. Ref serta fungsi/objek bawaan browser bukan dependensi.

## Array kosong: modal tidak terbuka

```jsx
  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, []);
```

**Output** (`/?demo=bab09&step=empty-deps`): setelah mengklik tempat favorit, `dialog.open` tetap `false`, karena efek tidak pernah dijalankan ulang.

## Tambahkan `open`

```jsx
  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);
```

Efek kini berjalan lagi setiap `open` berubah (`false` ke `true` atau sebaliknya).

## Bug kecil: tombol ESC

Bagian ini dari **artikel** lecture 187. `<dialog>` juga bisa ditutup dengan ESC, tetapi state `modalIsOpen` tetap `true`, sehingga UI tidak sinkron.

**Output** (`/?demo=bab09&step=esc`): buka modal, tekan ESC, klik tempat itu lagi: `dialog.open` tetap `false`.

Perbaikannya: tangani event bawaan `onClose` dan teruskan ke `App`:

```jsx
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

export default function Modal({ open, children, onClose }) {
  const dialog = useRef();

  useEffect(() => {
    if (open) {
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);

  return createPortal(
    <dialog className="modal" ref={dialog} onClose={onClose}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
}
```

```jsx
<Modal open={modalIsOpen} onClose={handleStopRemovePlace}>
```

(`{open ? children : null}` dibahas di halaman berikut.)

## Ringkasan

- Cantumkan prop/state yang dipakai efek; dengarkan `onClose` agar state sinkron.
