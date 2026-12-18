# Index Route

> **Sesuai video:** Section 22 · lecture 356 (Working with Index Routes).

## Pengantar

Perhatikan route Home: ia tidak punya `path`, karena harus dimuat untuk path yang sama dengan route induknya. Kita memerlukan dua route karena ingin ada layout pembungkus, tetapi satu anak harus tampil untuk path induk. Pola ini umum, sehingga ada properti khusus.

## `index: true`

Alih-alih `path: ''`:

```jsx
children: [
  { index: true, element: <HomePage /> },
  { path: 'products', element: <ProductsPage /> },
  { path: 'products/:productId', element: <ProductDetailPage /> },
],
```

Properti **`index: true`** menjadikannya **index route**: route bawaan yang ditampilkan ketika path route induk aktif. Ia tidak dimuat untuk `products` atau `products/:productId`, hanya ketika berada di path induk saja (`/` di sini). Hasilnya sama persis seperti sebelumnya, hanya cara lain yang lebih eksplisit. Anda tidak wajib memakai index route; tergantung kebutuhan aplikasi.

> Demo: `/bab15/s11/` (tahap resmi *index routes*).

## Ringkasan

- `index: true` menandai route bawaan untuk path induk.
- Menggantikan `path: ''` pada anak route.
