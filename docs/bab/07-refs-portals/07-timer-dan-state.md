# Mengatur Timer & State

> **Sesuai video:** Section 8 · lecture 139 "Setting Timers & Managing State"

## Pengantar

Tombol *Start* harus menyalakan timer. JavaScript punya `setTimeout`: menjalankan fungsi sekali setelah jeda (dalam milidetik). Karena `targetTime` dalam detik, dikalikan 1000.

```jsx
import { useState } from 'react';

export default function TimerTimeout({ title, targetTime }) {
  const [timerStarted, setTimerStarted] = useState(false);
  const [timerExpired, setTimerExpired] = useState(false);

  function handleStart() {
    setTimeout(() => {
      setTimerExpired(true);
    }, targetTime * 1000);

    setTimerStarted(true);
  }

  return (
    <section className="challenge">
      <h2>{title}</h2>
      {timerExpired && <p>You lost!</p>}
      <p className="challenge-time">
        {targetTime} second{targetTime > 1 ? 's' : ''}
      </p>
      <p>
        <button onClick={handleStart}>
          {timerStarted ? 'Stop' : 'Start'} Challenge
        </button>
      </p>
      <p className={timerStarted ? 'active' : undefined}>
        {timerStarted ? 'Time is running...' : 'Timer inactive'}
      </p>
    </section>
  );
}
```

- `timerExpired`: bila timer habis, pemain kalah; paragraf *You lost!* ditampilkan (belum solusi final).
- `timerStarted`: diset `true` **di luar** callback `setTimeout`. Baris itu berjalan segera setelah timer dipasang, bukan setelah habis.
- `timerStarted` dipakai untuk teks tombol, class `active`, dan status.

**Output** (`/?demo=bab07&step=timeout`, *Start* pada *Easy*, tunggu lebih dari 1 detik):

![You lost muncul setelah satu detik](../../assets/img/bab07-timeout.png)

Tombol berubah menjadi *Stop* tetapi belum bisa menghentikan apa pun. Masalahnya: bagaimana `handleStop` mengakses timer yang dibuat di `handleStart`? Di sinilah ref membantu.

## Ringkasan

- `setTimeout(fn, targetTime * 1000)` untuk batas waktu; state untuk memperbarui UI.
