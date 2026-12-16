# Memahami Prop Drilling & Gambaran Proyek

> **Sesuai video:** Section 10 · lecture 165 "Module Introduction" dan 166 "Understanding Prop Drilling & Project Overview"

## Pengantar

Section ini membahas pengelolaan state yang lebih lanjut. Di aplikasi yang makin kompleks, state sering harus diangkat ke komponen induk, lalu dikirim turun lewat props melewati banyak lapisan komponen. Kita akan lihat masalahnya, lalu dua solusi (komposisi komponen dan **Context API**), dan sebuah hook lain untuk state yang rumit (**`useReducer`**).

## Apa itu prop drilling

**Prop drilling** adalah meneruskan props melalui beberapa komponen, padahal sebagian besar komponen itu tidak membutuhkan datanya; mereka hanya meneruskannya. Akibatnya:

- komponen kurang reusable karena harus dipakai di tempat yang bisa memberinya data,
- banyak kode tambahan: terima, destructure, lalu teruskan lagi.

```mermaid
flowchart TD
    App["App (state cart)"] -->|cart, onUpdate| Header
    Header -->|cartItems, onUpdate| CartModal
    CartModal -->|items, onUpdate| Cart
    App -->|onAddItemToCart| Shop
    Shop -->|onAddToCart| Product
```

## Proyeknya

Toko online kecil: produk bisa ditambahkan ke keranjang, keranjang (dalam modal) bisa dilihat dan diubah jumlahnya, lalu *Checkout* hanya menutup keranjang. Proyek ini baru, jadi bisa diikuti walau melewati section sebelumnya.

![Tampilan toko](../../assets/img/bab08-toko.png)

State keranjang dan logika memperbaruinya ada di `App`:

```jsx
  const [shoppingCart, setShoppingCart] = useState({
    items: [],
  });

  function handleAddItemToCart(id) {
    setShoppingCart((prevShoppingCart) => {
      const updatedItems = [...prevShoppingCart.items];

      const existingCartItemIndex = updatedItems.findIndex(
        (cartItem) => cartItem.id === id
      );
      const existingCartItem = updatedItems[existingCartItemIndex];

      if (existingCartItem) {
        updatedItems[existingCartItemIndex] = {
          ...existingCartItem,
          quantity: existingCartItem.quantity + 1,
        };
      } else {
        const product = DUMMY_PRODUCTS.find((product) => product.id === id);
        updatedItems.push({
          id: id,
          name: product.title,
          price: product.price,
          quantity: 1,
        });
      }

      return { items: updatedItems };
    });
  }
```

`Shop` hanya meneruskan fungsinya ke `Product`:

```jsx
import Product from './Product.jsx';
import { DUMMY_PRODUCTS } from '../../dummy-products.js';

export default function Shop({ onAddItemToCart }) {
  return (
    <section id="shop">
      <h2>Elegant Clothing For Everyone</h2>
      <ul id="products">
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} onAddToCart={onAddItemToCart} />
          </li>
        ))}
      </ul>
    </section>
  );
}
```

**Output** (`/?demo=bab08&step=drilling`): setelah *Add to Cart* lalu membuka keranjang, hasil nyata `Batik Jacket ($79.99) ... Cart Total: $79.99`.

!!! note "Versi buku ini"
    Berkas proyek instruktur tidak saya miliki. Demo `source/src/demos/bab08` meniru struktur dan kode di video; nama produk, teks, dan gaya adalah buatan sendiri.

## Ringkasan

- Prop drilling = props diteruskan lewat komponen yang tidak memakainya.
