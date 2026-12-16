import { useRef } from 'react';

export default function PlayerRefOnly() {
  const playerName = useRef();

  function handleClick() {
    // tidak ada state: mengubah ref tidak merender ulang
  }

  return (
    <section id="player">
      <h2>Welcome {playerName.current ? playerName.current.value : 'unknown entity'}</h2>
      <p>
        <input
          ref={playerName}
          type="text"
        />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
