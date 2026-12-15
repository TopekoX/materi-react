# Kode Lengkap

Kode lengkap contoh keranjang belanja dengan Redux Toolkit dan thunk.


**`store/index.js`**

```js
import { configureStore, createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalQuantity: 0 },
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      state.totalQuantity++;
      if (!existing) state.items.push({ ...item, quantity: 1 });
      else existing.quantity++;
    },
    removeItem(state, action) {
      const existing = state.items.find((i) => i.id === action.payload);
      state.totalQuantity--;
      if (existing.quantity === 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        existing.quantity--;
      }
    },
  },
});

const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartIsVisible: false, notification: null },
  reducers: {
    toggle(state) { state.cartIsVisible = !state.cartIsVisible; },
    showNotification(state, action) { state.notification = action.payload; },
  },
});

export const cartActions = cartSlice.actions;
export const uiActions = uiSlice.actions;

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, ui: uiSlice.reducer },
});

export function sendCartData(cart) {
  return async (dispatch) => {
    dispatch(uiActions.showNotification({ status: 'pending', message: 'Mengirim...' }));
    try {
      const res = await fetch('https://<project>.firebaseio.com/cart.json', {
        method: 'PUT',
        body: JSON.stringify(cart),
      });
      if (!res.ok) throw new Error('Gagal mengirim data');
      dispatch(uiActions.showNotification({ status: 'success', message: 'Terkirim' }));
    } catch (err) {
      dispatch(uiActions.showNotification({ status: 'error', message: err.message }));
    }
  };
}
```

**`main.jsx`**

```jsx
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

**`App.jsx`**

```jsx
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendCartData } from './store';

let isInitial = true;

export default function App() {
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart);
  const notification = useSelector((s) => s.ui.notification);

  useEffect(() => {
    if (isInitial) { isInitial = false; return; }
    dispatch(sendCartData(cart));
  }, [cart, dispatch]);

  return (
    <>
      {notification && <p className={notification.status}>{notification.message}</p>}
      <p>Total item: {cart.totalQuantity}</p>
    </>
  );
}
```
