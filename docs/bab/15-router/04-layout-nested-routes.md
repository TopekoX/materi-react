# Layout & Nested Routes

Sebagian besar halaman berbagi bagian yang sama (misalnya navigasi). *Layout* dan route bersarang menghindari penulisan ulang.


```jsx
import { Outlet } from 'react-router-dom';

function RootLayout() {
  return (
    <>
      <MainNavigation />
      <main><Outlet /></main>
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/:productId', element: <ProductDetailPage /> },
    ],
  },
]);
```

```mermaid
flowchart TD
    R["/ RootLayout"] --> I["index: HomePage"]
    R --> P["products: ProductsPage"]
    R --> D["products/:productId: ProductDetail"]
    R --> E["errorElement: ErrorPage"]
```

**Penjelasan:** `<Outlet />` menandai tempat anak route dirender. `errorElement` tampil saat ada error/route tak ditemukan. Path anak tanpa `/` di awal bersifat relatif.
