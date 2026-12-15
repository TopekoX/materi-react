# Kode Lengkap

Bagian ini mengumpulkan seluruh kode hasil bab ini di satu tempat, siap disalin dan dijalankan. Kamu juga bisa menjalankan versi lengkapnya dari folder `source/` di proyek ini, sehingga bisa membandingkan hasil kodemu dengan contoh.


Aplikasi tab dengan **empat tombol** (hasil latihan), versi React. Proyek yang bisa dijalankan ada di `source/src/demos/bab01` (`cd source && npm install && npm run dev`, lalu buka `http://localhost:5173/?demo=bab01`).

![Hasil akhir aplikasi tab](../../assets/img/bab01-tab-keempat.png)

**`index.html`**

```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <title>Belajar React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/index.jsx"></script>
  </body>
</html>
```

**`src/index.jsx`**

```jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(<App />);
```

**`src/App.jsx`**

```jsx
import { useState } from 'react';

const contents = [
  ['Fast & smooth UI', 'Reusable components', 'Large ecosystem'],
  ['Components', 'JSX', 'State'],
  ['Official docs', 'Community', 'Tutorials'],
  ['Declarative', 'Less manual DOM code', 'Easier to extend'],
];

export default function App() {
  const [activeContentIndex, setActiveContentIndex] = useState(0);

  return (
    <div id="tabs">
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
        <button
          className={activeContentIndex === 3 ? 'active' : ''}
          onClick={() => setActiveContentIndex(3)}
        >
          React vs JS
        </button>
      </menu>
      <div id="tab-content">
        <ul>
          {contents[activeContentIndex].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
```

**`src/index.css`**

```css
menu { display: flex; gap: 0.5rem; padding: 0; }
button { padding: 0.5rem 1rem; border: 1px solid #ccc; background: white; cursor: pointer; }
button.active { background: #4f46e5; color: white; border-color: #4f46e5; }
```

**Perintah menjalankan (lokal):**

```bash
npm create vite@latest belajar-react
cd belajar-react
npm install
npm run dev
```
