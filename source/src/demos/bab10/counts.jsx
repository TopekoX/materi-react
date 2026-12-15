import { useEffect, useState } from 'react';

// Penghitung render per komponen (di luar React supaya mencatat tanpa memicu render)
export const renders = {};
export const bump = (name) => { renders[name] = (renders[name] || 0) + 1; };

// Panel yang menampilkan penghitung; polling terpisah agar tidak mengganggu hitungan
export function RenderCounts({ title = 'JUMLAH RENDER PER KOMPONEN' }) {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 100); return () => clearInterval(i); }, []);
  const lines = Object.entries(renders).map(([k, v]) => `${k.padEnd(14)}: ${v}`);
  return (
    <>
      <div className="out-label">{title}</div>
      <pre className="out" id="counts">{lines.length ? lines.join('\n') : '(kosong)'}</pre>
    </>
  );
}
