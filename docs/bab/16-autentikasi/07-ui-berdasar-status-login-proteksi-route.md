# UI Berdasar Status Login & Proteksi Route

Tampilan menyesuaikan status login dan halaman tertentu hanya boleh dibuka oleh pengguna yang sudah login.


```jsx
// root route: id + loader agar token tersedia di semua anak
{ path: '/', id: 'root', loader: tokenLoader, element: <RootLayout />, ... }

const token = useRouteLoaderData('root');
{token && <Form action="/logout" method="post"><button>Logout</button></Form>}
```

```jsx
export function checkAuthLoader() {
  if (!getAuthToken()) return redirect('/auth');
  return null; // loader wajib mengembalikan nilai
}
// { path: 'new', element: <NewEvent />, loader: checkAuthLoader }
```

**Penjelasan:** loader proteksi mengalihkan pengguna yang belum login. Loader harus mengembalikan `null` (atau nilai lain) bila tidak redirect.
