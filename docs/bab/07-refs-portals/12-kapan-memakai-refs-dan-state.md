# Contoh Lain: Kapan Memakai Refs & State

> **Sesuai video:** Section 8 · lecture 144 "More Examples: When To Use Refs & State"

## Pengantar

Modal juga harus muncul bila timer di-stop tepat waktu, dengan skor. Untuk itu kita perlu tahu **sisa waktu**, yang tidak diberikan `setTimeout`.

## `setInterval` dan sisa waktu

`setInterval` menjalankan fungsi **berulang** setiap jeda tertentu. Dipakai jeda 10 ms (1 ms terlalu boros). Dua state lama diganti satu:

```jsx
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;
```

- Sisa waktu disimpan dalam milidetik; setiap interval dikurangi 10 (memakai bentuk fungsi karena bergantung pada nilai sebelumnya).
- `timerIsActive` adalah **nilai turunan**: aktif bila sisa di antara 0 dan waktu awal.

```jsx
  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }

```

- Interval tidak berhenti sendiri, jadi harus `clearInterval` saat habis.
- ID interval tetap disimpan di ref, alasannya sama seperti sebelumnya.

!!! warning "Memperbarui state langsung di badan komponen"
    Pada tahap ini instruktur sempat menaruh `setTimeRemaining(targetTime * 1000)` di dalam `if` itu. Itu berbahaya (bisa loop tak berujung), aman hanya karena kondisinya tidak terpenuhi lagi setelahnya. Di lecture berikutnya baris itu dipindah ke `handleReset`, seperti kode di atas.

JSX tombol, class, dan status kini memakai `timerIsActive`.

**Output** (`/?demo=bab07`, *Not easy* sedang berjalan):

![Timer aktif berdasarkan sisa waktu](../../assets/img/bab07-berjalan.png)

## Ringkasan

- `setInterval` + state sisa waktu memberi UI yang mengikuti waktu.
- Ref menyimpan ID interval; `timerIsActive` cukup diturunkan.
