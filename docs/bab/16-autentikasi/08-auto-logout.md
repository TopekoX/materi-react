# Auto Logout

Token punya masa berlaku. Pengguna dikeluarkan otomatis saat token kedaluwarsa agar aman.


```jsx
useEffect(() => {
  if (!token) return;
  if (token === 'EXPIRED') { submit(null, { action: '/logout', method: 'post' }); return; }
  const timer = setTimeout(() => {
    submit(null, { action: '/logout', method: 'post' });
  }, getTokenDuration());
  return () => clearTimeout(timer);
}, [token, submit]);
```
