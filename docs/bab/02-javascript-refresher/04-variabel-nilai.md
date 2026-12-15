# Variabel & Nilai

> **Sesuai video:** Section 2 · lecture 16 "Revisiting Variables & Values"

## Pengantar

Pada akhirnya, membangun aplikasi dengan JavaScript atau React adalah soal **data**, yaitu **nilai** yang kamu olah. Tweet yang kamu baca, lokasimu, tempat yang ingin kamu tuju: semuanya data yang harus ditangani kode. Nilai yang bisa kamu tangani antara lain **string**, **angka (number)**, **boolean**, nilai khusus **`null`** dan **`undefined`** (artinya sebuah wadah data belum berisi nilai), dan nilai khusus **objek** (dibahas kemudian).

Sebuah nilai boleh dibuat **langsung di tempat ia dibutuhkan**, misalnya `'Hello world'` sebagai masukan `console.log`. Tetapi sering kali nilai perlu **disimpan**, dan untuk itu kita memakai **variabel**: wadah data bernama.

## Variabel dengan `let`

```js
let userMessage = 'Hello world!';
console.log(userMessage);
console.log(userMessage);
```

Variabel dipakai karena dua alasan: nilai bisa **dipakai ulang** (ditulis sekali, dipakai di banyak tempat, dan bila perlu diubah cukup di satu tempat), dan kode menjadi **lebih mudah dibaca**.

**Aturan penamaan:**

- Gunakan **camelCase**: mulai huruf kecil, tiap kata berikutnya diawali huruf besar (`userMessage`).
- **Tidak boleh** mengandung tanda hubung (`-`) atau spasi. Garis bawah (`_`) boleh tetapi tidak lazim di JavaScript.
- Boleh mengandung angka, **tetapi tidak di awal**.
- Tidak boleh ada karakter khusus seperti `!` atau `?`. Pengecualiannya hanya `$` dan `_`.

## Konstanta dengan `const`

```js
const fixedMessage = 'Tidak boleh diganti';
fixedMessage = 'Mencoba mengganti'; // error
```

`const` bekerja seperti variabel (wadah data), tetapi **tidak boleh ditetapkan ulang**. Mencoba memberi nilai baru menghasilkan error karena nilainya *read-only*. Jika memakai `let`, penetapan ulang dengan tanda sama dengan tunggal (`=`) bekerja normal.

Ada dua filosofi di komunitas JavaScript: sebagian pengembang memakai `const` sebisa mungkin (instruktur termasuk, karena ingin **jelas soal niat**: nilai ini tidak akan ditetapkan ulang), sebagian lain memakai `let` terus karena lebih pendek diketik. Terserah kamu, asal paham bedanya.

## Output nyata

Demo (`/?demo=bab02&topic=variabel`) menjalankan kode di bawah ini sungguhan; error penetapan ulang `const` ditangkap dengan `try/catch` agar pesannya tampil:

![Variabel, let, dan const beserta outputnya](../../assets/img/bab02-variabel.png)

```text
Hello world
Hello world!
Hello world!
Error: Assignment to constant variable.
Nilai baru dengan let
```

Baris keempat adalah pesan error asli dari JavaScript saat `const` ditetapkan ulang. Baris terakhir membuktikan `let` boleh diganti.

## Ringkasan

- Nilai bisa dibuat di tempat atau disimpan di variabel agar dipakai ulang dan kode lebih rapi.
- `let` membuat variabel yang boleh ditetapkan ulang; `const` membuat konstanta yang tidak boleh.
- Nama memakai camelCase; tidak boleh ada spasi, tanda hubung, atau awalan angka.
