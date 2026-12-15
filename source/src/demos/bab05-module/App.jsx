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
