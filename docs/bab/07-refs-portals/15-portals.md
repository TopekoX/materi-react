# Memahami Portals

> **Sesuai video:** Section 8 · lecture 148 "Introducing & Understanding Portals"

## Pengantar

Kalau diperiksa di DevTools, `<dialog>` tadi berada **di dalam** `<div id="challenges">`, di samping `<section>`, karena `ResultModal` dirender di JSX `TimerChallenge`. Visualnya benar, tetapi secara teknis overlay yang menutupi seluruh halaman lebih pantas berada dekat `<body>`:

- Struktur HTML sesuai tampilan, lebih baik untuk **aksesibilitas**.
- Elemen yang terlalu dalam bisa tertutup elemen lain dan bermasalah gaya.

**Portal** memungkinkan: dipakai di `TimerChallenge`, tetapi dirender di tempat lain.

## `createPortal`

`createPortal` diimpor dari **`react-dom`**, bukan `react`. `react` berisi fitur yang berjalan di semua lingkungan (termasuk React Native); `react-dom` untuk berinteraksi dengan DOM.

```jsx
import { createPortal } from 'react-dom';
```

```jsx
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
```

- Argumen 1: JSX yang "dipindahkan".
- Argumen 2: elemen DOM tujuan, harus ada di `index.html`. Proyek awal sudah punya `<div id="modal"></div>`, mirip `createRoot` yang juga butuh elemen.

**Hasil pemeriksaan DOM nyata** (`/?demo=bab07`):

```text
parent=modal | dialogs in #modal: 4 | inside #root: 0
```

Sebelum portal (tahap `forward`), induk dialog adalah `challenges`. Ada empat dialog karena ada empat tantangan; hanya yang dibuka terlihat.

```mermaid
flowchart TD
    body --> modal["div#modal"]
    body --> root["div#root"]
    root --> ch["div#challenges"]
    modal --> d["dialog x4 (lewat portal)"]
    ch --> s["section.challenge x4"]
```

!!! note "Latihan"
    Setelah lecture ini ada *Coding Exercise 25: Working with Portals*. Latihan tidak punya transkrip sehingga tidak dibahas.

## Ringkasan

- `createPortal(jsx, elemen)` merender di tempat lain, tetap bagian aplikasi React yang sama.
