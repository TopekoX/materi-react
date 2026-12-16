# Mengirim Action & Memperbarui State dengan `useReducer`

> **Sesuai video:** Section 10 · lecture 177 "Dispatching Actions & Editing State with useReducer"

## Pengantar

Sekarang reducer diberi logika. Komponen **mengirim action**, reducer menentukan state baru.

## Dispatch

```jsx
  function handleAddItemToCart(id) {
    shoppingCartDispatch({
      type: 'ADD_ITEM',
      payload: id,
    });
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({
      type: 'UPDATE_ITEM',
      payload: {
        productId,
        amount,
      },
    });
  }
```

- Action boleh apa saja; umumnya objek dengan `type` untuk membedakan jenisnya. `'ADD_ITEM'` hanyalah konvensi penulisan.
- `payload` membawa data. Nama propertinya bebas.
- `{ productId, amount }` adalah singkatan JavaScript bila nama properti sama dengan nama variabel.

## Reducer

```jsx
function shoppingCartReducer(state, action) {
  if (action.type === 'ADD_ITEM') {
      const updatedItems = [...state.items];

      const existingCartItemIndex = updatedItems.findIndex(
        (cartItem) => cartItem.id === action.payload
      );
      const existingCartItem = updatedItems[existingCartItemIndex];

      if (existingCartItem) {
        updatedItems[existingCartItemIndex] = {
          ...existingCartItem,
          quantity: existingCartItem.quantity + 1,
        };
      } else {
        const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);
        updatedItems.push({
          id: action.payload,
          name: product.title,
          price: product.price,
          quantity: 1,
        });
      }

    return { ...state, items: updatedItems };
  }

  if (action.type === 'UPDATE_ITEM') {
      const updatedItems = [...state.items];
      const updatedItemIndex = updatedItems.findIndex(
        (item) => item.id === action.payload.productId
      );

      const updatedItem = {
        ...updatedItems[updatedItemIndex],
      };

      updatedItem.quantity += action.payload.amount;

      if (updatedItem.quantity <= 0) {
        updatedItems.splice(updatedItemIndex, 1);
      } else {
        updatedItems[updatedItemIndex] = updatedItem;
      }

    return { ...state, items: updatedItems };
  }

  return state;
}
```

- Kode pembaruan state lama dipindahkan ke sini; `prevShoppingCart` menjadi `state`, dan `id` menjadi `action.payload`.
- Tetap **jangan mutasi** state lama: salin dulu (`[...state.items]`).
- `...state` menjaga properti lain bila state lebih kompleks (di sini tidak wajib).

```mermaid
flowchart LR
    C[Komponen] -->|dispatch action| R[shoppingCartReducer]
    S[state lama] --> R
    R --> N[state baru]
    N -->|context| C
```

`useState` tidak diperlukan lagi. `useReducer` tidak terikat pada context; bisa dipakai di komponen mana pun yang butuh state.

**Output** (`/?demo=bab08`): perilaku sama seperti sebelumnya.

![Keranjang setelah memakai useReducer](../../assets/img/bab08-keranjang.png)

!!! note "Latihan"
    *Coding Exercise 27: Using useReducer()* tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- `dispatch({ type, payload })` memicu reducer yang mengembalikan state baru.
