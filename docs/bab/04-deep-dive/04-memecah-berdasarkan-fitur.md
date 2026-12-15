# Memecah Komponen Berdasarkan Fitur & State

> **Sesuai video:** Section 4 · lecture 64 "Splitting Components By Feature & State"

## Pengantar

Kita pecah komponen `App` yang besar. Bagian-bagian ini adalah **fitur yang berbeda** dari aplikasi demo: bagian *core concepts* adalah satu fitur, dan area interaktif di bawahnya adalah fitur lain. **Menaruh fitur berbeda di komponen berbeda** selalu ide bagus di proyek React.

## Komponen `CoreConcepts`

Buat file `components/CoreConcepts.jsx` yang menampung komponen baru `CoreConcepts`. Potong `section` Core Concepts dari `App.jsx`, lalu:

```jsx
import CoreConcept from './CoreConcept.jsx';
import { CORE_CONCEPTS } from '../data.js';

export default function CoreConcepts() {
  return (
    <section id="core-concepts">
      <h2>Core Concepts</h2>
      <ul>
        {CORE_CONCEPTS.map((conceptItem) => (
          <CoreConcept key={conceptItem.title} {...conceptItem} />
        ))}
      </ul>
    </section>
  );
}
```

Impor yang dibutuhkan harus ikut dipindahkan: komponen `CoreConcept` dari `./CoreConcept.jsx`, dan data dari `data.js` dengan **naik satu tingkat** (`../data.js`). Di `App.jsx`, hapus impor yang tak terpakai dan impor `CoreConcepts` dari `./components/CoreConcepts.jsx`, lalu pakai `<CoreConcepts />`.

## Komponen `Examples`

Buat `components/Examples.jsx`. Di sini isinya bukan hanya JSX; kita juga harus memindahkan **state**:

```jsx
import { useState } from 'react';

import TabButton from './TabButton.jsx';
import { EXAMPLES } from '../data.js';

export default function Examples() {
  const [selectedTopic, setSelectedTopic] = useState();

  function handleSelect(selectedButton) {
    setSelectedTopic(selectedButton);
  }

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
    <section id="examples">
      <h2>Examples</h2>
      <menu>
        <TabButton isSelected={selectedTopic === 'components'} onSelect={() => handleSelect('components')}>Components</TabButton>
        {/* tombol JSX, Props, State sama polanya */}
      </menu>
      {tabContent}
    </section>
  );
}
```

**Pembahasan:** semua yang berkaitan dengan fitur ini pindah ke `Examples`: fungsi `handleSelect`, variabel `tabContent`, pemanggilan `useState`, dan impor `useState` dari React, `EXAMPLES` dari `../data.js`, serta `TabButton`. Instruktur juga menghapus `console.log` lama karena sudah ada di komponen yang salah dan tidak diperlukan lagi.

Setelah itu `App` menjadi sangat ramping:

```jsx
import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreConcepts.jsx';
import Examples from './components/Examples.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </>
  );
}

export default App;
```

## Hasilnya

Aplikasi tampak sama dan tidak ada error. Tetapi kini, **saat kamu mengklik tab, teks di bagian atas tidak lagi berubah**. Penyebabnya: state `selectedTopic` sekarang dikelola di dalam `Examples`, sehingga hanya **fungsi `Examples`** yang dieksekusi ulang saat state berubah. Fungsi `App` tidak dieksekusi lagi, dan karena itu `Header` pun tidak dieksekusi ulang.

![Aplikasi setelah dipecah per fitur](../../assets/img/bab03-tab-jsx.png)

> Tampilan visualnya sama dengan akhir Bab 3; yang berubah adalah struktur kode dan perilaku render ulang.

Memecah kode ke banyak komponen seperti ini membuat bekerja di proyek besar lebih mudah.

## Ringkasan

- Satu fitur = satu komponen; pindahkan juga state dan fungsi terkait.
- State yang diletakkan di komponen yang tepat membatasi render ulang hanya pada komponen itu dan anaknya.
