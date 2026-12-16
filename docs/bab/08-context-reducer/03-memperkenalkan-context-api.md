# Memperkenalkan Context API

> **Sesuai video:** Section 10 · lecture 168 "Introducing the Context API"

## Pengantar

**Context API** adalah fitur bawaan React yang membuat berbagi data antar banyak komponen dan lapisan menjadi mudah, sehingga prop drilling bisa dihilangkan sama sekali.

## Idenya

1. Buat sebuah **context value**.
2. **Sediakan** (*provide*) nilai itu dengan membungkus komponen (bahkan seluruh aplikasi).
3. Hubungkan nilainya ke **state**, sehingga komponen yang perlu membaca atau mengubah bisa mengaksesnya langsung.

```mermaid
flowchart TD
    P["CartContext.Provider (value)"] --> Header --> CartModal --> Cart
    P --> Shop --> Product
    Cart -.baca/ubah.-> P
    Product -.ubah.-> P
```

## Ringkasan

- Context menyalurkan nilai (termasuk fungsi) tanpa melewati props.
