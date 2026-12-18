# Banyak Properti State

> **Sesuai video:** Section 20 · lecture 316 (Working with Multiple State Properties).

## Pengantar

Store tidak harus berisi satu nilai. Instruktur menambah tombol **Toggle Counter** agar counter bisa disembunyikan dan ditampilkan. Ia mengakui bahwa secara realistis hal ini cukup `useState` (karena hanya relevan untuk komponen ini, begitu juga counter-nya), tetapi mengajak berandai-andai bahwa keduanya adalah state global agar Redux dapat dilatih.

## Menambah `showCounter` ke state

Properti baru harus ada di **semua** snapshot state yang dihasilkan reducer. Instruktur mengekstrak state awal ke konstanta `initialState`:

```js
const initialState = { counter: 0, showCounter: true };

const counterReducer = (state = initialState, action) => {
  if (action.type === 'increment') {
    return {
      counter: state.counter + 1,
      showCounter: state.showCounter,
    };
  }

  if (action.type === 'increase') {
    return {
      counter: state.counter + action.amount,
      showCounter: state.showCounter,
    };
  }

  if (action.type === 'decrement') {
    return {
      counter: state.counter - 1,
      showCounter: state.showCounter,
    };
  }

  if (action.type === 'toggle') {
    return {
      showCounter: !state.showCounter,
      counter: state.counter,
    };
  }

  return state;
};
```

Penjelasan:

- **Redux tidak menggabungkan** objek yang Anda kembalikan dengan state lama; ia **menggantinya**. Maka setiap `return` harus menyertakan `showCounter` meski action itu tidak mengubahnya (`showCounter: state.showCounter`). Alasannya dibahas lebih lanjut di sub-bab berikutnya.
- Action `toggle` membalik nilai dengan tanda seru (`!state.showCounter`) dan mempertahankan `counter`. (Nama action di sini `toggle`; di sub-bab Redux Toolkit nanti namanya menjadi `toggleCounter`.)
- Karena banyak `if`, instruktur menyebut bisa juga memakai `switch`, tetapi ia tetap memakai `if`.

Di komponen, `useSelector` dipakai **lebih dari sekali** untuk mengambil bagian state yang berbeda, dan hasilnya dipakai untuk render bersyarat:

```jsx
const counter = useSelector((state) => state.counter);
const show = useSelector((state) => state.showCounter);

const toggleCounterHandler = () => {
  dispatch({ type: 'toggle' });
};

// di JSX:
{show && <div className={classes.value}>{counter}</div>}
```

- Tiap `useSelector` membuat komponen dievaluasi ulang hanya saat data yang dipilihnya berubah.
- Klik Toggle Counter menyembunyikan angka; klik lagi menampilkannya. Counter tetap bisa di-increment saat tersembunyi.

### Output nyata

Increment sekali lalu Toggle Counter: angka disembunyikan, sedangkan state tetap menyimpan `counter: 1`.

![Counter disembunyikan dengan showCounter](../../assets/img/bab14-toggle.png)

Panel: state `{"showCounter":false,"counter":1}`; action `{"type":"increment"}` lalu `{"type":"toggle"}`.

> Demo: `/?demo=bab14&step=s07`.

## Ringkasan

- State Redux bisa berisi banyak properti; `useSelector` boleh dipanggil berkali-kali.
- Reducer harus mengembalikan **objek state utuh**, termasuk properti yang tidak berubah.
- Satu action untuk satu jenis perubahan (`toggle` membalik `showCounter`).
