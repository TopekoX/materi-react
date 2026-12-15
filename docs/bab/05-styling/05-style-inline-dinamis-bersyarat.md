# Style Inline Dinamis & Bersyarat

Gaya sering harus berubah sesuai kondisi, misalnya input berwarna merah saat salah. Di sini kita lihat cara membuat gaya inline berubah sesuai data.


Lihat ternary di atas: `emailNotValid ? '#f87171' : '#c1b9a4'`.

```jsx
const emailNotValid = submitted && !enteredEmail.includes('@');
const passwordNotValid = submitted && enteredPassword.trim().length < 6;
```

**Pembahasan:**

- `submitted` bernilai `true` setelah *Sign In* ditekan. `&&` memastikan pesan error baru muncul sesudah submit, bukan saat mengetik.
- `emailNotValid` dihitung ulang setiap render dari state: nilai **turunan**, tidak perlu state tersendiri.
- Saat nilainya `true`, ternary memilih warna merah; jika `false`, warna normal.

**Output setelah menekan *Sign In* dengan input kosong:**

Tampilan awal inline style (sebelum tombol *Sign In* ditekan):

![Form inline style, tampilan awal](../../assets/img/bab05-inline-awal.png)

Setelah *Sign In* ditekan dengan input kosong, label dan input menjadi merah:

![Form dengan inline style, label dan input memerah](../../assets/img/bab05-inline-invalid.png)
