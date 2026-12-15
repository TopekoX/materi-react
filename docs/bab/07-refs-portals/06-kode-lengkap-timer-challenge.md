# Kode Lengkap — Timer Challenge

## Pengantar

Halaman ini menyatukan semua kode Bab 7 menjadi satu aplikasi utuh: **Timer Challenge**. Pemain memasukkan nama, lalu memilih salah satu dari empat tantangan dan menekan *Stop* sedekat mungkin dengan batas waktu. Aplikasi ini memakai semua konsep bab ini:

| Konsep | Dipakai di |
|---|---|
| Ref ke elemen DOM | `App.jsx` (input nama) |
| Ref untuk nilai non-DOM | `TimerChallenge.jsx` (ID interval) |
| Forwarding ref + `useImperativeHandle` | `ResultModal.jsx` |
| Portal | `ResultModal.jsx` + `index.html` |

Semua file ada di `source/src/demos/bab07` (jalankan `npm run dev` lalu buka `/?demo=bab07`).

## Struktur berkas

```text
index.html                      <- ada <div id="modal"> untuk portal
src/demos/bab07/
├── App.jsx
├── index.css
└── components/
    ├── TimerChallenge.jsx
    └── ResultModal.jsx
```

## Output awal

![Tampilan awal Timer Challenge](../../assets/img/bab07-awal.png)

Empat kartu tantangan (Easy 1 detik, Not easy 5 detik, Getting tough 10 detik, Pros only 15 detik) dan kolom nama di atasnya.

## index.html (bagian body)

```html
<body>
  <div id="modal"></div>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
```

Menyediakan titik tujuan portal, `#modal`, sejajar dengan `#root`.

## App.jsx

```jsx
import { useRef, useState } from 'react';
import TimerChallenge from './components/TimerChallenge.jsx';
import './index.css';

export default function App() {
  const playerName = useRef();
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);

  function handleClick() {
    setEnteredPlayerName(playerName.current.value);
    playerName.current.value = '';
  }

  return (
    <>
      <section id="player">
        <h2>Welcome {enteredPlayerName ?? 'unknown entity'}</h2>
        <p>
          <input ref={playerName} type="text" />
          <button onClick={handleClick}>Set Name</button>
        </p>
      </section>
      <div id="challenges">
        <TimerChallenge title="Easy" targetTime={1} />
        <TimerChallenge title="Not easy" targetTime={5} />
        <TimerChallenge title="Getting tough" targetTime={10} />
        <TimerChallenge title="Pros only" targetTime={15} />
      </div>
    </>
  );
}
```

**Ringkasan:** `playerName` adalah ref ke `<input>`; `handleClick` membaca nilainya, menyimpannya ke state, lalu mengosongkan input. Empat `TimerChallenge` memakai satu komponen yang sama dengan props berbeda.

## components/TimerChallenge.jsx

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
      setTimeRemaining((prev) => prev - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }

  return (
    <>
      <ResultModal ref={dialog} targetTime={targetTime} remainingTime={timeRemaining} onReset={handleReset} />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">{targetTime} second{targetTime > 1 ? 's' : ''}</p>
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

**Ringkasan:** `timer` (ref) menyimpan ID interval; `dialog` (ref) menunjuk ke `ResultModal`. State `timeRemaining` dikurangi tiap 10 ms. Saat habis atau *Stop* ditekan, modal dibuka lewat `dialog.current.open()`.

## components/ResultModal.jsx

```jsx
import { useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

// React 19: `ref` dikirim sebagai prop biasa, tidak perlu forwardRef lagi.
export default function ResultModal({ ref, targetTime, remainingTime, onReset }) {
  const dialog = useRef();

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

  // Memilih API yang dibuka ke komponen luar: hanya open()
  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return createPortal(
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was <strong>{targetTime} second{targetTime > 1 ? 's' : ''}.</strong>
      </p>
      <p>
        You stopped the timer with <strong>{formattedRemainingTime} seconds left.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal')
  );
}
```

**Ringkasan:** `ref` diterima sebagai prop (React 19), `useImperativeHandle` membuka fungsi `open()`, dan `createPortal` memindahkan `<dialog>` ke `#modal`.

## index.css

```css
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #1d1a27; color: #e4e0ee; }
#player { text-align: center; margin-bottom: 18px; }
#player h2 { margin: 0 0 10px; color: #f6c453; }
#player input { padding: .45rem .6rem; border-radius: 4px; border: 1px solid #4b4565; background: #d9d3ea; color: #1d1a27; }
button { padding: .45rem .9rem; border-radius: 4px; border: 0; background: #f6c453; color: #2a2639; font-weight: 700; cursor: pointer; }
#player button { margin-left: .5rem; }
#challenges { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; max-width: 920px; margin: 0 auto; }
.challenge { width: 200px; text-align: center; background: #2a2639; border-radius: 10px; padding: 12px 14px 16px; }
.challenge h2 { margin: 0 0 6px; text-transform: uppercase; letter-spacing: .06em; font-size: 1rem; }
.challenge-time { border: 1px solid #4b4565; display: inline-block; padding: .15rem .6rem; border-radius: 4px; margin: .2rem 0 .6rem; }
.challenge .active { color: #f6c453; }
.result-modal { background: #f3efe9; color: #1d1a27; border: 0; border-radius: 8px; padding: 1.2rem 2rem; text-align: center; min-width: 320px; }
.result-modal::backdrop { background: rgba(0,0,0,.7); }
.result-modal h2 { margin: 0 0 .6rem; }
```

**Ringkasan:** `.result-modal::backdrop` memberi latar gelap yang otomatis muncul saat `showModal()` dipanggil.

## Hasil saat dijalankan

Waktu habis pada tantangan *Easy*:

![Modal You lost](../../assets/img/bab07-modal-lost.png)

*Stop* ditekan pada tantangan *Not easy* dengan sisa 3,50 detik:

![Modal Your Score 30](../../assets/img/bab07-modal-score.png)

## Ringkasan bab

- **Ref** menyimpan nilai antar render tanpa memicu render; bisa menunjuk ke elemen DOM atau nilai biasa.
- **State** untuk apa yang terlihat; **ref** untuk apa yang tersembunyi.
- **`useImperativeHandle`** membuka API terbatas komponen anak ke induk.
- **Portal** memindahkan hasil DOM komponen ke tempat lain tanpa mengubah hubungan komponen.
