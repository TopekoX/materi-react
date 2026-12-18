# Action Creator Thunk

> **Sesuai video:** Section 21 · lecture 337 (Using an Action Creator Thunk).

## Pengantar

Pendekatan di komponen sudah bagus. Sekarang alternatif keduanya: menaruh logika side effect di **action creator buatan sendiri**. Instruktur memindahkan kode pengiriman keranjang dari `App` ke sana, hanya untuk memperlihatkan opsinya.

## Apa itu thunk

Action creator otomatis dari Redux Toolkit mengembalikan **objek action**. Kita juga bisa menulis action creator sendiri yang membuat **thunk**: fungsi yang **menunda** sebuah action sampai pekerjaan lain selesai. Action creator yang dimaksud **tidak langsung mengembalikan objek action**, melainkan mengembalikan **fungsi lain** yang pada akhirnya men-dispatch action. Dengan begitu kita bisa menjalankan kode lain (termasuk asinkron) sebelum action sebenarnya di-dispatch. Polanya umum, dan mudah dibuat.

## Menulis `sendCartData`

Di `cart-slice.js`, **setelah** objek slice:

```js
export const sendCartData = (cart) => {
  return async (dispatch) => {
    dispatch(
      uiActions.showNotification({
        status: 'pending',
        title: 'Sending...',
        message: 'Sending cart data!',
      })
    );

    const sendRequest = async () => {
      const response = await fetch('<URL-backend>/cart.json', {
        method: 'PUT',
        body: JSON.stringify(cart),
      });

      if (!response.ok) {
        throw new Error('Sending cart data failed.');
      }
    };

    try {
      await sendRequest();

      dispatch(
        uiActions.showNotification({
          status: 'success',
          title: 'Success!',
          message: 'Sent cart data successfully!',
        })
      );
    } catch (error) {
      dispatch(
        uiActions.showNotification({
          status: 'error',
          title: 'Error!',
          message: 'Sending cart data failed!',
        })
      );
    }
  };
};
```

Penjelasan:

- `sendCartData(cart)` adalah fungsi biasa yang menerima data keranjang dan **langsung mengembalikan fungsi lain**, yang bisa dibuat `async`. Fungsi yang dikembalikan itu menerima **`dispatch`** sebagai argumen, dan di dalamnya kita boleh men-dispatch action apa pun.
- Karena ini **bukan reducer**, kode di dalamnya boleh asinkron dan punya side effect. Reducer tetap murni.
- Dispatch notifikasi `pending` dipindahkan dari `App` ke sini (`uiActions` diimpor dari `ui-slice`).
- `sendRequest` adalah fungsi `async` bersarang berisi `fetch` dan pengecekan `response.ok`. Bersarang diperlukan karena cara kerja Fetch API; dengan begitu bagian ini bisa dibungkus **`try/catch`**.
- Bila berhasil, dispatch `success`; bila ada galat dari mana pun, dispatch `error`.

## Memanggilnya dari `App`

```jsx
import { sendCartData } from './store/cart-slice';

useEffect(() => {
  if (isInitial) {
    isInitial = false;
    return;
  }

  dispatch(sendCartData(cart));
}, [cart, dispatch]);
```

Efek di `App` dibersihkan: hanya pengecekan `isInitial` yang dipertahankan, lalu `dispatch(sendCartData(cart))`. Ini tampak aneh: yang di-dispatch adalah **fungsi**, bukan objek action. Tetapi Redux Toolkit sudah mendukungnya: bila Anda men-dispatch sesuatu yang **berupa fungsi**, Redux **mengeksekusi fungsi itu untuk Anda** dan memberinya `dispatch` secara otomatis. Itu pola yang umum sehingga dukungannya bawaan. Alurnya jadi: dispatch notifikasi, kirim request, lalu dispatch sukses/galat, semuanya di dalam action creator.

Hasilnya identik dengan sebelumnya: keranjang tetap tersimpan di backend.

### Output nyata

Panel log mencatat `dispatch` tingkat atas sebagai `[thunk] fungsi` (karena yang di-dispatch memang fungsi). Action `showNotification` di dalam thunk tidak tercatat di log, tetapi terlihat pada state (`notification`):

![Thunk mengirim keranjang](../../assets/img/bab14b-success.png)

> Demo: `/?demo=bab14b&step=s05` (tahap resmi *using an action creator thunk*; tampilan sama dengan screenshot).

## Kenapa melakukan ini

Ini hanya **alternatif** menaruh logika di komponen. Keuntungannya: komponen lebih ramping, hanya men-dispatch satu action, tidak peduli HTTP request, dan semua kerja berat ada di berkas Redux. Itu bisa dianggap baik; tetapi pendekatan sebelumnya **tidak salah**, dan instruktur menunjukkan keduanya agar Anda memilih sendiri.

## Ringkasan

- Thunk: action creator yang mengembalikan **fungsi** yang menerima `dispatch`; di dalamnya boleh ada kode async dan beberapa dispatch.
- Redux Toolkit otomatis menjalankan fungsi yang di-dispatch dan memberinya `dispatch`.
- Komponen jadi ramping (`dispatch(sendCartData(cart))`), reducer tetap murni.
