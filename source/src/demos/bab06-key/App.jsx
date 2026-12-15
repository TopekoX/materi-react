import { useEffect, useState } from 'react';
import Shell from '../../shared/Shell.jsx';

// Tangkap peringatan React ke dalam array agar bisa ditampilkan di halaman
const warnings = [];
const originalError = console.error;
console.error = (...args) => {
  let i = 1;
  const text = typeof args[0] === 'string' ? args[0].replace(/%s/g, () => String(args[i++])) : String(args[0]);
  warnings.push(text.split('\n')[0]);
  originalError(...args);
};

const mode = new URLSearchParams(window.location.search).get('mode') || 'tanpa-key';
const BUAH = [{ id: 1, name: 'Apel' }, { id: 2, name: 'Jeruk' }, { id: 3, name: 'Mangga' }];

function ListTanpaKey() {
  return <ul>{BUAH.map((b) => <li>{b.name}</li>)}</ul>;
}
function ListDenganKey() {
  return <ul>{BUAH.map((b) => <li key={b.id}>{b.name}</li>)}</ul>;
}

export default function App() {
  const [shown, setShown] = useState([]);
  useEffect(() => { setShown([...warnings]); }, []);

  return (
    <Shell title={`Bab 6 · Daftar ${mode === 'tanpa-key' ? 'tanpa key' : 'dengan key'}`}>
      {mode === 'tanpa-key' ? <ListTanpaKey /> : <ListDenganKey />}
      <div className="out-label">PERINGATAN DI CONSOLE ({shown.length})</div>
      <pre className="out">{shown.length ? shown.join('\n') : '(tidak ada peringatan)'}</pre>
    </Shell>
  );
}
