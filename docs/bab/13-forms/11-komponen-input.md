# Komponen `Input` yang Dapat Dipakai Ulang

> **Sesuai video:** Section 17 · lecture 264 (Building & Using a Reusable Input Component).

## Pengantar

Setelah paham cara mengambil dan memvalidasi nilai, instruktur menutup section dengan membuat kode **lebih rapi dan dapat dipakai ulang**. Perhatikan `StateLogin.jsx`: formnya hanya punya dua input, tetapi kodenya sudah banyak, dan JSX untuk email dan password nyaris identik. Ketika JSX berulang, itu tanda untuk membuat **komponen sendiri**.

## `Input.jsx`

```jsx
export default function Input({ label, id, error, ...props }) {
  return (
    <div className="control no-margin">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
      <div className="control-error">{error && <p>{error}</p>}</div>
    </div>
  );
}
```

Penjelasan per bagian:

- Komponen `Input` membungkus satu blok: `div`, `label`, `input`, dan area error.
- `label` adalah teks label, tidak ditulis keras di dalam komponen.
- `id` diambil terpisah karena dipakai dua kali: sebagai `id` input dan sebagai `htmlFor` label.
- `error` adalah pesan galat. Dipakai untuk menentukan **apakah** pesan ditampilkan dan sebagai **isi** pesannya.
- `...props` mengumpulkan semua prop lain (type, name, value, onChange, onBlur, dst.) lalu meneruskannya ke `<input>` dengan `{...props}`. Jadi `type`, `name`, `value`, `onChange`, dan `onBlur` tidak perlu dituliskan satu-satu.

## Memakainya di `StateLogin.jsx`

```jsx
<Input
  label="Email"
  id="email"
  type="email"
  name="email"
  onBlur={() => handleInputBlur('email')}
  onChange={(event) => handleInputChange('email', event.target.value)}
  value={enteredValues.email}
  error={emailIsInvalid && 'Please enter a valid email.'}
/>
```

- `label`, `id`, `type`, dan `name` mengisi apa yang sebelumnya ditulis keras di JSX.
- `onBlur`, `onChange`, dan `value` disalin dari kode lama.
- Prop `error` diisi string bila `emailIsInvalid` bernilai `true`. Bila `false`, nilai `error` juga `false` dan tidak ada pesan.
- Untuk password, instruktur mengulang pola yang sama dan menambahkan `onBlur` (sebelumnya password belum punya). Ia juga menambahkan `passwordIsInvalid`: `didEdit.password` dan panjang password setelah `trim()` kurang dari enam.

Hasilnya perilaku sama seperti sebelumnya, tetapi JSX jauh lebih ramping. (Di video instruktur mengetik teks `Please enter a valid email.`; pada kode resmi yang dipakai demo, teksnya berakhir dengan tanda seru.)

> Demo: `/?demo=bab13&step=input`. Tampilannya sama dengan sub-bab validasi blur.

## Ringkasan

- JSX yang berulang pantas dijadikan komponen. `Input` membungkus label, input, dan pesan error.
- Pola `{label, id, error, ...props}` meneruskan prop sisanya ke elemen input.
