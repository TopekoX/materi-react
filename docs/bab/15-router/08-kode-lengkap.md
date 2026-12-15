# Kode Lengkap

Kode lengkap aplikasi multi-halaman dengan router, loader, dan action.


**`App.jsx`**

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from './pages/RootLayout.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import EventsPage, { loader as eventsLoader } from './pages/Events.jsx';
import NewEventPage, { action as newEventAction } from './pages/NewEvent.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <h1>Beranda</h1> },
      { path: 'events', element: <EventsPage />, loader: eventsLoader },
      { path: 'events/new', element: <NewEventPage />, action: newEventAction },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
```

**`pages/RootLayout.jsx`**

```jsx
import { NavLink, Outlet, useNavigation } from 'react-router-dom';

export default function RootLayout() {
  const navigation = useNavigation();
  return (
    <>
      <nav>
        <NavLink to="/" end>Beranda</NavLink>{' '}
        <NavLink to="/events">Events</NavLink>{' '}
        <NavLink to="/events/new">Baru</NavLink>
      </nav>
      <main>
        {navigation.state === 'loading' && <p>Memuat...</p>}
        <Outlet />
      </main>
    </>
  );
}
```

**`pages/ErrorPage.jsx`**

```jsx
import { useRouteError } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();
  const title = error.status === 404 ? 'Tidak ditemukan' : 'Terjadi kesalahan';
  return <h1>{title}</h1>;
}
```

**`pages/Events.jsx`**

```jsx
import { useLoaderData } from 'react-router-dom';

export default function EventsPage() {
  const events = useLoaderData();
  return <ul>{events.map((e) => <li key={e.id}>{e.title}</li>)}</ul>;
}

export async function loader() {
  const res = await fetch('http://localhost:8080/events');
  if (!res.ok) throw new Response('Gagal memuat events', { status: 500 });
  return (await res.json()).events;
}
```

**`pages/NewEvent.jsx`**

```jsx
import { Form, redirect, useNavigation } from 'react-router-dom';

export default function NewEventPage() {
  const isSubmitting = useNavigation().state === 'submitting';
  return (
    <Form method="post">
      <input name="title" required />
      <button disabled={isSubmitting}>{isSubmitting ? 'Menyimpan...' : 'Simpan'}</button>
    </Form>
  );
}

export async function action({ request }) {
  const fd = await request.formData();
  const res = await fetch('http://localhost:8080/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: fd.get('title') }),
  });
  if (!res.ok) throw new Response('Gagal menyimpan', { status: 500 });
  return redirect('/events');
}
```
