# Status HTTP dan Feedback

> **Sesuai video:** Section 21 · lecture 336 (Handling Http States & Feedback with Redux).

## Pengantar

Sejauh ini respons tidak ditangani, dan galat diabaikan. Instruktur menambahkan komponen **`Notification`** (dari lampiran, taruh di folder `UI`): bilah di atas layar berisi `title` dan `message`, dengan warna berbeda menurut `status` (`pending`, `success`, `error`). Kita ingin menampilkan "mengirim...", lalu sukses atau galat.

## Mengelola notifikasi di Redux

Bisa saja memakai `useState` lokal (`isLoading`, `error`), tetapi karena sudah ada slice `ui`, instruktur menyimpan notifikasi di Redux:

```js
const uiSlice = createSlice({
  name: 'ui',
  initialState: { cartIsVisible: false, notification: null },
  reducers: {
    toggle(state) {
      state.cartIsVisible = !state.cartIsVisible;
    },
    showNotification(state, action) {
      state.notification = {
        status: action.payload.status,
        title: action.payload.title,
        message: action.payload.message,
      };
    },
  },
});
```

`notification` awalnya `null` (tidak ada notifikasi). `showNotification` menerima payload dengan `status` (`pending`/`error`/`success`), `title`, dan `message`; bentuk objeknya bebas, karena ini kode Anda sendiri.

## Mengirim dan menangani respons di `App`

Efek tidak boleh `async` langsung, sehingga dibuat fungsi `sendCartData` di dalamnya:

```jsx
useEffect(() => {
  const sendCartData = async () => {
    dispatch(
      uiActions.showNotification({
        status: 'pending',
        title: 'Sending...',
        message: 'Sending cart data!',
      })
    );
    const response = await fetch('<URL-backend>/cart.json', {
      method: 'PUT',
      body: JSON.stringify(cart),
    });

    if (!response.ok) {
      throw new Error('Sending cart data failed.');
    }

    dispatch(
      uiActions.showNotification({
        status: 'success',
        title: 'Success!',
        message: 'Sent cart data successfully!',
      })
    );
  };

  if (isInitial) {
    isInitial = false;
    return;
  }

  sendCartData().catch((error) => {
    dispatch(
      uiActions.showNotification({
        status: 'error',
        title: 'Error!',
        message: 'Sending cart data failed!',
      })
    );
  });
}, [cart, dispatch]);
```

Penjelasan:

- Sebelum request, notifikasi `pending` ditampilkan. Setelah respons, dicek `response.ok`; bila tidak, `throw new Error(...)`. Bila lolos, notifikasi `success`.
- Instruktur awalnya menaruh dispatch galat di dalam `if`, lalu **memindahkannya**: ia memanggil `.catch(...)` pada hasil `sendCartData()` (fungsi `async` mengembalikan *promise*), supaya **semua** jenis galat, tidak hanya status respons yang salah, ditangkap. Di dalamnya `showNotification` dengan status `error`.
- Responsnya tidak dibaca (`response.json()` tidak dipanggil), karena yang penting hanyalah tidak ada galat.
- `dispatch` ikut dimasukkan ke dependensi untuk menghilangkan peringatan lint. Instruktur menegaskan fungsi `dispatch` dari `useDispatch` dijamin tidak berubah, jadi hanya perubahan `cart` yang memicu ulang efek.
- Notifikasi ditampilkan di `App`, dibungkus `Fragment` agar sejajar dengan `Layout`:

```jsx
const notification = useSelector((state) => state.ui.notification);

return (
  <Fragment>
    {notification && (
      <Notification
        status={notification.status}
        title={notification.title}
        message={notification.message}
      />
    )}
    <Layout>
      {showCart && <Cart />}
      <Products />
    </Layout>
  </Fragment>
);
```

Instruktur sempat salah memanggil `useState` pada baris ini (auto-complete), yang memunculkan error "cannot read property UI of undefined"; seharusnya `useSelector`.

## Jangan kirim keranjang kosong saat awal

Saat dimuat, efek langsung berjalan dan mengirim keranjang kosong, yang akan **menimpa keranjang tersimpan** di backend. Solusinya, variabel `isInitial` di **luar** komponen agar tidak diinisialisasi ulang pada render berikutnya (nilainya dibuat saat berkas dimuat, yaitu saat aplikasi mulai):

```jsx
let isInitial = true;

// di dalam useEffect:
if (isInitial) {
  isInitial = false;
  return;
}
```

Efek pertama hanya mengubah `isInitial` menjadi `false` lalu keluar tanpa mengirim; efek berikutnya mengirim seperti biasa.

Instruktur lalu menguji status galat dengan **menghapus `.json`** dari URL (Firebase menolaknya), dan notifikasi galat tampil; ia mengembalikan `.json` setelahnya. Dalam demo buku ini cara yang setara adalah menambah `&fail` pada URL demo, yang mengganti path menjadi `/cart` (server tiruan menjawab 404).

### Output nyata

Server tiruan diberi jeda 3 detik agar status `pending` sempat difoto (`DELAY=3000`). Setelah menekan **Add to Cart** (keranjang berisi 4 item), bilah biru bertuliskan *Sending... / Sending cart data!* tampil:

![Notifikasi pending](../../assets/img/bab14b-pending.png)

Setelah server menjawab, bilah hijau *Success! / Sent cart data successfully!* (screenshot ini dari percobaan lain, dengan keranjang 3 item):

![Notifikasi sukses](../../assets/img/bab14b-success.png)

Dengan `&fail` (path `/cart` tanpa `.json`), kiriman gagal dan bilah merah *Error! / Sending cart data failed!* tampil. State menunjukkan `notification` bertatus `error`:

![Notifikasi galat saat mengirim](../../assets/img/bab14b-error-kirim.png)

> Demo: `/?demo=bab14b&step=s04` (tahap resmi *handling http states*; tampilan sama dengan screenshot, yang diambil dari tahap `s06` yang mencakup perilaku ini).

## Ringkasan

- Simpan notifikasi (`status`, `title`, `message`) di slice `ui`, dan dispatch tiga status: pending, success, error.
- Bungkus pengiriman di fungsi `async` di dalam `useEffect`, dan tangkap semua galat dengan `.catch`.
- Cegah pengiriman pertama dengan variabel `isInitial` di luar komponen agar keranjang kosong tidak menimpa data backend.
