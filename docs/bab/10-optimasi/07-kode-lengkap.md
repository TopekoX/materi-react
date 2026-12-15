# Kode Lengkap

## Pengantar

Halaman ini menyatukan seluruh teknik Bab 10 dalam satu aplikasi **Counter**. Pengguna memasukkan angka awal lewat *Set Counter*; penghitung menunjukkan apakah angka itu prima, bisa ditambah/dikurangi, dan mencatat riwayat perubahan. Panel di bawahnya memperlihatkan **jumlah render nyata** tiap komponen, sehingga efek optimasi terlihat.

| Teknik | Dipakai di |
|---|---|
| Struktur cerdas (isolasi state) | `ConfigureCounter` memegang state input sendiri |
| `memo` | `Counter`, `HistoryItem` |
| `useCallback` | `handleSetCount` (App), `handleIncrement`/`handleDecrement` (Counter) |
| `useMemo` | `isPrime` pada `Counter` |
| `key` untuk reset | `<Counter key={chosenCount} ... />` |

Berkas ada di `source/src/demos/bab10` (buka `/?demo=bab10`).

## Struktur berkas

```text
src/demos/bab10/
├── App.jsx
├── counts.jsx
├── index.css
└── components/
    ├── ConfigureCounter.jsx
    ├── Counter.jsx
    └── HistoryItem.jsx
```

## Output, langkah demi langkah

**1. Awal.** Semua komponen dirender sekali; `isPrime()` dihitung sekali.

![Tampilan awal](../../assets/img/bab10-app-awal.png)

```text
App : 1 | Configure : 1 | Counter : 1 | HistoryItem : 1
isPrime() dihitung: 1 kali
```

**2. Increment, Increment, Decrement.** Counter menjadi 1, riwayat `-1, +1, +1, 0`.

![Setelah tiga klik](../../assets/img/bab10-app-klik.png)

```text
App : 1 | Configure : 1 | Counter : 4 | HistoryItem : 4
isPrime() dihitung: 1 kali
```

Perhatikan tiga hal:

- **`App` dan `Configure` tetap 1**: mengubah state `Counter` tidak merender induknya.
- **`Counter` 4** = 1 awal + 3 klik (state-nya sendiri berubah).
- **`HistoryItem` 4**, bukan 10: tanpa `memo`, tiap klik merender **semua** item riwayat (1 + 2 + 3 + 4 = 10). Dengan `memo`, hanya item **baru** yang dirender, tiap item sekali.
- **`isPrime` tetap 1**: `useMemo` menyimpan hasilnya.

**3. Mengetik 7 di *Set Counter* lalu menekan *Set*.**

Saat mengetik, hanya `Configure` yang dirender (1 → 2); `App` tetap 1 karena state input terisolasi. Setelah *Set* ditekan, `chosenCount` berubah dan `key` Counter ikut berubah, sehingga `Counter` **dibuat baru**:

![Counter baru dengan angka awal 7](../../assets/img/bab10-app-set.png)

```text
The initial counter value was 7. It is a prime number.
App : 2 | Configure : 3 | Counter : 5 | HistoryItem : 5
isPrime() dihitung: 2 kali
```

- **`App` 2**: `chosenCount` berubah.
- **`Configure` 3**: ikut dirender bersama induknya, dan `setEnteredNumber(0)` (reset input) digabung dalam render yang sama (*batching*).
- **`Counter` 5**: instance baru (1 render). Riwayat lama hilang, hanya tersisa `+7`.
- **`isPrime` 2**: dihitung sekali untuk angka baru (`initialCount` berubah, jadi `useMemo` menghitung ulang).

## counts.jsx

```jsx
import { useEffect, useState } from 'react';

// Penghitung render per komponen (di luar React supaya mencatat tanpa memicu render)
export const renders = {};
export const bump = (name) => { renders[name] = (renders[name] || 0) + 1; };

// Panel yang menampilkan penghitung; polling terpisah agar tidak mengganggu hitungan
export function RenderCounts({ title = 'JUMLAH RENDER PER KOMPONEN' }) {
  const [, tick] = useState(0);
  useEffect(() => { const i = setInterval(() => tick((n) => n + 1), 100); return () => clearInterval(i); }, []);
  const lines = Object.entries(renders).map(([k, v]) => `${k.padEnd(14)}: ${v}`);
  return (
    <>
      <div className="out-label">{title}</div>
      <pre className="out" id="counts">{lines.length ? lines.join('\n') : '(kosong)'}</pre>
    </>
  );
}
```

Alat bantu demo: `bump(nama)` menaikkan penghitung (di luar React), dan `RenderCounts` menampilkannya dengan polling terpisah supaya pengamatan tidak menambah render komponen yang diamati.

## App.jsx

```jsx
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
```

**Ringkasan:** `handleSetCount` stabil lewat `useCallback`; `key={chosenCount}` mereset `Counter` setiap angka awal berganti.

## components/ConfigureCounter.jsx

```jsx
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
```

**Ringkasan:** state input terisolasi di sini; mengetik tidak merender `App` maupun `Counter`.

## components/Counter.jsx

```jsx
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
```

**Ringkasan:** `memo` pada komponen, `useMemo` untuk `isPrime`, `useCallback` untuk dua handler, dan `key={change.id}` pada daftar riwayat.

## components/HistoryItem.jsx

```jsx
import { memo } from 'react';
import { bump } from '../counts.jsx';

const HistoryItem = memo(function HistoryItem({ count }) {
  bump('HistoryItem');
  return <li>{count > 0 ? '+' : ''}{count}</li>;
});
export default HistoryItem;
```

**Ringkasan:** `memo` membuat item lama tidak dirender ulang saat item baru ditambahkan.

## index.css

```css
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #1d1a27; color: #e4e0ee; }
main { width: 520px; margin: 0 auto; }
#configure-counter, .counter { background: #2a2639; border-radius: 10px; padding: 8px 20px 14px; margin-bottom: 12px; }
#configure-counter h2 { margin: 6px 0 8px; font-size: 1.05rem; }
input { padding: .4rem .6rem; border-radius: 4px; border: 1px solid #4b4565; background: #d9d3ea; color: #1d1a27; }
button { padding: .4rem .9rem; border: 0; border-radius: 4px; background: #f6c453; color: #2a2639; font-weight: 700; cursor: pointer; margin-left: .4rem; }
.counter p { margin: .5rem 0; }
.value { display: inline-block; min-width: 3rem; text-align: center; font-size: 1.4rem; font-weight: 700; color: #f6c453; }
.history { display: flex; gap: 6px; flex-wrap: wrap; padding: 0; list-style: none; margin: .6rem 0 0; }
.history li { background: #3b3552; border-radius: 4px; padding: .1rem .5rem; font-size: .85rem; }
.out-label { font-size: .7rem; letter-spacing: .08em; color: #86efac; margin-top: .6rem; }
.out { background: #13111b; color: #d7d2e6; padding: 8px 10px; border-radius: 6px; font-size: 12.5px; margin: 4px 0 0; white-space: pre-wrap; }
```

## Ringkasan bab

- **Render** = memanggil fungsi komponen; anak ikut dirender bersama induknya.
- **Ukur dulu** dengan Profiler (DevTools atau `<Profiler>`).
- **Struktur cerdas** (memindahkan state) adalah optimasi pertama dan paling aman.
- **`memo`**, **`useCallback`**, **`useMemo`** dipakai bersama untuk menjaga props stabil dan menghindari render/hitungan yang tidak perlu.
- **`key`** mereset state sebuah komponen dengan membuatnya ulang.
