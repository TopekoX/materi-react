# Masalah Prop Drilling

## Pengantar

Di Bab 3 kamu belajar bahwa data dikirim dari induk ke anak lewat **props**. Itu cara yang bagus untuk satu atau dua lapis. Tetapi aplikasi nyata punya banyak lapis komponen. Misalnya sebuah toko: fungsi "tambah ke keranjang" ada di `App`, sementara tombolnya berada di `Product`, tiga lapis di bawahnya.

Agar fungsi itu sampai, setiap komponen di tengah harus **menerima props lalu meneruskannya** padahal mereka sendiri tidak memakainya. Pola melelahkan ini disebut **prop drilling** (mengebor props), seperti mengebor lubang lapis demi lapis sampai menyentuh sasaran.

Sub-bab ini memperlihatkan masalahnya langsung di kode, supaya kamu paham **kenapa** Context dibutuhkan di sub-bab berikutnya. Kode demo: `source/src/demos/bab08-steps` (`/?demo=bab08-steps&step=drilling`).

## Kode

```jsx
function Drilling() {
  const [items, setItems] = useState([]);
  return (
    <div className="card">
      <DrillShop onAddItem={(name) => setItems((p) => [...p, name])} />
      <p>Isi keranjang: <strong>{items.length ? items.join(', ') : '(kosong)'}</strong></p>
    </div>
  );
}

function DrillShop({ onAddItem }) { return <DrillList onAddItem={onAddItem} />; }
function DrillList({ onAddItem }) { return <DrillProduct onAddItem={onAddItem} />; }
function DrillProduct({ onAddItem }) {
  return <button onClick={() => onAddItem('Kopi')}>Tambah Kopi</button>;
}
```

## Pembahasan

- **`useState([])` di komponen paling atas.** State keranjang disimpan di sana karena komponen yang menampilkannya (`<p>Isi keranjang…`) ada di level itu.
- **`onAddItem={(name) => setItems(...)}`.** Fungsi yang mengubah state. Memakai bentuk fungsi `(p) => [...p, name]` agar selalu bekerja dari nilai terbaru (lihat Bab 3 dan 4).
- **`DrillShop` dan `DrillList`.** Dua komponen perantara. Perhatikan: keduanya hanya menerima `onAddItem` lalu mengoper ke anak. Mereka tidak peduli isi fungsinya. Inilah "pengeboran".
- **`DrillProduct`.** Satu-satunya komponen yang benar-benar memakai fungsi, di `onClick`.

### Output nyata

Tombol diklik dua kali:

![Prop drilling: tombol di dasar pohon mengubah keranjang di atas](../../assets/img/bab08-drilling.png)

```text
App → Shop → ProductList → Product (onAddItem melewati 3 komponen)
Tambah Kopi
Isi keranjang: Kopi, Kopi
```

Aplikasinya berfungsi, jadi masalahnya bukan *bug*, tetapi **kerumitan pemeliharaan**.

## Kenapa ini jadi masalah?

```mermaid
flowchart TD
    A["App (punya state + fungsi)"] -- onAddItem --> B[Shop]
    B -- onAddItem --> C[ProductList]
    C -- onAddItem --> D["Product (memakai)"]
    B -.tidak memakai.-> B
    C -.tidak memakai.-> C
```

1. **Komponen perantara tercemar.** `Shop` dan `ProductList` punya props yang bukan urusan mereka. Menggunakannya kembali di tempat lain jadi sulit.
2. **Perubahan merambat.** Menambah satu data baru (misalnya `onRemoveItem`) berarti mengedit semua komponen di jalur.
3. **Sulit dibaca.** Sulit melacak dari mana sebuah props berasal.

Bahkan untuk data yang dibaca di dua cabang berjauhan (misalnya jumlah item di *header* dan tombol *tambah* di bagian bawah), semuanya harus naik ke induk bersama (*lifting state up*, Bab 4) lalu turun lagi lewat banyak lapis.

## Ringkasan

- Prop drilling = meneruskan props lewat komponen yang tidak membutuhkannya.
- Aman untuk 1–2 lapis; menyusahkan bila dalam.
- Solusinya di sub-bab berikutnya: **Context**, yang membuat data tersedia bagi komponen mana pun tanpa melalui perantara.
