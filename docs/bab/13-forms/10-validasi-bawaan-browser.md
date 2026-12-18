# Validasi Bawaan Browser

> **Sesuai video:** Section 17 · lecture 262 (Validating Input via Built-in Validation Props) dan lecture 263 (Mixing Custom & Built-in Validation Logic).

## Pengantar

Anda tidak harus menulis semua validasi sendiri. Browser menyediakan **atribut validasi bawaan** untuk elemen form, dan React cukup meneruskannya sebagai prop. Instruktur merekomendasikan ini untuk banyak kasus karena **tidak butuh logika React/JavaScript tambahan**. Untuk mempelajari daftar atribut, cari "HTML form validation" (artikel MDN).

## Atribut `required` dan `minLength`

Instruktur beralih ke form `Signup` dan menambahkan:

```jsx
<input id="email" type="email" name="email" required />
<input id="password" type="password" name="password" required minLength={6} />
```

- `required`: browser menolak submit bila kolom kosong. Browser juga memperhatikan **tipe** input: `type="email"` membuat nilai tanpa format email ditolak (dengan pesan bahwa alamat harus berisi `@`).
- `minLength`: panjang minimum, misalnya password minimal enam karakter.
- Atribut ini juga berlaku untuk `select` dan semua elemen kontrol form, tidak hanya `input`.
- Checkbox yang opsional tidak diberi `required`, tetapi checkbox "terms of use" diberi `required`.

Hasilnya, tiap input yang tidak valid memunculkan pesan dari browser, bukan dari React atau dari kode Anda.

### Output nyata

Menekan Sign up dengan form kosong:

![Gelembung validasi bawaan browser: Please fill out this field](../../assets/img/bab13-builtin.png)

> Demo: `/?demo=bab13&step=builtin`.

## Mencampur validasi bawaan dengan logika sendiri

Tidak ada atribut bawaan untuk "nilai harus sama dengan kolom lain". Bukan berarti kita harus meninggalkan atribut bawaan. Contoh: password dan konfirmasi password harus sama. Instruktur menambahkan state dan pemeriksaan di `handleSubmit`:

```jsx
const [passwordsAreNotEqual, setPasswordsAreNotEqual] = useState(false);

function handleSubmit(event) {
  event.preventDefault();

  const fd = new FormData(event.target);
  const acquisitionChannel = fd.getAll('acquisition');
  const data = Object.fromEntries(fd.entries());
  data.acquisition = acquisitionChannel;

  if (data.password !== data['confirm-password']) {
    setPasswordsAreNotEqual(true);
    return;
  }

  console.log(data);
}
```

Penjelasan:

- Nama input konfirmasi adalah `confirm-password` (mengandung tanda hubung), sehingga harus diakses dengan notasi kurung siku `data['confirm-password']`. Notasi titik tidak bisa karena `-` bukan karakter yang valid untuk nama properti.
- Bila tidak sama: set state menjadi `true` dan `return` agar kode setelahnya tidak jalan.
- Di JSX, di bawah input konfirmasi:

```jsx
<div className="control-error">
  {passwordsAreNotEqual && <p>Passwords must match.</p>}
</div>
```

Instruktur juga menemukan salah ketik: input konfirmasi seharusnya bertipe `password` agar isinya tersembunyi. Katanya, itu sudah diperbaiki di kode yang ia bagikan.

### Output nyata

Semua kolom wajib terisi, tetapi password berbeda (`rahasia1` vs `rahasia2`):

![Pesan Passwords must match muncul dari logika sendiri](../../assets/img/bab13-mixed.png)

> Demo: `/?demo=bab13&step=mixed`.

## Ringkasan

- Atribut bawaan (`required`, `minLength`, `type="email"`) memvalidasi tanpa kode React.
- Untuk aturan lain (misalnya password harus sama), tambahkan logika sendiri di `handleSubmit`; keduanya bisa digabung.
