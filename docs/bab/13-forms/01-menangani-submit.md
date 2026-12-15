# Menangani Submit

Secara bawaan, mengirim form membuat browser memuat ulang halaman. Di aplikasi React kita mengambil alih proses ini agar tetap mulus.


```jsx
function Login() {
  function handleSubmit(event) {
    event.preventDefault();       // cegah reload halaman
    console.log('Terkirim');
  }
  return (
    <form onSubmit={handleSubmit}>
      <input type="email" name="email" />
      <button>Login</button>
    </form>
  );
}
```
