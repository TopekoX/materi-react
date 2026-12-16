# Mengenal Hook `useReducer`

> **Sesuai video:** Section 10 · lecture 176 "Introducing the useReducer Hook"

## Pengantar

Fungsi pembaruan state di provider cukup rumit, dan hampir selalu memakai bentuk fungsi (`prev => ...`) karena bergantung pada state sebelumnya. Hook **`useReducer`** adalah cara lain mengelola state.

## Apa itu reducer

**Reducer** adalah fungsi yang meringkas satu atau beberapa nilai menjadi nilai yang lebih sederhana. Contohnya sudah ada di `Cart`: method bawaan array `reduce` (bukan milik React) mereduksi daftar item menjadi total harga:

```jsx
  const totalPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
```

`useReducer` memakai konsep itu untuk state.

## Memakai `useReducer`

```jsx
function shoppingCartReducer(state, action) {
  return state; // belum ada logika
}
```

```jsx
  const [shoppingCartState, shoppingCartDispatch] = useReducer(
    shoppingCartReducer,
    { items: [] }
  );
```

- Mengembalikan **tepat dua** elemen: state, dan fungsi **`dispatch`** (bukan fungsi pengubah state). Namanya bebas.
- Argumen pertama: fungsi reducer. Argumen kedua: state awal.
- Reducer ditulis **di luar** komponen karena tidak butuh props/nilai komponen dan tidak perlu dibuat ulang tiap render.
- React memanggil reducer setelah ada dispatch, dengan `state` (**dijamin terbaru**) dan `action`.

**Output** (`/?demo=bab08&step=reducer-stub`): karena reducer baru mengembalikan `state` apa adanya, menambah barang tidak berpengaruh: tombol tetap `Cart (0)`, modal `No items in cart!`, tanpa error.

## Ringkasan

- `useReducer(reducer, stateAwal)` mengembalikan `[state, dispatch]`.
