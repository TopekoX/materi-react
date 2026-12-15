# React vs "Vanilla JavaScript"

Cara terbaik memahami kegunaan React adalah membandingkannya dengan cara lama. Di sini kita membuat aplikasi mini yang **sama persis** dengan dua cara: JavaScript biasa (disebut *vanilla JavaScript*) dan React. Kamu akan melihat kenapa React membuat pekerjaan lebih singkat dan lebih mudah dirawat, serta dua istilah kunci: **imperatif** (menulis langkah-langkah) dan **deklaratif** (menulis hasil yang diinginkan).


Untuk membuktikannya, bayangkan satu aplikasi kecil yang sama dibuat dengan dua cara. Aplikasinya: tiga tombol tab; ketika sebuah tab diklik, tab itu ditandai aktif dan daftar di bawahnya berganti isi.

## Versi JavaScript murni (imperatif)

Ada dua file: `index.html` (struktur halaman) dan `index.js` (perilaku).

**`index.html`**

```html
<body>
  <menu id="tab-buttons">
    <button class="active">Why React?</button>
    <button>Core Features</button>
    <button>Related Resources</button>
  </menu>
  <div id="tab-content"></div>
  <script src="index.js"></script>
</body>
```

**Pembahasan baris demi baris:**

- `<menu id="tab-buttons">`: elemen pembungkus tombol. Atribut `id` dipakai supaya JavaScript mudah menemukannya.
- Tiga `<button>`: tombol tab. Tombol pertama punya `class="active"` karena tab pertama aktif saat halaman dibuka; class ini nanti diberi gaya (warna berbeda) lewat CSS.
- `<div id="tab-content"></div>`: wadah **kosong**. Isi daftar akan dimasukkan ke sini oleh JavaScript.
- `<script src="index.js">`: memuat file JavaScript. Ditaruh di akhir `body` agar elemen di atas sudah ada saat skrip berjalan.

**`index.js`**

```js
const contents = [
  ['Fast & smooth UI', 'Reusable components', 'Large ecosystem'],
  ['Components', 'JSX', 'State'],
  ['Official docs', 'Community', 'Tutorials'],
];

const buttons = document.querySelectorAll('#tab-buttons button');
const tabContent = document.getElementById('tab-content');

function displayContent(items) {
  const list = document.createElement('ul');
  list.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
  tabContent.innerHTML = '';
  tabContent.appendChild(list);
}

function handleClick(event) {
  buttons.forEach((btn) => btn.classList.remove('active'));
  event.target.classList.add('active');
  const index = [...buttons].indexOf(event.target);
  displayContent(contents[index]);
}

buttons.forEach((btn) => btn.addEventListener('click', handleClick));
displayContent(contents[0]);
```

**Pembahasan:**

- `const contents = [...]`: **array di dalam array**. Elemen ke-0 adalah daftar isi untuk tab pertama, elemen ke-1 untuk tab kedua, dan seterusnya. Inilah data aplikasi.
- `document.querySelectorAll('#tab-buttons button')`: mencari **semua** tombol di dalam `#tab-buttons` dan mengembalikannya sebagai daftar (NodeList).
- `document.getElementById('tab-content')`: mengambil wadah konten. Disimpan ke variabel agar tidak dicari berulang.
- `function displayContent(items)`: menampilkan satu daftar ke layar. Di dalamnya:
    1. `document.createElement('ul')` membuat elemen `<ul>` baru di memori (belum tampil).
    2. `items.map(...)` mengubah tiap string menjadi teks `<li>...</li>`, lalu `.join('')` menyambungnya menjadi satu string HTML. Hasilnya dimasukkan lewat `list.innerHTML`.
    3. `tabContent.innerHTML = ''` **mengosongkan** wadah, supaya daftar lama hilang.
    4. `tabContent.appendChild(list)` memasang daftar baru ke wadah sehingga muncul di layar.
- `function handleClick(event)`: dijalankan setiap tombol diklik.
    1. `buttons.forEach(btn => btn.classList.remove('active'))` menghapus penanda aktif dari **semua** tombol.
    2. `event.target.classList.add('active')`: `event.target` adalah tombol yang diklik; class `active` dipasang padanya.
    3. `[...buttons].indexOf(event.target)` mencari urutan tombol tersebut (0, 1, atau 2). Tanda `...` mengubah NodeList menjadi array agar bisa memakai `indexOf`.
    4. `displayContent(contents[index])` menampilkan daftar yang cocok dengan urutan itu.
- `buttons.forEach(btn => btn.addEventListener('click', handleClick))`: memasang "pendengar klik" pada tiap tombol.
- `displayContent(contents[0])`: menampilkan isi tab pertama saat halaman pertama dibuka. Tanpa baris ini, area konten kosong sampai ada klik.

**Kesimpulan:** kita menulis **langkah-langkah** yang harus dilakukan komputer (hapus ini, tambah itu, kosongkan, pasang). Gaya ini disebut **imperatif**. Untuk aplikasi sekecil ini pun langkahnya banyak, mudah ada yang terlupa, dan menambah tombol keempat berarti mengubah HTML, logika klik, dan data sekaligus.

**Output (browser)** versi JavaScript murni, file `source/public/vanilla/index.html` (buka `http://localhost:5173/vanilla/index.html`). Tab pertama aktif saat halaman dibuka:

![Versi JavaScript murni, tab pertama aktif](../../assets/img/bab01-vanilla-awal.png)

Setelah tab "Core Features" diklik:

![Versi JavaScript murni setelah klik tab kedua](../../assets/img/bab01-vanilla-klik.png)

## Versi React (deklaratif)

Di proyek React, `index.html` nyaris kosong.

**`index.html`**

```html
<body>
  <div id="root"></div>
  <script type="module" src="/src/index.jsx"></script>
</body>
```

- `<div id="root">` sengaja kosong. Seluruh UI nanti **dibuat dan dikendalikan React** di dalam div ini.
- `type="module"` menandakan file JavaScript memakai sistem `import`/`export`.

**`src/index.jsx`** — titik awal React.

```jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
```

**Pembahasan:**

- `import { createRoot } from 'react-dom/client'`: mengambil fungsi `createRoot` dari paket `react-dom`, bagian React yang khusus berhubungan dengan DOM browser.
- `import App from './App.jsx'`: mengambil komponen utama kita dari file lain.
- `document.getElementById('root')`: mengambil div kosong tadi.
- `createRoot(...)`: menyatakan "React, kendalikan div ini mulai sekarang".
- `.render(<App />)`: memberi tahu React apa yang ditampilkan di dalamnya. `<App />` terlihat seperti tag HTML, tetapi itu **memanggil komponen `App`** (kita bahas detailnya di bab berikutnya).

**`src/App.jsx`** — seluruh UI.

```jsx
import { useState } from 'react';

const contents = [
  ['Fast & smooth UI', 'Reusable components', 'Large ecosystem'],
  ['Components', 'JSX', 'State'],
  ['Official docs', 'Community', 'Tutorials'],
];

export default function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);

  return (
    <div>
      <menu>
        <button
          className={activeContentIndex === 0 ? 'active' : ''}
          onClick={() => setActiveContentIndex(0)}
        >
          Why React?
        </button>
        <button
          className={activeContentIndex === 1 ? 'active' : ''}
          onClick={() => setActiveContentIndex(1)}
        >
          Core Features
        </button>
        <button
          className={activeContentIndex === 2 ? 'active' : ''}
          onClick={() => setActiveContentIndex(2)}
        >
          Related Resources
        </button>
      </menu>
      <ul>
        {contents[activeContentIndex].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
```

**Pembahasan:**

- `const contents = [...]`: data yang sama seperti versi JavaScript murni.
- `export default function App() {...}`: sebuah **komponen** — fungsi JavaScript biasa yang **mengembalikan tampilan**. `export default` membuatnya bisa diimpor di `index.jsx`.
- `const [activeContentIndex, setActiveContentIndex] = useState(0);`
    - `useState` adalah **hook** React untuk membuat *state*: data yang jika berubah, React menampilkan ulang komponen.
    - `0` adalah nilai awal (tab pertama aktif).
    - `useState` mengembalikan array berisi dua hal: nilai saat ini (`activeContentIndex`) dan fungsi untuk mengubahnya (`setActiveContentIndex`). Pola `const [a, b] = ...` adalah *array destructuring*.
- `return (...)`: yang dikembalikan adalah **JSX**, HTML yang ditulis langsung di dalam JavaScript. Tanda kurung hanya agar bisa ditulis beberapa baris.
- `className={activeContentIndex === 0 ? 'active' : ''}`:
    - di JSX atribut `class` ditulis `className` (karena `class` adalah kata khusus di JavaScript),
    - kurung kurawal `{}` berarti "di sini ada ekspresi JavaScript",
    - ekspresinya: jika tab aktif sekarang adalah 0, pakai class `active`, jika bukan, string kosong.
- `onClick={() => setActiveContentIndex(0)}`: saat tombol diklik, panggil fungsi pengubah state dengan nilai 0. Pendengar klik dipasang **langsung di tombol**, tanpa `querySelector`/`addEventListener`.
- `{contents[activeContentIndex].map(...)}`: ambil daftar yang sesuai state saat ini, lalu `map` mengubah tiap string menjadi `<li>`. Atribut `key` membantu React membedakan item list (dibahas lebih lanjut nanti).

**Perhatikan yang tidak ada:** tidak ada kode "hapus class", "kosongkan wadah", atau "pasang elemen". Kita hanya mendeskripsikan **bagaimana UI seharusnya terlihat untuk setiap nilai `activeContentIndex`**. Saat state berubah, React membandingkan hasil baru dengan yang lama dan memperbarui layar sendiri. Gaya ini disebut **deklaratif**.

**Output (browser)** versi React dengan perilaku yang sama (demo `bab01`, buka `/?demo=bab01`):

![Versi React, tab pertama aktif](../../assets/img/bab01-tab-awal.png)

Perilaku keduanya sama; yang berbeda hanya cara menuliskannya.

```mermaid
flowchart LR
    subgraph Imperatif
    I1[Klik] --> I2[Hapus class lama] --> I3[Tambah class baru] --> I4[Kosongkan & isi ulang list]
    end
    subgraph Deklaratif
    D1[Klik] --> D2[Ubah state] --> D3[React render ulang sesuai state]
    end
```

| | JavaScript murni | React |
|---|---|---|
| Gaya | Imperatif (langkah-langkah) | Deklaratif (target tampilan) |
| Yang kamu tulis | *Cara* mengubah layar | *Seperti apa* layar untuk tiap kondisi |
| Sumber kebenaran | DOM itu sendiri | State |
| Tambah tombol ke-4 | Ubah HTML + logika + data | Tambah satu tombol + satu data |
