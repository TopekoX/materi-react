# useEffect dengan Redux

> **Sesuai video:** Section 21 · lecture 334 (Using useEffect with Redux). Lecture 335 (*A Problem with useEffect()*) berupa artikel tanpa transkrip; masalah pengiriman awal yang muncul di lecture berikutnya dibahas di sub-bab Status HTTP dan Feedback.

## Pengantar

Solusi yang lebih baik ternyata jelas setelah dilihat: **ubah urutannya**. Biarkan komponen men-dispatch `addItemToCart` seperti semula dan reducer melakukan semua pekerjaan berat. **Setelah** Redux memperbarui store, baru state baru itu dikirim ke server.

## Kirim keranjang setiap berubah

Kode `ProductItem` dikembalikan ke dispatch sederhana (tanpa `useSelector` dan transformasi). Pengiriman dilakukan di komponen akar, `App`:

```jsx
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

function App() {
  const showCart = useSelector((state) => state.ui.cartIsVisible);
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    fetch('<URL-backend>/cart.json', {
      method: 'PUT',
      body: JSON.stringify(cart),
    });
  }, [cart]);

  return (
    <Layout>
      {showCart && <Cart />}
      <Products />
    </Layout>
  );
}
```

Penjelasan:

- `useSelector` mengambil seluruh `cart`. Hook ini berlangganan ke Redux, sehingga komponen dieksekusi ulang setiap `cart` berubah.
- `useEffect` dengan dependensi `[cart]` berjalan ulang setiap keranjang berubah, dan di dalamnya dikirim request dengan `fetch`.
- URL berakhiran **`cart.json`**: `.json` khusus Firebase; ia membuat node `cart` di database. (Di demo buku ini URL itu menuju server tiruan.)
- **`PUT` dipilih, bukan `POST`.** Keduanya menyimpan data di Firebase, tetapi `POST` menambahkan ke dalam daftar, sedangkan **`PUT` menimpa** data yang ada, dan itu yang diinginkan: keranjang lama diganti keranjang baru.
- `body: JSON.stringify(cart)` mengirim keranjang yang diambil dari Redux dalam bentuk JSON.
- Tidak ada pengaturan yang rumit di komponen: transformasi tetap di reducer (**fat reducer**), komponen tetap ramping, dan side effect berjalan **sesudah** state diperbarui.

Dengan Network tab dibuka, setiap kali keranjang diperbarui request terkirim, dan di Firebase tampak keranjang yang benar; menambah item lain mengirim lagi dan memperbaruinya.

> Demo: `/?demo=bab14b&step=s03` (tahap resmi *using useEffect with Redux*). Server tiruan perlu berjalan (`npm run server:bab14`); setiap `PUT` tercatat di terminal server.

Perilaku ini bermasalah di beberapa hal (misalnya request juga terkirim saat aplikasi pertama kali dimuat, dan tidak ada umpan balik jika gagal). Keduanya ditangani di sub-bab berikutnya.

## Ringkasan

- Biarkan Redux memperbarui state dulu, lalu kirim state itu ke server dalam `useEffect` yang bergantung pada state tersebut.
- `PUT` menimpa data di Firebase (cocok untuk "simpan snapshot keranjang"); `POST` menambahkan ke daftar.
- Hasilnya: reducer gemuk, komponen ramping, side effect berada di komponen.
