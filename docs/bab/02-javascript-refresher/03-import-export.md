# `import` & `export`

> **Sesuai video:** Section 2 · lecture 15 "import & export"

## Pengantar

Di kursus ini kita akan **mengimpor dan mengekspor banyak hal**. Pada aplikasi React, seperti pada proyek JavaScript lanjutan umumnya, praktik terbaiknya adalah **memecah kode ke banyak file** supaya mudah dirawat dan dikelola. Pemecahan itu dilakukan dengan kata kunci `import` dan `export`.

Prasyaratnya: file harus dimuat sebagai modul (`<script type="module">`, dari sub-bab sebelumnya).

Semua contoh di bawah mengikuti contoh instruktur: file `util.js` (menyediakan nilai) dan `app.js` (memakainya). Kode dijalankan di demo `source/src/demos/bab02`.

## Named export

Di `util.js`, ada variabel `apiKey` berisi string kunci API (contoh fiktif, misalnya kunci yang diperlukan untuk mengirim permintaan HTTP ke backend). Variabel dibuat dengan `let` (dibahas di sub-bab variabel). Agar bisa dipakai file lain, tambahkan kata kunci **`export`** di depannya:

```js
// util.js
export let apiKey = 'abc123xyz';
```

Di `app.js`, kita **impor** dengan:

```js
// app.js
import { apiKey } from './util.js';
console.log(apiKey);
```

Pembahasan:

- **Kurung kurawal `{ }`** wajib. Di dalamnya ditulis **nama** hal yang diekspor. Jika yang diekspor adalah fungsi, yang ditulis nama fungsinya. Di sini nama variabelnya. **Huruf besar-kecil berpengaruh**, karena JavaScript *case sensitive*.
- **`from`** memberi tahu dari file mana impor dilakukan. Path berada di antara tanda kutip (tunggal atau ganda, sama saja).
- **Path relatif**: `./` berarti folder yang sama; `../` berarti naik satu folder.
- **Ekstensi `.js`**: pada JavaScript biasa harus ditulis. Pada proyek React **biasanya dihilangkan**, karena build process menambahkannya. Di kursus ini (proyek React) ekstensi tidak ditulis; di contoh vanilla ini ditulis.
- Agar `import`/`export` berfungsi di JavaScript biasa, **wajib** `type="module"` pada tag script. Pada proyek React kamu tidak akan menemukan atribut itu di script yang disisipkan, karena build process **menggabungkan** semua file (yang kamu pisah saat development) menjadi satu atau beberapa file besar, lalu mengimpornya dengan sintaks lama dalam urutan yang benar. Hal ini dilakukan supaya kode juga jalan di browser yang tidak mendukung `import`/`export` secara native, dan supaya browser tidak mengunduh puluhan file kecil, melainkan beberapa file besar yang lebih efisien.

## Default export

Selain *named export*, ada **default export**: tambahkan kata kunci `default`. Setelahnya **tidak membuat variabel** dan **tidak memberi nama**; kamu hanya mengekspor sebuah nilai.

```js
// util.js
export default 'Nilai default dari util.js';
```

Aturannya:

- **Hanya boleh satu** default export per file. Menambah yang kedua menyebabkan error.
- *Named export* (tanpa `default`) boleh **sebanyak apa pun**. Keduanya boleh dicampur: satu default ditambah beberapa named.

Karena nilai default tidak bernama, saat mengimpor kamu **tidak memakai kurung kurawal** dan **memberi nama sesukamu**:

```js
import defaultValue from './util.js';
console.log(defaultValue);
```

Default export umum dipakai bila sebuah file hanya mengekspor satu hal. Hal itu akan sering kamu temui di React: **satu file berisi satu komponen** (sebuah fungsi JavaScript), yang lazim diekspor sebagai default. Tapi pilihan gaya ini sepenuhnya terserah.

## Mengimpor beberapa named export, dan alias

Jika ada beberapa *named export*, impor semuanya dalam satu `{ }` dipisah koma. Kamu bisa menggabungkan impor default dan named:

```js
import defaultValue, { apiKey, abc as content } from './util.js';
```

Kata kunci **`as`** membuat **alias**: `abc as content` berarti nilai `abc` dari `util.js` dipakai dengan nama `content` di file ini. Nama aslinya `abc`, hanya nama pemakaiannya yang berubah.

## Mengelompokkan semuanya ke satu objek

Alternatifnya, impor **semua** sekaligus sebagai satu objek dengan `* as`:

```js
import * as util from './util.js';
console.log(util.apiKey, util.abc, util.default);
```

Semua yang disediakan `util.js` dikelompokkan ke dalam objek `util`. Named export diakses lewat notasi titik (`util.apiKey`), dan **default export tersedia di properti bernama `default`** (`util.default`).

## Kode lengkap dan output nyata

```js
// util.js
export let apiKey = 'abc123xyz';
export const abc = 'Ini nilai abc';
export default 'Nilai default dari util.js';

// app.js
import defaultValue, { apiKey, abc as content } from './util.js';
import * as util from './util.js';

console.log(apiKey);
console.log(content);
console.log(defaultValue);
console.log(util.apiKey, util.abc, util.default);
```

Output yang dihasilkan demo (`/?demo=bab02&topic=import-export`), memakai modul `util.js` sungguhan:

![Kode import/export dan outputnya](../../assets/img/bab02-import-export.png)

```text
abc123xyz
Ini nilai abc
Nilai default dari util.js
abc123xyz Ini nilai abc Nilai default dari util.js
```

Perhatikan baris kedua: `content` berisi nilai `abc` (alias). Baris keempat membuktikan bahwa `util` adalah objek berisi `apiKey`, `abc`, dan `default`.

## Ringkasan

- `export` di depan deklarasi membuatnya bisa dipakai file lain; `import { nama } from 'path'` memakainya.
- `export default` hanya boleh satu per file; diimpor tanpa kurung kurawal dengan nama bebas.
- `as` membuat alias; `* as nama` mengelompokkan semua ekspor ke satu objek (default ada di `.default`).
- Di JavaScript biasa wajib `type="module"` dan menulis ekstensi `.js`; di proyek React keduanya ditangani build process.
