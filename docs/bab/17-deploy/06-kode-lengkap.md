# Kode Lengkap

> **Sesuai video:** Section 24 (hasil akhir lecture 407, folder resmi `23 Deployment/02-finished`).

## Pengantar

Kode resmi aplikasi blog dengan lazy loading (tahap `s02` di `source/src/demos/bab17/s02`), dengan dua perbedaan teknis: impor `react-router-dom` dialihkan lewat `rr.js` (hanya menambah `basename`), dan URL jsonplaceholder diganti `http://localhost:3002` (API tiruan buku). Berkas gaya, `MainNavigation`, `PostList`, `PostItem`, dan `Home` tidak ditulis ulang.

```bash
cd source
npm install
npm run server:bab17                      # API tiruan, port 3002
npm run dev -- --port 5173 --strictPort
# http://localhost:5173/bab17/s02/        (s01 = tanpa lazy loading)
```

## `App.jsx`

```jsx
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// import BlogPage, { loader as postsLoader } from './pages/Blog';
import HomePage from './pages/Home';
// import PostPage, { loader as postLoader } from './pages/Post';
import RootLayout from './pages/Root';

const BlogPage = lazy(() => import('./pages/Blog'));
const PostPage = lazy(() => import('./pages/Post'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'posts',
        children: [
          {
            index: true,
            element: (
              <Suspense fallback={<p>Loading...</p>}>
                <BlogPage />
              </Suspense>
            ),
            loader: () =>
              import('./pages/Blog').then((module) => module.loader()),
          },
          {
            path: ':id',
            element: (
              <Suspense fallback={<p>Loading...</p>}>
                <PostPage />
              </Suspense>
            ),
            loader: (meta) =>
              import('./pages/Post').then((module) => module.loader(meta)),
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
```

## `pages/Blog.jsx`

```jsx
import { useLoaderData } from 'react-router-dom';

import PostList from '../components/PostList';

function BlogPage() {
  const posts = useLoaderData();
  return <PostList posts={posts} />;
}

export default BlogPage;

export function loader() {
  return fetch('http://localhost:3002/posts');
}
```

## `pages/Post.jsx`

```jsx
import { useLoaderData } from 'react-router-dom';

import PostItem from '../components/PostItem';

function PostPage() {
  const post = useLoaderData();

  return <PostItem post={post} />;
}

export default PostPage;

export function loader({ params }) {
  const postId = params.id;
  return fetch('http://localhost:3002/posts/' + postId);
}
```

## `pages/Root.jsx`

```jsx
import { Outlet } from 'react-router-dom';
import MainNavigation from '../components/MainNavigation';

function RootLayout() {
  return (
    <>
      <MainNavigation />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default RootLayout;
```

## `firebase.json` (dari kode resmi)

```json
{
  "hosting": {
    "public": "build",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [{ "source": "**", "destination": "/index.html" }]
  }
}
```

## Ringkasan

Alurnya: lazy loading (`lazy`, `Suspense`, `import()` pada loader) → `npm run build` → unggah isi folder hasil build ke static host → pastikan semua path dialihkan ke `index.html`.
