# Kode Lengkap

Kode lengkap contoh route dengan lazy loading.


```jsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Suspense fallback={<p>Memuat...</p>}><Home /></Suspense>,
  },
  {
    path: '/blog',
    element: <Suspense fallback={<p>Memuat...</p>}><Blog /></Suspense>,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```
