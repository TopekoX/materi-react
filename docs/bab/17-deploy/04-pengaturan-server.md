# Pengaturan Server

Aplikasi SPA butuh pengaturan server khusus agar alamat halaman tetap berfungsi saat di-refresh.


Karena SPA hanya punya satu `index.html`, server harus mengarahkan **semua URL** ke `index.html` (mis. aturan *rewrite* `/* → /index.html`) agar route klien berfungsi saat halaman di-refresh.

Jika aplikasi di sub-path, atur `base` di `vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/belajar-react/',
});
```
