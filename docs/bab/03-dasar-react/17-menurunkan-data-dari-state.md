# Menurunkan & Menampilkan Data dari State

> **Sesuai video:** Section 3 · lecture 54 "Deriving & Outputting Data Based on State"

## Pengantar

Sekarang kita tampilkan konten yang lebih berarti daripada sekadar pengenal tombol. Kita pakai state untuk **menurunkan data**: dari satu nilai state (`selectedTopic`) kita ambil data yang sesuai untuk ditampilkan.

## Data `examples`

Instruktur melampirkan versi terbaru `data.js` yang juga mengekspor konstanta `EXAMPLES`: sebuah **objek** dengan **kunci yang sama dengan pengenal tombol** (`components`, `jsx`, `props`, `state`). Tiap nilainya objek bersarang berisi `title`, `description`, `code`.

```js
export const EXAMPLES = {
  components: {
    title: 'Components',
    description: 'Components are the building blocks of React apps.',
    code: `function Welcome() {
  return <h1>Hello, World!</h1>;
}`,
  },
  jsx: { /* title, description, code */ },
  props: { /* ... */ },
  state: { /* ... */ },
};
```

Impor di `App.jsx`: `import { CORE_CONCEPTS, EXAMPLES } from './data.js';` (di video ditulis `examples`; di proyek ini `EXAMPLES`, hanya selisih nama).

## Menampilkan data

Untuk styling, tambahkan `div` dengan `id="tab-content"`. Di dalamnya: `h3` untuk judul, `p` untuk deskripsi, dan tag **`pre`** dengan elemen **`code`** bersarang untuk contoh kode.

Karena pengenal tersimpan di state, kita bisa **mengakses data secara dinamis** dengan **notasi kurung siku** (sintaks JavaScript standar). Ini hanya bekerja jika nama properti **persis sama** dengan pengenal.

```jsx
<div id="tab-content">
  <h3>{EXAMPLES[selectedTopic].title}</h3>
  <p>{EXAMPLES[selectedTopic].description}</p>
  <pre>
    <code>{EXAMPLES[selectedTopic].code}</code>
  </pre>
</div>
```

`EXAMPLES[selectedTopic]` mengambil objek untuk topik terpilih, lalu `.title`, `.description`, `.code` mengambil propertinya.

## Masalah nilai awal

Jika halaman dimuat, console menunjukkan **error**: state awal masih "Please click a button", dan program mencari properti bernama persis itu di `EXAMPLES`, yang **tidak ada**. Sementara, instruktur mengubah **nilai awal** state menjadi `'components'`:

```jsx
const [selectedTopic, setSelectedTopic] = useState('components');
```

Error hilang dan data Components tampil awal; klik JSX, Props, atau State dan kontennya berganti.

![Konten berganti sesuai tombol](../../assets/img/bab03-s-derived.png)

Di sub-bab berikutnya kita memperbaiki perilaku awalnya agar menampilkan pesan, bukan topik terpilih.

## Ringkasan

- Nilai state bisa dipakai untuk **menurunkan** data lain (`EXAMPLES[selectedTopic]`).
- Notasi kurung siku mengakses properti secara dinamis; nama properti harus cocok dengan pengenal.
- Nilai awal harus valid agar tidak error.
