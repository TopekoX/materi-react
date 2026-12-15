# Utilitas Token

Fungsi pembantu untuk mengambil token dan memeriksa apakah masih berlaku.


```js
export function getTokenDuration() {
  const exp = new Date(localStorage.getItem('expiration'));
  return exp.getTime() - new Date().getTime();
}

export function getAuthToken() {
  const token = localStorage.getItem('token');
  if (!token) return null;
  if (getTokenDuration() < 0) return 'EXPIRED';
  return token;
}

export function tokenLoader() { return getAuthToken(); }
```
