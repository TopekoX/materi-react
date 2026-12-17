# Kode Lengkap

> **Sesuai video:** Section 13 · kode akhir lecture 217 (sebelum MillionJS).

## Pengantar

Halaman ini berisi kode akhir aplikasi Counter. Versi demo di `source/src/demos/bab10` sama perilakunya, tetapi punya saklar `flags.js` (untuk `?step=`) dan `Panel.jsx` yang tidak ada di kursus.

| Teknik | Dipakai di |
|---|---|
| Struktur cerdas | `ConfigureCounter` |
| `memo` | `Counter`, `IconButton` |
| `useCallback` | `handleDecrement`, `handleIncrement` |
| `useMemo` | `isPrime(initialCount)` |
| `key` di daftar | `HistoryItem key={count.id}` |
| `key` untuk reset | `Counter key={chosenCount}` |

## Struktur berkas

```text
src/
├── App.jsx
├── log.js
└── components/
    ├── Header.jsx
    ├── Counter/
    │   ├── ConfigureCounter.jsx
    │   ├── Counter.jsx
    │   ├── CounterHistory.jsx
    │   └── CounterOutput.jsx
    └── UI/
        ├── IconButton.jsx
        └── Icons/
            ├── MinusIcon.jsx
            └── PlusIcon.jsx
```

## `App.jsx`

```jsx
import { useState } from 'react';

import Counter from './components/Counter/Counter.jsx';
import ConfigureCounter from './components/Counter/ConfigureCounter.jsx';
import Header from './components/Header.jsx';
import { log } from './log.js';

function App() {
  log('<App /> rendered');

  const [chosenCount, setChosenCount] = useState(0);

  function handleSetCount(newCount) {
    setChosenCount(newCount);
  }

  return (
    <>
      <Header />
      <main>
        <ConfigureCounter onSet={handleSetCount} />
        <Counter key={chosenCount} initialCount={chosenCount} />
        <Counter initialCount={0} />
      </main>
    </>
  );
}

export default App;
```

Menyimpan `chosenCount` saja. Penghitung pertama direset lewat `key`; penghitung kedua membuktikan state tiap instance terpisah.

## `components/Counter/ConfigureCounter.jsx`

```jsx
import { useState } from 'react';

import { log } from '../../log.js';

export default function ConfigureCounter({ onSet }) {
  log('<ConfigureCounter />', 1);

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
```

State input diisolasi di sini.

## `components/Counter/Counter.jsx`

```jsx
import { useState, memo, useCallback, useMemo } from 'react';

import IconButton from '../UI/IconButton.jsx';
import MinusIcon from '../UI/Icons/MinusIcon.jsx';
import PlusIcon from '../UI/Icons/PlusIcon.jsx';
import CounterOutput from './CounterOutput.jsx';
import CounterHistory from './CounterHistory.jsx';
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

const Counter = memo(function Counter({ initialCount }) {
  log('<Counter /> rendered', 1);

  const initialCountIsPrime = useMemo(
    () => isPrime(initialCount),
    [initialCount]
  );

  const [counterChanges, setCounterChanges] = useState([
    { value: initialCount, id: Math.random() * 1000 },
  ]);

  const currentCounter = counterChanges.reduce(
    (prevCounter, counterChange) => prevCounter + counterChange.value,
    0
  );

  const handleDecrement = useCallback(function handleDecrement() {
    setCounterChanges((prevCounterChanges) => [
      { value: -1, id: Math.random() * 1000 },
      ...prevCounterChanges,
    ]);
  }, []);

  const handleIncrement = useCallback(function handleIncrement() {
    setCounterChanges((prevCounterChanges) => [
      { value: 1, id: Math.random() * 1000 },
      ...prevCounterChanges,
    ]);
  }, []);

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
      <CounterHistory history={counterChanges} />
    </section>
  );
});

export default Counter;
```

Gabungan `memo`, `useMemo`, `useCallback`, dan riwayat ber-`id`.

## `components/Counter/CounterHistory.jsx`

```jsx
import { useState } from 'react';

import { log } from '../../log.js';

function HistoryItem({ count }) {
  log('<HistoryItem /> rendered', 3);

  const [selected, setSelected] = useState(false);

  function handleClick() {
    setSelected((prevSelected) => !prevSelected);
  }

  return (
    <li onClick={handleClick} className={selected ? 'selected' : undefined}>
      {count}
    </li>
  );
}

export default function CounterHistory({ history }) {
  log('<CounterHistory /> rendered', 2);

  return (
    <ol>
      {history.map((count) => (
        <HistoryItem key={count.id} count={count.value} />
      ))}
    </ol>
  );
}
```

Daftar riwayat; tiap item punya state `selected`.

## `components/Counter/CounterOutput.jsx`

```jsx
import { log } from '../../log.js';

export default function CounterOutput({ value }) {
  log('<CounterOutput /> rendered', 2);

  const cssClass = value >= 0 ? 'counter-output' : 'counter-output negative';
  return <span className={cssClass}>{value}</span>;
}
```

Menampilkan angka, dengan kelas `negative` bila di bawah nol.

## `components/UI/IconButton.jsx`

```jsx
import { memo } from 'react';

import { log } from '../../log.js';

const IconButton = memo(function IconButton({ children, icon, ...props }) {
  log('<IconButton /> rendered', 2);

  const Icon = icon;
  return (
    <button {...props} className="button">
      <Icon className="button-icon" />
      <span className="button-text">{children}</span>
    </button>
  );
});

export default IconButton;
```

Tombol ber-ikon yang dibungkus `memo`.

## `components/UI/Icons/PlusIcon.jsx`

```jsx
import { log } from '../../../log.js';

export default function PlusIcon(props) {
  log('<PlusIcon /> rendered', 3);

  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
```

`MinusIcon.jsx` sama, hanya `d="M18 12H6"` dan pesan lognya.

## `components/Header.jsx`

```jsx
import { log } from '../log.js';

export default function Header() {
  log('<Header /> rendered', 1);

  return (
    <header id="main-header">
      <h1>React - Behind The Scenes</h1>
    </header>
  );
}
```

Di kursus, header juga menampilkan gambar logo.

## `log.js`

```js
export function log(message, level = 0, type = 'component') {
  let styling = 'padding: 0.15rem; background: #04406b; color: #fcfabd';

  if (type === 'other') {
    styling = 'padding: 0.15rem; background: #210957; color: #ede6b2';
  }

  const indent = '- '.repeat(level);

  console.log('%c' + indent + message, styling);
}
```

Di demo ditambah penyimpanan baris log untuk panel.

## Output

Setelah mengisi `7` dan menekan **Set**, lalu **Increment** pada penghitung pertama:

![Dua penghitung dengan state terpisah](../../assets/img/bab10-dua-counter.png)

## Ringkasan

- Pahami dulu kapan komponen dijalankan, baru optimalkan.
- Utamakan struktur komponen; pakai `memo`, `useCallback`, `useMemo` seperlunya.
- `key` menentukan identitas instance, baik di daftar maupun untuk reset.
