# Mempertahankan Nilai Input

> **Sesuai video:** Section 18 · lecture 272 (Using User Input) dan lecture 273 (Moving the Action Function out of the Component).

## Pengantar

Karena React mengosongkan form setelah action, semua isian hilang meski hanya satu kolom yang salah. Solusinya: kembalikan juga **nilai yang dimasukkan pengguna** dalam state, lalu pakai untuk mengisi ulang input.

## Mengembalikan `enteredValues`

```jsx
if (errors.length > 0) {
  return {
    errors,
    enteredValues: {
      email,
      password,
      confirmPassword,
      firstName,
      lastName,
      role,
      acquisitionChannel,
      terms,
    },
  };
}

return { errors: null };
```

Penjelasan:

- Nama `enteredValues` bebas. Isinya objek bersarang berisi semua nilai yang sudah diambil.
- Pada keadaan **tanpa galat**, objek `enteredValues` sengaja tidak dikembalikan, sehingga semua input kembali kosong. Itu perilaku yang diinginkan setelah submit sukses. Bila ingin lain, tambahkan `enteredValues` dengan isi yang Anda mau.

## Mengisi ulang input dengan `defaultValue`

```jsx
<input
  id="email"
  type="email"
  name="email"
  defaultValue={formState.enteredValues?.email}
/>
```

- Yang dipakai **`defaultValue`**, bukan `value`. `defaultValue` adalah nilai tempat input dikembalikan setiap kali form di-reset, dan React me-reset form setiap action.
- Tanda `?.` penting: `enteredValues` bisa tidak ada (state awal tidak memilikinya, begitu juga form yang valid). Dengan `?.`, JavaScript hanya membaca `email` jika objeknya ada; bila tidak, hasilnya `undefined` dan input kosong.
- Hal yang sama dilakukan untuk `password`, `confirmPassword`, `firstName`, `lastName`, dan untuk `select` role dengan `defaultValue={formState.enteredValues?.role}`.
- Untuk checkbox, gunakan **`defaultChecked`** dengan pemeriksaan isi array:

```jsx
defaultChecked={formState.enteredValues?.acquisitionChannel.includes('google')}
```

  Hal serupa untuk `'friend'` dan `'other'`. Untuk checkbox terms: `defaultChecked={formState.enteredValues?.terms}`.

### Output nyata

Mengisi email, password, konfirmasi, nama depan, memilih role **Teacher**, mencentang Google, lalu Sign up:

![Isian dipertahankan, tetapi role kembali ke Student](../../assets/img/bab13b-keep-values.png)

Email, nama depan, dan centang Google dipertahankan. Namun dropdown role **kembali ke "Student"**, padahal sudah dipilih Teacher dan `defaultValue` terpasang. Instruktur juga mencatat hal yang sama di videonya: "tampaknya bug" pada elemen `select` dan `useActionState`, dan saat itu ia tidak tahu cara menonaktifkan reset otomatis tersebut. Pengamatan di demo ini cocok dengan video.

Catatan lain dari instruktur: tombol **Reset** kini tampak tidak berbuat apa-apa, padahal tetap bekerja, karena ia mengembalikan input ke `defaultValue` yang **sudah kita ubah**. Bila ingin mengosongkan semua kolom, perlu logika sendiri.

> Demo: `/?demo=bab13b&step=basics`.

## Memindahkan action keluar dari komponen (lecture 273)

Fungsi action tidak harus berada di dalam komponen. Bila tidak memakai props atau state, pindahkan keluar komponen, misalnya tepat di bawah impor, atau bahkan ke berkas lain.

```jsx
import { useActionState } from 'react';
// ...impor validasi...

function signupAction(prevFormState, formData) {
  // ...
}

export default function Signup() {
  const [formState, formAction] = useActionState(signupAction, { errors: null });
  // ...
}
```

Alasannya: komponen jadi lebih ramping, dan action tidak dibuat ulang tiap komponen dirender ulang. Itu belum tentu masalah, tetapi bisa berpengaruh pada aplikasi yang kompleks. Jika action memakai props atau state, ia harus tetap berada di dalam komponen agar bisa mengaksesnya.

## Ringkasan

- Kembalikan `enteredValues` dari action, lalu isi ulang input dengan `defaultValue`/`defaultChecked` dan `?.`.
- React me-reset form setiap action, dan tombol Reset mengembalikan ke `defaultValue` terbaru.
- Dropdown `select` tidak mempertahankan `defaultValue` pada kondisi ini (tercatat di video dan terlihat di demo).
- Pindahkan action keluar komponen bila tidak butuh props/state.
