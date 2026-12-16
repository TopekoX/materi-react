# Kode Lengkap

> **Sesuai video:** Section 7 · kumpulan lecture 126–131

## Pengantar

Kode utuh demo `source/src/demos/bab06` (versi yang sudah diperbaiki, plus `?step=` untuk memunculkan tiap bug). Varian berbug ada di `steps/ResultsCrash.jsx` dan `steps/ResultsGlobal.jsx`.

**`App.jsx`**

```jsx
import { useState } from 'react';

import Header from './components/Header.jsx';
import UserInput from './components/UserInput.jsx';
import Results from './components/Results.jsx';
import ResultsCrash from './steps/ResultsCrash.jsx';
import ResultsGlobal from './steps/ResultsGlobal.jsx';
import './index.css';

// ?step=crash (128), string (129), global (130). Tanpa step = versi sudah diperbaiki.
const step = new URLSearchParams(window.location.search).get('step');
const stringBug = step === 'crash' || step === 'string';
const Table = step === 'crash' ? ResultsCrash : step === 'global' ? ResultsGlobal : Results;

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleChange(inputIdentifier, newValue) {
    setUserInput((prevUserInput) => ({
      ...prevUserInput,
      [inputIdentifier]: stringBug ? newValue : +newValue,
    }));
  }

  return (
    <div id="wrap">
      <Header />
      <UserInput userInput={userInput} onChange={handleChange} />
      <Table input={userInput} />
    </div>
  );
}

export default App;
```

**`components/Header.jsx`**

```jsx
export default function Header() {
  return (
    <header id="header">
      <h1>Investment Calculator</h1>
    </header>
  );
}
```

**`components/UserInput.jsx`**

```jsx
export default function UserInput({ onChange, userInput }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>Initial Investment</label>
          <input
            type="number"
            required
            value={userInput.initialInvestment}
            onChange={(event) => onChange('initialInvestment', event.target.value)}
          />
        </p>
        <p>
          <label>Annual Investment</label>
          <input
            type="number"
            required
            value={userInput.annualInvestment}
            onChange={(event) => onChange('annualInvestment', event.target.value)}
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label>Expected Return</label>
          <input
            type="number"
            required
            value={userInput.expectedReturn}
            onChange={(event) => onChange('expectedReturn', event.target.value)}
          />
        </p>
        <p>
          <label>Duration</label>
          <input
            type="number"
            required
            value={userInput.duration}
            onChange={(event) => onChange('duration', event.target.value)}
          />
        </p>
      </div>
    </section>
  );
}
```

**`components/Results.jsx`**

```jsx
import { calculateInvestmentResults, formatter } from '../util/investment.js';

export default function Results({ input }) {
  const results = [];
  calculateInvestmentResults(input, results);

  if (results.length === 0) {
    return <p className="center">Invalid input data provided.</p>;
  }

  const initialInvestment =
    results[0].valueEndOfYear - results[0].interest - results[0].annualInvestment;

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {results.map((yearData) => {
          const totalInterest =
            yearData.valueEndOfYear - yearData.annualInvestment * yearData.year - initialInvestment;
          const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

          return (
            <tr key={yearData.year}>
              <td>{yearData.year}</td>
              <td>{formatter.format(yearData.valueEndOfYear)}</td>
              <td>{formatter.format(yearData.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
```

**`util/investment.js`**

```js
// Versi buatan sendiri dari fungsi bantu di video (di kursus file ini disediakan instruktur).
// Hasil dimasukkan ke array "results" yang dikirim sebagai argumen.
export function calculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturn, duration }, results) {
  let investmentValue = initialInvestment;

  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    investmentValue += interestEarnedInYear + annualInvestment;
    results.push({
      year: i + 1,
      interest: interestEarnedInYear,
      valueEndOfYear: investmentValue,
      annualInvestment: annualInvestment,
    });
  }
}

export const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
```

**`index.css`**

```css
body { margin: 0; background: #1f2937; color: #e5e7eb; font-family: system-ui, sans-serif; padding: 0; min-height: 100vh; }
#header { text-align: center; margin-bottom: 1rem; }
#header h1 { font-size: 1.6rem; margin: 0; color: #2dd4bf; letter-spacing: .1em; text-transform: uppercase; }
#user-input { max-width: 34rem; margin: 0 auto 1.2rem; padding: 1rem; background: linear-gradient(#134e4a, #115e59); border-radius: 6px; }
.input-group { display: flex; gap: 1.5rem; justify-content: center; }
.input-group p { margin: .4rem 0; flex: 1; }
label { display: block; font-size: .65rem; font-weight: 700; text-transform: uppercase; color: #99f6e4; margin-bottom: .2rem; }
input { width: 100%; box-sizing: border-box; padding: .4rem; border: 0; border-radius: 4px; background: #f0fdfa; color: #134e4a; }
#result { border-collapse: collapse; margin: 0 auto; width: 34rem; text-align: right; font-size: .8rem; }
#result th { color: #5eead4; padding: .3rem; }
#result td { padding: .3rem; border-top: 1px solid #374151; }
.center { text-align: center; color: #fca5a5; }
#wrap { width: 560px; margin: 0 auto; padding: 1.2rem 0 1.5rem; }
```

**Output akhir** (input `15000`):

![Hasil akhir setelah semua bug diperbaiki](../../assets/img/bab06-diperbaiki.png)

## Ringkasan

| Bug | Cara menemukan | Perbaikan |
|---|---|---|
| Crash saat durasi ≤ 0 | pesan error + stack trace | guard `results.length === 0` |
| Angka meledak | debugger + breakpoint | `+newValue` |
| Tabel terus memanjang | StrictMode | buat array di dalam komponen |
