# Pengantar Section & Kamu Tidak Harus Memakai JSX

> **Sesuai video:** Section 4 · lecture 60 "Module Introduction" dan lecture 61 "You Don't Have To Use JSX!"

## Pengantar

Di Section 3 kita mempelajari dasar-dasar React. Section ini **memperdalam konsep-konsep esensial itu**. Kita meninjau JSX dan bagaimana ia bisa diganti dengan kode non-JSX, melihat lagi komponen dan state, serta bagaimana menyusun pohon komponen dan proyek dengan lebih efisien. Kita juga masuk ke beberapa konsep lanjutan dan pola serta praktik terbaik, terutama untuk state.

Alurnya: kita mulai dengan **aplikasi demo yang sama dari Section 3** untuk memperbaiki kode dan struktur proyeknya sedikit, lalu mengerjakan proyek baru, yaitu **permainan Tic-Tac-Toe** yang dipakai untuk mengeksplorasi konsep lanjutan. Kemudian (Section 5 di kursus) kamu berlatih dengan **Investment Calculator**.

## JSX bukan keharusan

Pada Section 3 dijelaskan bahwa JSX (HTML di dalam JavaScript) adalah fitur **non-standar**, tidak didukung browser, sehingga build process mengubahnya. Secara teori kamu **bisa membuat aplikasi React tanpa JSX**, dan karena itu tanpa build process. Tetapi mayoritas proyek React memakai JSX dan build process, termasuk semua proyek di kursus ini. JSX hanya soal kenyamanan.

Kode JSX di komponen bisa diganti dengan `React.createElement`, yang hanya memakai fitur JavaScript standar:

```jsx
import { createElement } from 'react';

function CreateElementDemo() {
  return createElement(
    'div',
    { id: 'content' },
    createElement('h1', null, 'Halo'),
    createElement('p', null, 'Ditulis tanpa JSX')
  );
}
```

`createElement` menerima tiga hal:

1. **Tipe elemen/komponen** yang dibuat (string seperti `'div'`, atau fungsi komponen).
2. **Objek props** (atribut) untuk elemen itu, atau `null`.
3. **Anak-anak (children)** sebagai argumen ketiga dan seterusnya, yaitu isi di antara tag pembuka dan penutup.

Instruktur juga memperlihatkan bahwa di `index.jsx`, komponen akar bisa dibuat dengan `React.createElement(App)` sebagai ganti `<App />`, dan aplikasi tetap tampil sama tanpa error, karena itu alternatif yang valid.

Kamu bisa memakai pendekatan ini bila butuh proyek tanpa build process, tetapi membuat proyek dengan build process tidak sulit dan kamu tidak perlu menulis kodenya sendiri. JSX **lebih mudah dibaca dan dipahami**, sedangkan cara non-JSX sangat bertele-tele dan tidak intuitif.

**Output (DOM hasil render, dari demo `/?demo=bab04-steps&step=createelement`):**

![DOM hasil createElement](../../assets/img/bab04-s-createelement.png)

## Ringkasan

- JSX adalah gula sintaks; di baliknya `createElement(tipe, props, ...anak)`.
- Tanpa JSX berarti bisa tanpa build process, tetapi kode jauh lebih panjang dan sulit dibaca.
- Di kursus ini, semua proyek memakai JSX.
