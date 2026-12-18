# Konsep Inti Redux di Node

> **Sesuai video:** Section 20 · lecture 307 (Exploring The Core Redux Concepts) dan 308 (More Redux Basics).

## Pengantar

Untuk mempelajari dasar Redux, instruktur **tidak memakai React sama sekali**. Redux tidak bergantung pada React dan bisa dipakai di proyek JavaScript apa pun. Maka contohnya berupa satu berkas JavaScript di folder kosong yang dijalankan dengan Node.js. Dengan begitu terlihat jelas apa yang dilakukan Redux itu sendiri.

## Menyiapkan folder

Di folder kosong, instruktur menjalankan `npm init -y` (menjawab semua pertanyaan dengan "yes" agar terbentuk `package.json`) lalu `npm install redux`. Berkasnya bernama `redux-demo.js`. Karena dijalankan dengan Node, cara impornya memakai sintaks bawaan Node:

```js
const redux = require('redux');
```

Di buku ini berkas contoh ada di `source/redux-demo/` dengan ekstensi `.cjs` (karena `package.json` proyek demo bertipe `module`); isinya sama.

## Langkah 1: store, reducer, subscriber

Instruktur menyusun tiga bagian, dimulai dari store sebagai pusatnya:

```js
const counterReducer = (state = { counter: 0 }, action) => {
  return {
    counter: state.counter + 1,
  };
};

const store = redux.createStore(counterReducer);

const counterSubscriber = () => {
  const latestState = store.getState();
  console.log(latestState);
};

store.subscribe(counterSubscriber);

store.dispatch({ type: 'increment' });
```

Penjelasan tiap bagian:

- **`createStore(counterReducer)`** membuat store. Store harus tahu reducer mana yang mengubahnya, karena reducerlah yang menentukan bentuk state. Yang diberikan adalah **penunjuk** ke fungsi, bukan hasil pemanggilan.
- **Reducer** adalah fungsi biasa, tetapi *dipanggil oleh Redux* dan selalu menerima dua parameter: **state lama** dan **action** yang di-dispatch. Ia **wajib mengembalikan objek state baru**. Reducer harus **fungsi murni**: input yang sama selalu menghasilkan output yang sama, dan **tanpa side effect** (tidak boleh mengirim HTTP request, menulis atau membaca local storage). State boleh tipe apa pun (angka, string), tetapi di aplikasi nyata hampir selalu objek.
- **`state = { counter: 0 }`** adalah nilai bawaan. Saat store dibuat, Redux langsung menjalankan reducer sekali dengan action awal untuk membentuk state awal; pada saat itu `state` masih `undefined`.
- **`store.getState()`** memberi snapshot state terbaru. Di dalam subscriber ia dipakai untuk membaca state setelah berubah.
- **`store.subscribe(counterSubscriber)`** mendaftarkan fungsi yang akan dipanggil Redux setiap data store berubah. Lagi-lagi yang diberikan adalah penunjuk, bukan pemanggilan (`counterSubscriber`, bukan `counterSubscriber()`).
- **`store.dispatch({ type: 'increment' })`** men-dispatch action. Action adalah objek dengan properti **`type`** sebagai pengenal, biasanya string unik.

### Error bila state tidak punya nilai bawaan

Tanpa nilai bawaan (`(state, action)`), Redux menjalankan reducer saat store dibuat ketika `state` masih `undefined`. Instruktur memperlihatkan error ini dan memperbaikinya dengan nilai bawaan.

Output nyata menjalankan `node redux-demo/redux-demo-error.cjs`:

```text
    counter: state.counter + 1,
                   ^
TypeError: Cannot read properties of undefined (reading 'counter')
```

### Output nyata setelah diperbaiki

Instruktur sempat menunjukkan bahwa tanpa `dispatch` tidak ada output, karena inisialisasi awal tidak memicu subscriber. Ia lalu mencetak `store.getState()` tepat setelah `createStore`: nilainya **1**, bukan 0, karena reducer ini selalu menambah satu, termasuk saat inisialisasi. Setelah itu `dispatch` menghasilkan **2**.

Output nyata `node redux-demo/redux-demo-1.cjs`:

```text
Setelah createStore: { counter: 1 }
{ counter: 2 }
```

## Langkah 2: reducer yang membedakan action

Reducer tadi menambah satu untuk **semua** action, padahal inti Redux adalah melakukan hal berbeda untuk action berbeda. Karena itu reducer memeriksa `action.type`, dan state tidak berubah untuk action yang tidak dikenal (termasuk action inisialisasi):

```js
const counterReducer = (state = { counter: 0 }, action) => {
  if (action.type === 'increment') {
    return {
      counter: state.counter + 1,
    };
  }

  if (action.type === 'decrement') {
    return {
      counter: state.counter - 1,
    };
  }

  return state;
};

// ...
store.dispatch({ type: 'increment' });
store.dispatch({ type: 'decrement' });
```

Output nyata `node redux-demo/redux-demo-2.cjs` (satu baris per `dispatch`, dicetak oleh subscriber):

```text
{ counter: 1 }
{ counter: 0 }
```

Instruktur menutup lecture ini dengan menegaskan bahwa inilah inti Redux, tidak peduli dipakai dengan React atau tidak.

## Ringkasan

- Redux murni JavaScript: `createStore(reducer)`, `store.subscribe(fn)`, `store.getState()`, `store.dispatch(action)`.
- Reducer menerima `(state, action)`, harus **murni** dan **mengembalikan state baru**; beri `state` nilai bawaan agar eksekusi pertama tidak error.
- Action adalah objek dengan properti `type`; reducer memakai `type` untuk memutuskan apa yang dilakukan.
