# Memahami Pesan Error

Pesan error sering membuat pemula panik, padahal isinya petunjuk berharga: apa yang salah dan di mana. Sub-bab ini mengajarkan cara membacanya dengan tenang.


Saat terjadi error, React dan Vite menampilkan pesan di overlay browser dan di console. Contoh pesan yang umum:

Contoh nyata dari demo `bab06-error` (komponen `Header` memakai variabel `nama` yang tidak pernah dideklarasikan). Aplikasi menangkap error lewat *Error Boundary* lalu menampilkannya:

![Pesan error ReferenceError beserta stack trace](../../assets/img/bab06-error.png)

Isi pesannya (hasil nyata):

```text
ReferenceError: nama is not defined
    at Header (/src/demos/bab06-error/App.jsx:75:5)
    at Object.react_stack_bottom_frame (/node_modules/.vite/deps/react-dom_client.js?v=3d5d27b0:20257:20)
```

Component stack (urutan komponen tempat error terjadi):

```text
at Header (http://localhost:5173/src/demos/bab06-error/App.jsx:75:5)
at ErrorBoundary (http://localhost:5173/src/demos/bab06-error/App.jsx:19:1)
at App (<anonymous>)
```

**Cara membacanya:**

1. **Baris pertama = jenis dan penyebab.** `ReferenceError: nama is not defined` artinya kamu memakai variabel `nama` yang tidak pernah dideklarasikan (di demo, kodenya `<h1>Halo, {nama}</h1>`).
2. **Baris `at ...` pertama yang berasal dari filemu** menunjukkan lokasinya: komponen `Header`, file `App.jsx`, baris 75, kolom 5.
3. Baris dari `react-dom` atau `node_modules` (contoh: `react_stack_bottom_frame`) adalah jalur internal; abaikan, kecuali tidak ada baris dari kodemu.

Beberapa pesan yang sering ditemui:

| Pesan | Biasanya karena |
|---|---|
| `X is not defined` | Salah ketik nama variabel/lupa `import` |
| `Cannot read properties of undefined (reading 'x')` | Mengakses properti dari nilai yang belum ada (mis. data belum dimuat) |
| `Each child in a list should have a unique "key" prop` | `map` tanpa `key` yang unik |
| `Objects are not valid as a React child` | Merender objek langsung di JSX (`{user}` bukan `{user.nama}`) |
