# Destructuring

> **Sesuai video:** Section 2 · lecture 23 "Destructuring" dan lecture 24 "Destructuring in Function Parameter Lists" (artikel)

## Pengantar

Dua fitur modern berkaitan dengan array dan objek yang akan sering kamu lihat. Yang pertama adalah **destructuring**: sintaks untuk **menarik nilai keluar** dari array atau objek dan menyimpannya ke variabel atau konstanta terpisah, dengan kode yang jauh lebih singkat.

## Destructuring array

Bayangkan array `userNameData` berisi nama depan dan nama belakang. Tanpa destructuring:

```js
const firstName = userNameData[0];
const lastName = userNameData[1];
```

Dengan destructuring, kita buat dua konstanta dalam satu langkah, dengan **kurung siku di sisi kiri** tanda sama dengan:

```js
const userNameData = ['Max', 'Schwarzmuller'];
const [firstName, lastName] = userNameData;
console.log(firstName);
console.log(lastName);
```

Di sisi kanan kurung siku membuat array; di sisi kiri kurung siku berarti **destructuring**. Nama konstanta **bebas** karena nilai diambil berdasarkan **posisi**: konstanta pertama untuk elemen pertama, kedua untuk elemen kedua, dan seterusnya.

## Destructuring objek

Untuk objek, sisi kiri memakai **kurung kurawal**:

```js
const user = { name: 'Max', age: 34 };
const { name: userName, age } = user;
console.log(userName);
console.log(age);
```

Bedanya: pada objek, nilai diambil berdasarkan **nama properti**, jadi nama di dalam kurung kurawal **harus sama dengan nama properti di objek** (`name`, `age`). Kamu bisa memberi **alias** memakai titik dua: `name: userName` berarti "ambil properti `name`, simpan sebagai `userName`".

Perhatikan perbedaan arti titik dua: saat **membuat** objek (kurung kurawal di sisi kanan), titik dua memisahkan kunci dari nilai. Saat **destructuring** (kurung kurawal di sisi kiri), titik dua memisahkan properti yang diambil dari nama aliasnya.

## Output nyata

Demo (`/?demo=bab02&topic=destructuring`):

![Destructuring array dan objek](../../assets/img/bab02-destructuring.png)

```text
Max
Schwarzmuller
Max
34
```

## Destructuring pada daftar parameter fungsi

> **Catatan kejujuran.** Lecture 24 ("Destructuring in Function Parameter Lists") berbentuk **artikel**, sehingga isinya tidak bisa saya baca dari transkrip. Contoh di bawah berasal dari pengetahuan umum, bukan dari instruktur. Bentuk ini akan sering kamu temui di React karena komponen menerima objek props.

```js
function describeUser({ name, age }) {
  return name + ' (' + age + ')';
}
console.log(describeUser({ name: 'Max', age: 34 }));
```

Parameter fungsi di-*destructure* langsung, sehingga di dalam fungsi `name` dan `age` bisa dipakai sebagai variabel.

## Ringkasan

- Destructuring menarik nilai dari array/objek ke variabel dalam satu langkah.
- Array: kurung siku, berdasarkan posisi, nama bebas.
- Objek: kurung kurawal, berdasarkan nama properti, alias dengan `:`.
