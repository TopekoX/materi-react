# Ringkasan Section

> **Sesuai video:** Section 22 · lecture 383 (Module Summary).

## Pengantar

Di akhir section, instruktur merapikan halaman Home dan menutup dengan ringkasan seluruh isinya.

## Perapian Home

`HomePage` memakai komponen `PageContent` (dari `components/PageContent`) dengan judul *Welcome!* dan satu paragraf *Browse all our amazing events!*:

```jsx
function HomePage() {
  return (
    <PageContent title='Welcome!'>
      <p>Browse all our amazing events!</p>
    </PageContent>
  );
}
```

## Yang dipelajari

- Mengonfigurasi route sehingga **komponen berbeda dimuat untuk path berbeda**.
- Menangani error, dan membuat **layout** yang membungkus beberapa route.
- **Route bersarang**.
- Yang terpenting: **mengambil dan mengirim data** dengan **loader** dan **action**.
- Kasus lanjutan: **`useFetcher`** untuk memuat atau mengirim di belakang layar tanpa berpindah halaman, dan **`defer`** untuk menunda pengambilan data (berguna bila ada request lambat, atau banyak data dan sebagian ingin ditampilkan lebih dulu). Instruktur mengingatkan agar tidak selalu memakai `defer`, tetapi hanya ketika perlu menampilkan sesuatu sebelum semua data siap.
- Anjuran: jika perlu, ulangi bagian section ini (bahkan dengan kecepatan 2x), karena Anda hampir selalu membutuhkan routing pada aplikasi React yang lebih kompleks, dan fitur pengambilan/pengiriman data React Router dapat membuatnya jauh lebih mudah.

## Ringkasan

- Route + `Link`/`NavLink` + layout (`Outlet`) membentuk kerangka SPA multi-halaman.
- `loader`/`useLoaderData`/`defer` untuk membaca data; `action`/`Form`/`useActionData` untuk mengirim data.
- `useNavigation` (status transisi) dan `useFetcher` (tanpa transisi) mengatur umpan balik pada UI.
