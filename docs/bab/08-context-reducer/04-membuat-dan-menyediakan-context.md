# Membuat & Menyediakan Context

> **Sesuai video:** Section 10 · lecture 169 "Creating & Providing The Context"

## Pengantar

Kita menambahkan context ke toko demo.

## Folder `store`

Buat folder `src/store` (hanya konvensi, bukan keharusan) berisi `shopping-cart-context.jsx`:

```jsx
import { createContext } from 'react';

export const CartContext = createContext({
  items: [],
});
```

- `createContext` membuat context. Nama diawali huruf besar karena hasilnya objek berisi **komponen** React.
- Argumennya nilai awal; boleh angka, string, array, atau objek. Objek dipakai karena nanti ditambah properti lain.

## Menyediakan context

Di `App`, yang membungkus semua komponen pengguna context:

```jsx
<CartContext.Provider value={{ items: [] }}>
  <Header ... />
  <Shop ... />
</CartContext.Provider>
```

- `.Provider` adalah properti bersarang pada objek context yang berisi komponen, sehingga bisa dipakai sebagai elemen JSX.
- **React 19** juga mengizinkan `<CartContext>` langsung. `.Provider` tetap berlaku di React 19 dan **wajib** di versi lama, jadi instruktur memakainya.

## Ringkasan

- `createContext(nilaiAwal)` lalu `<Context.Provider value={...}>`.
