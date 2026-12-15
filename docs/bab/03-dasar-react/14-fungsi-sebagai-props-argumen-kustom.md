# Fungsi sebagai Props & Argumen Kustom

> **Sesuai video:** Section 3 · lecture 50 "Passing Functions as Values to Props" dan lecture 51 "Passing Custom Arguments to Event Functions"

## Pengantar

Sekarang kita ingin konten di bawah tombol berubah saat tombol diklik. Konten itu berada di **komponen `App`**, sedangkan tombol yang diklik berada di komponen **`TabButton`**. Jadi `App` harus tahu tombol mana yang diklik. Dua lecture ini menyelesaikannya dengan dua pola penting.

## Pola 1: oper fungsi lewat prop

Tombol kustom kita hanya membungkus elemen `button` bawaan yang punya prop `onClick`. Idealnya kita bisa memasang fungsi **dari luar** (dari `App`) dan `TabButton` **meneruskannya** ke `button` asli.

Maka `TabButton` menerima prop baru. Karena ini komponen kita sendiri, namanya **bebas** (selain `children` yang khusus). Instruktur memilih **`onSelect`**, dengan sengaja diawali `on`, **konvensi** umum di React untuk prop yang diharapkan berisi **fungsi** yang dipicu oleh suatu event (event bisa klik di tombol seperti ini, atau permintaan HTTP selesai, dan sebagainya).

```jsx
export default function TabButton({ children, onSelect }) {
  return (
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}
```

Di `App.jsx`, kita definisikan fungsi penangannya (dinamai `handleSelect`, mengikuti nama prop) lalu mengopernya:

```jsx
function App() {
  function handleSelect() {
    console.log('Hello World - selected');
  }

  return (
    /* ... */
    <TabButton onSelect={handleSelect}>Components</TabButton>
  );
}
```

Artinya kita **mengoper penunjuk ke fungsi `handleSelect`** ke prop `onSelect`; `TabButton` meneruskannya ke `onClick`, sehingga ketika tombol diklik, fungsi di `App` yang berjalan. Pola ini **sangat umum dan penting**. Hasilnya di console: "Hello World selected" tiap klik. Kita belum mengubah UI, tetapi sekarang event ditangani **di komponen yang akan memperbarui konten** (bereaksi hanya di dalam `TabButton` tidak cukup karena JSX berisi konten ada di `App`).

## Pola 2: argumen kustom lewat arrow function

Kita perlu tahu **tombol mana** yang diklik. Tambahkan parameter `selectedButton` ke `handleSelect`, berisi string pengenal: `'components'`, `'jsx'`, `'props'`, atau `'state'`.

Masalahnya, jika kita hanya mengoper `handleSelect`, **React yang memanggilnya** dan **tidak tahu** bahwa kita ingin pengenal itu (itu logika khusus aplikasi kita). Jadi kita harus **mengatur cara fungsi dijalankan**: oper **arrow function** sebagai gantinya, dan di dalamnya panggil `handleSelect` sendiri dengan argumen yang diinginkan:

```jsx
function handleSelect(selectedButton) {
  console.log(selectedButton);
}

<menu>
  <TabButton onSelect={() => handleSelect('components')}>Components</TabButton>
  <TabButton onSelect={() => handleSelect('jsx')}>JSX</TabButton>
  <TabButton onSelect={() => handleSelect('props')}>Props</TabButton>
  <TabButton onSelect={() => handleSelect('state')}>State</TabButton>
</menu>
```

**Pembahasan:** nilai yang dioper ke `onSelect` sekarang adalah arrow function anonim. Saat baris JSX itu dibaca, **hanya fungsi itu yang didefinisikan, kodenya belum dijalankan**. Ketika tombol diklik, fungsi tersebut dijalankan dan **baru saat itu** `handleSelect('components')` dipanggil, sehingga kita mengendalikan argumennya. Bisa juga memakai fungsi anonim biasa (`function () { ... }`), tetapi arrow function lebih singkat. Ini pola umum bila ingin mengatur argumen yang diterima fungsi penanganan event.

## Output

Klik tiap tombol: console mencetak pengenal yang berbeda.

![Console mencetak pengenal tombol](../../assets/img/bab03-s-event.png)

```text
components
jsx
props
state
```

## Ringkasan

- Komponen kustom menerima fungsi lewat prop berawalan `on` (misalnya `onSelect`) dan meneruskannya ke `onClick`.
- Gunakan arrow function `() => handleSelect('x')` untuk mengontrol argumen.
- Fungsi arrow baru dijalankan saat event terjadi, bukan saat JSX dibaca.
