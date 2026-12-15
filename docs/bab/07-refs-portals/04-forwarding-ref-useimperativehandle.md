# Forwarding Ref & `useImperativeHandle`

## Pengantar

Pada Timer Challenge, saat waktu habis atau pemain menekan *Stop*, kita ingin menampilkan jendela hasil (modal). Jendela itu adalah komponen terpisah, `ResultModal`, yang membungkus elemen HTML `<dialog>`.

Elemen `<dialog>` punya fungsi bawaan `showModal()` untuk membukanya. Masalahnya, `<dialog>` ada **di dalam** `ResultModal`, sedangkan yang ingin membukanya adalah komponen **induk** (`TimerChallenge`). Bagaimana induk "menjangkau" elemen di dalam anaknya?

Jawabannya adalah **meneruskan ref ke anak** (*forwarding ref*), lalu memakai `useImperativeHandle` supaya anak hanya membuka fungsi yang memang boleh dipanggil induk, misalnya `open()`. Prinsipnya seperti remote TV: kita menekan tombol di remote tanpa tahu isi mesin TV.

> **Catatan versi.** Di React 18 ke bawah, ref tidak bisa dikirim sebagai prop biasa; kita harus membungkus komponen anak dengan `forwardRef`. Mulai **React 19** (yang dipakai proyek ini), `ref` bisa langsung diterima sebagai prop biasa, jadi `forwardRef` tidak diperlukan lagi.

## Langkah 1: dialog tanpa ref (hanya tampilan)

Awalnya `ResultModal` hanyalah `<dialog>` biasa. Atribut `open` membuatnya selalu terlihat:

```jsx
function ResultModal() {
  return (
    <dialog open>
      <h2>You lost</h2>
      <p>The target time was <strong>5 seconds</strong>.</p>
      <form method="dialog"><button>Close</button></form>
    </dialog>
  );
}
```

**Pembahasan.** `<form method="dialog">` adalah fitur HTML: menekan tombol di dalamnya otomatis **menutup** dialog tanpa JavaScript tambahan. Tetapi `open` membuatnya selalu tampil dan tidak punya latar gelap. Hasil nyatanya:

![Dialog biasa dengan atribut open](../../assets/img/bab07-dialog-plain.png)

Kita ingin dialog muncul **hanya saat dibutuhkan** dan menutupi halaman (*modal*). Untuk itu kita pakai `showModal()`.

## Langkah 2: meneruskan ref + `useImperativeHandle`

```jsx
import { useImperativeHandle, useRef } from 'react';

export default function ResultModal({ ref, targetTime, remainingTime, onReset }) {
  const dialog = useRef();

  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

  useImperativeHandle(ref, () => ({
    open() {
      dialog.current.showModal();
    },
  }));

  return (
    <dialog ref={dialog} className="result-modal" onClose={onReset}>
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>The target time was <strong>{targetTime} second{targetTime > 1 ? 's' : ''}.</strong></p>
      <p>You stopped the timer with <strong>{formattedRemainingTime} seconds left.</strong></p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>
  );
}
```

**Pembahasan per bagian**

- **`{ ref, ... }` pada parameter.** Di React 19, `ref` dari induk tiba sebagai prop biasa bernama `ref`.
- **`const dialog = useRef()` + `<dialog ref={dialog}>`.** Ref **internal** milik `ResultModal` yang menunjuk ke elemen `<dialog>` asli. Induk tidak melihat ini.
- **`useImperativeHandle(ref, () => ({ open() {...} }))`.** Hook ini mengatur isi `ref` yang diterima induk. Alih-alih elemen DOM mentah, induk hanya menerima objek `{ open }`. Induk tidak bisa sembarangan mengubah isi dialog, hanya memanggil `open()`. Ini yang disebut **membuka API terbatas**, sehingga detail internal (apakah di dalamnya `<dialog>` atau `<div>`) bisa diganti tanpa merusak induk.
- **`dialog.current.showModal()`.** Fungsi bawaan `<dialog>`: membuka sebagai modal, menaruh latar gelap (`::backdrop`), dan mengunci interaksi dengan halaman di belakangnya.
- **`userLost`, `score`, `formattedRemainingTime`.** Nilai turunan dari props, dihitung saat render tanpa state tambahan. `toFixed(2)` membulatkan ke dua desimal, `score` memberi nilai 0–100 (semakin dekat ke 0 sisa waktu, semakin tinggi).
- **`onClose={onReset}`** dan **`onSubmit={onReset}`.** Saat dialog ditutup (lewat Close atau tombol Esc), induk diberi tahu agar mereset timer.

## Langkah 3: induk memakai ref

```jsx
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
      <ResultModal ref={dialog} targetTime={targetTime}
                   remainingTime={timeRemaining} onReset={handleReset} />
      {/* ... tombol Start/Stop ... */}
    </>
  );
}
```

**Pembahasan per bagian**

- **`const dialog = useRef()` lalu `<ResultModal ref={dialog} />`.** Induk membuat ref dan menyerahkannya ke anak. Setelah `ResultModal` dirender, `dialog.current` berisi objek `{ open }` dari `useImperativeHandle`.
- **`timeRemaining` (state, dalam milidetik).** Sekarang kita memakai `setInterval` tiap 10 ms yang mengurangi sisa waktu. Pilihan ini membuat kita tahu **berapa persis sisa waktu** saat *Stop* ditekan, dibutuhkan untuk menghitung skor.
- **`timerIsActive`.** Nilai turunan: timer dianggap aktif bila sisa waktu sudah berkurang tetapi belum habis.
- **`if (timeRemaining <= 0) {...}` di badan komponen.** Saat waktu habis, hentikan interval dan buka modal. Menyetel state di badan komponen berbahaya, tapi di sini kita hanya memanggil fungsi `open()` dan `clearInterval`, bukan menyetel state.
- **`handleStop`.** Membuka modal **dulu** lalu menghentikan interval. `ResultModal` memakai `timeRemaining` yang sedang berlaku untuk menampilkan skor.
- **`handleReset`.** Mengembalikan sisa waktu ke target saat modal ditutup, sehingga tantangan bisa diulang.

## Output nyata

Tantangan *Easy* (1 detik) dimulai lalu dibiarkan habis, sehingga modal terbuka otomatis:

![Modal You lost](../../assets/img/bab07-modal-lost.png)

Isi modal yang terbaca dari halaman:

```text
You lost / The target time was 1 second. / You stopped the timer with 0.00 seconds left. / Close
```

Tantangan *Not easy* (5 detik) dihentikan setelah ±1,5 detik:

![Modal skor](../../assets/img/bab07-modal-score.png)

```text
Your Score: 30 / The target time was 5 seconds. / You stopped the timer with 3.50 seconds left. / Close
```

Hitungan skornya: `Math.round((1 - 3500 / 5000) * 100)` = `Math.round(0.3 * 100)` = **30**.

> Pengamatan jujur dari hasil nyata: setelah *Stop* ditekan dan modal terbuka, tombol di kartu masih bertuliskan **Stop** (terlihat samar di belakang modal) sampai modal ditutup, karena `timerIsActive` baru kembali `false` setelah `handleReset` mereset sisa waktu. Ini perilaku yang wajar untuk demo ini, bukan bug.

## Alur panggilan

```mermaid
sequenceDiagram
    participant T as TimerChallenge
    participant R as ResultModal
    participant D as dialog (DOM)
    T->>R: ref={dialog} (prop)
    R->>T: useImperativeHandle: dialog.current = { open }
    Note over T: pemain klik Stop / waktu habis
    T->>R: dialog.current.open()
    R->>D: showModal()
    D-->>T: onClose, lalu handleReset
```

## Ringkasan

- Untuk menjangkau elemen di dalam komponen anak, teruskan `ref` ke anak.
- React 19: `ref` adalah prop biasa; React 18: bungkus dengan `forwardRef`.
- `useImperativeHandle` memilih fungsi apa yang dibuka ke induk (API terbatas).
- `<dialog>` dibuka dengan `showModal()` dan ditutup dengan `<form method="dialog">`.
