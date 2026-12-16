# Masalah Dependensi Objek & Fungsi

> **Sesuai video:** Section 11 · lecture 190 "The Problem with Object & Function Dependencies"

## Pengantar

`onConfirm` adalah prop, jadi semestinya masuk dependensi. Tetapi fungsi sebagai dependensi punya jebakan.

```jsx
  useEffect(() => {
    console.log('TIMER SET');
    const timer = setTimeout(() => {
      onConfirm();
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [onConfirm]);
```

## Fungsi adalah objek

Fungsi yang didefinisikan di dalam `App` (misalnya `handleRemovePlace`) **dibuat ulang** setiap `App` dieksekusi. Di JavaScript dua fungsi berkode sama tetap tidak sama:

```js
const hello = () => console.log('Hello');
const hello2 = () => console.log('Hello');
hello === hello2; // false
```

Begitu juga dua objek berisi sama. Jadi React menganggap `onConfirm` selalu berubah dan menjalankan efek lagi. Bila fungsi itu meng-set state, bisa terjadi loop.

Di aplikasi ini loop tidak terlihat karena `setModalIsOpen(false)` membuat `DeleteConfirmation` hilang. Instruktur mematikan baris itu sementara untuk memperlihatkannya.

**Output** (`/?demo=bab09&step=function-deps`, tanpa `setModalIsOpen(false)` dan tanpa `useCallback`), 10 detik setelah membuka modal:

```text
TIMER SET
TIMER SET
TIMER SET
TIMER SET
```

Satu pesan baru kira-kira tiap 3 detik.

## Ringkasan

- Dependensi berupa fungsi/objek yang dibuat ulang membuat efek berulang.
