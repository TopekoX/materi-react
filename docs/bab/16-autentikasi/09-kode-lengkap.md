# Kode Lengkap

Kode lengkap utilitas autentikasi dan komponen terkait.


**`util/auth.js`**

```js
import { redirect } from 'react-router-dom';

export function getTokenDuration() {
  const exp = new Date(localStorage.getItem('expiration'));
  return exp.getTime() - Date.now();
}

export function getAuthToken() {
  const token = localStorage.getItem('token');
  if (!token) return null;
  if (getTokenDuration() < 0) return 'EXPIRED';
  return token;
}

export function tokenLoader() { return getAuthToken(); }

export function checkAuthLoader() {
  return getAuthToken() ? null : redirect('/auth');
}
```

**`pages/Logout.jsx`**

```jsx
import { redirect } from 'react-router-dom';

export function action() {
  localStorage.removeItem('token');
  localStorage.removeItem('expiration');
  return redirect('/');
}
```

**`RootLayout.jsx`**

```jsx
import { useEffect } from 'react';
import { Outlet, useLoaderData, useSubmit } from 'react-router-dom';
import { getTokenDuration } from '../util/auth.js';

export default function RootLayout() {
  const token = useLoaderData();
  const submit = useSubmit();

  useEffect(() => {
    if (!token) return;
    if (token === 'EXPIRED') {
      submit(null, { action: '/logout', method: 'post' });
      return;
    }
    const t = setTimeout(
      () => submit(null, { action: '/logout', method: 'post' }),
      getTokenDuration()
    );
    return () => clearTimeout(t);
  }, [token, submit]);

  return <Outlet />;
}
```
