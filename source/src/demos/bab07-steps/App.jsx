import { useRef, useState } from 'react';
import './steps.css';

const step = new URLSearchParams(window.location.search).get('step') || 'timer-bug';

// Tahap "Menyetel timer & mengelola state": timer disimpan di variabel biasa (BUG)
function TimerBug({ title, targetTime }) {
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);
  let timer; // variabel biasa: dibuat ulang di setiap render

  function handleStart() {
    timer = setTimeout(() => setTimerExpired(true), targetTime * 1000);
    setTimerStarted(true);
  }
  function handleStop() {
    clearTimeout(timer); // timer sudah undefined di render ini
    console.log('[bug] clearTimeout dipanggil dengan nilai:', timer);
  }

  return (
    <section className="challenge">
      <h2>{title}</h2>
      {timerExpired && <p className="lost">You lost!</p>}
      <p className="time">{targetTime} second{targetTime > 1 ? 's' : ''}</p>
      <p><button onClick={timerStarted ? handleStop : handleStart}>{timerStarted ? 'Stop' : 'Start'} Challenge</button></p>
      <p className={timerStarted ? 'active' : undefined}>{timerStarted ? 'Time is running...' : 'Timer inactive'}</p>
    </section>
  );
}

// Tahap "Ref untuk lebih dari koneksi DOM": timer disimpan di ref
function TimerRef({ title, targetTime }) {
  const timer = useRef();
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);

  function handleStart() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
      setTimerStarted(false);
    }, targetTime * 1000);
    setTimerStarted(true);
  }
  function handleStop() {
    clearTimeout(timer.current);
    setTimerStarted(false);
  }

  return (
    <section className="challenge">
      <h2>{title}</h2>
      {timerExpired && <p className="lost">You lost!</p>}
      <p className="time">{targetTime} second{targetTime > 1 ? 's' : ''}</p>
      <p><button onClick={timerStarted ? handleStop : handleStart}>{timerStarted ? 'Stop' : 'Start'} Challenge</button></p>
      <p className={timerStarted ? 'active' : undefined}>{timerStarted ? 'Time is running...' : 'Timer inactive'}</p>
    </section>
  );
}

// Tahap "Modal": dialog biasa tanpa ref (selalu terbuka karena atribut open)
function DialogPlain() {
  return (
    <div>
      <dialog open className="plain-dialog">
        <h2>You lost</h2>
        <p>The target time was <strong>5 seconds</strong>.</p>
        <form method="dialog"><button>Close</button></form>
      </dialog>
    </div>
  );
}

const STEPS = {
  'timer-bug': () => <TimerBug title="Easy" targetTime={1} />,
  'timer-ref': () => <TimerRef title="Easy" targetTime={1} />,
  'dialog-plain': DialogPlain,
};

export default function App() {
  const View = STEPS[step] || STEPS['timer-bug'];
  return (
    <main className="stage">
      <View />
    </main>
  );
}
