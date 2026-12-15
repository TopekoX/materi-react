# Sintaks Props Alternatif

> **Sesuai video:** Section 3 · lecture 44 "Alternative Props Syntaxes" dan lecture 45 "More Prop Syntaxes" (tanpa transkrip)

## Pengantar

Item konsep yang lain bisa diselesaikan dengan data siap pakai. Di sini kita belajar menggunakan data dari file lain, lalu dua **sintaks lebih ringkas** untuk mengirim dan menerima props. Kamu akan melihat semua bentuk ini di proyek nyata, jadi perlu mengenalnya.

## File `data.js`

Instruktur melampirkan `data.js` (tambahkan di samping `App.jsx`). Isinya **array objek**; tiap objek adalah satu *core concept* dengan `image`, `title`, `description` (gambar diimpor dari folder assets).

```js
export const CORE_CONCEPTS = [
  { image: componentsImg, title: 'Components', description: 'The core UI building block.' },
  { image: jsxImg, title: 'JSX', description: 'Return (potentially) dynamic HTML(ish) code.' },
  { image: propsImg, title: 'Props', description: 'Make components configurable (and reusable).' },
  { image: stateImg, title: 'State', description: 'React-managed data which, when changed, causes the component to re-render.' },
];
```

`CORE_CONCEPTS` adalah **named export**, maka diimpor dengan kurung kurawal: `import { CORE_CONCEPTS } from './data.js';` (ingat sub-bab import/export Bab 2).

## Versi panjang

Ambil elemen array lewat indeks dan akses propertinya. Ini bisa diulang tiga kali dengan indeks 1, 2, 3:

```jsx
<CoreConcept
  title={CORE_CONCEPTS[0].title}
  description={CORE_CONCEPTS[0].description}
  image={CORE_CONCEPTS[0].image}
/>
```

`componentsImg` terpisah boleh dihapus karena gambar sudah ada di data. Cara ini berfungsi tetapi **kodenya panjang**: tidak buruk, tapi kurang optimal.

## Pintasan 1: spread operator pada komponen

Jika nama prop **sama dengan nama properti objek** sumber data, ganti semua atribut itu dengan **kurung kurawal langsung di tag komponen** (bukan sebagai nilai atribut) berisi spread operator:

```jsx
<CoreConcept {...CORE_CONCEPTS[1]} />
```

`...objek` mengeluarkan semua pasangan kunci-nilai objek, lalu ditambahkan sebagai **props**. Hasilnya sama dengan versi panjang, tetapi jauh lebih singkat. Instruktur menyimpan versi panjang agar kamu tetap melihatnya; keduanya valid.

## Pintasan 2: destructuring di daftar parameter

Di dalam komponen, `props.title`, `props.description`, dan seterusnya bekerja, tetapi kamu juga bisa memakai **object destructuring** di parameter:

```jsx
function CoreConcept({ image, title, description }) {
  return (
    <li>
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
    </li>
  );
}
```

Kurung kurawal di parameter ini **tidak ada hubungannya** dengan kurung kurawal di JSX. Di sini artinya: pecah parameter pertama (objek props) dan ambil propertinya **menurut nama**, jadi nama harus sama persis dengan props yang dikirim (`image`, `title`, `description`). Kamu lalu memakai `image`, `title`, dan `description` sebagai variabel mandiri sehingga kode lebih sedikit. Boleh dipadukan dengan versi panjang maupun pendek saat mengirim props.

**Output** (empat item muncul walau hanya ada satu komponen):

![Empat CoreConcept dari satu komponen](../../assets/img/bab03-s-props.png)

> **Catatan jujur.** Lecture 45 ("More Prop Syntaxes", 2 menit) tidak punya transkrip video, sehingga isinya tidak bisa saya baca; bagian di atas bersumber dari lecture 44.

## Ringkasan

- Data dari `data.js` + indeks = versi panjang.
- `{...objek}` di tag komponen = mengirim semua properti sebagai props.
- `function Komponen({ a, b })` = destructuring props di parameter.
