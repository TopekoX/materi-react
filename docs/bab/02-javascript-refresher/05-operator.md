# Operator

> **Sesuai video:** Section 2 · lecture 17 "Revisiting Operators"

## Pengantar

**Operator** adalah simbol yang melakukan operasi pada nilai. Dengannya kita bisa menghitung, menggabungkan teks, dan membandingkan nilai. Operator sangat penting karena hasil perbandingan menentukan kode mana yang dijalankan (lihat sub-bab Control Structures).

## Operator matematika dan penggabungan teks

JavaScript bisa menghitung dengan `+`, `-`, `*`, dan `/`. Contoh: `10 / 5` menghasilkan `2`.

Yang perlu diingat: operator **`+` tidak hanya untuk angka**. Ia juga bisa **menggabungkan (concatenate)** dua string menjadi satu string yang lebih panjang. Perbedaan angka dan string adalah string **memakai tanda kutip**.

```js
console.log(10 / 5);
console.log('hello' + 'world');  // helloworld (tanpa spasi, karena tidak ada spasi di string)
```

## Operator perbandingan

`===` (tiga tanda sama dengan) memeriksa **kesamaan** dan menghasilkan nilai **boolean**: `10 === 5` adalah `false`, `10 === 10` adalah `true`. Selain itu ada operator untuk memeriksa lebih besar, lebih kecil, lebih besar atau sama dengan, dan lebih kecil atau sama dengan (`>`, `<`, `>=`, `<=`).

Operator perbandingan sering dipakai bersama kata kunci `if` untuk menjalankan kode secara bersyarat:

```js
if (10 === 10) {
  console.log('Kondisi terpenuhi');
}
```

Kondisi `10 === 10` di sini mubazir karena selalu benar. Pada kasus nyata kamu membandingkan data dinamis seperti masukan pengguna. Instruktur menegaskan bahwa di aplikasi React yang akan dibangun nanti, kondisinya akan lebih masuk akal.

## Output nyata

Demo (`/?demo=bab02&topic=operator`):

![Operator beserta outputnya](../../assets/img/bab02-operator.png)

```text
2
helloworld
false
true
true false
Kondisi terpenuhi
```

## Ringkasan

- `+ - * /` untuk matematika; `+` juga menggabungkan string.
- `===` membandingkan kesamaan dan menghasilkan boolean; ada juga `>`, `<`, `>=`, `<=`.
- Hasil perbandingan dipakai di `if` untuk mengontrol kode yang dijalankan.
