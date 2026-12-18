# Mengambil Nilai: State & Handler Generik

> **Sesuai video:** Section 17 · lecture 255 (Managing & Getting User Input via State & Generic Handlers).

## Pengantar

Cara pertama mengambil isi input adalah **state** dengan two-way binding: setiap ketikan disimpan di state, dan state itu diumpankan kembali ke input lewat prop `value`. Cara ini sudah Anda pelajari di bagian awal kursus; di sini instruktur menunjukkan bagaimana menyederhanakannya untuk form yang punya banyak input.

## Versi 1: satu state per input

Instruktur memulai dengan dua state terpisah:

```jsx
const [enteredEmail, setEnteredEmail] = useState('');
const [enteredPassword, setEnteredPassword] = useState('');

function handleEmailChange(event) {
  setEnteredEmail(event.target.value);
}
// <input onChange={handleEmailChange} value={enteredEmail} />
```

Penjelasan:

- State awal berupa string kosong supaya input mulai kosong.
- `onChange` dipanggil di setiap perubahan (tiap ketikan). React memberi `event`; `event.target` adalah elemen input, dan `event.target.value` adalah teks yang sedang diisi.
- Prop `value` mengembalikan nilai state ke input, jadi tampilan selalu sama dengan state.
- Di `handleSubmit`, nilai bisa dibaca langsung dari state (`enteredEmail`).

Masalahnya: untuk form besar akan ada banyak fungsi handler dan banyak state.

## Versi 2: satu objek state dan satu handler generik

Instruktur menggabungkan semuanya:

```jsx
const [enteredValues, setEnteredValues] = useState({
  email: '',
  password: '',
});

function handleInputChange(identifier, value) {
  setEnteredValues((prevValues) => ({
    ...prevValues,
    [identifier]: value,
  }));
}
```

Penjelasan per bagian:

- `enteredValues` adalah satu objek berisi `email` dan `password` (nama properti bebas).
- Fungsi `handleInputChange` menerima **identifier** (nama properti yang ingin diubah) dan **value**.
- `setEnteredValues` dipanggil dengan **bentuk fungsi**: ia menerima snapshot state sebelumnya (`prevValues`) dan mengembalikan objek baru. Tanda kurung `({ ... })` menegaskan bahwa kita mengembalikan objek, bukan membuka badan fungsi.
- `...prevValues` menyalin properti lama supaya nilai input yang lain tidak hilang.
- `[identifier]: value` adalah sintaks JavaScript untuk **nama properti dinamis**: nama properti diambil dari isi variabel `identifier`.

Menghubungkannya ke input butuh pembungkus fungsi anonim, karena React tidak akan mengirim `identifier`:

```jsx
<input
  id="email"
  type="email"
  name="email"
  onChange={(event) => handleInputChange('email', event.target.value)}
  value={enteredValues.email}
/>
```

Fungsi anonim itulah yang dipanggil React dan menerima `event`. Di dalamnya, kita yang menentukan cara memanggil `handleInputChange`: `'email'` sebagai identifier dan `event.target.value` sebagai value (karena itu `handleInputChange` hanya perlu menerima nilainya, bukan seluruh event). Untuk password, salin dan ganti identifier menjadi `'password'`.

Di `handleSubmit` cukup tulis `console.log(enteredValues)`.

### Output nyata

Mengisi email dan password lalu menekan Enter:

![Objek enteredValues tampil di panel log](../../assets/img/bab13-state-generik.png)

Panel menampilkan `{"email":"test@example.com","password":"rahasia"}`.

> Demo: `/?demo=bab13&step=state`.

## Ringkasan

- State memberi nilai pada setiap ketikan, cocok bila perlu bereaksi tiap ketikan (misalnya validasi).
- Untuk banyak input, pakai satu objek state dan satu handler generik dengan nama properti dinamis `[identifier]`.
- Bungkus handler dengan fungsi anonim agar bisa mengirim identifier.
