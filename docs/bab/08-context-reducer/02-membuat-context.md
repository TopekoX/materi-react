# Membuat Context

## Pengantar

**Context** adalah mekanisme React untuk membagikan data ke banyak komponen sekaligus tanpa mengirimnya lewat props satu per satu. Bayangkan sebuah **papan pengumuman** di kantor. Daripada membisikkan pesan dari orang ke orang, kita tempelkan di papan; siapa pun yang butuh tinggal melihatnya.

Langkah pertamanya adalah **membuat papan itu**, yaitu dengan `createContext`. Di sub-bab ini kita baru membuat papannya (belum menempelkan pengumuman). Kita juga akan melihat apa yang terjadi jika komponen membaca papan yang belum diisi.

## Kode

```jsx
import { createContext, use } from 'react';

export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
});
```

Dan sebuah komponen yang membaca context tanpa pernah dibungkus Provider:

```jsx
function ReadDefault() {
  const value = use(DemoContext);
  return <pre>{JSON.stringify(value, null, 2)}</pre>;
}
```

## Pembahasan

- **`createContext(nilaiDefault)`.** Membuat objek context. Argumennya adalah **nilai default**, yang dipakai bila komponen membaca context tetapi tidak ada Provider di atasnya.
- **`export const CartContext`.** Diekspor supaya komponen lain bisa mengimpornya. Konvensi: nama berakhiran `Context`, kapital di awal.
- **Bentuk nilai default.** Kita menulis `items: []` dan dua fungsi kosong. Isinya tidak berfungsi, tetapi **bentuknya sama dengan nilai yang akan disediakan nanti**. Ini membuat editor kode memberi saran otomatis (autocomplete) yang tepat dan mencegah error jika lupa Provider.
- **`use(DemoContext)`.** Cara React 19 membaca context (dibahas lebih dalam di sub-bab 4).

### Output nyata

Komponen `ReadDefault` dirender **tanpa** Provider:

![Context tanpa Provider memberi nilai default](../../assets/img/bab08-ctx-default.png)

```text
{
  "items": [],
  "note": "nilai default dari createContext"
}
```

Terbukti: tanpa Provider, komponen menerima persis nilai default yang kita berikan ke `createContext`.

## Context saja belum cukup

`createContext` hanya membuat papannya. Untuk menempelkan data yang **berubah-ubah** (isi keranjang), kita butuh **Provider** yang menyimpan state dan menyediakannya, yang kita buat di sub-bab berikutnya.

```mermaid
flowchart LR
    A[createContext] --> B[Papan kosong dengan nilai default]
    B --> C[Provider menempelkan nilai nyata]
    C --> D[Komponen membaca nilainya]
```

## Ringkasan

- `createContext(default)` membuat context; ekspor agar bisa dipakai di mana saja.
- Nilai default dipakai hanya saat tidak ada Provider.
- Buat bentuk default sama dengan bentuk nilai sebenarnya.
