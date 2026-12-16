# Memakai Ref untuk Nilai Selain Elemen DOM

> **Sesuai video:** Section 8 · lecture 140 "Using Refs for More Than DOM Element Connections"

## Pengantar

Untuk menghentikan timer, `clearTimeout` butuh ID yang dikembalikan `setTimeout`. ID itu harus disimpan di suatu tempat yang bisa dibaca kedua fungsi.

## Percobaan 1: variabel di dalam komponen

```jsx
  let timer;

  function handleStart() {
    timer = setTimeout(() => {
      setTimerExpired(true);
    }, targetTime * 1000);

    setTimerStarted(true);
  }

  function handleStop() {
    clearTimeout(timer);
  }
```

**Output** (`/?demo=bab07&step=let-inside`: *Start*, lalu segera *Stop*, tetap kalah):

![Sudah di-stop tetapi tetap kalah](../../assets/img/bab07-let-inside.png)

Memperbarui state di `handleStart` membuat komponen **dijalankan ulang**, sehingga `timer` dibuat baru. `handleStop` memegang variabel yang berbeda.

## Percobaan 2: variabel di luar komponen

```jsx
let timer; // di luar komponen: dipakai bersama semua instance
```

Sekarang satu tantangan bisa di-stop. Tetapi jalankan urutan ini (`/?demo=bab07&step=let-outside`): **Start *Not easy*, Start *Easy*, Stop *Easy*, Stop *Not easy***. Hasil nyata setelah lewat 5 detik:

![Not easy tetap kalah walau sudah di-stop](../../assets/img/bab07-let-outside.png)

Variabel itu **dipakai bersama semua instance**. Saat *Easy* dimulai, penunjuk timer *Not easy* tertimpa dan hilang.

## Solusi: ref

```jsx
  const timer = useRef();

  function handleStart() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
    }, targetTime * 1000);

    setTimerStarted(true);
  }

  function handleStop() {
    clearTimeout(timer.current);
  }
```

Ref menyelesaikan keduanya:

- Dibuat di dalam komponen, jadi **tiap instance punya ref sendiri**.
- Nilainya **tidak hilang** saat komponen dijalankan ulang (seperti state).
- Berbeda dengan state, mengubahnya **tidak** memicu render, padahal ID timer memang tidak memengaruhi UI.

**Output** (`/?demo=bab07&step=timer-ref`, urutan yang sama): tidak ada *You lost!*.

![Urutan yang sama tanpa kalah](../../assets/img/bab07-timer-ref.png)

Tampilan *Stop Challenge* masih menyala karena UI belum diperbarui saat stop; itu dibereskan nanti.

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 22: Managing Other Values with Refs*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- Ref cocok untuk nilai yang harus bertahan antar-render, khusus per instance, dan tidak memengaruhi UI.
