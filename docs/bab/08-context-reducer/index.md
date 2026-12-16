# Context API & useReducer

> **Sesuai video:** Section 10 · lecture 165–177

## Pengantar

Bab ini mengikuti Section 10 kursus. Dengan sebuah toko online kecil, kita melihat masalah **prop drilling**, mencoba **komposisi komponen**, lalu memakai **Context API** dan **`useReducer`**.

Demo: `cd source && npm install && npm run dev`, lalu buka `/?demo=bab08`. Tahap video bisa dibuka dengan `&step=` (drilling, composition, no-value, empty-value, state-value, consumer, reducer-stub).

```mermaid
flowchart LR
    A[Prop drilling] --> B[Komposisi]
    B --> C[Context]
    C --> D[Context + state]
    D --> E[Provider terpisah]
    E --> F[useReducer]
```

## Sub-bab

- [Memahami Prop Drilling & Gambaran Proyek](01-prop-drilling.md)
- [Komposisi Komponen sebagai Solusi](02-komposisi-komponen.md)
- [Memperkenalkan Context API](03-memperkenalkan-context-api.md)
- [Membuat & Menyediakan Context](04-membuat-dan-menyediakan-context.md)
- [Mengonsumsi Context](05-mengonsumsi-context.md)
- [Menghubungkan Context ke State](06-menghubungkan-context-ke-state.md)
- [Cara Lain Mengonsumsi Context: `Consumer`](07-consumer-component.md)
- [Apa yang Terjadi Saat Nilai Context Berubah?](08-saat-nilai-context-berubah.md)
- [Memigrasikan Seluruh Aplikasi ke Context API](09-migrasi-ke-context.md)
- [Memindahkan Context & State ke Komponen Provider](10-provider-terpisah.md)
- [Mengenal Hook `useReducer`](11-mengenal-usereducer.md)
- [Mengirim Action & Memperbarui State dengan `useReducer`](12-dispatch-action.md)
- [Kode Lengkap](13-kode-lengkap.md)
