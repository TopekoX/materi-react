# Menyediakan Store

Supaya komponen bisa memakai Redux, store perlu "dipasang" di atas seluruh aplikasi.


```jsx
import { Provider } from 'react-redux';
import { store } from './store';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```
