# POST / PUT

Selain mengambil data, aplikasi juga mengirim atau mengubah data di server. Sub-bab ini mengajarkan permintaan POST dan PUT.


```js
export async function updateUserPlaces(places) {
  const res = await fetch('http://localhost:3000/user-places', {
    method: 'PUT',
    body: JSON.stringify({ places }),
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  if (!res.ok) throw new Error('Gagal menyimpan');
  return data.message;
}
```
