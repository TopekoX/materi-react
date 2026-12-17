# `key` untuk Mereset Komponen

> **Sesuai video:** Section 13 · lecture 216 (Using Keys For Resetting Components).

## Pengantar

`key` bisa dipasang pada **komponen apa pun**, bukan hanya item daftar. Bila `key` berubah, React membuang instance lama dan membuat yang baru, sehingga state-nya kembali ke awal.

## Masalahnya

Isi `7` lalu klik **Set** (`step=history-id`):

![Label berubah, nilai counter tidak](../../assets/img/bab10-tanpa-reset.png)

Teks "initial counter value" dan status prima berubah, tetapi angka penghitung tetap `0`. Nilai yang diberikan ke `useState` **hanya dipakai pada eksekusi pertama**; perubahan `initialCount` sesudahnya diabaikan.

## Cara pertama: `useEffect` (jalan, tapi kurang baik)

```jsx
useEffect(() => {
  setCounterChanges([{ value: initialCount, id: Math.random() * 1000 }]);
}, [initialCount]);
```

Output (`step=reset-effect`):

![Counter dijalankan dua kali](../../assets/img/bab10-reset-effect.png)

Reset berhasil, tetapi `<Counter />` muncul **dua kali** di log: effect berjalan setelah render, lalu mengubah state sehingga komponen dirender lagi.

## Cara yang disarankan: `key`

```jsx
<Counter key={chosenCount} initialCount={chosenCount} />
```

Saat `chosenCount` berubah, `Counter` lama dihancurkan dan yang baru dirender **sekali**. `useEffect` dan importnya dihapus. Output (`step=final`):

![Reset lewat key, sekali render](../../assets/img/bab10-reset-key.png)

`Calculating...`, `CounterHistory`, dan satu `HistoryItem` baru dirender satu kali saja. `IconButton` juga muncul karena instance-nya baru; `memo` tidak berlaku pada komponen yang baru dibuat. Penghitung kedua tidak ikut berubah.

!!! warning
    `key` harus unik di antara saudara. Kalau dua komponen bersebelahan sama-sama memakai `key={chosenCount}`, React akan mengeluh. Pakai `key` lain.

## Ringkasan

- Perlu mereset state anak karena nilai di induk berubah? Beri `key` berisi nilai itu.
- Lebih hemat daripada `useEffect` yang memanggil setter.
