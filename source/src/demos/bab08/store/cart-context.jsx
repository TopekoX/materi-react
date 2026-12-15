import { createContext, useReducer } from 'react';
import { PRODUCTS } from '../products.js';

// 1. Context: "papan pengumuman" yang bisa dibaca komponen mana pun
export const CartContext = createContext({
  items: [],
  addItemToCart: () => {},
  updateItemQuantity: () => {},
});

// 2. Reducer: satu fungsi murni yang menentukan state baru dari state lama + aksi
function shoppingCartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload);

    if (index >= 0) {
      updatedItems[index] = { ...updatedItems[index], quantity: updatedItems[index].quantity + 1 };
    } else {
      const product = PRODUCTS.find((p) => p.id === action.payload);
      updatedItems.push({ id: action.payload, name: product.title, price: product.price, quantity: 1 });
    }
    return { ...state, items: updatedItems };
  }

  if (action.type === 'UPDATE_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload.productId);
    const updatedItem = { ...updatedItems[index], quantity: updatedItems[index].quantity + action.payload.amount };
    if (updatedItem.quantity <= 0) updatedItems.splice(index, 1);
    else updatedItems[index] = updatedItem;
    return { ...state, items: updatedItems };
  }

  return state;
}

// 3. Provider: membungkus aplikasi, menyimpan state, dan menyediakan nilainya
export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(shoppingCartReducer, { items: [] });

  function handleAddItemToCart(id) {
    shoppingCartDispatch({ type: 'ADD_ITEM', payload: id });
  }
  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({ type: 'UPDATE_ITEM', payload: { productId, amount } });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return <CartContext value={ctxValue}>{children}</CartContext>;
}
