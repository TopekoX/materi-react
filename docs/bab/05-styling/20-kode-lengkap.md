# Kode Lengkap

> **Sesuai video:** Section 6 · kumpulan lecture 106–125

## Pengantar

Kode utuh dari demo di `source/src/demos/`: versi vanilla CSS (pilihan instruktur untuk kursus), Styled Components, dan Tailwind. Versi inline dan CSS Modules ada di `bab05-inline` dan `bab05-module`.

## Vanilla CSS (`bab05-css`)

**`App.jsx`**

```jsx
import { lazy, Suspense } from 'react';
import Header from './components/Header.jsx';
import AuthInputs from './components/AuthInputs.jsx';
import './index.css';

// ?step=scope (lecture 109), ?step=and (peringatan className={false}, lecture 112)
const ScopeDemo = lazy(() => import('./ScopeDemo.jsx'));
const AuthInputsAnd = lazy(() => import('./components/AuthInputsAnd.jsx'));

const steps = {
  scope: ScopeDemo,
  and: AuthInputsAnd,
};
const step = new URLSearchParams(window.location.search).get('step');
const Form = step in steps ? steps[step] : AuthInputs;

export default function App() {
  return (
    <div id="wrap">
      <Header />
      <main>
        <Suspense>
          <Form />
        </Suspense>
      </main>
    </div>
  );
}
```

**`components/Header.jsx`**

```jsx
import './Header.css';

export default function Header() {
  return (
    <header>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </header>
  );
}
```

**`components/Header.css`**

```css
header { display: flex; flex-direction: column; align-items: center; margin-top: 2rem; margin-bottom: 2rem; }
header img { object-fit: contain; margin-bottom: 2rem; width: 11rem; height: 11rem; }
header h1 { margin: 0; font-family: Georgia, serif; font-size: 1.5rem; letter-spacing: 0.4em; text-transform: uppercase; color: #d97706; }
header p { text-align: center; color: #a39191; margin: 0.5rem 0; }

@media (min-width: 768px) {
  header { margin-bottom: 4rem; }
  header h1 { font-size: 2.25rem; }
}
```

**`components/AuthInputs.jsx`**

```jsx
import { useState } from 'react';

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <div className="controls">
        <p>
          <label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label>
          <input
            type="email"
            className={emailNotValid ? 'invalid' : undefined}
            onChange={(event) => handleInputChange('email', event.target.value)}
          />
        </p>
        <p>
          <label className={`label ${passwordNotValid ? 'invalid' : ''}`}>Password</label>
          <input
            type="password"
            className={passwordNotValid ? 'invalid' : undefined}
            onChange={(event) => handleInputChange('password', event.target.value)}
          />
        </p>
      </div>
      <div className="actions">
        <button type="button" className="text-button">Create a new account</button>
        <button className="button" onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}
```

**`index.css`**

```css
body { font-family: system-ui, sans-serif; margin: 0; min-height: 100vh; background: linear-gradient(#27231c, #3b3425); color: #e7e5e4; }
#wrap { width: 560px; margin: 0 auto; padding: 0.5rem 0 1.5rem; }

#auth-inputs { max-width: 24rem; margin: 0 auto; padding: 2rem; border-radius: 8px; background: linear-gradient(#57534e, #44403c); box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4); }
.controls { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.controls p { margin: 0; }
.label { display: block; margin-bottom: 0.5rem; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #d6d3d1; }
input { width: 100%; box-sizing: border-box; padding: 0.5rem 0.75rem; border: 1px solid transparent; border-radius: 4px; background: #d6d3d1; color: #374151; }
.label.invalid { color: #f87171; }
input.invalid { color: #ef4444; border-color: #f73f3f; background: #fed2d2; }
.actions { display: flex; justify-content: flex-end; gap: 1rem; }
.button { padding: 0.5rem 1rem; border: 0; border-radius: 4px; background: #f0b322; color: #1c1917; font-weight: 600; text-transform: uppercase; cursor: pointer; }
.button:hover { background: #f59e0b; }
.text-button { border: 0; background: none; color: #f0b322; cursor: pointer; }
.text-button:hover { color: #f59e0b; }
```

`App.jsx` memuat tambahan `?step=` khusus demo.

## Styled Components (`bab05-styled`)

**`components/Header.jsx`**

```jsx
import styled from 'styled-components';

const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2rem;
  margin-bottom: 2rem;

  & img {
    object-fit: contain;
    margin-bottom: 2rem;
    width: 11rem;
    height: 11rem;
  }

  & h1 {
    margin: 0;
    font-family: Georgia, serif;
    font-size: 1.5rem;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: #d97706;
  }

  & p {
    text-align: center;
    color: #a39191;
    margin: 0.5rem 0;
  }

  @media (min-width: 768px) {
    & {
      margin-bottom: 4rem;
    }

    & h1 {
      font-size: 2.25rem;
    }
  }
`;

export default function Header() {
  return (
    <StyledHeader>
      <img src="/bab05-logo.svg" alt="A canvas" />
      <h1>ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </StyledHeader>
  );
}
```

**`components/Button.jsx`**

```jsx
import styled from 'styled-components';

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: 0;
  border-radius: 4px;
  background-color: #f0b322;
  color: #1c1917;
  font-weight: 600;
  text-transform: uppercase;
  cursor: pointer;

  &:hover {
    background-color: #f59e0b;
  }
`;

export default Button;
```

**`components/Input.jsx`**

```jsx
import styled from 'styled-components';

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $invalid }) => ($invalid ? '#f87171' : '#d6d3d1')};
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 0.5rem 0.75rem;
  border: 1px solid ${({ $invalid }) => ($invalid ? '#f73f3f' : 'transparent')};
  border-radius: 4px;
  background-color: ${({ $invalid }) => ($invalid ? '#fed2d2' : '#d6d3d1')};
  color: ${({ $invalid }) => ($invalid ? '#ef4444' : '#374151')};
`;

export default function CustomInput({ label, invalid, ...props }) {
  return (
    <p>
      <Label $invalid={invalid}>{label}</Label>
      <Input $invalid={invalid} {...props} />
    </p>
  );
}
```

**`components/AuthInputs.jsx`**

```jsx
import { useState } from 'react';
import styled from 'styled-components';
import Button from './Button.jsx';
import Input from './Input.jsx';

const ControlContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
`;

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <ControlContainer>
        <Input
          label="Email"
          invalid={emailNotValid}
          type="email"
          onChange={(event) => handleInputChange('email', event.target.value)}
        />
        <Input
          label="Password"
          invalid={passwordNotValid}
          type="password"
          onChange={(event) => handleInputChange('password', event.target.value)}
        />
      </ControlContainer>
      <div className="actions">
        <button type="button" className="text-button">Create a new account</button>
        <Button onClick={handleLogin}>Sign In</Button>
      </div>
    </div>
  );
}
```

## Tailwind (`bab05-tailwind`)

**`index.css`**

```css
@import "tailwindcss";

/* Tailwind v4: pengganti theme.extend.fontFamily di tailwind.config.js (v3) */
@theme {
  --font-title: Georgia, cursive;
}

body { min-height: 100vh; background: linear-gradient(#27231c, #3b3425); color: #e7e5e4; }
```

**`components/Header.jsx`**

```jsx
export default function Header() {
  return (
    <header className="flex flex-col items-center mt-8 mb-8 md:mb-16">
      <img src="/bab05-logo.svg" alt="A canvas" className="object-contain mb-8 w-44 h-44" />
      <h1 className="text-xl md:text-4xl font-semibold tracking-widest text-center uppercase text-amber-800 font-title">
        ReactArt
      </h1>
      <p className="text-stone-500">A community of artists and art-lovers.</p>
    </header>
  );
}
```

**`components/Button.jsx`**

```jsx
export default function Button({ children, ...props }) {
  return (
    <button
      className="px-4 py-2 font-semibold uppercase rounded text-stone-900 bg-amber-400 hover:bg-amber-500"
      {...props}
    >
      {children}
    </button>
  );
}
```

**`components/Input.jsx`**

```jsx
export default function Input({ label, invalid, ...props }) {
  let labelClasses = 'block mb-2 text-xs font-bold tracking-wide uppercase';
  let inputClasses = 'w-full px-3 py-2 leading-tight border rounded shadow';

  if (invalid) {
    labelClasses += ' text-red-400';
    inputClasses += ' text-red-500 bg-red-100 border-red-300';
  } else {
    labelClasses += ' text-stone-300';
    inputClasses += ' text-gray-700 bg-stone-300';
  }

  return (
    <p>
      <label className={labelClasses}>{label}</label>
      <input className={inputClasses} {...props} />
    </p>
  );
}
```

**`components/AuthInputs.jsx`**

```jsx
import { useState } from 'react';
import Button from './Button.jsx';
import Input from './Input.jsx';

export default function AuthInputs() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') {
      setEnteredEmail(value);
    } else {
      setEnteredPassword(value);
    }
  }

  function handleLogin() {
    setSubmitted(true);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs" className="w-full max-w-sm p-8 mx-auto rounded shadow-md bg-gradient-to-b from-stone-700 to-stone-800">
      <div className="flex flex-col gap-2 mb-6">
        <Input
          label="Email"
          type="email"
          invalid={emailNotValid}
          onChange={(event) => handleInputChange('email', event.target.value)}
        />
        <Input
          label="Password"
          type="password"
          invalid={passwordNotValid}
          onChange={(event) => handleInputChange('password', event.target.value)}
        />
      </div>
      <div className="flex justify-end gap-4">
        <button type="button" className="text-amber-400 hover:text-amber-500">
          Create a new account
        </button>
        <Button onClick={handleLogin}>Sign In</Button>
      </div>
    </div>
  );
}
```

## Ringkasan

- Ketiga versi menampilkan aplikasi login yang sama; yang berbeda hanya cara menulis gayanya.
