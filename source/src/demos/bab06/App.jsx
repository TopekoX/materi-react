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
