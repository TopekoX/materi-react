# Memigrasikan Seluruh Aplikasi ke Context API

> **Sesuai video:** Section 10 · lecture 174 "Migrating the Entire Demo Project to use the Context API"

## Pengantar

Sekarang semua props keranjang dibersihkan.

## `Header` dan `CartModal`

`Header` tidak menerima props lagi; ia hanya butuh jumlah item:

```jsx
export default function Header() {
  const modal = useRef();
  const { items } = useContext(CartContext);

  const cartQuantity = items.length;
```

`CartModal` ternyata tidak membutuhkan data keranjang sama sekali: ia hanya membungkus `Cart`. Jadi semua props keranjangnya dihapus:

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

(`ref`, `useImperativeHandle`, dan `createPortal` adalah teknik dari bab sebelumnya.)

## `Cart`

`updateItemQuantity` ditambahkan ke nilai context (dan ke nilai awal `createContext`), lalu `Cart` mengambilnya sendiri:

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

`App` kini tidak meneruskan apa pun yang berhubungan dengan keranjang. Manfaat context: dipakai **tepat di tempat yang membutuhkan**.

**Output** (`/?demo=bab08`): perilakunya sama.

![Keranjang dengan context](../../assets/img/bab08-keranjang.png)

!!! note
    Angka pada tombol adalah `items.length`, yaitu jumlah **jenis** produk, bukan total unit: dua Batik Jacket dan satu Rattan Bag tampil `Cart (2)`.

## Ringkasan

- Setiap komponen mengambil sendiri yang ia butuhkan dari context.
