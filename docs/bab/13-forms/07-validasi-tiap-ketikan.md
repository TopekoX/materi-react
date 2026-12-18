# Validasi pada Setiap Ketikan

> **Sesuai video:** Section 17 · lecture 259 (Validating Input on Every Keystroke via State).

## Pengantar

Strategi validasi pertama: periksa input **setiap kali pengguna mengetik**. Ini memberi umpan balik langsung, tetapi seperti yang akan terlihat, ada kelemahan.

## Hanya mungkin dengan state

Untuk bereaksi pada tiap ketikan, kita harus mendengarkan semua perubahan input. Karena itu pendekatan ini butuh **state** (versi `StateLogin.jsx`). Dengan ref atau `FormData`, nilai baru tersedia saat form di-submit, bukan di setiap ketikan. Instruktur lalu mengimpor `Login` dari `StateLogin.jsx` di `App.jsx`.

## Nilai terhitung `emailIsInvalid`

```jsx
const emailIsInvalid = enteredValues.email !== '' && !enteredValues.email.includes('@');
```

Penjelasan bertahap:

1. Mulanya: `const emailIsInvalid = !enteredValues.email.includes('@');`. Ini nilai **terhitung** yang dihitung ulang tiap komponen dirender (misalnya karena email berubah). Hasilnya `true` bila email tidak mengandung `@`.
2. Pesan error ditampilkan di bawah input:

```jsx
<div className="control-error">
  {emailIsInvalid && <p>Please enter a valid email address.</p>}
</div>
```

   `control-error` adalah kelas CSS yang sudah disiapkan di `index.css` proyek awal.
3. Masalah: pesan error sudah tampil sejak awal, padahal pengguna belum sempat mengetik. Perbaikannya: tambahkan syarat `enteredValues.email !== ''` sehingga input kosong tidak dianggap tidak valid.

### Output nyata

Mengetik `abc` (tanpa `@`):

![Pesan error muncul saat mengetik abc](../../assets/img/bab13-keystroke.png)

> Demo: `/?demo=bab13&step=keystroke`.

## Dua masalah yang tersisa

Instruktur menunjukkan bahwa solusi ini belum sempurna:

1. Bila pengguna mengisi email yang valid lalu **menghapusnya** sampai kosong, tidak ada pesan error, karena kondisi `!== ''` membuat input kosong tak pernah dianggap salah.
2. Pesan error muncul **segera setelah pengguna mulai mengetik**, padahal ia belum sempat memasukkan nilai yang benar. Inilah arti "error muncul terlalu dini".

Itulah alasan kita mencoba validasi saat kehilangan fokus.

## Ringkasan

- Validasi tiap ketikan butuh state, dan nilai `emailIsInvalid` dihitung dari state itu.
- Kelemahan: error muncul terlalu dini, dan input kosong menimbulkan kasus khusus.
