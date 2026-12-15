# CSS Modules: CSS yang Ter-scope

CSS Modules adalah solusi untuk masalah bentrok pada CSS biasa: setiap class otomatis diberi nama unik sehingga hanya berlaku di komponen yang memakainya, namun kamu tetap menulis CSS seperti biasa.


Beri file CSS akhiran **`.module.css`**. Vite lalu membuat nama class **unik** untuk setiap class di file itu.

```css
/* Input.module.css */
.paragraph { margin: 0 0 0.75rem; }
.label { display: block; margin-bottom: 0.25rem; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #c1b9a4; }
.input { width: 100%; padding: 0.5rem 0.75rem; border: 1px solid transparent; border-radius: 4px; background: #d1d5db; color: #111827; }
.label.invalid { color: #f87171; }
.input.invalid { background: #fed2d2; border-color: #ef4444; color: #ef4444; }
```

```jsx
// Input.jsx
import classes from './Input.module.css';

export default function Input({ label, invalid, ...props }) {
  return (
    <p className={classes.paragraph}>
      <label className={`${classes.label} ${invalid ? classes.invalid : ''}`}>{label}</label>
      <input className={`${classes.input} ${invalid ? classes.invalid : ''}`} {...props} />
    </p>
  );
}
```

```jsx
// App.jsx
<Input label="Email" type="email" invalid={emailNotValid} onChange={(e) => setEnteredEmail(e.target.value)} />
<Input label="Password" type="password" invalid={passwordNotValid} onChange={(e) => setEnteredPassword(e.target.value)} />
```

**Pembahasan:**

- `import classes from './Input.module.css'` menghasilkan **objek** `classes` yang kuncinya nama class di CSS dan nilainya nama unik yang dibuat Vite. Jadi `classes.label` bukan string `"label"`.
- Nama unik itu mencegah bentrok: class `.label` di file module lain tidak akan terpengaruh, dan sebaliknya.
- Komponen `Input` dibuat sekali lalu dipakai berulang. Props `label` dan `invalid` mengatur isi dan status; `...props` meneruskan sisanya (`type`, `onChange`) ke `<input>`.
- Perhatikan di CSS selector `.label.invalid` tetap dipakai; keduanya diubah menjadi nama unik.

**Output DOM** (hasil nyata; sufiks seperti `11c54` dibuat otomatis dan bisa berbeda di mesinmu):

```html
<p class="_paragraph_11c54_1">
  <label class="_label_11c54_2 _invalid_11c54_4">Email</label>
  <input class="_input_11c54_3 _invalid_11c54_4" type="email">
</p>
```

**Output tampilan:**

Tampilan awal CSS Modules (sebelum tombol *Sign In* ditekan):

![Form CSS Modules, tampilan awal](../../assets/img/bab05-module-awal.png)

Setelah *Sign In* ditekan dengan input kosong, label dan input menjadi merah:

![Form dengan CSS Modules](../../assets/img/bab05-module-invalid.png)

```mermaid
flowchart LR
    A["Input.module.css<br/>.label"] --> B[Vite]
    B --> C["_label_11c54_2 (unik)"]
    C --> D["classes.label di JSX"]
```
