# Kode Lengkap

Kode lengkap form pendaftaran dengan validasi memakai Form Actions.


**`Signup.jsx`**

```jsx
import { useActionState } from 'react';

const isEmpty = (v) => !v || v.trim() === '';

function signupAction(prevState, formData) {
  const email = formData.get('email');
  const password = formData.get('password');
  const confirm = formData.get('confirm-password');
  const terms = formData.get('terms');
  const roles = formData.getAll('role');

  const errors = [];
  if (isEmpty(email) || !email.includes('@')) errors.push('Email tidak valid.');
  if (isEmpty(password) || password.trim().length < 6) errors.push('Password minimal 6 karakter.');
  if (password !== confirm) errors.push('Password tidak sama.');
  if (!terms) errors.push('Setujui syarat & ketentuan.');

  if (errors.length > 0) {
    return { errors, enteredValues: { email, password, confirm, roles, terms } };
  }
  return { errors: null };
}

export default function Signup() {
  const [formState, formAction, pending] = useActionState(signupAction, { errors: null });

  return (
    <form action={formAction}>
      <h2>Daftar</h2>

      <label>Email
        <input type="email" name="email" defaultValue={formState.enteredValues?.email} />
      </label>

      <label>Password
        <input type="password" name="password" defaultValue={formState.enteredValues?.password} />
      </label>

      <label>Ulangi Password
        <input type="password" name="confirm-password" defaultValue={formState.enteredValues?.confirm} />
      </label>

      <label><input type="checkbox" name="role" value="student" /> Pelajar</label>
      <label><input type="checkbox" name="role" value="teacher" /> Pengajar</label>

      <label>
        <input type="checkbox" name="terms" defaultChecked={formState.enteredValues?.terms} />
        Saya setuju
      </label>

      {formState.errors && (
        <ul className="error">
          {formState.errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}

      <button type="reset">Reset</button>
      <button disabled={pending}>{pending ? 'Memproses...' : 'Daftar'}</button>
    </form>
  );
}
```
