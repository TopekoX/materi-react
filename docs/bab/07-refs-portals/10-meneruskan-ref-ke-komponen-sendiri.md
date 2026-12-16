# Meneruskan Ref ke Komponen Buatan Sendiri

> **Sesuai video:** Section 8 · lecture 142 "Forwarding Refs to Custom Components"

## Pengantar

Ref dibuat di `TimerChallenge` (`const dialog = useRef();`), tetapi `<dialog>` berada di dalam `ResultModal`. Ref harus **diteruskan**.

## React 19: `ref` sebagai prop biasa

Di proyek dengan React 19 atau lebih baru, komponen boleh menerima prop `ref` lalu memasangnya ke `<dialog>`. Di versi lebih lama ini error.

## Cara yang juga jalan di versi lama: `forwardRef`

Instruktur memakai cara ini agar kamu mengenalnya (opsional di React 19, wajib di versi lama):

```jsx
import { forwardRef } from 'react';

const ResultModal = forwardRef(function ResultModal({ result, targetTime }, ref) {
  return (
    <dialog ref={ref} className="result-modal">
      <h2>You {result}</h2>
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>
  );
});

export default ResultModal;
```

- `forwardRef` membungkus fungsi komponen dan mengembalikan versi yang disesuaikan, yang lalu diekspor.
- Fungsi itu menerima **parameter kedua**, `ref`, berisi apa pun yang dikirim lewat prop `ref`.

Di `TimerChallenge`, `ResultModal` **selalu** dirender (tidak masalah, karena tak terlihat), dan dibuka saat timer habis:

```jsx
    timer.current = setTimeout(() => {
      setTimerExpired(true);
      dialog.current.showModal();
    }, targetTime * 1000);
```

```jsx
      <ResultModal ref={dialog} targetTime={targetTime} result="lost" />
```

**Output** (`/?demo=bab07&step=forward`): sekarang latar belakangnya gelap.

![Dialog dengan backdrop lewat showModal](../../assets/img/bab07-forward.png)

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 23: Forwarding Refs*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- React 19: `ref` bisa jadi prop biasa; versi lama butuh `forwardRef`.
