# Redux & Kode Asinkron (Thunk)

Reducer tidak boleh melakukan pekerjaan asinkron seperti HTTP. Solusinya *thunk*, fungsi yang menjalankan proses asinkron lalu mengirim action.


Reducer harus murni — **tidak boleh** ada HTTP request di dalamnya. Tempatkan di *action creator thunk*:

```js
export function sendCartData(cart) {
  return async (dispatch) => {
    dispatch(uiActions.showNotification({ status: 'pending', message: 'Mengirim...' }));
    try {
      const res = await fetch('https://<project>.firebaseio.com/cart.json', {
        method: 'PUT',
        body: JSON.stringify(cart),
      });
      if (!res.ok) throw new Error('Gagal mengirim');
      dispatch(uiActions.showNotification({ status: 'success', message: 'Berhasil' }));
    } catch (e) {
      dispatch(uiActions.showNotification({ status: 'error', message: e.message }));
    }
  };
}
```

```jsx
useEffect(() => {
  dispatch(sendCartData(cart));
}, [cart, dispatch]);
```

**Penjelasan:** thunk adalah fungsi yang mengembalikan fungsi; Redux Toolkit sudah mendukungnya. Di dalamnya kamu bebas melakukan async lalu `dispatch` beberapa action.

```mermaid
sequenceDiagram
    participant C as Komponen
    participant T as Thunk
    participant API
    participant S as Store
    C->>T: dispatch(sendCartData)
    T->>S: dispatch(pending)
    T->>API: fetch PUT
    API-->>T: response
    T->>S: dispatch(success / error)
    S-->>C: UI diperbarui
```
