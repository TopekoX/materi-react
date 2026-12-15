# Objek & Class

> **Sesuai video:** Section 2 · lecture 21 "Revisiting Objects & Classes"

## Pengantar

Setelah fungsi, kita kembali ke nilai, khususnya **objek**. Objek dipakai untuk **mengelompokkan beberapa nilai** menjadi satu. Misalnya ada nama pengguna "Max" dan umur 34. Alih-alih dua variabel terpisah, keduanya dikelompokkan dalam satu objek `user`.

## Membuat objek

Objek dibuat dengan kurung kurawal. Isinya **pasangan kunci-nilai**: kunci disebut **properti** (namanya bebas tetapi mengikuti aturan penamaan dan sebaiknya deskriptif), dipisah titik dua dari nilainya.

```js
const user = {
  name: 'Max',
  age: 34,
  greet() {
    console.log('Hello!');
    console.log(this.age);
  },
};
console.log(user);
console.log(user.name);
user.greet();
```

Nilai properti diakses dengan **notasi titik**: `user.name`. Dalam kasus nyata, nilai seperti `'Max'` tidak di-*hard-code*, melainkan datang dari server atau input HTML.

## Method

Objek juga bisa menyimpan **fungsi**, yang lazim disebut **method**. Ditulis **tanpa** kata kunci `function`: nama, tanda kurung (yang bisa berisi parameter), lalu kurung kurawal. Memanggilnya sama seperti fungsi biasa, lewat notasi titik dan tanda kurung: `user.greet()`.

Di dalam method, kamu bisa mengakses **properti lain milik objek yang sama** lewat kata kunci **`this`**. `this.age` merujuk ke properti `age` dari objek ini. Instruktur mengatakan `this` tidak akan terlalu penting di kursus ini, tetapi tetap merupakan konsep yang perlu diketahui.

## Class: cetak biru objek

Selain membuat objek langsung, kamu bisa membuat **cetak biru** dengan kata kunci **`class`**. Class kemudian dipakai untuk membuat objek sebenarnya. Nama class sebaiknya diawali **huruf kapital**. Pendekatan ini juga tidak banyak dipakai di kursus ini, tetapi disebutkan singkat.

```js
class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log('Hi!');
  }
}
const user1 = new User('Manuel', 35);
console.log(user1);
user1.greet();
```

- **`constructor`** ditulis seperti fungsi biasa; ia menerima parameter (`name`, `age`) dan menyimpannya ke properti objek lewat `this`.
- **`new User('Manuel', 35)`**: kata kunci `new` membuat objek baru berdasarkan cetak biru. Nilai yang dilewatkan menjadi masukan constructor.
- Objek `user1` juga punya method `greet` karena didefinisikan di class.

## Output nyata

Demo (`/?demo=bab02&topic=objek`):

![Objek dan class beserta outputnya](../../assets/img/bab02-objek.png)

```text
{ name: 'Max', age: 34, greet: [Function: greet] }
Max
Hello!
34
User { name: 'Manuel', age: 35 }
Hi!
```

Perhatikan: objek hasil `new User` ditandai dengan nama class `User` di depannya. Format tampilan ini dihasilkan oleh fungsi pemformat di demo yang meniru `console.log`; tampilan di konsol browser sungguhan sedikit berbeda gayanya.

## Ringkasan

- Objek mengelompokkan nilai sebagai pasangan kunci-nilai; diakses dengan notasi titik.
- Fungsi di dalam objek disebut method; `this` merujuk ke objek itu.
- `class` adalah cetak biru; `new` membuat objek dari cetak biru; `constructor` menerima masukan.
