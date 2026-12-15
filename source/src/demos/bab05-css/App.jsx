import { useState } from 'react';
import './index.css';

export default function App() {
  const [enteredEmail, setEnteredEmail] = useState('');
  const [enteredPassword, setEnteredPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(identifier, value) {
    if (identifier === 'email') setEnteredEmail(value);
    else setEnteredPassword(value);
  }

  const emailNotValid = submitted && !enteredEmail.includes('@');
  const passwordNotValid = submitted && enteredPassword.trim().length < 6;

  return (
    <div id="auth-inputs">
      <h1>Login (CSS biasa)</h1>
      <div className="controls">
        <p>
          <label className={`label ${emailNotValid ? 'invalid' : ''}`}>Email</label>
          <input
            type="email"
            className={emailNotValid ? 'invalid' : undefined}
            onChange={(e) => handleInputChange('email', e.target.value)}
          />
        </p>
        <p>
          <label className={`label ${passwordNotValid ? 'invalid' : ''}`}>Password</label>
          <input
            type="password"
            className={passwordNotValid ? 'invalid' : undefined}
            onChange={(e) => handleInputChange('password', e.target.value)}
          />
        </p>
      </div>
      <div className="actions">
        <button type="button" className="text-button">Create a new account</button>
        <button className="button" onClick={() => setSubmitted(true)}>Sign In</button>
      </div>
    </div>
  );
}
