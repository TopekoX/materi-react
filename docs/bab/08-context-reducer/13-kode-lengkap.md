# Kode Lengkap

> **Sesuai video:** Section 10 · kumpulan lecture 165–177

## Pengantar

Kode utuh versi akhir demo `source/src/demos/bab08`. Versi tiap tahap ada di `steps/`. `index.html` harus memuat `<div id="modal"></div>`.

**`App.jsx`**

```jsx
import FinalApp from './FinalApp.jsx';
import DrillingApp from './steps/DrillingApp.jsx';
import CompositionApp from './steps/CompositionApp.jsx';
import NoValueApp from './steps/NoValueApp.jsx';
import EmptyValueApp from './steps/EmptyValueApp.jsx';
import StateValueApp from './steps/StateValueApp.jsx';
import ConsumerApp from './steps/ConsumerApp.jsx';
import ReducerStubApp from './steps/ReducerStubApp.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const steps = {
  'drilling': DrillingApp,
  'composition': CompositionApp,
  'no-value': NoValueApp,
  'empty-value': EmptyValueApp,
  'state-value': StateValueApp,
  'consumer': ConsumerApp,
  'reducer-stub': ReducerStubApp,
};
const step = new URLSearchParams(window.location.search).get('step');
const View = steps[step] ?? FinalApp;

export default function App() {
  return (
    <div id="wrap">
      <View />
    </div>
  );
}
```

**`FinalApp.jsx`**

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

**`store/shopping-cart-context.jsx`**

```jsx
import { createContext, useReducer } from 'react';
import { DUMMY_PRODUCTS } from '../dummy-products.js';

export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
});

function shoppingCartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
      const updatedItems = [...state.items];

      const existingCartItemIndex = updatedItems.findIndex(
        (cartItem) => cartItem.id === action.payload
      );
      const existingCartItem = updatedItems[existingCartItemIndex];

      if (existingCartItem) {
        updatedItems[existingCartItemIndex] = {
          ...existingCartItem,
          quantity: existingCartItem.quantity + 1,
        };
      } else {
        const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);
        updatedItems.push({
          id: action.payload,
          name: product.title,
          price: product.price,
          quantity: 1,
        });
      }

    return { ...state, items: updatedItems };
  }

  if (action.type === 'UPDATE_ITEM') {
      const updatedItems = [...state.items];
      const updatedItemIndex = updatedItems.findIndex(
        (item) => item.id === action.payload.productId
      );

      const updatedItem = {
        ...updatedItems[updatedItemIndex],
      };

      updatedItem.quantity += action.payload.amount;

      if (updatedItem.quantity <= 0) {
        updatedItems.splice(updatedItemIndex, 1);
      } else {
        updatedItems[updatedItemIndex] = updatedItem;
      }

    return { ...state, items: updatedItems };
  }

  return state;
}

export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    { items: [] }
  );

  function handleAddItemToCart(id) {
    shoppingCartDispatch({
      type: 'ADD_ITEM',
      payload: id,
    });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: 'UPDATE_ITEM',
      payload: {
        productId,
        amount,
      },
    });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return (
    <CartContext.Provider value={ctxValue}>{children}</CartContext.Provider>
  );
}
```

**`components/Header.jsx`**

```jsx
import { useContext, useRef } from 'react';
import { CartContext } from '../store/shopping-cart-context.jsx';
import CartModal from './CartModal.jsx';

export default function Header() {
  const modal = useRef();
  const { items } = useContext(CartContext);

  const cartQuantity = items.length;

  function handleOpenCartClick() {
    modal.current.open();
  }

  let modalActions = <button>Close</button>;

  if (cartQuantity > 0) {
    modalActions = (
      <>
        <button>Close</button>
        <button>Checkout</button>
      </>
    );
  }

  return (
    <>
      <CartModal ref={modal} title="Your Cart" actions={modalActions} />
      <header id="main-header">
        <h1>Toko Elegan</h1>
        <p>
          <button onClick={handleOpenCartClick}>Cart ({cartQuantity})</button>
        </p>
      </header>
    </>
  );
}
```

**`components/CartModal.jsx`**

```jsx
import { useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';
import Cart from './Cart.jsx';

export default function CartModal({ ref, title, actions }) {
  const dialog = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return createPortal(
    <dialog id="cart-dialog" ref={dialog}>
      <h2>{title}</h2>
      <Cart />
      <form method="dialog" id="modal-actions">
        {actions}
      </form>
    </dialog>,
    document.getElementById('modal')
  );
}
```

**`components/Cart.jsx`**

```jsx
import { useContext } from 'react';
import { CartContext } from '../store/shopping-cart-context.jsx';

export default function Cart() {
  const { items, updateItemQuantity } = useContext(CartContext);

  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div id="cart">
      {items.length === 0 && <p>No items in cart!</p>}
      {items.length > 0 && (
        <ul id="cart-items">
          {items.map((item) => (
            <li key={item.id}>
              <div>
                <span>{item.name}</span>
                <span> (${item.price.toFixed(2)})</span>
              </div>
              <div className="cart-item-actions">
                <button onClick={() => updateItemQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateItemQuantity(item.id, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p id="cart-total-price">
        Cart Total: <strong>${totalPrice.toFixed(2)}</strong>
      </p>
    </div>
  );
}
```

**`components/Shop.jsx`**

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

**`components/Product.jsx`**

```jsx
import { useContext } from 'react';
import { CartContext } from '../store/shopping-cart-context.jsx';

export default function Product({ id, title, price, description }) {
  const { addItemToCart } = useContext(CartContext);

  return (
    <article className="product">
      <div>
        <h3>{title}</h3>
        <p className="product-price">${price}</p>
        <p>{description}</p>
      </div>
      <p className="product-actions">
        <button onClick={() => addItemToCart(id)}>Add to Cart</button>
      </p>
    </article>
  );
}
```

**`dummy-products.js`**

```js
export const DUMMY_PRODUCTS = [
  { id: 'p1', title: 'Batik Jacket', price: 79.99, description: 'A warm jacket with a batik lining.' },
  { id: 'p2', title: 'Rattan Bag', price: 49.99, description: 'Handwoven bag for daily use.' },
  { id: 'p3', title: 'Linen Shirt', price: 39.99, description: 'Light shirt for hot days.' },
  { id: 'p4', title: 'Leather Sandals', price: 29.99, description: 'Simple and sturdy sandals.' },
];
```

**`index.css`**

```css
body { margin: 0; min-height: 100vh; font-family: system-ui, sans-serif; background: #282523; color: #f3ede6; }
#wrap { width: 560px; margin: 0 auto; padding: 12px 0 20px; }
#main-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
#main-header h1 { margin: 0; font-size: 1.3rem; color: #f0a84f; letter-spacing: .1em; text-transform: uppercase; }
button { padding: .4rem .9rem; border: 0; border-radius: 4px; background: #f0a84f; color: #2b2018; font-weight: 700; cursor: pointer; }
#shop h2 { text-align: center; margin: 8px 0 12px; font-size: 1.1rem; }
#products { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; list-style: none; padding: 0; margin: 0; }
.product { display: flex; flex-direction: column; justify-content: space-between; height: 100%; box-sizing: border-box; background: #3a3532; border-radius: 8px; padding: 10px 14px; }
.product h3 { margin: 0; font-size: 1rem; }
.product p { margin: 4px 0; font-size: .85rem; color: #c9bfb5; }
.product .product-price { color: #f0a84f; font-weight: 700; }
.product-actions { text-align: right; margin: 6px 0 0; }
#modal dialog { width: 340px; border: 0; border-radius: 8px; background: #e8dccd; color: #2b2018; padding: 1rem 1.5rem; }
#modal dialog::backdrop { background: rgba(0, 0, 0, .7); }
#cart h2, #modal h2 { margin: 0 0 8px; }
#cart-items { list-style: none; padding: 0; margin: 0; }
#cart-items li { display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px solid #c4b09a; font-size: .9rem; }
.cart-item-actions { display: flex; align-items: center; gap: 8px; }
.cart-item-actions button { padding: .1rem .55rem; }
#cart-total-price { text-align: right; }
#modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin: 0; }
```

`App.jsx` hanya memilih tahap demo; aplikasi akhirnya ada di `FinalApp.jsx`.

**Output akhir:**

![Toko selesai](../../assets/img/bab08-toko.png)

![Keranjang](../../assets/img/bab08-keranjang.png)

## Ringkasan

| Konsep | Kegunaan |
|---|---|
| Komposisi (`children`) | mengurangi lapisan props |
| Context | membagikan state dan fungsi tanpa drilling |
| Provider terpisah | menjaga `App` ramping |
| `useReducer` | logika pembaruan state di satu fungsi |
