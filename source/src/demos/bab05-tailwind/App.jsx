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
    <div className="max-w-sm mx-auto my-8 p-8 rounded bg-gradient-to-b from-stone-700 to-stone-800 shadow-md">
      <h1 className="mb-4 text-xl font-bold text-center text-stone-200">Login (Tailwind)</h1>
      <Input label="Email" type="email" invalid={emailNotValid} onChange={(e) => setEnteredEmail(e.target.value)} />
      <Input label="Password" type="password" invalid={passwordNotValid} onChange={(e) => setEnteredPassword(e.target.value)} />
      <div className="flex justify-end mt-4">
        <button
          className="px-4 py-2 font-semibold rounded bg-amber-400 text-stone-900 hover:bg-amber-500"
          onClick={() => setSubmitted(true)}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
