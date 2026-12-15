# Fungsi di Dalam Fungsi

> **Sesuai video:** Section 2 · lecture 29 "Defining Functions Inside Of Functions"

## Pengantar

Hal lain yang sering muncul di kursus ini: kamu bisa **mendefinisikan fungsi di dalam fungsi**. Pada JavaScript murni hal ini sering terasa kurang masuk akal, tetapi di React akan lebih masuk akal, seperti yang akan terlihat nanti (misalnya fungsi penangan event di dalam komponen).

## Kode

```js
function init() {
  function greet() {
    console.log('Hi');
  }
  greet();
}
init();
```

## Pembahasan

- `init` adalah fungsi biasa, dan di dalamnya didefinisikan fungsi lain bernama `greet`.
- Di dalam `init`, kamu bisa **menjalankan** `greet()`.
- Di luar `init`, kamu **tidak bisa** menjalankan `greet`, karena `greet` ber-**scope** hanya di fungsi `init`. Sama seperti variabel yang didefinisikan di dalam `init` hanya tersedia di dalamnya.
- `init` sendiri bisa dijalankan dari luar karena `init` tidak bersarang di fungsi lain, sehingga ber-scope pada seluruh file.

Dengan kode ini, `init()` dijalankan, `init` memanggil `greet`, dan "Hi" tercetak.

## Output nyata

Demo (`/?demo=bab02&topic=nested`):

![Fungsi di dalam fungsi](../../assets/img/bab02-nested.png)

```text
Hi
```

## Ringkasan

- Fungsi boleh didefinisikan di dalam fungsi lain.
- Fungsi bagian dalam hanya tersedia (scoped) di dalam fungsi pembungkusnya.
- Pola ini sering muncul di komponen React.
