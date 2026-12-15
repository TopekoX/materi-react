import { useRef, useState } from 'react';
import './index.css';

const mode = new URLSearchParams(window.location.search).get('mode') || 'ref';
let renders = 0; // dihitung setiap fungsi komponen dipanggil (demo)

function PlayerWithRef() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);
  renders += 1;

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? 'unknown entity'}</h2>
      <p>
        <input ref={playerName} type="text" />
        <button onClick={handleClick}>Set Name</button>
      </p>
      <p className="meta">Versi <strong>ref</strong> · fungsi komponen dipanggil: <strong>{renders}</strong> kali</p>
    </section>
  );
}

function PlayerWithState() {
  const [enteredPlayerName, setEnteredPlayerName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  renders += 1;

  function handleChange(event) {
    setSubmitted(false);
    setEnteredPlayerName(event.target.value);
  }

  return (
    <section id="player">
      <h2>Welcome {submitted ? enteredPlayerName : 'unknown entity'}</h2>
      <p>
        <input type="text" onChange={handleChange} value={enteredPlayerName} />
        <button onClick={() => setSubmitted(true)}>Set Name</button>
      </p>
      <p className="meta">Versi <strong>state</strong> · fungsi komponen dipanggil: <strong>{renders}</strong> kali</p>
    </section>
  );
}

export default function App() {
  return mode === 'state' ? <PlayerWithState /> : <PlayerWithRef />;
}
