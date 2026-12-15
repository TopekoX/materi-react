import { memo, useCallback, useMemo, useState } from 'react';
import HistoryItem from './HistoryItem.jsx';
import { bump } from '../counts.jsx';

let primeChecks = 0;
export const getPrimeChecks = () => primeChecks;

function isPrime(number) {
  primeChecks += 1; // untuk demo: berapa kali perhitungan ini dijalankan
  if (number <= 1) return false;
  const limit = Math.sqrt(number);
  for (let i = 2; i <= limit; i++) {
    if (number % i === 0) return false;
  }
  return true;
}

let nextId = 0;

const Counter = memo(function Counter({ initialCount }) {
  bump('Counter');
  const initialCountIsPrime = useMemo(() => isPrime(initialCount), [initialCount]);

  const [counterChanges, setCounterChanges] = useState([{ value: initialCount, id: nextId++ }]);
  const currentCounter = counterChanges.reduce((prev, change) => prev + change.value, 0);

  const handleDecrement = useCallback(function handleDecrement() {
    setCounterChanges((prev) => [{ value: -1, id: nextId++ }, ...prev]);
  }, []);

  const handleIncrement = useCallback(function handleIncrement() {
    setCounterChanges((prev) => [{ value: 1, id: nextId++ }, ...prev]);
  }, []);

  return (
    <section className="counter">
      <p>The initial counter value was <strong>{initialCount}</strong>. It <strong>is {!initialCountIsPrime && 'not'} a prime number</strong>.</p>
      <p>
        <button onClick={handleDecrement}>Decrement</button>
        <span className="value">{currentCounter}</span>
        <button onClick={handleIncrement}>Increment</button>
      </p>
      <ol className="history">
        {counterChanges.map((change) => <HistoryItem key={change.id} count={change.value} />)}
      </ol>
    </section>
  );
});
export default Counter;
