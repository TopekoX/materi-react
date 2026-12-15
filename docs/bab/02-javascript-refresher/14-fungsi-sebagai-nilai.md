# Fungsi sebagai Nilai

> **Sesuai video:** Section 2 · lecture 28 "Using Functions as Values"

## Pengantar

Dari sini kita masuk ke beberapa fitur yang akan dipakai di kursus dan terkadang membingungkan, sehingga instruktur ingin menyegarkannya agar kamu tidak heran saat bertemu nanti. Yang pertama: **fungsi bisa dioper sebagai nilai ke fungsi lain.**

## Contoh dengan `setTimeout`

`setTimeout` adalah fungsi bawaan browser untuk memasang timer. Ia menerima **dua** masukan:

1. **sebuah fungsi** (didefinisikan dengan `function` atau sebagai arrow function),
2. **sebuah angka**: jumlah milidetik JavaScript menunggu sebelum menjalankan fungsi itu.

Kita bisa membuat fungsi itu **terlebih dahulu** secara terpisah, lalu mengopernya:

```js
function handleTimeout() {
  console.log('Timed out');
}
const handleTimeout2 = () => {
  console.log('Timed out ... again');
};

setTimeout(handleTimeout, 2000);
setTimeout(handleTimeout2, 3000);
setTimeout(() => {
  console.log('Timed out (anonymous)');
}, 4000);
```

Arrow function tidak pernah punya nama di depannya, tetapi bisa diberi nama lewat konstanta (`handleTimeout2`).

### Penting: tanpa tanda kurung

Saat fungsi dioper **dengan namanya**, **jangan tambahkan tanda kurung** (`handleTimeout`, bukan `handleTimeout()`). Menulis nama saja berarti **mengoper fungsinya sebagai nilai**, sehingga `setTimeout` bisa menjalankannya nanti. Jika ditulis `handleTimeout()`, fungsi **langsung dijalankan saat itu juga**, dan yang dioper ke `setTimeout` adalah **nilai kembalian**-nya (kalau ada), yang jelas bukan yang kita maksud.

Mendefinisikan fungsi anonim langsung di tempat (alternatif ketiga di atas) sama saja: ia hanya **didefinisikan**, belum dijalankan, lalu dioper.

## Fungsi buatan sendiri juga bisa menerima fungsi

Ini tidak terbatas pada fungsi bawaan seperti `setTimeout`. Fungsi buatan sendiri juga bisa menerima fungsi sebagai parameter:

```js
function greeter(greetFn) {
  greetFn();
}
greeter(() => console.log('Hi'));
```

`greeter` punya parameter `greetFn` yang diharapkan berisi fungsi. Di dalamnya, `greetFn()` dipanggil. Saat kita memanggil `greeter` dan mengoper arrow function yang mencetak "Hi", fungsi itu menjadi nilai `greetFn`, lalu dijalankan di dalam `greeter`. Jadi fungsi di bagian bawah dijalankan **secara tidak langsung**.

## Output nyata

Demo (`/?demo=bab02&topic=fungsi-nilai`):

![Fungsi sebagai nilai](../../assets/img/bab02-fungsi-nilai.png)

```text
(setelah 2000 ms)
Timed out
(setelah 3000 ms)
Timed out ... again
(setelah 4000 ms)
Timed out (anonymous)
Hi
```

> **Catatan jujur.** Di demo, `setTimeout` adalah **tiruan**: ia mencatat jedanya lalu menjalankan fungsinya **langsung**, supaya output bisa ditampilkan sekaligus dan dapat direproduksi. Di browser sungguhan, ketiga pesan muncul setelah jedanya masing-masing (2, 3, 4 detik), sedangkan "Hi" muncul lebih dulu.

## Ringkasan

- Fungsi adalah nilai: boleh disimpan, dan dioper ke fungsi lain.
- Mengoper fungsi dengan namanya, **tanpa tanda kurung**; dengan kurung, fungsi langsung dijalankan.
- Fungsi buatan sendiri juga bisa menerima fungsi dan menjalankannya.
