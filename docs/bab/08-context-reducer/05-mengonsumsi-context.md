# Mengonsumsi Context

> **Sesuai video:** Section 10 · lecture 170 "Consuming the Context"

## Pengantar

Context sudah disediakan; sekarang dibaca di komponen yang membutuhkan, mulai dari `Cart`.

## `useContext` dan `use`

```jsx
import { useContext } from 'react';
import { CartContext } from '../../store/shopping-cart-context.jsx';

export default function Cart({ onUpdateItemQuantity }) {
  const { items } = useContext(CartContext);
```

- `useContext(CartContext)` menghubungkan komponen ke context dan mengembalikan nilainya. Destructuring mengambil `items` saja, sehingga kodenya lebih pendek.
- Prop `items` pada `Cart` dihapus.
- Ada juga hook **`use`** (React 19 ke atas) yang dipakai mirip, tetapi boleh di dalam `if` atau loop. Instruktur memakai `useContext` agar kompatibel dengan versi lama.

## Jangan lupa prop `value`

Tanpa `value` pada `Provider` (`/?demo=bab08&step=no-value`), halaman kosong. Console, hasil nyata (dipotong):

```text
The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?
TypeError: Cannot destructure property 'items' of 'useContext(...)' as it is undefined.
    at Cart (.../steps/context/Cart.jsx:22:11)
```

Nilai awal pada `createContext` **tidak** menggantikan `value` yang hilang di Provider. Tambahkan `value={{ items: [] }}` (`/?demo=bab08&step=empty-value`):

**Output:** halaman kembali. Tombol menunjukkan `Cart (1)` (dari state lewat props), tetapi modal tetap kosong, karena nilai context selalu array kosong:

![Keranjang kosong walau sudah menambah barang](../../assets/img/bab08-kosong.png)

Pesan *No items in cart!* membuktikan context bisa dibaca.

## Lalu untuk apa nilai awal?

Nilai awal pada `createContext` membuat editor memberi **auto-completion** (misalnya `cartCtx.items`).

## Ringkasan

- Baca context dengan `useContext` (atau `use` di React 19).
- Provider harus diberi `value`.
