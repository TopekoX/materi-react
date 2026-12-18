# Validasi saat Submit

> **Sesuai video:** Section 17 · lecture 261 (Validating Input Upon Form Submission).

## Pengantar

Strategi ketiga: periksa isi form hanya **ketika form dikirim**. Ini cocok bila Anda memakai ref (versi `Login.jsx`), karena dengan ref kita memang tidak punya nilai di setiap ketikan. Kodenya lebih sedikit, tetapi umpan baliknya datang lebih lambat.

## Implementasi dengan ref dan satu state

```jsx
const [emailIsInvalid, setEmailIsInvalid] = useState(false);

const email = useRef();
const password = useRef();

function handleSubmit(event) {
  event.preventDefault();

  const enteredEmail = email.current.value;
  const enteredPassword = password.current.value;

  const emailIsValid = enteredEmail.includes('@');

  if (!emailIsValid) {
    setEmailIsInvalid(true);
    return;
  }

  setEmailIsInvalid(false);

  console.log('Sending HTTP request...');
}
```

Penjelasan:

- Awalnya instruktur menamai konstanta `emailIsInvalid`, tetapi bentrok dengan nama state, jadi diubah menjadi `emailIsValid` (cek `includes('@')` tanpa tanda `!`).
- Jika email tidak valid: panggil `setEmailIsInvalid(true)` supaya UI menampilkan error, lalu `return` agar kode setelahnya (misalnya pengiriman HTTP request) tidak dijalankan.
- Jika valid: `setEmailIsInvalid(false)` supaya pesan error yang lama hilang, lalu lanjut. Tanpa baris ini, pesan error akan tertinggal walau sudah valid.
- Error ditampilkan di JSX dengan `div` ber-kelas `control-error`:

```jsx
<div className="control-error">
  {emailIsInvalid && <p>Please enter a valid email address.</p>}
</div>
```

### Output nyata

Menekan Enter dengan email kosong:

![Pesan error tampil setelah submit](../../assets/img/bab13-submission.png)

> Demo: `/?demo=bab13&step=submission`.

!!! note "Catatan tentang `type=\"email\"` (tambahan)"
    Input di kode resmi memakai `type="email"`. Bila Anda mengisi teks tanpa `@` (misalnya `abc`), browser **lebih dulu** menampilkan gelembung validasi bawaan dan `handleSubmit` tidak jalan. Di demo ini, error buatan sendiri baru tampil ketika email dikosongkan, karena nilai kosong lolos dari validasi bawaan browser (tidak ada atribut `required`). Ini pengamatan dari menjalankan demo, bukan dari video.

## Tetap validasi saat submit

Instruktur menutup dengan saran penting: walau Anda sudah memvalidasi tiap ketikan dan blur, **tambahkan juga validasi saat submit**. Pengguna bisa mengabaikan petunjuk Anda dan menekan tombol submit dengan data tidak valid. Tanpa pemeriksaan di `handleSubmit`, data salah itu terus diproses (terlihat di console `StateLogin`). Instruktur tidak menambahkannya di `StateLogin` demi menghemat waktu, tetapi menyebut itu sebaiknya dilakukan.

## Perbandingan ringkas

| Strategi | Keunggulan | Kelemahan |
|---|---|---|
| Tiap ketikan | umpan balik langsung | error terlalu dini |
| Blur | memberi kesempatan mengetik | error bisa tampil terlalu lama (diperbaiki dengan reset `didEdit`) |
| Submit | kode lebih sedikit | umpan balik terlambat |

## Ringkasan

- Validasi saat submit cukup: periksa di `handleSubmit`, set state error, lalu `return` bila tidak valid.
- Setel error kembali ke `false` bila form valid.
- Selalu pertahankan validasi saat submit meskipun sudah ada validasi lain.
