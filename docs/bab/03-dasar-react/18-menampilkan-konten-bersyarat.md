# Menampilkan Konten Bersyarat

> **Sesuai video:** Section 3 · lecture 55 "Rendering Content Conditionally"

## Pengantar

Awalnya halaman menampilkan data Components. Itu tidak salah, tetapi mungkin kita lebih suka menampilkan **teks informasi**: "Please select a topic." saat belum ada topik terpilih. Maka nilai awal state dikosongkan (string kosong, `null`, atau tidak diisi sama sekali, seperti `useState()`). Tetapi kini halaman error lagi, sehingga kita perlu **menampilkan konten secara bersyarat**, sesuatu yang akan kamu lakukan **sangat sering** di React. Ada beberapa pendekatan, dan semuanya muncul di proyek nyata.

Tujuan: tampilkan `<div id="tab-content">` **hanya jika** ada topik terpilih; jika tidak, tampilkan paragraf cadangan.

## Cara 1: ekspresi ternary

```jsx
{!selectedTopic ? <p>Please select a topic.</p> : null}

{selectedTopic ? (
  <div id="tab-content">
    {/* judul, deskripsi, kode */}
  </div>
) : null}
```

- `!selectedTopic` memeriksa apakah nilainya **bukan truthy** (alternatif yang lebih singkat dari `selectedTopic === undefined`).
- `null` boleh ditampilkan di JSX, dan artinya **tidak ada yang dirender**.
- Karena dua kondisi saling berlawanan, kamu bisa **menggabungkannya** menjadi satu ternary: `{selectedTopic ? <div>...</div> : <p>Please select a topic.</p>}`.

## Cara 2: operator `&&`

Tulis lebih ringkas dengan menghilangkan cabang "else":

```jsx
{!selectedTopic && <p>Please select a topic.</p>}

{selectedTopic && (
  <div id="tab-content">
    {/* ... */}
  </div>
)}
```

Ini memanfaatkan trik JavaScript: operator `&&` **menghasilkan nilai setelahnya jika kondisi di depannya benar**. Bila tidak ada topik terpilih, paragraf tampil; jika ada, `div` yang tampil. Dua bagian terpisah ini kadang lebih mudah dibaca daripada satu ternary besar.

## Cara 3: simpan JSX di variabel

JSX tidak hanya bisa di-`return`; ia **nilai biasa** yang boleh disimpan di variabel atau konstanta. (Ini bukan state, jadi tidak bermasalah seperti sebelumnya.)

```jsx
let tabContent = <p>Please select a topic.</p>;

if (selectedTopic) {
  tabContent = (
    <div id="tab-content">
      <h3>{EXAMPLES[selectedTopic].title}</h3>
      <p>{EXAMPLES[selectedTopic].description}</p>
      <pre>
        <code>{EXAMPLES[selectedTopic].code}</code>
      </pre>
    </div>
  );
}

return (
  <div>
    {/* ... menu ... */}
    {tabContent}
  </div>
);
```

Variabel diatur **sebelum** `return`, lalu dipakai di bawah `menu`. Hasilnya JSX yang **lebih ramping**, dengan fungsi yang sama, hanya memakai `if` dan satu variabel. Ketiga cara valid; pilih sesuai selera.

**Output:**

Awal (belum ada topik terpilih):

![Awal: Please select a topic](../../assets/img/bab03-s-cond-awal.png)

Setelah klik "JSX":

![Setelah klik JSX](../../assets/img/bab03-s-cond-jsx.png)

## Ringkasan

- Tiga cara: ternary, operator `&&`, dan variabel berisi JSX dengan `if`.
- `null` di JSX = tidak merender apa-apa.
- Ketiganya hasilnya sama; pilih yang paling terbaca bagimu.
