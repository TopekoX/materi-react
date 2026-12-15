import { useState } from 'react';
import Shell from '../../shared/Shell.jsx';

let calls = 0; // dihitung setiap kali fungsi komponen dipanggil

export default function App() {
  const [count, setCount] = useState(0);
  calls += 1; // efek samping di badan komponen, hanya untuk demo ini
  console.log('[render] fungsi App dipanggil ke-', calls);

  const strict = new URLSearchParams(window.location.search).has('strict');
  return (
    <Shell title={`Bab 6 · StrictMode ${strict ? 'AKTIF' : 'tidak aktif'}`}>
      <p>Hitungan klik: <strong>{count}</strong></p>
      <button onClick={() => setCount((c) => c + 1)}>Tambah</button>
      <p className="info">Fungsi komponen sudah dipanggil sebanyak: <strong id="calls">{calls}</strong> kali</p>
    </Shell>
  );
}
