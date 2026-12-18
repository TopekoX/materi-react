# Payload pada Action

> **Sesuai video:** Section 20 · lecture 315 (Attaching Payloads to Actions).

## Pengantar

Sejauh ini action hanya punya `type`. Pada aplikasi nyata, action sering perlu **membawa data tambahan**, misalnya nilai dari input pengguna. Menulis satu action untuk tiap nilai (misalnya `increaseBy5`) tidak skalabel, karena kita tidak bisa meramalkan semua nilai yang mungkin.

## Menambah properti ke action

Instruktur menambah tombol baru (di tahap resmi berlabel *Increase by 10*) dan handler `increaseHandler`:

```jsx
const increaseHandler = () => {
  dispatch({ type: 'increase', amount: 10 });
};
```

Reducer di `store/index.js` membaca nilai itu dari action:

```js
if (action.type === 'increase') {
  return {
    counter: state.counter + action.amount,
  };
}
```

Penjelasan:

- Tipe baru bernama `increase`, dan action ikut membawa properti **`amount`**. Nama properti itu **bebas**, karena ini action Anda sendiri.
- Nama di reducer (`action.amount`) harus **sama persis** dengan nama saat men-dispatch; bila beda, data tidak terbaca.
- Instruktur mulai dengan angka 5, lalu mengganti menjadi 10 beserta teks tombol, dan menekankan bahwa reducer kini **dinamis**: ia mengambil nilai dari action. Di aplikasi nyata nilai itu bisa berasal dari input.

### Output nyata

Increment dipencet sekali (jadi 1), lalu *Increase by 10* sekali, hasilnya 11. Perhatikan action `increase` yang membawa `amount` pada log:

![Counter dengan payload amount](../../assets/img/bab14-payload.png)

> Demo: `/?demo=bab14&step=s06`. Kode resmi memakai angka 10; video menunjukkan 5 lalu 10.

## Ringkasan

- Action boleh punya properti tambahan selain `type`; reducer membacanya dari `action`.
- Nama properti bebas, tetapi harus konsisten antara dispatch dan reducer.
- Dengan payload, satu action bisa dipakai untuk berbagai nilai.
