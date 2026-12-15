# Props: Membuat Komponen Reusable

> **Sesuai video:** Section 3 · lecture 43 "Making Components Reusable with Props [Core Concept]"

## Pengantar

Salah satu keunggulan utama komponen adalah **bisa dipakai ulang**. Komponen `Header` bisa dipakai berkali-kali, tetapi itu tidak terlalu masuk akal. Wajar saja ada komponen yang secara teori reusable namun hanya dipakai sekali.

Yang lebih sering: komponen yang **dipakai berkali-kali dengan data berbeda**, seperti empat item *core concept*. Seperti fungsi JavaScript yang dipakai ulang dengan **parameter** berbeda, komponen pun butuh **data masukan**. Untuk itu React punya konsep **props**: cara **mengirim data ke komponen** lalu memakainya di sana.

## Membuat komponen `CoreConcept`

Instruktur menambah fungsi komponen baru (masih di `App.jsx`) bernama `CoreConcept`, berisi item daftar dengan gambar, judul `h3`, dan deskripsi, dengan data placeholder:

```jsx
function CoreConcept(props) {
  return (
    <li>
      <img src={props.image} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </li>
  );
}
```

Di `App`, tambahkan bagian untuk konsep (id `core-concepts` untuk keperluan styling di `index.css`, jadi tulis ID dengan benar), berisi `h2` "Core Concepts" dan daftar tak berurut:

```jsx
import componentsImg from './assets/components.png';

<section id="core-concepts">
  <h2>Core Concepts</h2>
  <ul>
    <CoreConcept
      title="Components"
      description="The core UI building block."
      image={componentsImg}
    />
  </ul>
</section>
```

## Mengirim props

Kamu cukup **menambahkan atribut kustom** ke komponen kustom. Karena itu komponenmu sendiri, **nama atribut sepenuhnya bebas**. Di React atribut seperti itu disebut **prop** (konsep ini disebut *props*, dari *properties*).

- `title` dan `description` diisi string.
- `image` perlu nilai dinamis, jadi memakai kurung kurawal `image={componentsImg}` (gambar diimpor seperti di sub-bab sebelumnya).
- Kamu bisa mengirim **jenis nilai apa pun**: string, angka (misalnya `2`), objek, array, apa saja.

## Menerima props

Pada fungsi JavaScript biasa kita menambah parameter. Pada fungsi komponen **hampir sama, tetapi hanya menerima satu parameter**, yang lazim dinamai **`props`** (boleh nama lain, tetapi konsepnya bernama props sehingga nama ini yang dipilih).

Parameter itu **diisi oleh React**, bukan oleh kita, karena React-lah yang menjalankan fungsi komponen. Nilainya adalah **sebuah objek** berisi semua atribut kustom sebagai **kunci**, dan nilai atribut sebagai **nilai**. Maka `props.image`, `props.title`, `props.description` memberi nilai-nilai itu. **Kunci yang dipakai saat mengirim harus sama dengan yang dibaca** (kalau dikirim sebagai `img`, bacanya `props.img`).

Dengan demikian item pertama tampil. Komponen yang sama bisa dipakai di tempat lain dengan data berbeda: misalnya ubah `title` item kedua menjadi "props", hasilnya menampilkan "props".

![Komponen CoreConcept dengan props](../../assets/img/bab03-s-props.png)

## Ringkasan

- Props = data masukan komponen lewat atribut kustom.
- Komponen menerima **satu** parameter berupa objek (`props`); React yang mengisinya.
- Nilai props bisa apa saja; nama atribut bebas dan harus cocok saat dibaca.
