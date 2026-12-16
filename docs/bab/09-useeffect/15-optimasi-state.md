# Mengoptimalkan Pembaruan State

> **Sesuai video:** Section 11 · lecture 193 "Optimizing State Updates"

## Pengantar

State yang berubah tiap 10 ms ada di `DeleteConfirmation`, sehingga seluruh komponen (dan pemeriksaan dependensi `onConfirm`) dievaluasi ulang sesering itu. Aplikasinya tetap lancar, tetapi bisa lebih baik.

## Komponen `ProgressBar`

Pindahkan state, efek, dan elemen `<progress>` ke komponen sendiri, dengan `timer` sebagai prop:

```jsx
import { useEffect, useState } from 'react';

export default function ProgressBar({ timer }) {
  const [remainingTime, setRemainingTime] = useState(timer);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress value={remainingTime} max={timer} />;
}
```

```jsx
import { useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => {
      clearTimeout(timer);
    };
  }, [onConfirm]);

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER} />
    </div>
  );
}
```

Sekarang hanya `ProgressBar` yang dirender ulang terus-menerus.

**Output** (`/?demo=bab09`):

![Modal dengan progress bar](../../assets/img/bab09-modal.png)

## Ringkasan

- Letakkan state yang sering berubah di komponen sekecil mungkin.
