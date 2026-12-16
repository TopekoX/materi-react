# Menghubungkan Context ke State

> **Sesuai video:** Section 10 · lecture 171 "Linking the Context to State"

## Pengantar

Nilai context masih statis. Sekarang kita sambungkan ke state.

## Langkah 1: state sebagai `value`

State `shoppingCart` sudah berbentuk `{ items: [...] }`, sama dengan nilai context, jadi cukup:

```jsx
    <CartContext.Provider value={shoppingCart}>
```

**Output** (`/?demo=bab08&step=state-value`): barang yang ditambahkan kini muncul di modal (`Batik Jacket ($79.99) ... Cart Total: $79.99`). Tetapi **mengubah** state masih lewat props.

## Langkah 2: bagikan juga fungsinya

Buat objek nilai tersendiri agar mudah dibaca, berisi data **dan** fungsi:

```jsx
const ctxValue = {
  items: shoppingCart.items,
  addItemToCart: handleAddItemToCart,
};
```

Lalu `value={ctxValue}`. Di `Product`, prop `onAddToCart` dihapus:

```jsx
import { useContext } from 'react';
import { CartContext } from '../store/shopping-cart-context.jsx';

export default function Product({ id, title, price, description }) {
  const { addItemToCart } = useContext(CartContext);
```

```jsx
        <button onClick={() => addItemToCart(id)}>Add to Cart</button>
```

Agar editor menyarankan `addItemToCart`, tambahkan fungsi kosong ke nilai awal di `createContext` (tidak pernah benar-benar dipakai):

```jsx
export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
});
```

## Ringkasan

- Context bisa membagikan state **dan** fungsi pengubahnya.
