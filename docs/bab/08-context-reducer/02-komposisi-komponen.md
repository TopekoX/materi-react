# Komposisi Komponen sebagai Solusi

> **Sesuai video:** Section 10 · lecture 167 "Prop Drilling: Component Composition as a Solution"

## Pengantar

Salah satu solusi prop drilling adalah **komposisi komponen**. Ia bisa menjadi bagian dari solusi, tetapi biasanya tidak cukup sendirian.

## Memindahkan daftar produk ke `App`

`Shop` diubah menjadi **pembungkus** yang menerima `children`:

```jsx
export default function Shop({ children }) {
  return (
    <section id="shop">
      <h2>Elegant Clothing For Everyone</h2>
      <ul id="products">{children}</ul>
    </section>
  );
}
```

Daftar produk dipindah ke `App`, di antara tag pembuka dan penutup `<Shop>`, sehingga fungsinya bisa langsung diberikan ke `Product`:

```jsx
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} onAddToCart={handleAddItemToCart} />
          </li>
        ))}
      </Shop>
```

`Shop` tidak lagi menerima dan meneruskan `onAddItemToCart`. Satu lapisan drilling hilang.

**Output** (`/?demo=bab08&step=composition`): menambah barang tetap berjalan (tombol menjadi `Cart (1)`), tampilannya sama.

## Batasannya

Jika dipakai di semua lapisan, semua komponen berakhir di `App` dan komponen lain hanya jadi pembungkus, sehingga `App` membengkak. Karena itu kita lihat solusi lain.

## Ringkasan

- `children` memungkinkan elemen disusun di induk dan mengurangi satu tingkat props.
