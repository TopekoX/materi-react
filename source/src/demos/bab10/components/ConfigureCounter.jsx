import { useState } from 'react';
import { bump } from '../counts.jsx';

// State "nilai input" dipindah ke komponen kecil ini supaya App tidak ikut render saat mengetik
export default function ConfigureCounter({ onSet }) {
  bump('Configure');
  const [enteredNumber, setEnteredNumber] = useState(0);

  function handleChange(event) {
    setEnteredNumber(+event.target.value);
  }

  function handleSetClick() {
    onSet(enteredNumber);
    setEnteredNumber(0);
  }

  return (
    <section id="configure-counter">
      <h2>Set Counter</h2>
      <input type="number" onChange={handleChange} value={enteredNumber} />
      <button onClick={handleSetClick}>Set</button>
    </section>
  );
}
