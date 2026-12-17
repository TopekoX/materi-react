import { useState } from 'react';

import Counter from './components/Counter/Counter.jsx';
import ConfigureCounter from './components/Counter/ConfigureCounter.jsx';
import Header from './components/Header.jsx';
import Panel from './Panel.jsx';
import { flags, step } from './flags.js';
import { log } from './log.js';
import './index.css';

function CourseApp() {
  log('<App /> rendered');

  const [enteredNumber, setEnteredNumber] = useState(0);
  const [chosenCount, setChosenCount] = useState(0);

  function handleChange(event) {
    setEnteredNumber(+event.target.value);
  }

  function handleSetClick() {
    setChosenCount(enteredNumber);
    setEnteredNumber(0);
  }

  function handleSetCount(newCount) {
    if (flags.batch === 'wrong') {
      setChosenCount(newCount);
      setChosenCount(chosenCount + 1);
    } else if (flags.batch === 'fn') {
      setChosenCount(newCount);
      setChosenCount((prevChosenCount) => prevChosenCount + 1);
    } else {
      setChosenCount(newCount);
      if (flags.batch === 'stale') {
        log('chosenCount setelah set: ' + chosenCount, 0, 'other');
      }
    }
  }

  return (
    <>
      <Header />
      <main>
        {flags.configure ? (
          <ConfigureCounter onSet={handleSetCount} />
        ) : (
          <section id="configure-counter">
            <h2>Set Counter</h2>
            <input type="number" onChange={handleChange} value={enteredNumber} />
            <button onClick={handleSetClick}>Set</button>
          </section>
        )}
        {flags.reset === 'key' ? (
          <Counter key={chosenCount} initialCount={chosenCount} />
        ) : (
          <Counter initialCount={chosenCount} />
        )}
        {flags.second && <Counter initialCount={0} />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <div id="wrap">
      <p className="step">step: {step}</p>
      <div id="app-area">
        <CourseApp />
      </div>
      <Panel />
    </div>
  );
}
