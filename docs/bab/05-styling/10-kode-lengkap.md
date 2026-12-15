# Kode Lengkap

Kode lengkap versi CSS Modules, beserta hasil tampilannya. Versi teknik lain ada di folder demo masing-masing.


Contoh lengkap versi **CSS Modules** (demo `bab05-module`). Versi lain ada di folder demo masing-masing.

**`Input.module.css`**

```css
.paragraph { margin: 0 0 0.75rem; }
.label { display: block; margin-bottom: 0.25rem; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #c1b9a4; }
.input { width: 100%; box-sizing: border-box; padding: 0.5rem 0.75rem; border: 1px solid transparent; border-radius: 4px; background: #d1d5db; color: #111827; }
.label.invalid { color: #f87171; }
.input.invalid { background: #fed2d2; border-color: #ef4444; color: #ef4444; }
```

**`Input.jsx`**

```jsx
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

**`App.jsx`**

```jsx
import { useState } from 'react';
import Input from './Input.jsx';
import './index.css';

export default function App() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <h1>Login (CSS Modules)</h1>
      <Input label="Email" type="email" invalid={emailNotValid} onChange={(e) => setEnteredEmail(e.target.value)} />
      <Input label="Password" type="password" invalid={passwordNotValid} onChange={(e) => setEnteredPassword(e.target.value)} />
      <div className="actions">
        <button onClick={() => setSubmitted(true)}>Sign In</button>
      </div>
    </div>
  );
}
```

**`index.css`**

```css
body { font-family: system-ui, sans-serif; margin: 0; padding: 2rem; background: #1f2937; }
#auth-inputs { max-width: 24rem; margin: 0 auto; padding: 2rem; background: linear-gradient(#474232, #28271c); border-radius: 8px; color: #e5e7eb; }
h1 { margin: 0 0 1rem; font-size: 1.4rem; text-align: center; }
.actions { display: flex; justify-content: flex-end; margin-top: 1rem; }
button { padding: 0.5rem 1.25rem; border: 0; border-radius: 4px; background: #f0b322; color: #1f2937; font-weight: 700; cursor: pointer; }
```

**Output akhir** (setelah menekan *Sign In* dengan input kosong):

![Form login CSS Modules dengan input tidak valid](../../assets/img/bab05-module-invalid.png)
