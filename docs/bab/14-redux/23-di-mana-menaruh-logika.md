# Di Mana Menaruh Logika?

> **Sesuai video:** Section 21 · lecture 333 (Where To Put Our Logic). Kode "suboptimal" disediakan di lampiran video; instruktur tidak menulisnya bersama-sama.

## Pengantar

Instruktur memperlihatkan satu cara yang **berfungsi tetapi sebaiknya dihindari**: menaruh transformasi data di komponen. Ia sengaja tidak menulisnya bersama Anda; kodenya ada di lampiran (folder `zz-suboptimal-example-code`) agar bisa dijalankan sendiri. Tujuannya menjelaskan *kenapa* pendekatan itu kurang baik.

## Cara komponen "gemuk"

Di `ProductItem`, komponen memakai `useSelector` untuk mengambil **seluruh keranjang** sebelum diperbarui, lalu mengerjakan sendiri transformasi yang tadinya ada di reducer, **tanpa memutasi state**:

```jsx
const cart = useSelector((state) => state.cart);

const addToCartHandler = () => {
  const newTotalQuantity = cart.totalQuantity + 1;

  const updatedItems = cart.items.slice(); // salin array agar state asli tidak termutasi
  const existingItem = updatedItems.find((item) => item.id === id);
  if (existingItem) {
    const updatedItem = { ...existingItem }; // objek baru + salin properti lama
    updatedItem.quantity++;
    updatedItem.totalPrice = updatedItem.totalPrice + price;
    const existingItemIndex = updatedItems.findIndex((item) => item.id === id);
    updatedItems[existingItemIndex] = updatedItem;
  } else {
    updatedItems.push({
      id: id,
      price: price,
      quantity: 1,
      totalPrice: price,
      name: title,
    });
  }

  const newCart = {
    totalQuantity: newTotalQuantity,
    items: updatedItems,
  };

  dispatch(cartActions.replaceCart(newCart));
  // lalu kirim HTTP request ...
};
```

Penjelasan:

- `useSelector` mengambil seluruh keranjang. Menulis `cart.totalQuantity = ...` di sini akan **memutasi objek yang merupakan bagian dari store Redux, di luar reducer**; itu sangat buruk (mutasi di luar reducer tidak diselamatkan Immer). Maka dibuat konstanta baru `newTotalQuantity`.
- `slice()` menyalin array (array baru, objek tetap sama). Objek yang ditemukan masih objek yang sama di memori (nilai referensi), jadi **disalin dulu** dengan spread sebelum diubah.
- Item yang ada diganti dengan salinan terbarunya (`updatedItems[existingItemIndex] = updatedItem`); bila belum ada, objek baru di-*push* ke salinan array.
- Lalu dibuat `newCart` dan di-dispatch lewat reducer baru **`replaceCart`** (ditambah instruktur di luar layar), yang hanya menimpa `items` dan `totalQuantity` dengan payload.

Hasilnya, menambah item tetap berjalan seperti biasa. Instruktur belum mengirim HTTP request di sini; sengaja fokus pada masalah penempatan.

### Output nyata

Tahap ini dijalankan dari kode lampiran resmi (`/?demo=bab14b&step=sz`). Add to Cart **My First Book** dua kali dan **My Second Book** sekali. Perhatikan bahwa action yang di-dispatch adalah `cart/replaceCart` dengan **seluruh keranjang** sebagai payload, bukan `addItemToCart`:

![Contoh suboptimal: replaceCart](../../assets/img/bab14b-suboptimal.png)

## Kenapa ini kurang baik

- Bila bagian aplikasi lain (misalnya `CartItem`) juga mengubah keranjang, logika yang sama harus **disalin** ke sana, atau dipindah ke fungsi bantu di berkas terpisah.
- Reducer jadi nyaris tak berguna: hanya menerima dan menyimpan data. Instruktur menyebut itu **tidak otomatis salah** jika memang preferensi Anda, tetapi bukan ide utama Redux.
- Ketika memutuskan di mana menaruh kode, bedakan dua jenis:

| Jenis kode | Pilih | Hindari |
|---|---|---|
| **Sinkron dan bebas side effect** (misalnya transformasi data) | **Reducer** | action creator atau komponen |
| **Asinkron atau punya side effect** | **Action creator atau komponen** | **Reducer (jangan pernah)** |

Kode di `ProductItem` tadi termasuk jenis pertama (hanya mentransformasi data), jadi seharusnya ada di reducer. Karena itulah ini disebut **suboptimal** dan tidak dipertahankan. Yang dibutuhkan: transformasi tetap di reducer, dan pengiriman ke Firebase dilakukan di tempat lain.

> **Catatan dari demo.** Bila beberapa klik terjadi dalam satu tick yang sama, versi ini memakai nilai `cart` lama yang tertangkap saat render, sehingga hanya klik terakhir yang tercatat. Saya melihatnya saat tiga klik dikirim lewat skrip sekaligus; pada penggunaan nyata klik berjarak sehingga tidak terlihat. Ini pengamatan dari demo, bukan dari video.

## Ringkasan

- Transformasi data sinkron sebaiknya di **reducer**; side effect/kode async di **action creator atau komponen**, jangan pernah di reducer.
- Menaruh transformasi di komponen membuat komponen gemuk, memicu duplikasi, dan mengosongkan reducer.
- Solusi yang lebih baik: biarkan reducer bekerja dulu, lalu kirim hasilnya ke backend sebagai langkah kedua.
