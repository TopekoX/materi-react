# Kode Lengkap

> **Sesuai video:** Section 17 (lecture 252-267) dan Section 18 (lecture 268-282, termasuk Module Summary). Kode di bawah diambil dari berkas demo yang dijalankan (`source/src/demos/bab13/s12` dan `bab13b/o12`, yang berasal dari kode resmi kursus).

## Pengantar

Halaman ini mengumpulkan hasil akhir tiap section: form login dengan `useInput` (Section 17) dan fitur OpinionBoard dengan Form Actions (Section 18), ditambah rangkuman modul dari instruktur.

## Section 17: `Input.jsx`, `useInput.js`, `StateLogin.jsx`

**`components/Input.jsx`**

```jsx
export default function Input({ label, id, error, ...props }) {
  return (
    <div className="control no-margin">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
      <div className="control-error">{error && <p>{error}</p>}</div>
    </div>
  );
}
```

**`hooks/useInput.js`**

```js
import { useState } from 'react';

export function useInput(defaultValue, validationFn) {
  const [enteredValue, setEnteredValue] = useState(defaultValue);
  const [didEdit, setDidEdit] = useState(false);

  const valueIsValid = validationFn(enteredValue);

  function handleInputChange(event) {
    setEnteredValue(event.target.value);
    setDidEdit(false);
  }

  function handleInputBlur() {
    setDidEdit(true);
  }

  return {
    value: enteredValue,
    handleInputChange,
    handleInputBlur,
    hasError: didEdit && !valueIsValid
  };
}
```

**`components/StateLogin.jsx`**

```jsx
import Input from './Input.jsx';
import { isEmail, isNotEmpty, hasMinLength } from '../util/validation.js';
import { useInput } from '../hooks/useInput.js';

export default function Login() {
  const {
    value: emailValue,
    handleInputChange: handleEmailChange,
    handleInputBlur: handleEmailBlur,
    hasError: emailHasError,
  } = useInput('', (value) => isEmail(value) && isNotEmpty(value));
  const {
    value: passwordValue,
    handleInputChange: handlePasswordChange,
    handleInputBlur: handlePasswordBlur,
    hasError: passwordHasError,
  } = useInput('', (value) => hasMinLength(value, 6));

  function handleSubmit(event) {
    event.preventDefault();

    if (emailHasError || passwordHasError) {
      return;
    }

    console.log(emailValue, passwordValue);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label="Email"
          id="email"
          type="email"
          name="email"
          onBlur={handleEmailBlur}
          onChange={handleEmailChange}
          value={emailValue}
          error={emailHasError && 'Please enter a valid email!'}
        />

        <Input
          label="Password"
          id="password"
          type="password"
          name="password"
          onBlur={handlePasswordBlur}
          onChange={handlePasswordChange}
          value={passwordValue}
          error={passwordHasError && 'Please enter a valid password!'}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
```

## Section 18: `Signup.jsx` dengan Form Actions

```jsx
import { useActionState } from 'react';

import {
  isEmail,
  isNotEmpty,
  isEqualToOtherValue,
  hasMinLength,
} from '../util/validation';

function signupAction(prevFormState, formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const confirmPassword = formData.get('confirm-password');
  const firstName = formData.get('first-name');
  const lastName = formData.get('last-name');
  const role = formData.get('role');
  const terms = formData.get('terms');
  const acquisitionChannel = formData.getAll('acquisition');

  let errors = [];

  if (!isEmail(email)) {
    errors.push('Invalid email address.');
  }
  // ...cek password, kecocokan, nama, role, terms, channel (lihat sub-bab Validasi di Dalam Action)...

  if (errors.length > 0) {
    return {
      errors,
      enteredValues: {
        email, password, confirmPassword, firstName, lastName,
        role, acquisitionChannel, terms,
      },
    };
  }

  return { errors: null };
}

export default function Signup() {
  const [formState, formAction] = useActionState(signupAction, { errors: null });

  return (
    <form action={formAction}>
      {/* tiap input memakai name=... dan defaultValue={formState.enteredValues?.xxx} */}
      {formState.errors && (
        <ul className="error">
          {formState.errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
```

## Section 18: OpinionBoard

**`components/NewOpinion.jsx`**

```jsx
import { useActionState, use } from 'react';

import { OpinionsContext } from '../store/opinions-context';
import Submit from './Submit';

export function NewOpinion() {
  const { addOpinion } = use(OpinionsContext);

  async function shareOpinionAction(prevState, formData) {
    const title = formData.get('title');
    const body = formData.get('body');
    const userName = formData.get('userName');

    let errors = [];

    if (title.trim().length < 5) {
      errors.push('Title must be at least five characters long.');
    }

    if (body.trim().length < 10 || body.trim().length > 300) {
      errors.push('Opinion must be between 10 and 300 characters long.');
    }

    if (!userName.trim()) {
      errors.push('Please provide your name.');
    }

    if (errors.length > 0) {
      return { errors, enteredValues: { title, body, userName } };
    }

    await addOpinion({ title, body, userName });
    return { errors: null };
  }

  const [formState, formAction] = useActionState(shareOpinionAction, { errors: null });

  return (
    <div id="new-opinion">
      <h2>Share your opinion!</h2>
      <form action={formAction}>
        {/* input userName, title, textarea body dengan defaultValue={formState.enteredValues?.xxx} */}
        {formState.errors && (
          <ul className="errors">
            {formState.errors.map((error) => <li key={error}>{error}</li>)}
          </ul>
        )}
        <Submit />
      </form>
    </div>
  );
}
```

**`components/Submit.jsx`**

```jsx
import { useFormStatus } from 'react-dom';

export default function Submit() {
  const { pending } = useFormStatus();

  return (
    <p className="actions">
      <button type="submit" disabled={pending}>
        {pending ? 'Submitting...' : 'Submit'}
      </button>
    </p>
  );
}
```

**`components/Opinion.jsx`**

```jsx
import { use, useActionState, useOptimistic } from 'react';

import { OpinionsContext } from '../store/opinions-context';

export function Opinion({ opinion: { id, title, body, userName, votes } }) {
  const { upvoteOpinion, downvoteOpinion } = use(OpinionsContext);

  const [optimisticVotes, setVotesOptimistically] = useOptimistic(
    votes,
    (prevVotes, mode) => (mode === 'up' ? prevVotes + 1 : prevVotes - 1)
  );

  async function upvoteAction() {
    setVotesOptimistically('up');
    await upvoteOpinion(id);
  }

  async function downvoteAction() {
    setVotesOptimistically('down');
    await downvoteOpinion(id);
  }

  const [upvoteFormState, upvoteFormAction, upvotePending] = useActionState(upvoteAction);
  const [downvoteFormState, downvoteFormAction, downvotePending] = useActionState(downvoteAction);

  return (
    <article>
      <header>
        <h3>{title}</h3>
        <p>Shared by {userName}</p>
      </header>
      <p>{body}</p>
      <form className="votes">
        <button formAction={upvoteFormAction} disabled={upvotePending || downvotePending}>
          {/* ikon panah naik */}
        </button>

        <span>{optimisticVotes}</span>

        <button formAction={downvoteFormAction} disabled={upvotePending || downvotePending}>
          {/* ikon panah turun */}
        </button>
      </form>
    </article>
  );
}
```

## Ringkasan modul dari instruktur (lecture 282)

- Form actions: fungsi yang diberikan ke `action` pada `<form>` (atau `formAction` pada tombol). React memanggilnya, memberi `formData` secara otomatis, dan **mengosongkan form**.
- `useActionState` membuat action bisa mengembalikan nilai apa pun (misalnya objek), yang dipakai untuk menampilkan galat dan mengisi ulang input.
- Di dalam action Anda bebas melakukan apa saja: menyimpan ke local storage, memakai konteks, atau langsung mengirim request ke backend (action boleh `async`).
- `useFormStatus` memperbarui UI selama form dikirim; `useOptimistic` memberi nilai sementara yang otomatis dibuang saat action selesai.
- Anda **tidak wajib** memakai form actions; menangani submit manual dengan `onSubmit` dan `preventDefault` tetap sepenuhnya valid.

## Ringkasan bab

| Topik | Intinya |
|---|---|
| Submit | `onSubmit` + `event.preventDefault()`, atau `action` (React 19) |
| Ambil nilai | state (tiap ketikan), ref (saat submit), `FormData` (form besar) |
| Reset | `type="reset"`, reset state, atau `event.target.reset()` |
| Validasi | tiap ketikan, blur (+ reset `didEdit`), submit, atribut bawaan browser |
| Merapikan | komponen `Input`, fungsi util validasi, hook `useInput` |
| Form Actions | `action`, `useActionState`, `useFormStatus`, `formAction`, `useOptimistic` |
