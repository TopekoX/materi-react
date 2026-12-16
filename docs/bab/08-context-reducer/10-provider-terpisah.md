# Memindahkan Context & State ke Komponen Provider

> **Sesuai video:** Section 10 · lecture 175 "Outsourcing Context & State Into a Separate Provider Component"

## Pengantar

`App` masih penuh logika state. Di aplikasi besar dengan banyak context, itu akan membengkak. Pola umum: pindahkan semuanya ke komponen **provider** di file context.

## `CartContextProvider`

State, fungsi pengubah, dan `ctxValue` dipindah ke komponen ini. Ia menerima `children` dan membungkusnya dengan `CartContext.Provider`:

```jsx
export default function CartContextProvider({ children }) {
  const [shoppingCart, setShoppingCart] = useState({ items: [] });
  // handleAddItemToCart, handleUpdateCartItemQuantity ...

  const ctxValue = {
    items: shoppingCart.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return (
    <CartContext.Provider value={ctxValue}>{children}</CartContext.Provider>
  );
}
```

(Ringkasan bentuknya; di akhir section state ini diganti `useReducer`.) `DUMMY_PRODUCTS` diimpor di file ini.

## `App` menjadi ramping

```jsx
import Header from './components/Header.jsx';
import Shop from './components/Shop.jsx';
import Product from './components/Product.jsx';
import CartContextProvider from './store/shopping-cart-context.jsx';
import { DUMMY_PRODUCTS } from './dummy-products.js';

export default function FinalApp() {
  return (
    <CartContextProvider>
      <Header />
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </Shop>
    </CartContextProvider>
  );
}
```

Banyak data independen cukup dibuat dalam beberapa file context seperti ini.

!!! note "Latihan"
    *Coding Exercise 26: Creating & Using Context* tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- Komponen provider menyimpan state dan menyediakan nilai context; `App` cukup membungkus.
