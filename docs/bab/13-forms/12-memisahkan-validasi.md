# Memisahkan Logika Validasi

> **Sesuai video:** Section 17 · lecture 265 (Outsourcing Validation Logic).

## Pengantar

Merapikan kode tidak berhenti di komponen. Logika validasi juga bisa dipakai di banyak tempat (misalnya di form login dan form daftar), jadi sebaiknya ditulis **sekali** lalu dipakai ulang.

## `util/validation.js`

Proyek awal sudah menyediakan folder `util` dengan `validation.js` berisi contoh fungsi validasi. Anda boleh mengembangkannya.

```js
export function isEmail(value) {
  return value.includes('@');
}

export function isNotEmpty(value) {
  return value.trim() !== '';
}

export function hasMinLength(value, minLength) {
  return value.length >= minLength;
}

export function isEqualsToOtherValue(value, otherValue) {
  return value === otherValue;
}
```

## Memakainya di `StateLogin.jsx`

```jsx
import { isEmail, isNotEmpty, hasMinLength } from '../util/validation.js';

const emailIsInvalid =
  didEdit.email && !isEmail(enteredValues.email) && !isNotEmpty(enteredValues.email);

const passwordIsInvalid =
  didEdit.password && !hasMinLength(enteredValues.password, 6);
```

Penjelasan:

- `isEmail(enteredValues.email)` menggantikan pemeriksaan `includes('@')` yang tertulis langsung.
- Untuk password, `hasMinLength(nilai, 6)` mengembalikan `true` bila panjangnya cukup; tanda `!` dipakai karena kita memeriksa **ketidakvalidan**.
- Perilaku aplikasi tetap sama; yang berubah hanya lokasi logikanya.

> Demo: `/?demo=bab13&step=outsource`.

## Ringkasan

- Pindahkan fungsi validasi ke berkas util agar dipakai ulang di banyak komponen.
- Komponen tinggal memanggil fungsi seperti `isEmail` dan `hasMinLength`.
