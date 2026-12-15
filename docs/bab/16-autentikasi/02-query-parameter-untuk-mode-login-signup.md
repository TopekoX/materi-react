# Query Parameter untuk Mode Login/Signup

Halaman login dan daftar bisa memakai satu komponen dengan mode berbeda yang ditentukan oleh parameter pada alamat URL.


```jsx
import { Form, Link, useSearchParams } from 'react-router-dom';

const [searchParams] = useSearchParams();
const isLogin = searchParams.get('mode') === 'login';

<Link to={`?mode=${isLogin ? 'signup' : 'login'}`}>
  {isLogin ? 'Buat akun' : 'Login'}
</Link>
```
