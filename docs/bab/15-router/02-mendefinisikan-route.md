# Mendefinisikan Route

Langkah pertama: memberi tahu router alamat mana yang menampilkan komponen mana.


```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/products', element: <ProductsPage /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```

**Penjelasan:** `createBrowserRouter` menerima daftar route (path → element); `RouterProvider` mengaktifkannya.
