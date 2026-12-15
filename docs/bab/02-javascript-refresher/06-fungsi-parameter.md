# Fungsi & Parameter

> **Sesuai video:** Section 2 · lecture 18 "Revisiting Functions & Parameters"

## Pengantar

**Fungsi** adalah konsep JavaScript yang sangat penting. Idenya: kita **mendefinisikan** potongan kode yang **tidak langsung dijalankan**, melainkan nanti saat fungsinya **dipanggil**, dan bisa dijalankan **berkali-kali**. Di React, bahkan salah satu blok bangunan terpentingnya, komponen, berupa fungsi (dipelajari mulai Section 3).

Fungsi dibuat dengan kata kunci `function` atau dengan sintaks arrow function (sub-bab berikutnya). Di sini kita mulai dari `function`.

## Mendefinisikan dan memanggil fungsi

```js
function greet() {
  console.log('Hello!');
}
greet();
greet();
```

Bentuknya: nama fungsi setelah kata kunci `function`, **daftar parameter** dalam tanda kurung (wajib ada walau kosong), lalu kurung kurawal berisi **badan fungsi**. Jika hanya didefinisikan, **tidak terjadi apa-apa** (konsol kosong), karena kode di fungsi belum dipanggil. **Memanggil** fungsi dilakukan dengan menulis nama fungsi diikuti tanda kurung, **tanpa** kata kunci `function`. Dengan dua pemanggilan, "Hello!" tercetak dua kali.

## Parameter

Fungsi bisa menerima **parameter** (nilai masukan), dipisah koma. Parameter hanya tersedia **di dalam fungsi**. Nama fungsi dan parameter mengikuti aturan penamaan yang sama dengan variabel (camelCase).

```js
function greetUser(userName, message = 'Hello!') {
  console.log(userName);
  console.log(message);
}
greetUser('Max');
greetUser('Manuel', 'Hello, what\'s up?');
```

Manfaatnya: satu fungsi yang bisa dipakai ulang dengan **masukan berbeda**. Saat memanggil, berikan nilai untuk tiap parameter.

**Nilai default:** tambahkan `=` pada parameter (`message = 'Hello!'`). Jika pemanggil tidak memberi nilai untuk parameter itu, nilai default dipakai. Jika memberi nilai, default **ditimpa**.

## Mengembalikan nilai dengan `return`

Fungsi tidak hanya menerima masukan, tetapi bisa **mengembalikan** nilai dengan `return`:

```js
function createGreeting(userName, message = 'Hello!') {
  return 'Hi, I am ' + userName + '. ' + message;
}
const greeting1 = createGreeting('Max');
const greeting2 = createGreeting('Manuel', 'Hello, what\'s up?');
console.log(greeting1);
console.log(greeting2);
```

Parameter dan `return` **bekerja terpisah**, tetapi bisa bekerja sama seperti di sini. Fungsi tanpa parameter pun bisa memakai `return`.

Instruktur menekankan soal **penamaan**: nama harus menjelaskan isi (untuk variabel) atau apa yang dikerjakan (untuk fungsi). Karena fungsi ini tidak lagi "menyapa pengguna" tetapi **membuat string sapaan**, ia diganti nama menjadi `createGreeting`. Karena fungsi mengembalikan nilai, hasilnya sebaiknya **disimpan di konstanta** (`greeting1`, `greeting2`) lalu dipakai (di-log), supaya kode lebih terstruktur.

## Output nyata

Demo (`/?demo=bab02&topic=fungsi`):

![Fungsi dan parameter beserta outputnya](../../assets/img/bab02-fungsi.png)

```text
Hello!
Hello!
Max
Hello!
Manuel
Hello, what's up?
Hi, I am Max. Hello!
Hi, I am Manuel. Hello, what's up?
```

Dua baris pertama dari dua pemanggilan `greet()`. Pemanggilan `greetUser('Max')` memakai default "Hello!", sedangkan untuk Manuel default ditimpa.

## Ringkasan

- Fungsi = kode yang didefinisikan sekarang, dijalankan nanti saat dipanggil, boleh berkali-kali.
- Parameter adalah masukan (dipisah koma), bisa punya nilai default.
- `return` mengembalikan nilai; simpan hasilnya di variabel atau konstanta.
- Beri nama yang menjelaskan isi atau tugasnya.
