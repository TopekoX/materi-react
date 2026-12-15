# Spread Operator

> **Sesuai video:** Section 2 · lecture 25 "The Spread Operator"

## Pengantar

Fitur modern kedua yang berkaitan dengan array dan objek adalah **spread operator**, ditulis dengan **tiga titik** (`...`). Fungsinya **menarik semua nilai keluar** dari array atau objek dan menaruhnya sebagai nilai terpisah di tempat lain. Kamu akan menemuinya dari waktu ke waktu di kursus ini.

## Spread pada array

Misalkan kita ingin menggabungkan dua daftar hobi, `hobbies` dan `newHobbies`. Jika kita langsung menaruh keduanya di array baru, hasilnya **array bersarang**:

```js
const hobbies = ['Sports', 'Cooking'];
const newHobbies = ['Reading'];

const nested = [hobbies, newHobbies];
// [ ['Sports', 'Cooking'], ['Reading'] ]
```

Kadang itu yang kita mau, tetapi sering bukan. Dengan spread operator, isi array **ditarik keluar** dan ditambahkan sebagai nilai tunggal (dipisah koma) ke array baru:

```js
const mergedHobbies = [...hobbies, ...newHobbies];
// [ 'Sports', 'Cooking', 'Reading' ]
```

## Spread pada objek

Spread juga tersedia untuk objek. Misalnya objek `extendedUser` yang punya properti `isAdmin` dan ingin menggabungkan properti dari objek `user`:

```js
const user = { name: 'Max', age: 34 };
const extendedUser = {
  isAdmin: true,
  ...user,
};
console.log(extendedUser);
```

Spread menarik semua pasangan kunci-nilai dari `user` dan menambahkannya ke objek baru, di samping `isAdmin`.

## Output nyata

Demo (`/?demo=bab02&topic=spread`):

![Spread pada array dan objek](../../assets/img/bab02-spread.png)

```text
[ [ 'Sports', 'Cooking' ], [ 'Reading' ] ]
[ 'Sports', 'Cooking', 'Reading' ]
{ isAdmin: true, name: 'Max', age: 34 }
```

Baris pertama (array bersarang) dibandingkan dengan baris kedua (hasil spread yang datar) memperlihatkan perbedaannya dengan jelas.

## Ringkasan

- `...nama` menarik nilai/pasangan kunci-nilai keluar dari array/objek.
- Pada array, hasilnya daftar datar, bukan array bersarang.
- Pada objek, menyalin semua properti ke objek baru.
