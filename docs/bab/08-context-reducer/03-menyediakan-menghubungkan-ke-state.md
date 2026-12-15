# Menyediakan & Menghubungkan ke State

## Pengantar

Context yang baru dibuat hanya punya nilai default yang statis. Aplikasi toko butuh data yang **berubah**: isi keranjang bertambah saat pengguna menekan tombol. Untuk itu kita pasang **Provider**: komponen yang (1) menyimpan **state**, dan (2) menyediakannya ke semua komponen di dalamnya.

Seperti petugas yang menempelkan pengumuman di papan dan menggantinya setiap kali ada perubahan. Setiap kali state di Provider berubah, semua komponen yang membaca context itu otomatis dirender ulang dengan nilai terbaru.

## Kode

```jsx
import { createContext, useState } from 'react';

export const CartContext = createContext({ items: [], add: () => {} });

function Provider({ children }) {
  const [items, setItems] = useState([]);
  return (
    <CartContext value={{ items, add: (name) => setItems((p) => [...p, name]) }}>
      {children}
    </CartContext>
  );
}
```

Pemakaian: dua komponen di cabang yang berjauhan.

```jsx
function HeaderBadge() {
  const { items } = use(CartContext);
  return <span className="badge">Keranjang ({items.length})</span>;
}

function DeepButton() {
  const { add } = use(CartContext);
  return <button onClick={() => add('Kopi')}>Tambah Kopi</button>;
}

<Provider>
  <header><HeaderBadge /></header>
  <main><div><div><DeepButton /></div></div></main>
</Provider>
```

## Pembahasan

- **`function Provider({ children })`.** Komponen pembungkus. `children` adalah semua yang dibungkusnya, sehingga seluruh aplikasi (atau bagian yang butuh) bisa berada di dalamnya.
- **`useState([])` di dalam Provider.** State keranjang tinggal di sini, bukan di `App`. `App` jadi bersih.
- **`<CartContext value={...}>`.** Di React 19, objek context sendiri bisa dipakai sebagai komponen Provider (sebelumnya `<CartContext.Provider value={...}>`). Prop `value` adalah "pengumuman" yang ditempel.
- **Isi `value`: data + fungsi.** Kita menyediakan `items` (data) **dan** `add` (fungsi untuk mengubahnya). Dengan begitu pembaca context bisa membaca dan memodifikasi tanpa tahu detail state.
- **`{children}`.** Wajib ditampilkan; kalau tidak, isi di dalam Provider tidak muncul.
- **`HeaderBadge` dan `DeepButton`.** Dua komponen tak berhubungan langsung, satu di header, satu di dalam tiga lapis `<div>`. Tidak ada props sama sekali yang melewati lapisan di antaranya.

### Output nyata

Awalnya keranjang kosong:

![Badge menunjukkan 0](../../assets/img/bab08-provider-0.png)

Setelah tombol *Tambah Kopi* ditekan tiga kali (tombol ada di dalam tiga lapisan kotak putus-putus), badge di header ikut berubah:

![Badge menunjukkan 3](../../assets/img/bab08-provider-3.png)

```text
Keranjang (3)
```

Header dan tombol hanya terhubung lewat context, tanpa satu props pun.

## Aliran data

```mermaid
flowchart TD
    P["Provider (useState: items)"] -->|value: items, add| H[HeaderBadge]
    P -->|value: items, add| B[DeepButton]
    B -- add('Kopi') --> P
    P -- items berubah, render ulang --> H
```

## Catatan penting

- **Semua pembaca ikut dirender ulang** ketika `value` berubah, meskipun hanya memakai sebagian datanya. Untuk aplikasi kecil tidak masalah; untuk yang besar, pecah menjadi beberapa context (Bab 10 membahas optimasi).
- Objek `value` baru dibuat setiap render Provider. Ini wajar di sini karena Provider memang hanya dirender saat state-nya berubah.

## Ringkasan

- Provider = komponen yang memegang state dan menyediakan nilainya lewat `value`.
- Sertakan data **dan** fungsi pengubahnya.
- Komponen di dalam Provider, sedalam apa pun, bisa membaca nilai itu.
