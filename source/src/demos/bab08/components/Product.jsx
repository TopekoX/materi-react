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
