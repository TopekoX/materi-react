# Link & NavLink

Tautan biasa (`<a>`) memuat ulang halaman. Router menyediakan `Link` dan `NavLink` yang berpindah halaman dengan mulus.


```jsx
import { Link, NavLink } from 'react-router-dom';

<Link to="/products">Produk</Link>

<NavLink
  to="/products"
  className={({ isActive }) => (isActive ? 'active' : undefined)}
>
  Produk
</NavLink>
```

**Penjelasan:** `Link` menggantikan `<a>` (tanpa reload). `NavLink` memberi tahu apakah link aktif.
