# Validasi saat Kehilangan Fokus (Blur)

> **Sesuai video:** Section 17 · lecture 260 (Validating Input Upon Lost Focus (Blur)).

## Pengantar

Strategi kedua: validasi ketika pengguna **selesai** dengan input dan berpindah ke elemen lain. Event bawaan browser untuk itu adalah `blur`. Dengan begitu pengguna diberi kesempatan mengetik lebih dulu sebelum melihat error.

## Melacak apakah input sudah "disentuh"

Kita butuh state tambahan: apakah pengguna sudah mengedit input. Instruktur menamainya `didEdit`.

```jsx
const [didEdit, setDidEdit] = useState({
  email: false,
  password: false,
});

const emailIsInvalid = didEdit.email && !enteredValues.email.includes('@');

function handleInputBlur(identifier) {
  setDidEdit((prevEdit) => ({
    ...prevEdit,
    [identifier]: true,
  }));
}
```

Penjelasan:

- `onBlur` adalah prop event yang dipicu saat input kehilangan fokus. Fungsi `handleInputBlur` menerima identifier input dan menyetel `didEdit[identifier]` menjadi `true`. Polanya sama dengan `handleInputChange`: bentuk fungsi, salin state lama, nama properti dinamis.
- Pemasangan ke input memakai pembungkus fungsi anonim agar identifier terkirim:

```jsx
<input
  id="email"
  type="email"
  name="email"
  onBlur={() => handleInputBlur('email')}
  onChange={(event) => handleInputChange('email', event.target.value)}
  value={enteredValues.email}
/>
```

- `emailIsInvalid` sekarang `didEdit.email && !enteredValues.email.includes('@')`. Error baru bisa tampil setelah pengguna pernah meninggalkan input itu.

Hasilnya: awalnya tidak ada error; mengetik belum memunculkan error; berpindah fokus dengan nilai tidak valid memunculkan error. Mengklik input lalu langsung keluar tanpa mengetik juga memunculkan error. Instruktur menilai ini pengalaman pengguna yang baik.

## Error yang tampil terlalu lama

Kelemahan strategi ini: setelah error muncul, ia baru hilang ketika nilainya valid. Bisa dibilang error bertahan terlalu lama, karena begitu pengguna mulai mengetik lagi ia punya kesempatan baru. Perbaikannya: **setel ulang `didEdit` menjadi `false` setiap kali pengguna mengetik**, di dalam `handleInputChange`:

```jsx
function handleInputChange(identifier, value) {
  setEnteredValues((prevValues) => ({
    ...prevValues,
    [identifier]: value,
  }));
  setDidEdit((prevEdit) => ({
    ...prevEdit,
    [identifier]: false,
  }));
}
```

Sekarang error hilang begitu pengguna mulai mengetik lagi, dan muncul kembali bila kehilangan fokus dengan nilai yang masih salah. Instruktur menyebutnya **kombinasi terbaik**: validasi tiap ketikan digabung validasi saat blur dengan reset status fokus.

### Output nyata

Mengetik `abc` pada email lalu berpindah ke kolom password (blur). Gambar ini diambil dari demo versi akhir (`useinput`), yang menggunakan pola yang sama:

![Error muncul setelah email kehilangan fokus](../../assets/img/bab13-useinput-blur.png)

> Demo versi lecture ini: `/?demo=bab13&step=blur`.

## Ringkasan

- `onBlur` + state `didEdit` membuat error baru muncul setelah pengguna selesai mengisi.
- Reset `didEdit` ke `false` saat mengetik agar error tidak bertahan terlalu lama.
- Menggabungkan validasi tiap ketikan dan blur memberi pengalaman yang baik.
