import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Tambahkan &strict=1 untuk membungkus demo dengan <StrictMode>
// Pilih demo lewat query string, contoh: http://localhost:5173/?demo=bab03
const demos = import.meta.glob('./demos/*/App.jsx');
// Demo bab15/bab15b memakai routing berbasis path: /bab15/<tahap>/...
const pathDemo = window.location.pathname.split('/')[1];
const name =
  new URLSearchParams(window.location.search).get('demo') ||
  (demos[`./demos/${pathDemo}/App.jsx`] ? pathDemo : 'bab01');
const loader = demos[`./demos/${name}/App.jsx`];

const root = createRoot(document.getElementById('root'));

if (loader) {
  const strict = new URLSearchParams(window.location.search).has('strict');
  loader().then(({ default: App }) =>
    root.render(strict ? <StrictMode><App /></StrictMode> : <App />)
  );
} else {
  const names = Object.keys(demos).map((p) => p.split('/')[2]);
  root.render(
    <ul>
      {names.map((n) => (
        <li key={n}><a href={`?demo=${n}`}>{n}</a></li>
      ))}
    </ul>
  );
}
