# CSS Vanilla Tidak Ter-scope ke Komponen

Banyak pemula mengira CSS yang diimpor di sebuah komponen hanya berlaku untuk komponen itu. Ternyata tidak. Kita buktikan lewat percobaan langsung beserta tangkapan layarnya.


Buktikan sendiri. Ada dua komponen; hanya `Header` yang mengimpor CSS-nya.

```jsx
// Header.jsx
import './Header.css';

export default function Header() {
  return (
    <header>
      <h2>Header</h2>
      <p>Paragraf ini ada di komponen Header.</p>
    </header>
  );
}
```

```css
/* Header.css */
p {
  color: crimson;
  font-weight: bold;
}
```

```jsx
// Footer.jsx  (tidak mengimpor Header.css)
export default function Footer() {
  return (
    <footer>
      <h2>Footer</h2>
      <p>Paragraf ini di komponen Footer (tidak mengimpor Header.css).</p>
    </footer>
  );
}
```

**Output (browser):**

![Paragraf Footer ikut berwarna merah padahal tidak mengimpor Header.css](../../assets/img/bab05-scope.png)

**Pembahasan:**

- Kita hanya ingin paragraf di `Header` merah, tetapi paragraf di `Footer` **juga ikut merah dan tebal**.
- Penyebabnya: ketika sebuah file CSS diimpor di mana pun, Vite memasukkannya ke halaman sebagai CSS **global**. Selector `p` cocok dengan **semua** `<p>` di halaman, di komponen mana pun.
- Jadi mengimpor CSS di dalam `Header.jsx` hanyalah soal *organisasi file*, bukan *pembatasan cakupan*.
- Solusinya: selector yang lebih spesifik (mis. `header p`), nama class unik, atau teknik yang memang ter-scope (inline style, CSS Modules, Tailwind, styled-components).

```mermaid
flowchart LR
    A["Header.css<br/>p { color: crimson }"] --> B[Satu stylesheet global]
    B --> C["&lt;p&gt; di Header"]
    B --> D["&lt;p&gt; di Footer (ikut terkena)"]
```
