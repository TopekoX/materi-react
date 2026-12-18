# Mengambil Data

> **Sesuai video:** Section 21 · lecture 338 (Getting Started with Fetching Data) dan 339 (Finalizing the Fetching Logic).

## Pengantar

Sejauh ini data hanya dikirim; saat halaman dimuat ulang, keranjang tetap kosong. Sekarang kita ambil keranjang dari backend saat aplikasi dimuat. Instruktur memilih action creator thunk lagi, dan memindahkannya ke berkas tersendiri karena `cart-slice.js` makin besar.

## `cart-actions.js`

`sendCartData` dipotong dari `cart-slice.js` dan ditaruh di `store/cart-actions.js` (nama bebas), lengkap dengan impor `uiActions`. Impor di `App` disesuaikan. Di berkas ini ditambah thunk baru:

```js
export const fetchCartData = () => {
  return async (dispatch) => {
    const fetchData = async () => {
      const response = await fetch('<URL-backend>/cart.json');

      if (!response.ok) {
        throw new Error('Could not fetch cart data!');
      }

      const data = await response.json();

      return data;
    };

    try {
      const cartData = await fetchData();
      dispatch(
        cartActions.replaceCart({
          items: cartData.items || [],
          totalQuantity: cartData.totalQuantity,
        })
      );
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: 'error',
          title: 'Error!',
          message: 'Fetching cart data failed!',
        })
      );
    }
  };
};
```

Penjelasan:

- `fetchCartData()` langsung mengembalikan fungsi `async` yang menerima `dispatch`, sama seperti `sendCartData`.
- `fetchData` melakukan `GET` (tidak perlu objek konfigurasi karena GET adalah default), memeriksa `response.ok`, dan **mengembalikan** hasil `response.json()`.
- Bila berhasil, data dipakai untuk men-dispatch **`cartActions.replaceCart`** (reducer yang ditambah sebelumnya) dengan payload `{ items, totalQuantity }`. Bentuknya sudah sama persis dengan state, karena yang disimpan ke Firebase memang snapshot state Redux. Berbeda dengan section HTTP sebelumnya, tidak perlu transformasi di sini karena memakai **`PUT`** (data disimpan apa adanya), bukan `POST` (yang membuat daftar dan mengubah bentuk data).
- Bila gagal, dispatch notifikasi galat *Fetching cart data failed!*.

Di `App`, efek terpisah **tanpa dependensi data** (hanya `dispatch`) memanggilnya sekali saat aplikasi dimuat:

```jsx
useEffect(() => {
  dispatch(fetchCartData());
}, [dispatch]);
```

Karena `App` komponen akar, efek ini hanya berjalan sekali, dan keranjang terisi dari backend.

## Masalah: data terkirim kembali

Ada efek samping: setelah memuat, notifikasi *Sent cart data successfully!* ikut muncul, dan request `PUT` terkirim lagi. Penyebabnya: `replaceCart` mengubah `cart` di Redux, dan efek pengiriman di `App` berjalan setiap `cart` berubah.

## Solusi: properti `changed`

Tambah `changed: false` pada state awal slice `cart`. `replaceCart` **tidak** mengubahnya, tetapi `addItemToCart` dan `removeItemFromCart` menjadikannya `true` (keduanya hanya dipicu dari aplikasi lokal):

```js
initialState: {
  items: [],
  totalQuantity: 0,
  changed: false,
},
// ...
addItemToCart(state, action) {
  const newItem = action.payload;
  const existingItem = state.items.find((item) => item.id === newItem.id);
  state.totalQuantity++;
  state.changed = true;
  // ...
}
```

Efek pengiriman di `App` hanya mengirim bila ada perubahan lokal:

```jsx
useEffect(() => {
  if (isInitial) {
    isInitial = false;
    return;
  }

  if (cart.changed) {
    dispatch(sendCartData(cart));
  }
}, [cart, dispatch]);
```

Properti `changed` ikut terkirim ke Firebase karena seluruh state keranjang dikirim. Instruktur menyebut ini bisa dihindari dengan hanya mengirim `{ items: cart.items, totalQuantity: cart.totalQuantity }` dari `sendCartData`; kode resmi akhir memang begitu.

## Dua perbaikan terakhir

1. **Total harga tidak berkurang saat kuantitas dikurangi.** Ini baris yang terlewat di lecture 329. Di `removeItemFromCart`, cabang kuantitas > 1:

```js
existingItem.quantity--;
existingItem.totalPrice = existingItem.totalPrice - existingItem.price;
```

2. **`items` bisa `undefined`.** Setelah keranjang dikosongkan lalu halaman dimuat ulang, Firebase tidak menyimpan array kosong, sehingga node `cart` tidak punya kunci `items`. Data yang diambil membuat `state.items` menjadi `undefined` dan `find` gagal. Maka payload `replaceCart` memastikan `items` selalu array:

```js
dispatch(
  cartActions.replaceCart({
    items: cartData.items || [],
    totalQuantity: cartData.totalQuantity,
  })
);
```

Setelah ini, mengurangi dan menambah item bekerja, harganya benar, dan keranjang tetap ada setelah reload.

## Server tiruan menggantikan Firebase

Demo memakai `source/server/bab14-server.js` (port 3001) dengan aturan yang meniru Firebase seperlunya:

- `GET /cart.json` mengembalikan isi node, atau **`null`** bila belum pernah disimpan.
- `PUT /cart.json` menimpa isi node; **array kosong tidak disimpan** (jadi kunci `items` hilang, seperti kasus di atas).
- Path lain, misalnya `/cart` (tanpa `.json`), dijawab 404.

### Pengamatan nyata: muat pertama saat belum ada data

Pada pemuatan pertama server belum menyimpan keranjang, sehingga `GET` menghasilkan `null`. Kode resmi memakai `cartData.items`, jadi `null.items` memicu galat dan kode `catch` menampilkan notifikasi merah *Error! / Fetching cart data failed!* dengan keranjang kosong (`changed: false`). Pada rekaman instruktur, Firebase sudah berisi data, jadi ini tidak terjadi di video. Ini pengamatan dari demo buku ini, bukan perilaku yang dibahas di video.

![Muat pertama tanpa data tersimpan](../../assets/img/bab14b-fetch-gagal-awal.png)

### Output nyata: keranjang dipulihkan setelah reload

Setelah keranjang tersimpan, memuat ulang halaman mengisi keranjang dari server. Tidak ada notifikasi, dan `changed` tetap `false`, sehingga tidak ada `PUT` baru:

![Keranjang dipulihkan dari backend](../../assets/img/bab14b-restore.png)

State pada panel: `"notification":null` dan `"changed":false`, dengan `totalQuantity: 3`.

> Demo: `/?demo=bab14b&step=s06` (tahap resmi *finished*).

## Ringkasan

- `fetchCartData` adalah thunk lain: `GET`, validasi respons, lalu `dispatch(replaceCart(...))`.
- Karena `replaceCart` mengubah `cart`, tambahkan `changed` agar pengiriman hanya terjadi untuk perubahan lokal.
- Tangani kasus tepi: perbarui `totalPrice` saat mengurangi kuantitas, dan pastikan `items` selalu array.
