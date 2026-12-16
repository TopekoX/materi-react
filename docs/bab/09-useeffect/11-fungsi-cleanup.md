# Fungsi Cleanup pada `useEffect`

> **Sesuai video:** Section 11 · lecture 189 "Introducing useEffect's Cleanup Function"

## Pengantar

Fungsi efek boleh **mengembalikan fungsi cleanup**. React menjalankannya tepat sebelum efek dijalankan lagi, atau sebelum komponen dilepas (*unmount*). Ia tidak dijalankan sebelum efek pertama kali.

## Menghentikan timer

```jsx
  useEffect(() => {
    console.log('TIMER SET');
    const timer = setTimeout(() => {
      onConfirm();
    }, 3000);

    return () => {
      console.log('Cleaning up timer');
      clearTimeout(timer);
    };
  }, []);
```

- `setTimeout` mengembalikan referensi timer.
- `clearTimeout(timer)` menghentikannya saat modal hilang.
- `useEffect` di sini bukan untuk mencegah loop, melainkan supaya timer bisa dibersihkan.
- Array sengaja masih kosong walau editor memperingatkan soal `onConfirm`; dibahas berikutnya.

**Output** (`/?demo=bab09&step=cleanup`), klik favorit lalu **No**; console:

```text
TIMER SET
Cleaning up timer
```

Tempatnya tetap ada setelah 3,5 detik.

## Ringkasan

- `return () => { ... }` di dalam efek adalah cleanup.
