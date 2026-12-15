# Array & Method Array

> **Sesuai video:** Section 2 · lecture 22 "Arrays & Array Methods like map()"

## Pengantar

Nilai penting lain adalah **array**. Secara teknis array adalah objek, tetapi jenis khusus. Bila objek memakai pasangan kunci-nilai, array hanya berisi **nilai berurutan** yang diakses lewat **posisinya** dalam daftar. Array sangat umum karena kita sering perlu menyimpan **daftar nilai**. Pada aplikasi React contoh di Section 1, ada array `content` yang berisi array lain. Array boleh berisi apa saja: angka, string, objek, bahkan array lain.

## Membuat dan mengakses

Array dibuat dengan **kurung siku**, nilainya dipisah koma. Mengakses elemen memakai kurung siku dengan **indeks**, **dimulai dari 0**.

```js
const hobbies = ['Sports', 'Cooking', 'Reading'];
console.log(hobbies[0]); // Sports (indeks 0)
```

## Method array

Array punya banyak method bawaan, dipanggil dengan notasi titik.

**`push`** menambah item ke akhir array. Setelah `hobbies.push('Working')`, array memiliki empat elemen dan indeks terakhirnya 3.

**`findIndex`** mencari indeks sebuah nilai. Ia menerima **sebuah fungsi** (kasus yang cocok untuk arrow function karena singkat). Fungsi itu menerima minimal satu parameter, misalnya `item`, yang **diisi otomatis** oleh `findIndex` untuk tiap elemen. Fungsi harus mengembalikan `true` bila item yang dicari ketemu, `false` bila tidak.

```js
const index = hobbies.findIndex((item) => item === 'Sports');
console.log(index); // 0
```

Kode ini menjalankan fungsi untuk setiap item, membandingkannya dengan `'Sports'` memakai `===`. Begitu menghasilkan `true`, `findIndex` mengembalikan indeks item itu. Kode ini bisa terasa menantang karena kita **mengoper fungsi ke fungsi lain**; topik itu dibahas lagi di sub-bab "Fungsi sebagai Nilai".

Karena badan arrow function hanya berisi `return`, kamu boleh memperpendeknya menjadi `item => item === 'Sports'` tanpa `return` dan kurung kurawal.

**`map`** mengubah **setiap item** array menjadi item lain, dan **menghasilkan array baru** (array asli **tidak diubah**). Ia juga menerima fungsi yang dijalankan untuk tiap item, dan **nilai kembaliannya** menjadi item baru.

```js
const editedHobbies = hobbies.map((item) => item + '!');
console.log(editedHobbies);
```

`map` akan sering dipakai di kursus ini, terutama di React untuk **menampilkan daftar**: memetakan data menjadi elemen JSX.

`map` bisa mengubah item menjadi **tipe apa saja**, termasuk objek. Untuk mengembalikan objek dari arrow function, **bungkus kurung kurawal dengan tanda kurung**, supaya JavaScript tidak mengira itu badan fungsi:

```js
const objectHobbies = hobbies.map((item) => ({ text: item }));
console.log(objectHobbies);
```

Hasilnya array berisi objek, masing-masing punya kunci `text`.

## Output nyata

Demo (`/?demo=bab02&topic=array`):

![Array dan method map beserta outputnya](../../assets/img/bab02-array.png)

```text
Sports
[ 'Sports', 'Cooking', 'Reading', 'Working' ]
0
[ 'Sports!', 'Cooking!', 'Reading!', 'Working!' ]
[ { text: 'Sports' }, { text: 'Cooking' }, { text: 'Reading' }, { text: 'Working' } ]
```

Perhatikan `editedHobbies` memiliki tanda seru, sedangkan `hobbies` tetap sama (karena `map` tidak mengubah array asli).

## Ringkasan

- Array = daftar berurutan, diakses dengan indeks mulai 0.
- `push` menambah, `findIndex` mencari indeks, `map` mengubah tiap item menjadi array baru.
- Method seperti `findIndex` dan `map` menerima fungsi yang dijalankan untuk tiap item.
- Mengembalikan objek dari arrow function butuh tanda kurung: `=> ({ ... })`.
