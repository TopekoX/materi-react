# Arrow Function

> **Sesuai video:** Section 2 · lecture 19 "Arrow Functions" dan lecture 20 "More on the Arrow Function Syntax" (artikel)

## Pengantar

Selain `function`, JavaScript punya cara kedua membuat fungsi: **arrow function**. Sintaks ini sangat populer untuk **fungsi anonim**, yaitu fungsi yang tidak butuh nama. Contohnya pada aplikasi React di Section 1: tombol-tombol punya atribut `onClick`, dan nilainya adalah fungsi yang dijalankan saat tombol diklik. Di sana instruktur memakai arrow function **tepat di tempat fungsinya dibutuhkan**, tanpa nama.

Fungsi anonim juga bisa ditulis dengan `function` (misalnya `export default function () {...}`), tetapi arrow function lebih singkat.

## Sintaksis

Pada arrow function, kamu **tidak menulis kata kunci `function`**. Yang ada: daftar parameter, **panah** (`=>`), lalu kurung kurawal berisi badan fungsi. Kata kunci `return` masih boleh dipakai.

```js
const createGreeting = (userName, message) => {
  return 'Hi, I am ' + userName + '. ' + message;
};
console.log(createGreeting('Max', 'Hello!'));
```

Arrow function **tidak punya nama di depannya**, jadi selalu anonim. Agar tidak anonim, simpan di konstanta atau variabel bernama (seperti `createGreeting` di atas).

Dalam kursus ini kamu akan melihat **kedua** gaya: memakai `function` dan memakai arrow function. Mana yang dipilih terserah kamu; yang penting tahu keduanya.

## Bentuk singkat

> **Catatan kejujuran.** Lecture 20 ("More on the Arrow Function Syntax") berbentuk **artikel**, bukan video, sehingga isinya tidak bisa saya baca dari transkrip. Bagian di bawah ini berasal dari pengetahuan umum tentang sintaks arrow function, bukan dari kata-kata instruktur. Sebagai konfirmasi, video lecture 22 menyebut kedua bentuk ini (lihat sub-bab Array).

Contoh bentuk lebih singkat:

```js
// satu parameter: kurung boleh dihilangkan
const double = n => n * 2;

// badan hanya berisi return: kurung kurawal dan return boleh dihilangkan
const greetShort = (userName, message) => 'Hi, I am ' + userName + '. ' + message;

// mengembalikan objek: bungkus dengan tanda kurung
const createUser = (name) => ({ name: name, active: true });
```

Bungkus tanda kurung pada kasus objek diperlukan agar kurung kurawal tidak dianggap sebagai badan fungsi. Hal ini juga dijelaskan di video lecture 22 saat `map` mengembalikan objek.

## Output nyata

Demo (`/?demo=bab02&topic=arrow`):

![Arrow function dan bentuk singkatnya](../../assets/img/bab02-arrow.png)

```text
Hi, I am Max. Hello!
Hi, I am Manuel. Hello!
8
{ name: 'Max', active: true }
```

## Ringkasan

- Arrow function: `(parameter) => { badan }`, tanpa kata kunci `function`, selalu anonim kecuali disimpan ke variabel/konstanta.
- Populer untuk fungsi yang didefinisikan di tempat ia dipakai (mis. `onClick`).
- Bentuk singkat memperpendek kode; objek yang dikembalikan harus dibungkus tanda kurung.
