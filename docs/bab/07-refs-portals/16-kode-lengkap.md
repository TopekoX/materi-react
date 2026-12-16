# Kode Lengkap

> **Sesuai video:** Section 8 · kumpulan lecture 132–148

## Pengantar

Kode utuh demo `source/src/demos/bab07`. Berkas tiap tahap ada di `steps/`. `index.html` proyek harus memuat `<div id="modal"></div>`.

**`App.jsx`**

```jsx
import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';
import PlayerState from './steps/PlayerState.jsx';
import PlayerRef from './steps/PlayerRef.jsx';
import PlayerRefOnly from './steps/PlayerRefOnly.jsx';
import PlayerRefCrash from './steps/PlayerRefCrash.jsx';
import TimerStatic from './steps/TimerStatic.jsx';
import TimerTimeout from './steps/TimerTimeout.jsx';
import TimerLetInside from './steps/TimerLetInside.jsx';
import TimerLetOutside from './steps/TimerLetOutside.jsx';
import TimerRef from './steps/TimerRef.jsx';
import TimerDialogOpen from './steps/TimerDialogOpen.jsx';
import TimerForward from './steps/TimerForward.jsx';
import './index.css';

// ?step= menampilkan tahap tertentu di video; tanpa step = versi akhir
const players = {
  'name-state': PlayerState,
  'name-ref': PlayerRef,
  'ref-only': PlayerRefOnly,
  'ref-crash': PlayerRefCrash,
};
const timers = {
  'static': TimerStatic,
  'timeout': TimerTimeout,
  'let-inside': TimerLetInside,
  'let-outside': TimerLetOutside,
  'timer-ref': TimerRef,
  'dialog-open': TimerDialogOpen,
  'forward': TimerForward,
};
const step = new URLSearchParams(window.location.search).get('step');
const PlayerView = players[step] ?? Player;
const Challenge = timers[step] ?? TimerChallenge;

export default function App() {
  return (
    <div id="wrap">
      <PlayerView />
      <div id="challenges">
        <Challenge title="Easy" targetTime={1} />
        <Challenge title="Not easy" targetTime={5} />
        <Challenge title="Getting tough" targetTime={10} />
        <Challenge title="Pros only" targetTime={15} />
      </div>
    </div>
  );
}
```

**`components/Player.jsx`**

```jsx
import { useRef, useState } from 'react';

export default function Player() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState('');

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName || 'unknown entity'}</h2>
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
```

**`components/TimerChallenge.jsx`**

```jsx
import { useRef, useState } from 'react';
import ResultModal from './ResultModal.jsx';

export default function TimerChallenge({ title, targetTime }) {
  const timer = useRef();
  const dialog = useRef();

  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }

  return (
    <>
      <ResultModal
        ref={dialog}
        targetTime={targetTime}
        remainingTime={timeRemaining}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? 's' : ''}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStop : handleStart}>
            {timerIsActive ? 'Stop' : 'Start'} Challenge
          </button>
        </p>
        <p className={timerIsActive ? 'active' : undefined}>
          {timerIsActive ? 'Time is running...' : 'Timer inactive'}
        </p>
      </section>
    </>
  );
}
```

**`components/ResultModal.jsx`**

```jsx
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const ResultModal = forwardRef(function ResultModal(
  { targetTime, remainingTime, onReset },
  ref
) {
  const dialog = useRef();

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <p>
        You stopped the timer with{' '}
        <strong>{formattedRemainingTime} seconds left.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal')
  );
});

export default ResultModal;
```

**`index.css`**

```css
body { margin: 0; padding: 0; min-height: 100vh; font-family: system-ui, sans-serif; background: #1d1a27; color: #e4e0ee; }
#player { text-align: center; margin-bottom: 18px; }
#player h2 { margin: 0 0 10px; color: #f6c453; }
#player input { padding: .45rem .6rem; border-radius: 4px; border: 1px solid #4b4565; background: #d9d3ea; color: #1d1a27; }
button { padding: .45rem .9rem; border-radius: 4px; border: 0; background: #f6c453; color: #2a2639; font-weight: 700; cursor: pointer; }
#player button { margin-left: .5rem; }
#challenges { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center;  }
.challenge { width: 200px; text-align: center; background: #2a2639; border-radius: 10px; padding: 12px 14px 16px; }
.challenge h2 { margin: 0 0 6px; text-transform: uppercase; letter-spacing: .06em; font-size: 1rem; }
.challenge-time { border: 1px solid #4b4565; display: inline-block; padding: .15rem .6rem; border-radius: 4px; margin: .2rem 0 .6rem; }
.challenge .active { color: #f6c453; }
.result-modal { background: #f3efe9; color: #1d1a27; border: 0; border-radius: 8px; padding: 1.2rem 2rem; text-align: center; min-width: 320px; }
.result-modal::backdrop { background: rgba(0,0,0,.7); }
.result-modal h2 { margin: 0 0 .6rem; }
#wrap { width: 560px; margin: 0 auto; padding: 20px 0 24px; }
.challenge { box-sizing: border-box; width: 260px; }
```

**Output akhir:**

![Aplikasi Timer Challenge selesai](../../assets/img/bab07-awal.png)

![Modal hasil di atas aplikasi](../../assets/img/bab07-skor.png)

## Ringkasan

| Konsep | Dipakai untuk |
|---|---|
| `useRef` + `ref` | membaca/mengosongkan input, menyimpan ID interval |
| `useImperativeHandle` | membuka `open()` dari modal |
| `createPortal` | merender dialog di `#modal` |
