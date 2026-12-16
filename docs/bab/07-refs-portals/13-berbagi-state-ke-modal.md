# Berbagi State Antar Komponen

> **Sesuai video:** Section 8 · lecture 145 "Sharing State Across Components"

## Pengantar

Modal perlu tahu sisa waktu. Prop `result` diganti **`remainingTime`**, sehingga state di `TimerChallenge` dipakai juga oleh `ResultModal`.

```jsx
  const userLost = remainingTime <= 0;
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
```

- `userLost`: kalah bila sisa waktu 0 atau kurang.
- Dibagi 1000 menjadi detik; `toFixed(2)` memberi tepat dua angka desimal.

## Masalah: reset terlalu cepat

Bila sisa waktu di-reset saat habis, modal malah menunjukkan sisa 1 detik dan tidak menulis *You lost*, karena nilainya sudah kembali ke awal. Solusinya: reset **ketika dialog ditutup**, lewat prop `onReset`:

```jsx
  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }
```

```jsx
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
```

`onSubmit` terpicu saat tombol *Close* ditekan.

**Output** (`/?demo=bab07`, *Easy* dibiarkan habis):

![Modal You lost dengan sisa 0.00 detik](../../assets/img/bab07-kalah.png)

## Ringkasan

- State diturunkan ke modal lewat props; aksi kembali lewat callback `onReset`.
