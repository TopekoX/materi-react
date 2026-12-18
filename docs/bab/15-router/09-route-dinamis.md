# Route Dinamis

> **Sesuai video:** Section 22 · lecture 353 (Defining & Using Dynamic Routes) dan 354 (Adding Links for Dynamic Routes).

## Pengantar

Salah satu fitur terpenting React Router: **path dinamis**. Pada toko online, ada daftar produk, dan klik produk membuka halaman detail. Halaman detailnya **komponen yang sama**, tetapi isinya berbeda per produk, sehingga path-nya sebaiknya berbentuk `products/p1`, `products/p2`, dan seterusnya.

## Masalahnya dengan path tetap

Menulis satu route per produk (`/products/product-1`, `/products/product-2`, ...) tidak realistis: jumlah produk tidak diketahui dan bertambah secara dinamis, dan kita tidak mau mengubah kode setiap ada produk baru.

## Segmen dinamis

Tambahkan **titik dua** diikuti pengenal pilihan Anda pada path:

```jsx
{ path: '/products/:productId', element: <ProductDetailPage /> },
```

Titik dua menandakan bahwa segmen itu dinamis: komponen yang sama dimuat untuk `/products/p1`, `/products/product-2`, atau `/products/abc`. Setelah segmen dinamis boleh ada segmen tetap lagi bila perlu.

Halaman `pages/ProductDetail.js` awalnya hanya menampilkan judul "Product Details".

## Membaca nilai: `useParams`

```jsx
import { useParams } from 'react-router-dom';

function ProductDetailPage() {
  const params = useParams();

  return (
    <>
      <h1>Product Details!</h1>
      <p>{params.productId}</p>
    </>
  );
}
```

`useParams()` mengembalikan objek biasa dengan **satu properti untuk setiap segmen dinamis**; nama propertinya sama dengan pengenal setelah titik dua pada definisi route (`productId`). Bila Anda memakai pengenal lain (misalnya `id`), gunakan `params.id`. Di aplikasi nyata, nilai ini dipakai untuk mengambil data produk dari backend.

## Tautan ke route dinamis

Di `Products.js`, daftar produk dibuat dari array. Instruktur memakai `Link` (bukan `NavLink`) karena kita meninggalkan halaman ini dan tidak perlu menyorot link:

```jsx
const PRODUCTS = [
  { id: 'p1', title: 'Product 1' },
  { id: 'p2', title: 'Product 2' },
  { id: 'p3', title: 'Product 3' },
];

<ul>
  {PRODUCTS.map((prod) => (
    <li key={prod.id}>
      <Link to={`/products/${prod.id}`}>{prod.title}</Link>
    </li>
  ))}
</ul>
```

Daftar dibuat dengan `map` (sama seperti di bagian awal kursus), dengan `key` pada tiap item. Nilai `to` disusun dengan *template literal* agar bagian `prod.id` disisipkan. Array di sini hanya data contoh; di dunia nyata bisa berasal dari backend.

### Output nyata

`/products` menampilkan daftar produk:

![Daftar produk](../../assets/img/bab15-products-list.png)

Mengklik Product 2 memuat halaman detail dengan id `p2` yang dibaca dari URL:

![Detail produk dengan useParams](../../assets/img/bab15-detail.png)

> Demo: `/bab15/s09/products` (tahap resmi *dynamic routes*).

## Ringkasan

- Segmen dinamis ditulis `:namaParam`; satu route melayani banyak URL.
- `useParams()` memberi objek dengan nilai tiap segmen dinamis.
- Buat tautan dinamis dengan template literal, mis. `` `/products/${prod.id}` ``.
