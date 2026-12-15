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
