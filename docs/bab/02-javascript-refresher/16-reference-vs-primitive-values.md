# Reference vs Primitive Values

> **Sesuai video:** Section 2 · lecture 30 "Reference vs Primitive Values"

## Pengantar

Konsep penting terakhir: perbedaan antara **nilai primitif** dan **nilai referensi**. Bagian ini sering membingungkan, terutama pertanyaan: *"kenapa saya bisa mengubah array yang disimpan di `const`?"*

## Nilai primitif

String, angka, dan boolean adalah **primitif**. Keistimewaannya: **kita tidak bisa mengubahnya**. Kita memang bisa menimpa variabel dengan nilai baru, tetapi itu **string baru**; string lama di memori dibuang, bukan diedit. Bahkan memanggil method pada string (seperti `concat`) **menghasilkan string baru** alih-alih mengubah yang lama.

```js
let userMessage = 'Hello';
const concatenated = userMessage.concat(' World');
console.log(userMessage);   // Hello (tidak berubah)
console.log(concatenated);  // Hello World (nilai baru)
```

## Nilai referensi

Objek (dan array, yang secara teknis objek) adalah **nilai referensi**. Di variabel, yang disimpan **bukan nilainya**, melainkan **alamat** nilai itu di memori komputer. Array berada di suatu tempat di memori, dan alamat tempat itulah yang disimpan di konstanta.

Saat memanggil `push`, JavaScript menuju alamat tersebut, membuka array di sana, lalu **menambahkan item ke array yang sama**. Isi array di memori berubah, **alamatnya tidak**. Dengan kata lain, `push` **memutasi** array aslinya.

(Untuk primitif, kamu bisa membayangkan string-nya sendiri yang disimpan di variabel. Penjelasan itu, kata instruktur, secara teknis tidak 100% akurat, tetapi cukup sebagai gambaran.)

```js
const hobbies = ['Sports', 'Cooking'];
hobbies.push('Working');
console.log(hobbies); // [ 'Sports', 'Cooking', 'Working' ]
```

## Kenapa ini boleh dengan `const`?

`const` **tidak** berarti nilainya tidak bisa diubah. Artinya **variabelnya tidak bisa ditimpa** (tidak boleh memakai `=` untuk menetapkan nilai baru). Karena yang tersimpan adalah **alamat**, dan alamat tidak berubah saat `push`, aturan `const` tidak dilanggar. Yang diedit adalah isi di balik alamat itu, dan itu diperbolehkan.

```js
try {
  hobbies = ['Baru'];   // error: menimpa konstanta
} catch (error) {
  console.log('Error:', error.message);
}
```

## Output nyata

Demo (`/?demo=bab02&topic=reference`):

![Primitif vs referensi](../../assets/img/bab02-reference.png)

```text
Hello
Hello World
[ 'Sports', 'Cooking', 'Working' ]
Error: Assignment to constant variable.
```

Baris 1-2: string asli tidak berubah, `concat` menghasilkan string baru. Baris 3: `push` mengubah array asli walaupun `hobbies` adalah `const`. Baris 4: menimpa `hobbies` dengan array baru tetap ditolak.

## Ringkasan

- Primitif (string, angka, boolean) tidak bisa diedit; operasi menghasilkan nilai baru.
- Objek/array adalah referensi: variabel menyimpan alamat, dan method seperti `push` mengubah nilai asli di alamat itu.
- `const` melarang **menimpa variabel**, bukan memutasi isi objek/array.
- Pemahaman ini akan penting saat mengelola state di React (Section 4 dan seterusnya).
