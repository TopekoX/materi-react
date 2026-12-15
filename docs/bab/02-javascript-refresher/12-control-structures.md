# Control Structures

> **Sesuai video:** Section 2 · lecture 26 "Revisiting Control Structures"

## Pengantar

**Control structure** (struktur kendali) mengatur **kode mana yang dijalankan**, dan berapa kali. Dua yang terpenting adalah `if` dan perulangan `for`.

## `if`, `else if`, dan `else`

Kata kunci `if` membuat *if statement*: kode di dalamnya **hanya dijalankan bila kondisinya terpenuhi**. Kamu bisa menambah **`else`** untuk kode bila kondisi tidak terpenuhi, dan **`else if`** untuk memeriksa kondisi lain. `else if` boleh sebanyak yang dibutuhkan, tetapi hanya **satu** `else`.

Memeriksa nilai yang di-*hard-code* tidak bermakna (selalu benar atau selalu salah). Di kasus nyata, kamu memeriksa konten yang tidak diketahui sebelumnya. Instruktur memakai fungsi bawaan browser **`prompt`**, yang menampilkan kotak dialog untuk meminta masukan pengguna, lalu membandingkannya dengan `===`:

```js
const password = prompt('Your password:');

if (password === 'Hello') {
  console.log('Hello works!');
} else if (password === 'hello') {
  console.log('Hello with lowercase h works!');
} else {
  console.log('Access not granted.');
}
```

Jika pengguna mengetik "Hello" (H besar), kondisi pertama terpenuhi dan hanya `console.log('Hello works!')` yang berjalan. Jika mengetik teks lain, kode di `else` yang berjalan. Itulah mengapa `if` disebut *control structure*: ia **mengendalikan** kode mana yang dieksekusi.

> **Penyesuaian di project.** `prompt` membuka dialog browser dan tidak bisa dijalankan otomatis untuk demo yang bisa direproduksi, jadi di demo nilainya di-*hard-code* (`const password = 'Hello'`). Logika `if` sama persis.

## Perulangan `for...of`

Jenis perulangan penting lain adalah `for` yang **menelusuri array**:

```js
const hobbies = ['Sports', 'Cooking'];
for (const hobby of hobbies) {
  console.log(hobby);
}
```

Kata kunci `of` memberi tahu JavaScript untuk membuat **konstanta baru (`hobby`) untuk setiap item** array, dan menjalankan kode di dalam kurung kurawal sebanyak yang dibutuhkan untuk melalui semua elemen. Untuk dua elemen, kodenya berjalan **dua kali**: pertama dengan `hobby` bernilai `'Sports'`, kedua `'Cooking'`.

## Output nyata

Demo (`/?demo=bab02&topic=control`):

![If dan for-of beserta outputnya](../../assets/img/bab02-control.png)

```text
Hello works!
Sports
Cooking
```

## Ringkasan

- `if` / `else if` / `else` memilih kode yang dijalankan berdasarkan kondisi (satu `else`, `else if` sebanyak perlu).
- `for (const item of array)` menjalankan kode untuk tiap elemen array.
