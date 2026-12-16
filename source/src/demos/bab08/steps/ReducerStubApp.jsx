import { useReducer } from 'react';
import Header from '../components/Header.jsx';
import Shop from '../components/Shop.jsx';
import Product from '../components/Product.jsx';
import { CartContext } from '../store/shopping-cart-context.jsx';
import { DUMMY_PRODUCTS } from '../dummy-products.js';

function shoppingCartReducer(state, action) {
  return state; // belum ada logika
}

export default function ReducerStubApp() {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    { items: [] }
  );

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: (id) => shoppingCartDispatch({ type: 'ADD_ITEM', payload: id }),
    updateItemQuantity: () => {},
  };

  return (
    <CartContext.Provider value={ctxValue}>
      <Header />
      <Shop>
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </Shop>
    </CartContext.Provider>
  );
}
