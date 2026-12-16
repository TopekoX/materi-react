# Pengantar Section & Proyek Awal

> **Sesuai video:** Section 6 · lecture 106 "Module Introduction & Starting Project"

## Pengantar

Setelah paham cara membuat dan memakai komponen, sekarang waktunya melihat cara **memberi gaya (styling)** pada komponen dan aplikasi React. Section ini bukan kursus CSS; yang dibahas adalah bagaimana CSS diterapkan pada komponen React. Ada beberapa pilihan, masing-masing dengan kelebihan dan kekurangan:

1. **CSS biasa** (vanilla CSS), tanpa paket tambahan.
2. **Inline style**.
3. **CSS Modules**, untuk membatasi (*scoping*) gaya ke komponen tertentu.
4. **Styled Components**, paket *CSS-in-JS* yang populer.
5. **Tailwind CSS**, framework CSS berbasis class utilitas.

Untuk tiap pendekatan dibahas gaya **statis** (tidak pernah berubah) dan gaya **dinamis/bersyarat** (hanya berlaku dalam kondisi tertentu).

## Proyek awal

Instruktur melampirkan proyek awal (lokal atau CodeSandbox). Untuk versi lokal: ekstrak, jalankan `npm install` sekali, lalu `npm run dev`.

Aplikasinya halaman login: header (gambar, judul, paragraf), lalu form email dan password dengan tombol *Create a new account* dan *Sign In*. Tombol-tombol itu belum melakukan apa pun untuk data yang valid. Kalau data tidak valid dan *Sign In* ditekan, input diberi latar kemerahan dan garis tepi merah. Jadi proyek awal sudah punya gaya statis dan bersyarat, semuanya dari CSS biasa.

![Tampilan awal form login](../../assets/img/bab05-mulai.png)

*(demo `bab05-css`, buka `/?demo=bab05-css`)*

!!! note "Versi buku ini"
    Berkas proyek instruktur tidak saya miliki. Di `source/` saya menulis versi sendiri dengan struktur yang sama seperti dijelaskan di video. Teks header (`ReactArt`), logo, warna, dan font adalah buatan sendiri, jadi tampilannya tidak persis sama dengan di video.

### Logika form

Semua demo memakai logika yang sama di `AuthInputs`:

```jsx
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;
```

- Tiga state: isi email, isi password, dan `submitted` (apakah *Sign In* sudah ditekan).
- `handleInputChange` memperbarui state sesuai `identifier`.
- `emailNotValid` dan `passwordNotValid` adalah **nilai turunan**: dihitung ulang setiap render, tidak disimpan sebagai state. Aturannya (mengandung `@`, minimal 6 karakter) adalah pilihan demo ini.

## Ringkasan

- Section 6 membahas CSS biasa, inline style, CSS Modules, Styled Components, dan Tailwind CSS.
- Proyek latihannya adalah form login yang awalnya memakai satu berkas CSS biasa.
