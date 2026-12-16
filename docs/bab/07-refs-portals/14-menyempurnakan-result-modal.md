# Menyempurnakan Result Modal

> **Sesuai video:** Section 8 · lecture 146 "Enhancing the Demo App Result Modal" dan artikel 147 "Closing the Modal via the ESC Key"

## Pengantar

Kalau menang, tampilkan **skor** 0–100: makin dekat ke nol, makin tinggi.

```jsx
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);
```

- `targetTime` dalam detik, `remainingTime` dalam milidetik, jadi `targetTime` dikalikan 1000 (dalam kurung) supaya satuannya sama.
- `1 - sisa/target`, dikali 100, dibulatkan.

```jsx
      {userLost && <h2>You lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
```

**Output** (`/?demo=bab07`, *Not easy* di-stop setelah sekitar 3,5 detik):

![Skor 70 dengan sisa 1.51 detik](../../assets/img/bab07-skor.png)

## Menutup dengan tombol ESC

`<dialog>` juga bisa ditutup dengan **ESC**, tetapi itu tidak memicu `onReset`. Solusinya prop bawaan `onClose`:

```jsx
<dialog ref={dialog} className="result-modal" onClose={onReset}>
```

Diuji di demo: setelah ESC, hasil nyata `open dialogs: 0 | EASY · 1 second · Start Challenge · Timer inactive`.

## Ringkasan

- Skor = `(1 - sisa / target_ms) * 100`.
- `onClose` membuat ESC ikut me-reset.
