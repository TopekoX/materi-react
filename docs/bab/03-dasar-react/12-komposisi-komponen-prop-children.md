# Komposisi Komponen & Prop children

> **Sesuai video:** Section 3 · lecture 48 "Component Composition: The special 'children' Prop [Core Concept]"

## Pengantar

Cukup soal struktur folder. Kita lanjut ke fitur besar berikutnya: bagian **interaktif** di bawah halaman, berisi tombol-tombol tab. Kita mulai dengan komponen untuk tombol tab, dan di sini ada konsep penting: **component composition** dan prop khusus **`children`**.

## Menyiapkan bagian Examples

Di `App.jsx`, setelah bagian Core Concepts, tambahkan `section` dengan `id="examples"` (untuk styling), `h2` "Examples", dan elemen bawaan **`menu`** (daftar tombol; elemen HTML bawaan yang jarang dipakai).

Karena ada pengulangan (list item + button), kita buat komponen **`TabButton`** (`components/TabButton.jsx`):

```jsx
export default function TabButton() {
  return (
    <li>
      <button>...</button>
    </li>
  );
}
```

Alangkah baik bila kita bisa memakainya dengan **tag pembuka dan penutup**, seperti elemen HTML biasa, dan teks tombol di antaranya:

```jsx
import TabButton from './components/TabButton.jsx';

<menu>
  <TabButton>Components</TabButton>
</menu>
```

Jika disimpan sekarang, **tidak ada error, tetapi tombol kosong dan teks "Components" tidak tampil**. Konten di antara tag komponen **secara bawaan diabaikan**, karena React tidak tahu di mana harus menampilkannya.

## Prop `children`

Setiap komponen kustom menerima objek `props`, **walau tidak ada atribut** (objek itu hampir kosong). Tetapi ada satu prop yang **selalu ada**: **`children`**, prop bawaan khusus dari React. Ia **tidak diisi lewat atribut**; ia berisi **apa pun yang ada di antara tag pembuka dan penutup komponen**, bisa teks seperti ini atau struktur JSX kompleks.

```jsx
export default function TabButton({ children }) {
  return (
    <li>
      <button>{children}</button>
    </li>
  );
}
```

Kamu bisa menulis `props.children`, atau (seperti di sini) destructuring `{ children }`. Sekarang teks "Components" tampil dan tombol bisa diklik (belum melakukan apa-apa).

Pola ini, **komponen yang membungkus komponen atau konten lain**, disebut **component composition**.

## Children atau props biasa?

Pendekatan ini **tidak lebih baik** daripada atribut; tergantung kasus:

- `CoreConcept` cocok memakai banyak atribut, karena butuh beberapa potong data yang disuntikkan ke markup.
- `TabButton` mungkin lebih cocok memakai `children`, karena itu **mirip cara memakai `button` biasa**, lebih mudah dikenali dan lebih dekat ke HTML tanpa React.

Instruktur menunjukkan bahwa memakai prop `label` (`<TabButton label="Components" />` dengan `{label}` di dalamnya) memberi hasil yang sama. Keduanya valid dan akan kamu lihat di proyek nyata; di sini dipilih `children`. Tambahkan juga tombol untuk **JSX**, **Props**, dan **State** (konsep State dipelajari nanti).

![Empat tombol tab dari TabButton](../../assets/img/bab03-s-children.png)

## Ringkasan

- Isi di antara tag komponen tidak tampil kecuali komponen memakai `props.children`.
- `children` adalah prop khusus; namanya tidak bisa diganti.
- Composition (children) dan atribut sama-sama valid; pilih sesuai kasus.
