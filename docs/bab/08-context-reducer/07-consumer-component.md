# Cara Lain Mengonsumsi Context: `Consumer`

> **Sesuai video:** Section 10 · lecture 172 "A Different Way Of Consuming Context"

## Pengantar

Cara standar adalah `useContext`. Ada cara lain yang mungkin kamu temui di kode lama: komponen **`Consumer`**.

## Fungsi sebagai `children`

```jsx
import { CartContext } from '../../store/shopping-cart-context.jsx';

export default function ConsumerCart({ onUpdateItemQuantity }) {
  return (
    <CartContext.Consumer>
      {(cartCtx) => {
        const totalPrice = cartCtx.items.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0
        );

        return (
          <div id="cart">
            {cartCtx.items.length === 0 && <p>No items in cart!</p>}
            {cartCtx.items.length > 0 && (
              <ul id="cart-items">
                {cartCtx.items.map((item) => (
                  <li key={item.id}>
                    <div>
                      <span>{item.name}</span>
                      <span> (${item.price.toFixed(2)})</span>
                    </div>
                    <div className="cart-item-actions">
                      <button onClick={() => onUpdateItemQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateItemQuantity(item.id, 1)}>+</button>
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
      }}
    </CartContext.Consumer>
  );
}
```

- Di antara tag `<CartContext.Consumer>` harus ada **fungsi** (di dalam `{ }`, karena ekspresi JavaScript), bukan JSX.
- React menjalankannya dengan nilai context sebagai parameter; fungsi itu mengembalikan JSX.
- Perhitungan `totalPrice` ikut dipindah ke dalam fungsi.

**Output** (`/?demo=bab08&step=consumer`): keranjang tetap bisa diubah (setelah `+`, `Cart Total: $159.98`).

Cara ini lebih panjang dan sulit dibaca, jadi instruktur kembali ke `useContext`.

## Ringkasan

- `Consumer` = fungsi sebagai anak; untuk kode baru pakai `useContext`.
