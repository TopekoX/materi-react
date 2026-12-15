# Lazy Loading (Code Splitting)

*Lazy loading* memuat kode sebuah halaman hanya ketika dibutuhkan sehingga halaman awal terbuka lebih cepat.


```jsx
import { lazy, Suspense } from 'react';

const BlogPage = lazy(() => import('./pages/Blog.jsx'));

{
  path: 'blog',
  element: (
    <Suspense fallback={<p>Memuat...</p>}>
      <BlogPage />
    </Suspense>
  ),
}
```

**Penjelasan:** `lazy` memuat kode halaman hanya saat dibutuhkan, sehingga bundel awal lebih kecil. `Suspense` menampilkan fallback selama memuat.
