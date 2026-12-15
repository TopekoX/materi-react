# Kode Lengkap

Kode lengkap demo debugging yang bisa dijalankan sendiri, lengkap dengan hasil versi bug dan versi benar.


**`App.jsx`** (demo `bab06`)

```jsx
import { useState } from 'react';
import './index.css';

const mode = new URLSearchParams(window.location.search).get('mode') || 'bug';

function ShoppingList() {
  const [items, setItems] = useState(['Apel']);
  console.log('[render] ShoppingList dirender, jumlah item =', items.length);

  function handleAddBug() {
    items.push('Jeruk');          // mutasi langsung pada array state
    setItems(items);              // referensi sama -> React menganggap tidak ada perubahan
    console.log('[bug] setelah push, isi array =', JSON.stringify(items));
  }

  function handleAddFixed() {
    setItems((prev) => [...prev, 'Jeruk']);  // array baru -> React merender ulang
  }

  return (
    <div id="panel">
      <h1>Debug: Daftar Belanja ({mode === 'bug' ? 'versi bug' : 'versi benar'})</h1>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <p className="info">Jumlah item di layar: <strong>{items.length}</strong></p>
      <button onClick={mode === 'bug' ? handleAddBug : handleAddFixed}>Tambah Jeruk</button>
    </div>
  );
}

export default function App() {
  return <ShoppingList />;
}
```

**`index.css`**

```css
body { font-family: system-ui, sans-serif; margin: 0; padding: 2rem; background: #f8fafc; color: #1e293b; }
#panel { max-width: 28rem; margin: 0 auto; background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 1rem 1.5rem 1.5rem; }
h1 { font-size: 1.1rem; }
.info { color: #475569; }
button { padding: 0.5rem 1rem; border: 0; border-radius: 6px; background: #4f46e5; color: white; cursor: pointer; }
```

**Output akhir:** layar versi benar menampilkan tiga item setelah dua klik.

![Hasil akhir versi benar](../../assets/img/bab06-benar.png)
