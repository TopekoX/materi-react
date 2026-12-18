# `useActionState`

> **Sesuai video:** Section 18 · lecture 271 (Managing Form-dependent State with useActionState()).

## Pengantar

Bagaimana action menyampaikan daftar galat ke UI? Fungsi action boleh **mengembalikan nilai apa pun** (atau tidak mengembalikan apa pun). Untuk membaca nilai kembaliannya, React menyediakan hook baru **`useActionState`** (React 19+, diimpor dari `react`). Hook ini mengelola **state yang bergantung pada form**.

## Mengembalikan state dari action

```jsx
if (errors.length > 0) {
  return { errors };
}

return { errors: null };
```

- Bentuk objek yang dikembalikan bebas. Di sini ia berisi kunci `errors`: berupa array bila ada galat, atau `null` bila tidak ada.
- `{ errors }` adalah singkatan JavaScript untuk `{ errors: errors }`.

## Memakai `useActionState`

```jsx
const [formState, formAction, pending] = useActionState(signupAction, {
  errors: null,
});

<form action={formAction}>
```

Penjelasan:

- **Argumen 1**: fungsi action (`signupAction`). Itulah sebabnya hook dipanggil setelah fungsi didefinisikan.
- **Argumen 2**: **state awal**, aktif sebelum action pernah dijalankan. Di sini `errors: null`, supaya tidak ada galat yang tampil saat form pertama muncul.
- Hook mengembalikan **array tiga elemen**:
  1. `formState`: state saat ini. Awalnya state awal; setelah action berjalan, isinya adalah nilai yang dikembalikan action.
  2. `formAction`: action versi yang sudah "dibungkus" React sehingga React tahu kapan ia dipanggil. **Inilah yang harus dipasang ke `action`** pada form (bukan `signupAction`).
  3. `pending`: `true` selama form sedang dikirim, `false` sebaliknya. Belum bermakna di sini karena action ini hampir seketika; akan berguna pada action asinkron.

## Menampilkan galat

```jsx
{formState.errors && (
  <ul className="error">
    {formState.errors.map((error) => (
      <li key={error}>{error}</li>
    ))}
  </ul>
)}
```

Hanya bila `formState.errors` tidak `null`, daftar galat dirender, satu `li` per pesan (pesan dipakai sebagai `key`). Instruktur sempat salah menulis kelas `errors`; seharusnya `error` agar sesuai CSS (di bab ini demo memakai kelas yang benar).

## Penting: argumen action berubah

Mula-mula muncul galat `formData.get is not a function`. Penyebabnya: begitu action dilewatkan ke `useActionState`, ia dipanggil dengan cara berbeda. **Parameter pertama menjadi state sebelumnya, dan `formData` menjadi parameter kedua.**

```jsx
function signupAction(prevFormState, formData) {
  // ...
}
```

State sebelumnya disediakan untuk kasus action dipanggil berkali-kali dan Anda ingin membangun state baru dari yang lama. Pada pemanggilan pertama, nilainya adalah state awal. Di sini tidak dipakai, tetapi harus diterima agar `formData` berada di posisi benar.

### Output nyata

Mengirim form dengan sebagian kolom salah:

![Galat tampil, tetapi semua isian ikut hilang](../../assets/img/bab13b-actionstate.png)

Galat tampil ("Please provide both your first and last name." dan "You must agree to the terms and conditions."), tetapi **semua isian ikut kosong**. Instruktur menyebut hal ini: React mengosongkan form setiap kali action dijalankan. Itu pengalaman pengguna yang buruk, dan inilah yang diperbaiki di sub-bab berikutnya.

> Demo: `/?demo=bab13b&step=actionstate`.

## Ringkasan

- `useActionState(action, stateAwal)` mengembalikan `[formState, formAction, pending]`.
- Pasang `formAction` ke prop `action`; `formState` berisi nilai kembalian terakhir action.
- Saat dipakai dengan `useActionState`, action menerima `(prevState, formData)`.
