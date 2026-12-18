# Latihan: Slice Keranjang

> **Sesuai video:** Section 21 · lecture 328 (bagian akhir) dan 329 (Refresher / Practice: Part 2/2).

## Pengantar

Bagian yang lebih sulit: mengelola **isi keranjang**. Slice `cart` perlu menambah item (naikkan kuantitas bila sudah ada), mengurangi item (hapus bila kuantitas 1), dan menyimpan jumlah total.

## Bentuk state keranjang

```js
initialState: {
  items: [],
  totalQuantity: 0,
},
```

`items` adalah array item. `totalQuantity` adalah **jumlah kuantitas seluruh item** (bukan panjang array); ini yang dipakai badge. Instruktur sempat menyebut total harga, tetapi tidak dipakai di aplikasi ini, jadi dilewati (harga total per item tetap disimpan di item).

## `addItemToCart`

```js
addItemToCart(state, action) {
  const newItem = action.payload;
  const existingItem = state.items.find((item) => item.id === newItem.id);
  state.totalQuantity++;
  if (!existingItem) {
    state.items.push({
      id: newItem.id,
      price: newItem.price,
      quantity: 1,
      totalPrice: newItem.price,
      name: newItem.title,
    });
  } else {
    existingItem.quantity++;
    existingItem.totalPrice = existingItem.totalPrice + newItem.price;
  }
},
```

Penjelasan:

- Data item datang lewat `action.payload` (objek dengan `id`, `price`, `title`). Nama field bebas selama konsisten.
- Dicek apakah item sudah ada di keranjang (`find` berdasarkan `id`). Nama variabel `newItem` dipilih untuk menghindari bentrok dengan parameter `item`.
- Bila belum ada, `push` item baru. `push` pada array state di Redux murni **dilarang**, tetapi di Redux Toolkit aman (Immer mengubahnya menjadi operasi imutabel). Kuantitas awal 1, sehingga `totalPrice` = harga.
- Bila sudah ada, `quantity` dinaikkan dan `totalPrice` ditambah harga satuan.
- `totalQuantity++` dijalankan **di kedua kasus**. Instruktur lupa menulis baris ini di awal, lalu menambahkannya kemudian.
- Sempat ada bug: instruktur menulis field `itemId` saat `push`, padahal `find` membandingkan dengan `item.id`. Akibatnya item yang sama tidak pernah dikenali dan muncul berkali-kali di keranjang. Perbaikannya: gunakan `id`.

## `removeItemFromCart`

```js
removeItemFromCart(state, action) {
  const id = action.payload;
  const existingItem = state.items.find((item) => item.id === id);
  state.totalQuantity--;
  if (existingItem.quantity === 1) {
    state.items = state.items.filter((item) => item.id !== id);
  } else {
    existingItem.quantity--;
  }
},
```

Payload di sini hanya `id`. Bila kuantitas 1, item dibuang dengan `filter` (menimpa array dengan array baru yang tidak memuat item itu); jika tidak, cukup kurangi kuantitasnya. `totalQuantity--` selalu dijalankan.

> **Catatan dari instruktur ("Max from the future").** Pada tahap ini ada satu baris yang terlewat: saat kuantitas dikurangi, `totalPrice` juga harus dikurangi harga satuan (`existingItem.totalPrice = existingItem.totalPrice - existingItem.price`). Baris itu baru ditambahkan di lecture 339 (lihat sub-bab Mengambil Data); kode resmi tahap latihan ini belum memilikinya.

Slice diekspor sebagai default, dan `cartActions = cartSlice.actions` sebagai named export. Di `store/index.js`, `cartSlice.reducer` didaftarkan dengan kunci `cart`.

## Menghubungkan komponen

**Produk.** `Products.js` tadinya berisi satu produk tetap. Instruktur membuat array `DUMMY_PRODUCTS` berisi dua produk (`id`, `price`, `title`, `description`), lalu me-*map* menjadi `ProductItem` dengan `key={product.id}` dan prop `id`, `title`, `price`, `description`. Produknya sengaja tidak dikelola Redux karena tidak pernah berubah.

```jsx
const DUMMY_PRODUCTS = [
  { id: 'p1', price: 6, title: 'My First Book', description: 'The first book I ever wrote' },
  { id: 'p2', price: 5, title: 'My Second Book', description: 'The second book I ever wrote' },
];
```

**Add to Cart** (`ProductItem`):

```jsx
const dispatch = useDispatch();
const { title, price, description, id } = props;

const addToCartHandler = () => {
  dispatch(
    cartActions.addItemToCart({
      id,
      title,
      price,
    })
  );
};
```

Payload berupa objek dengan `id`, `title`, `price`; sintaks singkat dipakai karena nama kunci sama dengan nama variabel.

**Badge** (`CartButton`):

```jsx
const cartQuantity = useSelector((state) => state.cart.totalQuantity);
// ...
<span className={classes.badge}>{cartQuantity}</span>
```

**Isi keranjang** (`Cart.js`):

```jsx
const cartItems = useSelector((state) => state.cart.items);

{cartItems.map((item) => (
  <CartItem
    key={item.id}
    item={{
      id: item.id,
      title: item.name,
      quantity: item.quantity,
      total: item.totalPrice,
      price: item.price,
    }}
  />
))}
```

Objek `item` disusun ulang agar cocok dengan props yang diharapkan `CartItem` (state memakai `name`, komponen memakai `title`; instruktur mengakui sempat keliru memakai `item.title` lalu membetulkannya menjadi `item.name`). `key` diberi `item.id` untuk membantu React.

**Tombol + dan −** (`CartItem`): `removeItemHandler` men-dispatch `cartActions.removeItemFromCart(id)`, dan `addItemHandler` men-dispatch `cartActions.addItemToCart({ id, title, price })`. Karena `CartItem` memerlukan `id`, `id` ikut ditambahkan ke objek `item` di `Cart.js`.

### Output nyata

Dari keranjang kosong: buka My Cart, Add to Cart **My First Book** dua kali dan **My Second Book** sekali. Badge menunjukkan 3, item yang sama dikelompokkan (×2 dan ×1), dan log menunjukkan payload tiap action:

![Keranjang dengan Redux](../../assets/img/bab14b-keranjang.png)

Pada panel: `{"ui":{"cartIsVisible":true},"cart":{"items":[{"id":"p1","price":6,"quantity":2,"totalPrice":12,"name":"My First Book"},{"id":"p2","price":5,"quantity":1,"totalPrice":5,"name":"My Second Book"}],"totalQuantity":3}}`.

Kuantitas 1 lalu menekan − menghapus item sepenuhnya; itu perilaku kode di atas (tidak ada screenshot terpisah).

> Demo: `/?demo=bab14b&step=s02` (tahap resmi "refresher/practice finished").

## Ringkasan

- Slice `cart` menyimpan `items` dan `totalQuantity`; `addItemToCart` dan `removeItemFromCart` menerima payload.
- `push`, `find`-lalu-ubah, dan `filter` aman di dalam reducer Redux Toolkit.
- Komponen hanya men-dispatch action dan membaca state; logika pembaruan ada di reducer.
