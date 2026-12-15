# Memanipulasi DOM, Bukan dengan React!

> **Sesuai video:** Section 2 · lecture 27 "Manipulating the DOM - Not With React!"

## Pengantar

Salah satu kekuatan JavaScript adalah kemampuannya **menjangkau halaman web yang sudah dimuat**, lalu membaca atau mengubahnya saat berjalan. Namun di kursus ini kamu **hampir tidak akan** memilih elemen DOM secara manual lewat kode JavaScript untuk dibaca atau diubah. Kenapa? Karena **React yang melakukannya untukmu**. Kode React ditulis dengan gaya **deklaratif**, seperti yang dipelajari di Section 1: kamu menjelaskan hasil akhir yang diinginkan, React yang mengubah DOM.

## Cara klasik (yang tidak akan kita pakai)

Memilih elemen dengan `querySelector`, lalu memanipulasinya, misalnya menghapus elemen dari layar:

```js
document.querySelector('ul').remove();
```

Demo `source/public/bab02/dom.html` menampilkan daftar hobi dengan tombol yang menjalankan baris di atas.

## Output nyata

Sebelum tombol *Hapus daftar* ditekan (`/bab02/dom.html`):

![Halaman dengan daftar](../../assets/img/bab02-dom-sebelum.png)

Setelah ditekan, elemen `<ul>` hilang dari DOM:

![Daftar sudah dihapus](../../assets/img/bab02-dom-sesudah.png)

```text
document.querySelector('ul') === null   // true setelah dihapus
```

Cara ini imperatif: kamu memerintahkan langkah demi langkah. Di React kamu cukup mengubah data atau state dan React yang menyesuaikan tampilan.

## Ringkasan

- JavaScript bisa membaca dan mengubah DOM langsung (`querySelector`, `remove`, dll.).
- Dengan React, kita tidak melakukannya manual; React mengelola DOM berdasarkan kode deklaratif kita.
