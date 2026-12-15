import { useState } from 'react';
import './index.css';

export default function App() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <h1>Login (inline style)</h1>
      <p>
        <label style={{ color: emailNotValid ? '#f87171' : '#c1b9a4' }}>Email</label>
        <input
          type="email"
          style={{ backgroundColor: emailNotValid ? '#fed2d2' : '#d1d5db' }}
          onChange={(e) => setEnteredEmail(e.target.value)}
        />
      </p>
      <p>
        <label style={{ color: passwordNotValid ? '#f87171' : '#c1b9a4' }}>Password</label>
        <input
          type="password"
          style={{ backgroundColor: passwordNotValid ? '#fed2d2' : '#d1d5db' }}
          onChange={(e) => setEnteredPassword(e.target.value)}
        />
      </p>
      <div className="actions">
        <button onClick={() => setSubmitted(true)}>Sign In</button>
      </div>
    </div>
  );
}
