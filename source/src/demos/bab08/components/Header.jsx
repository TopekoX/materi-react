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
