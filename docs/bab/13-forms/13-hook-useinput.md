# Custom Hook `useInput` & Library Form

> **Sesuai video:** Section 17 · lecture 266 (Creating a Custom useInput Hook) dan lecture 267 (Using Third-Party Form Libraries).

## Pengantar

Sebagian besar kode di `StateLogin.jsx` kini mengurus nilai input dan status `didEdit`, beserta fungsi `handleInputChange` dan `handleInputBlur`. Logika yang punya **state** seperti ini tidak bisa dipindah ke fungsi biasa; ia harus menjadi **custom hook**, seperti yang dipelajari di bab Custom Hook.

## Membuat `hooks/useInput.js`

```js
import { useState } from 'react';

export function useInput(defaultValue, validationFn) {
  const [enteredValue, setEnteredValue] = useState(defaultValue);
  const [didEdit, setDidEdit] = useState(false);

  const valueIsValid = validationFn(enteredValue);

  function handleInputChange(event) {
    setEnteredValue(event.target.value);
    setDidEdit(false);
  }

  function handleInputBlur() {
    setDidEdit(true);
  }

  return {
    value: enteredValue,
    handleInputChange,
    handleInputBlur,
    hasError: didEdit && !valueIsValid
  };
}
```

Penjelasan:

- Namanya wajib diawali `use` agar dikenali sebagai hook dan aturan hooks berlaku. Berkasnya `.js` saja karena tidak ada JSX.
- Hook ini dipakai **sekali per input**. Maka ia mengelola **satu nilai** (`enteredValue`), bukan objek berisi banyak nilai, dan **satu** `didEdit` (boolean, awal `false`).
- Parameter `defaultValue` menentukan isi awal input, jadi input bisa diisi sebelumnya.
- Parameter kedua `validationFn` adalah fungsi validasi yang diberikan dari luar, sehingga hook bisa dipakai untuk input dengan aturan yang berbeda. `valueIsValid` dihitung dengan memanggil fungsi itu pada `enteredValue`.
- `handleInputChange` kini cukup menerima `event`. `handleInputBlur` tidak lagi butuh identifier.
- Yang dikembalikan sebuah objek: `value`, kedua handler, dan `hasError` (`didEdit && !valueIsValid`).

## Memakainya di `StateLogin.jsx`

```jsx
const {
  value: emailValue,
  handleInputChange: handleEmailChange,
  handleInputBlur: handleEmailBlur,
  hasError: emailHasError,
} = useInput('', (value) => isEmail(value) && isNotEmpty(value));

const {
  value: passwordValue,
  handleInputChange: handlePasswordChange,
  handleInputBlur: handlePasswordBlur,
  hasError: passwordHasError,
} = useInput('', (value) => hasMinLength(value, 6));
```

Penjelasan:

- Karena hook dipanggil dua kali, hasilnya diberi **alias** lewat destructuring (`value: emailValue`, dan seterusnya) supaya tidak bentrok.
- Argumen pertama `''` adalah nilai awal.
- Argumen kedua adalah fungsi validasi. Bila ingin menjalankan beberapa pemeriksaan, bungkus dengan fungsi anonim yang menerima `value` dan mengembalikan `true`/`false`, seperti `isEmail(value) && isNotEmpty(value)`. Untuk `hasMinLength` yang butuh argumen kedua, bungkusan juga diperlukan.
- Komponen kini tidak punya state sendiri sehingga `useState` tidak lagi diimpor.

`handleSubmit` dan JSX menjadi ringkas:

```jsx
function handleSubmit(event) {
  event.preventDefault();

  if (emailHasError || passwordHasError) {
    return;
  }

  console.log(emailValue, passwordValue);
}

// <Input label="Email" id="email" type="email" name="email"
//   onBlur={handleEmailBlur} onChange={handleEmailChange}
//   value={emailValue} error={emailHasError && 'Please enter a valid email!'} />
```

Bila ada input yang bermasalah, `handleSubmit` berhenti. Bila tidak, nilai bisa dikirim ke backend.

### Output nyata

Perilakunya sama seperti validasi tiap ketikan dan blur sebelumnya. Mengetik `abc` lalu berpindah kolom:

![Error muncul setelah kehilangan fokus, kini lewat hook useInput](../../assets/img/bab13-useinput-blur.png)

> Demo: `/?demo=bab13&step=useinput` (juga langkah bawaan bila `step` tidak diberikan).

## Library form pihak ketiga

Lecture 267 singkat. Selain menulis semuanya sendiri, ada **library** yang membantu mengambil dan memvalidasi input, misalnya **React Hook Form** dan **Formik**. Instruktur menekankan bahwa seorang developer harus bisa menangani form sendiri dengan efisien (itulah isi section ini), tetapi juga perlu tahu library seperti ini ada dan layak dicoba.

## Ringkasan

- State dan handler yang berulang untuk satu input cocok dijadikan custom hook `useInput(defaultValue, validationFn)`.
- Pakai alias destructuring saat memanggil hook beberapa kali.
- Library seperti React Hook Form dan Formik adalah alternatif yang bisa Anda jelajahi.
