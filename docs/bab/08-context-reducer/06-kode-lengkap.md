# Kode Lengkap

## Pengantar

Halaman ini menyatukan semua kode Bab 8 menjadi aplikasi **Toko Mini**: daftar produk di kiri, keranjang di kanan, badge jumlah di header. Ketiganya berbagi data lewat satu context yang dikelola `useReducer`, tanpa satu pun prop drilling.

Semua berkas ada di `source/src/demos/bab08` (buka `/?demo=bab08`).

## Struktur berkas

```text
src/demos/bab08/
├── App.jsx
├── products.js
├── index.css
├── store/
│   └── cart-context.jsx
└── components/
    ├── Header.jsx
    ├── Product.jsx
    └── Cart.jsx
```

```mermaid
flowchart TD
    App --> CartContextProvider
    CartContextProvider --> Header
    CartContextProvider --> Product
    CartContextProvider --> Cart
    Header -. use(CartContext) .-> CTX[(CartContext)]
    Product -. use(CartContext) .-> CTX
    Cart -. use(CartContext) .-> CTX
```

## Output

![Toko Mini awal](../../assets/img/bab08-toko-awal.png)

![Toko Mini berisi barang](../../assets/img/bab08-toko-isi.png)

## products.js

```js
export const PRODUCTS = [
  { id: 'p1', title: 'Kopi Arabika', price: 45000, description: 'Biji kopi pilihan, 250 gram.' },
  { id: 'p2', title: 'Teh Melati', price: 25000, description: 'Teh harum dari kebun lokal.' },
  { id: 'p3', title: 'Gula Aren', price: 18000, description: 'Gula aren murni, 500 gram.' },
];
export const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
```

Data produk statis dan fungsi `rupiah` untuk memformat angka (`45000` menjadi `Rp 45.000`) dengan `toLocaleString('id-ID')`.

## store/cart-context.jsx

```jsx
import { createContext, useReducer } from 'react';
import { PRODUCTS } from '../products.js';

// 1. Context: "papan pengumuman" yang bisa dibaca komponen mana pun
export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
});

// 2. Reducer: satu fungsi murni yang menentukan state baru dari state lama + aksi
function shoppingCartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload);

    if (index >= 0) {
      updatedItems[index] = { ...updatedItems[index], quantity: updatedItems[index].quantity + 1 };
    } else {
      const product = PRODUCTS.find((p) => p.id === action.payload);
      updatedItems.push({ id: action.payload, name: product.title, price: product.price, quantity: 1 });
    }
    return { ...state, items: updatedItems };
  }

  if (action.type === 'UPDATE_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload.productId);
    const updatedItem = { ...updatedItems[index], quantity: updatedItems[index].quantity + action.payload.amount };
    if (updatedItem.quantity <= 0) updatedItems.splice(index, 1);
    else updatedItems[index] = updatedItem;
    return { ...state, items: updatedItems };
  }

  return state;
}

// 3. Provider: membungkus aplikasi, menyimpan state, dan menyediakan nilainya
export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(shoppingCartReducer, { items: [] });

  function handleAddItemToCart(id) {
    shoppingCartDispatch({ type: 'ADD_ITEM', payload: id });
  }
  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({ type: 'UPDATE_ITEM', payload: { productId, amount } });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return <CartContext value={ctxValue}>{children}</CartContext>;
}
```

**Ringkasan:** inti bab ini. Tiga bagian: `createContext` (papan), `shoppingCartReducer` (aturan), `CartContextProvider` (menyimpan state dan menyediakan nilai).

## App.jsx

```jsx
import CartContextProvider from './store/cart-context.jsx';
import Header from './components/Header.jsx';
import Cart from './components/Cart.jsx';
import Product from './components/Product.jsx';
import { PRODUCTS } from './products.js';
import './index.css';

export default function App() {
  return (
    <CartContextProvider>
      <Header />
      <main>
        <section id="shop">
          {PRODUCTS.map((p) => <Product key={p.id} {...p} />)}
        </section>
        <aside><h2>Keranjang</h2><Cart /></aside>
      </main>
    </CartContextProvider>
  );
}
```

**Ringkasan:** `App` hanya menyusun tata letak dan membungkus semuanya dengan Provider. Tidak ada state maupun props fungsi di sini.

## components/Header.jsx

```jsx
import { use } from 'react';
import { CartContext } from '../store/cart-context.jsx';

export default function Header() {
  const { items } = use(CartContext);
  const count = items.reduce((n, item) => n + item.quantity, 0);
  return (
    <header id="main-header">
      <h1>Toko Mini</h1>
      <span className="badge">Keranjang ({count})</span>
    </header>
  );
}
```

**Ringkasan:** membaca `items` dari context dan menjumlahkan `quantity` dengan `reduce`.

## components/Product.jsx

```jsx
import { use } from 'react';
import { CartContext } from '../store/cart-context.jsx';
import { rupiah } from '../products.js';

export default function Product({ id, title, price, description }) {
  const { addItemToCart } = use(CartContext);
  return (
    <article className="product">
      <div className="product-content">
        <h3>{title}</h3>
        <p className="product-price">{rupiah(price)}</p>
        <p>{description}</p>
      </div>
      <button onClick={() => addItemToCart(id)}>Tambah</button>
    </article>
  );
}
```

**Ringkasan:** mengambil `addItemToCart` dari context dan memanggilnya dengan `id` produk.

## components/Cart.jsx

```jsx
import { use } from 'react';
import { CartContext } from '../store/cart-context.jsx';
import { rupiah } from '../products.js';

export default function Cart() {
  const { items, updateItemQuantity } = use(CartContext);
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div id="cart">
      {items.length === 0 && <p>Belum ada barang di keranjang.</p>}
      {items.length > 0 && (
        <ul id="cart-items">
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.name} ({rupiah(item.price)})</span>
              <div className="cart-item-actions">
                <button onClick={() => updateItemQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItemQuantity(item.id, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p id="cart-total-price">Total: <strong>{rupiah(total)}</strong></p>
    </div>
  );
}
```

**Ringkasan:** menampilkan item, tombol `-` / `+`, dan total yang dihitung dari `items` (nilai turunan, bukan state tersendiri).

## index.css

```css
body { margin: 0; font-family: system-ui, sans-serif; background: #1d1a27; color: #e4e0ee; }
#main-header { display: flex; justify-content: space-between; align-items: center; padding: 10px 28px; background: #2a2639; }
#main-header h1 { margin: 0; font-size: 1.3rem; color: #f6c453; }
.badge { background: #f6c453; color: #2a2639; padding: .25rem .7rem; border-radius: 999px; font-weight: 700; font-size: .85rem; }
main { display: grid; grid-template-columns: 1fr 340px; gap: 24px; padding: 20px 28px; max-width: 980px; margin: 0 auto; }
#shop { display: grid; gap: 12px; }
.product { display: flex; justify-content: space-between; align-items: center; background: #2a2639; border-radius: 8px; padding: 10px 16px; }
.product h3 { margin: 0 0 2px; }
.product p { margin: 2px 0; font-size: .85rem; color: #b9b3c9; }
.product .product-price { color: #f6c453; font-weight: 700; }
button { padding: .4rem .9rem; border: 0; border-radius: 4px; background: #f6c453; color: #2a2639; font-weight: 700; cursor: pointer; }
aside { background: #2a2639; border-radius: 8px; padding: 6px 16px 14px; align-self: start; }
aside h2 { margin: 8px 0; font-size: 1.1rem; }
#cart-items { list-style: none; padding: 0; margin: 0; }
#cart-items li { display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #3b3552; font-size: .9rem; }
.cart-item-actions { display: flex; align-items: center; gap: 8px; }
.cart-item-actions button { padding: .1rem .55rem; }
#cart-total-price { text-align: right; margin: 10px 0 0; }
```

## Ringkasan bab

- **Prop drilling** = props yang diteruskan lewat perantara; menyulitkan bila dalam.
- **Context** = `createContext` + Provider (`value`) + `use(Context)`.
- **`useReducer`** = pusat aturan state lewat aksi dan reducer murni.
- Gabungan Context + useReducer memberi state global yang rapi untuk aplikasi kecil sampai menengah.
