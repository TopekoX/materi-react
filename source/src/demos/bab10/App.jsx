import { useCallback, useEffect, useState } from 'react';
import ConfigureCounter from './components/ConfigureCounter.jsx';
import Counter, { getPrimeChecks } from './components/Counter.jsx';
import { RenderCounts, bump } from './counts.jsx';
import './index.css';

export default function App() {
  bump('App');
  const [chosenCount, setChosenCount] = useState(0);

  // useCallback: referensi tetap, jadi memo pada komponen anak tetap efektif
  const handleSetCount = useCallback((newCount) => {
    setChosenCount(newCount);
  }, []);

  return (
    <main>
      <ConfigureCounter onSet={handleSetCount} />
      {/* key berubah => Counter dibuat baru dan state-nya direset */}
      <Counter key={chosenCount} initialCount={chosenCount} />
      <RenderCounts />
      <PrimeChecks />
    </main>
  );
}

function PrimeChecks() {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 100); return () => clearInterval(i); }, []);
  return <pre className="out" id="prime-checks">{`isPrime() dihitung: ${getPrimeChecks()} kali`}</pre>;
}
