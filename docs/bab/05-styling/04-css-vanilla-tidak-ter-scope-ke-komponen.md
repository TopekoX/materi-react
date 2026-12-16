# CSS Vanilla Tidak Ter-scope ke Komponen

> **Sesuai video:** Section 6 · lecture 109 "Vanilla CSS Styles Are NOT Scoped To Components!"

## Pengantar

Karena `Header.css` diimpor di `Header.jsx`, wajar kalau kita mengira aturannya hanya berlaku untuk header. **Ternyata tidak.**

## Percobaan

Hapus awalan `header` pada aturan paragraf sehingga menyasar semua `<p>`, dan ubah warnanya menjadi merah agar jelas:

```css
/* Sengaja tanpa awalan "header": selector ini mengenai SEMUA <p> */
p { color: red; text-align: center; }
```

Lalu tambahkan paragraf sementara di `AuthInputs`, di atas tombol:

```jsx
<p>Some text</p>
```

**Output** (`/?demo=bab05-css&step=scope`):

![Paragraf di AuthInputs ikut merah dan label ikut ke tengah](../../assets/img/bab05-scope.png)

Paragraf `Some text` berada di komponen lain, tetapi ikut merah. Label email dan password juga berpindah ke tengah, karena label dan input dibungkus `<p>`.

## Kenapa begitu?

Semua gaya itu pada akhirnya hanya disuntikkan Vite ke `<head>`, sehingga berlaku **global** untuk seluruh halaman. File CSS tidak "menjadi milik" komponen yang mengimpornya. Ini tidak selalu jadi masalah, tetapi harus diingat.

Setelah percobaan, instruktur mengembalikan warnanya dan menghapus paragraf sementara itu.

## Ringkasan

- Memecah CSS ke banyak file **tidak** membuat gaya menjadi lokal.
- Selector seperti `p` mengenai semua paragraf di halaman.
