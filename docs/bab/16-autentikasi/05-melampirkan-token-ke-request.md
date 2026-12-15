# Melampirkan Token ke Request

Permintaan ke bagian yang dilindungi harus menyertakan token agar server mau melayani.


```js
const token = getAuthToken();
await fetch(url, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
  body: JSON.stringify(data),
});
```
