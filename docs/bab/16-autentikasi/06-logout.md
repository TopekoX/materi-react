# Logout

Logout berarti menghapus token yang tersimpan dan mengarahkan pengguna ke halaman awal.


```jsx
export function action() {
  localStorage.removeItem('token');
  localStorage.removeItem('expiration');
  return redirect('/');
}
// <Form action="/logout" method="post"><button>Logout</button></Form>
```
