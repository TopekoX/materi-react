# Validasi di Dalam Action

> **Sesuai video:** Section 18 · lecture 270 (Adding Validation Checks).

## Pengantar

Setelah action berjalan, langkah wajar berikutnya adalah mengambil **semua** nilai form dan memvalidasinya, karena pengguna bisa saja mengirim form yang tidak lengkap.

## Mengambil semua nilai

```jsx
function signupAction(formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const confirmPassword = formData.get('confirm-password');
  const firstName = formData.get('first-name');
  const lastName = formData.get('last-name');
  const role = formData.get('role');
  const terms = formData.get('terms');
  const acquisitionChannel = formData.getAll('acquisition');
  // ...
}
```

Penjelasan:

- Setiap string di `get(...)` harus sama dengan `name` input (misalnya `confirm-password` dan `first-name`).
- `getAll('acquisition')` dipakai untuk grup checkbox: hasilnya **array** semua nilai yang dicentang (kosong jika tidak ada).

## Mengumpulkan galat dalam array

Instruktur menyiapkan array `errors` kosong dan serangkaian `if`. Ia memakai fungsi dari `util/validation.js`: `isEmail`, `isNotEmpty`, `isEqualToOtherValue`, `hasMinLength`.

```jsx
let errors = [];

if (!isEmail(email)) {
  errors.push('Invalid email address.');
}

if (!isNotEmpty(password) || !hasMinLength(password, 6)) {
  errors.push('You must provide a password with at least six characters.');
}

if (!isEqualToOtherValue(password, confirmPassword)) {
  errors.push('Passwords do not match.');
}

if (!isNotEmpty(firstName) || !isNotEmpty(lastName)) {
  errors.push('Please provide both your first and last name.');
}

if (!isNotEmpty(role)) {
  errors.push('Please select a role.');
}

if (!terms) {
  errors.push('You must agree to the terms and conditions.');
}

if (acquisitionChannel.length === 0) {
  errors.push('Please select at least one acquisition channel.');
}
```

Penjelasan per cek:

- **Email**: bukan alamat email (tanda `!` membalik `isEmail`) menghasilkan "Invalid email address."
- **Password**: kosong (karena hanya ada `isNotEmpty`, kita memeriksa kebalikannya) **atau** kurang dari enam karakter.
- **Kecocokan**: password tidak sama dengan konfirmasi.
- **Nama**: nama depan atau nama belakang kosong.
- **Role** kosong.
- **Terms**: nilai checkbox *falsy* berarti tidak dicentang.
- **Acquisition channel**: array kosong berarti tidak ada yang dicentang.

Banyak langkah, tetapi nilai yang dikirim kini benar-benar dipakai. Langkah berikutnya: menampilkan galat ini kepada pengguna.

> Demo: `/?demo=bab13b&step=validation`.

## Ringkasan

- Ambil semua nilai dengan `formData.get(...)` dan `getAll(...)`.
- Kumpulkan pesan galat dalam array `errors` memakai serangkaian `if`.
