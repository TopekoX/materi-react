# `useReducer`

## Pengantar

`useState` cocok untuk data sederhana. Tetapi keranjang belanja punya banyak aturan: tambah barang baru, tambah jumlah barang yang sudah ada, kurangi jumlah, hapus bila jumlah nol. Jika semua logika itu tersebar di banyak fungsi yang memanggil `setState`, kode mudah berantakan dan sulit diuji.

**`useReducer`** mengumpulkan semua aturan perubahan state di **satu fungsi** bernama *reducer*. Komponen tidak lagi berkata *"ubah state seperti ini"*, melainkan *"telah terjadi ini"* (sebuah **aksi**), dan reducer yang memutuskan state barunya.

Analoginya kasir di toko: pelanggan hanya menyampaikan *"tambah satu kopi"* (aksi); kasir (reducer) yang tahu cara mengubah catatan belanja.

## Langkah 1: bentuk dasar dengan penghitung

Demo kecil dulu (`/?demo=bab08-steps&step=reducer`), supaya konsepnya terlihat jelas:

```jsx
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + action.amount };
    case 'RESET':     return { count: 0 };
    default:          return state;
  }
}

function ReducerDemo() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  // ...
  <button onClick={() => dispatch({ type: 'INCREMENT', amount: 1 })}>+1</button>
  <button onClick={() => dispatch({ type: 'INCREMENT', amount: 5 })}>+5</button>
  <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
}
```

**Pembahasan**

- **`counterReducer(state, action)`.** Fungsi **murni** di luar komponen: menerima state saat ini dan aksi, mengembalikan state **baru** (tidak mengubah yang lama). Murni artinya input sama selalu menghasilkan output sama, tanpa efek samping.
- **`action`.** Objek biasa. Konvensi: punya `type` (nama kejadian) dan data tambahan (`amount`, atau `payload`).
- **`default: return state`.** Jika aksi tidak dikenal, state tidak berubah.
- **`useReducer(reducer, stateAwal)`.** Mengembalikan `[state, dispatch]`. Mirip `useState`, tapi pengubahnya adalah `dispatch`.
- **`dispatch(aksi)`.** "Mengirim" aksi ke reducer. React menjalankan reducer lalu merender ulang dengan state baru.

### Output nyata

Tombol yang ditekan berurutan: `+1`, `+5`, `+5`. Panel di bawah mencatat semua aksi yang dikirim:

![useReducer: count 11 dari tiga aksi](../../assets/img/bab08-reducer.png)

```text
count = 11
{"type":"INCREMENT","amount":1}
{"type":"INCREMENT","amount":5}
{"type":"INCREMENT","amount":5}
```

1 + 5 + 5 = 11, sesuai.

## Langkah 2: reducer untuk keranjang belanja

```jsx
function shoppingCartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload);

    if (index >= 0) {
      updatedItems[index] = { ...updatedItems[index], quantity: updatedItems[index].quantity + 1 };
    } else {
      const product = PRODUCTS.find((p) => p.id === action.payload);
      updatedItems.push({ id: action.payload, name: product.title, price: product.price, quantity: 1 });
    }
    return { ...state, items: updatedItems };
  }

  if (action.type === 'UPDATE_ITEM') {
    const updatedItems = [...state.items];
    const index = updatedItems.findIndex((item) => item.id === action.payload.productId);
    const updatedItem = { ...updatedItems[index], quantity: updatedItems[index].quantity + action.payload.amount };
    if (updatedItem.quantity <= 0) updatedItems.splice(index, 1);
    else updatedItems[index] = updatedItem;
    return { ...state, items: updatedItems };
  }

  return state;
}
```

**Pembahasan per bagian**

- **`const updatedItems = [...state.items]`.** Menyalin array lama dengan *spread* (Bab 2). Kita **tidak boleh** mengubah `state.items` langsung (aturan immutability, Bab 4).
- **`findIndex(...)`.** Mencari posisi barang di keranjang. Hasil `-1` berarti belum ada.
- **Cabang `index >= 0` (sudah ada).** Membuat objek item baru dengan `quantity` + 1. `{ ...updatedItems[index], quantity: ... }` menyalin properti lama lalu menimpa `quantity`.
- **Cabang `else` (belum ada).** Mencari data produk lalu `push` item baru berjumlah 1.
- **`UPDATE_ITEM`, `amount`.** Bisa `+1` atau `-1`. Bila jumlah jatuh ke 0 atau kurang, item dibuang dengan `splice`.
- **`return { ...state, items: updatedItems }`.** Mengembalikan state baru; `...state` menjaga properti lain bila kelak ada.

## Langkah 3: menyambungkan ke Provider

```jsx
export default function CartContextProvider({ children }) {
  const [shoppingCartState, shoppingCartDispatch] = useReducer(shoppingCartReducer, { items: [] });

  function handleAddItemToCart(id) {
    shoppingCartDispatch({ type: 'ADD_ITEM', payload: id });
  }
  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({ type: 'UPDATE_ITEM', payload: { productId, amount } });
  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateItemQuantity: handleUpdateCartItemQuantity,
  };

  return <CartContext value={ctxValue}>{children}</CartContext>;
}
```

**Pembahasan**

- Reducer menggantikan `useState` di Provider. Komponen konsumen tidak berubah sama sekali, mereka tetap membaca `items`, `addItemToCart`, `updateItemQuantity`.
- Dua fungsi handler membungkus `dispatch`, jadi komponen lain tidak perlu tahu bentuk aksi (`type`, `payload`). Detail itu tersembunyi di satu tempat.
- `payload` menampung data tambahan aksi (konvensi Redux, Bab 14).

### Output nyata (aplikasi lengkap)

Awal:

![Toko Mini awal](../../assets/img/bab08-toko-awal.png)

Setelah menekan *Tambah* untuk Kopi (2 kali), Teh, dan Gula (aksi `ADD_ITEM` x4):

![Keranjang berisi 3 jenis barang](../../assets/img/bab08-toko-isi.png)

```text
Keranjang (4) | Kopi Arabika (Rp 45.000) 2 | Teh Melati (Rp 25.000) 1 | Gula Aren (Rp 18.000) 1 | Total: Rp 133.000
```

Hitungan: 2 × 45.000 + 25.000 + 18.000 = **133.000**.

Lalu `-` pada Gula Aren (jumlah jadi 0 sehingga **dihapus**) dan `+` pada Kopi (aksi `UPDATE_ITEM` x2):

![Gula dihapus, Kopi menjadi 3](../../assets/img/bab08-toko-hapus.png)

```text
Keranjang (4) | Kopi Arabika (Rp 45.000) 3 | Teh Melati (Rp 25.000) 1 | Total: Rp 160.000
```

3 × 45.000 + 25.000 = **160.000**. Badge tetap 4 karena kopi bertambah satu setelah gula berkurang satu.

## `useState` atau `useReducer`?

| | `useState` | `useReducer` |
|---|---|---|
| Cocok untuk | nilai sederhana, 1–2 aturan | banyak aturan, state berstruktur |
| Logika ada di | handler tersebar | satu reducer |
| Diuji | lewat komponen | fungsi murni, mudah diuji |

```mermaid
flowchart LR
    A[Komponen] -- dispatch aksi --> B[Reducer]
    S[State lama] --> B
    B -- state baru --> C[React render ulang]
```

## Ringkasan

- Reducer = fungsi murni `(state, aksi) => stateBaru`.
- `dispatch(aksi)` menggantikan pemanggilan setter yang tersebar.
- Jangan ubah state lama langsung; salin dengan spread.
- Kombinasi **Context + useReducer** adalah pola umum untuk state global sederhana.
