# Optimasi dengan MillionJS

> **Sesuai video:** Section 13 · lecture 218 (Optimizing React with MillionJS).

## Pengantar

**Million.js** adalah paket pihak ketiga yang mengganti mekanisme virtual DOM React dengan mekanisme yang lebih cepat dalam mencari perubahan DOM. Saat video direkam, situsnya mengklaim peningkatan hingga 70%. Angka itu klaim pembuatnya, bukan hasil ukur kita.

## Memasang

```bash
npm install million
```

Untuk proyek Vite, ubah `vite.config.js` (dokumentasi Million.js punya panduan untuk alat lain):

```js
import million from 'million/compiler';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [million.vite({ auto: true }), react()],
});
```

`auto: true` adalah mode otomatis, dan plugin `million` diletakkan sebelum `react()`. Setelah itu, jalankan ulang dev server.

## Error pada komponen ikon

Di video muncul error setelah dipasang. Solusinya mengecualikan komponen ikon dengan komentar tepat di atasnya:

```jsx
// million-ignore
export default function MinusIcon(props) {
  log('<MinusIcon /> rendered', 3);
  // ...
}
```

Tampilan dan perilaku aplikasi tetap sama. Di demo sekecil ini perbedaan kecepatannya sulit diukur; manfaatnya lebih mungkin terasa pada aplikasi yang sering memperbarui banyak data.

!!! note "Batasan"
    MillionJS **tidak dipasang** di proyek `source/`, jadi bagian ini tidak punya output atau tangkapan layar. Cek dokumentasi resminya untuk versi React yang kamu pakai, karena video memakai versi saat direkam.

## Ringkasan

- MillionJS mengoptimalkan pembaruan DOM lewat plugin build.
- Bersifat opsional; komponen yang bermasalah bisa dikecualikan.
