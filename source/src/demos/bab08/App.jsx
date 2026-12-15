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
