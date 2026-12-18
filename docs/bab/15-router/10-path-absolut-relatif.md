# Path Absolut dan Relatif

> **Sesuai video:** Section 22 · lecture 355 (Understanding Relative & Absolute Paths).

## Pengantar

Topik ini terdengar membosankan, tetapi penting dipahami: perbedaan **path absolut** (diawali `/`) dan **path relatif** (tanpa `/` di awal), baik pada definisi route maupun pada tautan.

## Pada definisi route

Semua path yang kita tulis sejauh ini absolut, karena diawali `/`: dilihat dari setelah nama domain. Instruktur menunjukkan masalahnya dengan mengganti path pembungkus menjadi `/root`: halaman `/products` dan `/root/products` sama-sama kosong, dan konsol memuat error bahwa route absolut `/products` bersarang di bawah `/root`. Route induk diminta menangani path berawalan `/root`, tetapi anak-anaknya tidak berawalan itu: ada **route yang bertabrakan**.

Menghapus garis miring di awal anak-anaknya membuat path-nya **relatif**:

```jsx
{
  path: '/root',
  element: <RootLayout />,
  errorElement: <ErrorPage />,
  children: [
    { path: '', element: <HomePage /> },
    { path: 'products', element: <ProductsPage /> },
    { path: 'products/:productId', element: <ProductDetailPage /> },
  ],
},
```

Path anak yang relatif **ditambahkan setelah path route induk**: `/root` menampilkan Home, `/root/products` menampilkan Products. Namun `/products` saja kini tidak cocok, dan halaman error pun tidak tampil karena `errorElement` melekat pada route `/root`.

Instruktur mengembalikan path induk menjadi `/` (yang memang diinginkan), tetapi tetap memakai path relatif untuk anak-anaknya.

## Pada tautan

Aturan yang sama berlaku untuk `Link`: `to="/products"` selalu menuju `/products`, langsung setelah domain. Dengan path induk sementara `/root`, tautan seperti itu akan rusak. Mengubahnya menjadi `to="products"` (tanpa `/`) membuatnya **relatif**: ditambahkan setelah path route yang sedang aktif. Di `Products.js`, tautan juga bisa disingkat menjadi `to={prod.id}` (cukup id produk, tanpa template literal panjang).

## Prop `relative` pada Link

Untuk path relatif, prop `relative` mengatur relatifnya terhadap apa. Bisa `route` (bawaan) atau `path`:

- **`route`**: relatif terhadap **definisi route**.
- **`path`**: relatif terhadap **path aktif di URL**.

Contoh: di halaman detail produk ditambah tautan "Back" dengan `to=".."` (arti `..` sama seperti di terminal: naik satu tingkat):

```jsx
<p><Link to='..'>Back</Link></p>
```

Halaman detail adalah **saudara** (sibling) dari route `products`, keduanya anak dari route akar. Pada default `route`, naik satu tingkat berarti ke route **induk** (akar), sehingga menekan Back membawa ke Home, dan dua segmen (`/products/p1`) hilang dari URL. Dengan `relative='path'`, hanya **satu segmen** dibuang dari path aktif, sehingga Back kembali ke `/products`:

```jsx
<Link to='..' relative='path'>Back</Link>
```

Prop `relative` tidak berpengaruh pada path absolut.

### Output nyata

Di `/products/p1`, tautan *Back* dengan `relative='path'` membawa kembali ke `/products` (bukan ke Home):

![Back dengan relative path](../../assets/img/bab15-back-relative.png)

> Demo: `/bab15/s10/products/p1` (tahap resmi *absolute relative paths*). Seperti di video, demo memakai tautan relatif `to="products"` dan `to={prod.id}`.

## Ringkasan

- Path diawali `/` = absolut (dari domain); tanpa `/` = relatif (ditambahkan ke path induk/aktif).
- Anak route sebaiknya relatif terhadap induknya.
- `<Link to=".." relative="path">` membuang satu segmen path; default `route` naik ke route induk.
