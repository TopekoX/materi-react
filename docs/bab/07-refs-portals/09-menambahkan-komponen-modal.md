# Menambahkan Komponen Modal

> **Sesuai video:** Section 8 · lecture 141 "Adding a Modal Component"

## Pengantar

Saat waktu habis atau di-stop tepat waktu, tampilkan **pop-up** berisi hasil. Komponen baru: `ResultModal`, memakai elemen bawaan `<dialog>`.

```jsx
export default function ResultModalOpen({ result, targetTime }) {
  return (
    <dialog className="result-modal" open>
      <h2>You {result}</h2>
      <p>
        The target time was <strong>{targetTime} seconds.</strong>
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>
  );
}
```

- `<form method="dialog">` adalah fitur HTML: tombol di dalamnya menutup dialog tanpa JavaScript.
- `class="result-modal"` untuk gaya.
- `<dialog>` secara bawaan **tidak terlihat**; atribut `open` membuatnya tampil.

Komponen ini dipakai dari `TimerChallenge`, dibungkus Fragment bersama `<section>`:

```jsx
    <>
      {timerExpired && <ResultModal targetTime={targetTime} result="lost" />}
```

**Output** (`/?demo=bab07&step=dialog-open`, *Start* pada *Easy*, tunggu):

![Dialog tampil tanpa latar gelap](../../assets/img/bab07-dialog-open.png)

Dialog tampil, tetapi latar belakang **tidak digelapkan**. `<dialog>` sebenarnya punya *backdrop* bawaan, hanya saja tidak muncul bila dipaksa lewat `open`; dialog harus dibuka dengan **method** `showModal()`. Untuk memanggilnya dari `TimerChallenge`, kita butuh ref.

## Ringkasan

- `<dialog open>` tampil tanpa backdrop; `showModal()` memberi backdrop.
