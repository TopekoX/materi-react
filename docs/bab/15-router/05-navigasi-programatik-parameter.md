# Navigasi Programatik & Parameter

Berpindah halaman lewat kode (misalnya setelah menyimpan) dan membaca bagian dinamis dari alamat (misalnya id produk).


```jsx
import { useNavigate, useParams } from 'react-router-dom';

const navigate = useNavigate();
navigate('/products');

const { productId } = useParams();
```
