import { useState, useEffect, memo, useCallback, useMemo } from 'react';

import IconButton from '../UI/IconButton.jsx';
import MinusIcon from '../UI/Icons/MinusIcon.jsx';
import PlusIcon from '../UI/Icons/PlusIcon.jsx';
import CounterOutput from './CounterOutput.jsx';
import CounterHistory from './CounterHistory.jsx';
import { flags } from '../../flags.js';
import { log } from '../../log.js';

function isPrime(number) {
  log('Calculating if is prime number', 2, 'other');

  if (number <= 1) {
    return false;
  }

  const limit = Math.sqrt(number);

  for (let i = 2; i <= limit; i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

// flags bernilai tetap selama halaman hidup, jadi urutan hook tidak berubah
function Counter({ initialCount }) {
  log('<Counter /> rendered', 1);

  const initialCountIsPrime = flags.useMemo
    ? useMemo(() => isPrime(initialCount), [initialCount])
    : isPrime(initialCount);

  const [counterChanges, setCounterChanges] = useState([
    { value: initialCount, id: Math.random() * 1000 },
  ]);

  if (flags.reset === 'effect') {
    useEffect(() => {
      setCounterChanges([{ value: initialCount, id: Math.random() * 1000 }]);
    }, [initialCount]);
  }

  const currentCounter = counterChanges.reduce(
    (prevCounter, counterChange) => prevCounter + counterChange.value,
    0
  );

  function decrement() {
    setCounterChanges((prev) => [{ value: -1, id: Math.random() * 1000 }, ...prev]);
  }

  function increment() {
    setCounterChanges((prev) => [{ value: 1, id: Math.random() * 1000 }, ...prev]);
  }

  const handleDecrement = flags.callback ? useCallback(decrement, []) : decrement;
  const handleIncrement = flags.callback ? useCallback(increment, []) : increment;

  return (
    <section className="counter">
      <p className="counter-info">
        The initial counter value was <strong>{initialCount}</strong>. It{' '}
        <strong>is {initialCountIsPrime ? 'a' : 'not a'}</strong> prime number.
      </p>
      <p>
        <IconButton icon={MinusIcon} onClick={handleDecrement}>
          Decrement
        </IconButton>
        <CounterOutput value={currentCounter} />
        <IconButton icon={PlusIcon} onClick={handleIncrement}>
          Increment
        </IconButton>
      </p>
      {flags.history && <CounterHistory history={counterChanges} />}
    </section>
  );
}

export default flags.memoCounter ? memo(Counter) : Counter;
