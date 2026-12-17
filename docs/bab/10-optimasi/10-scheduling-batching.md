# State Scheduling & Batching

> **Sesuai video:** Section 13 · lecture 217 (State Scheduling & Batching).

## Pengantar

Memanggil fungsi pengubah state **tidak** mengubah variabel saat itu juga. React **menjadwalkan** pembaruan (*scheduling*), dan beberapa pembaruan dari satu fungsi **digabung** menjadi satu render (*batching*).

## Nilai lama setelah set

```jsx
function handleSetCount(newCount) {
  setChosenCount(newCount);
  console.log(chosenCount);
}
```

Isi `10`, klik **Set** (`step=batch-stale`). Demo mencetaknya lewat `log()`:

```text
chosenCount setelah set: 0
<App /> rendered
```

![Yang tercetak masih nilai lama](../../assets/img/bab10-batch-stale.png)

`chosenCount` di baris itu milik eksekusi komponen **yang sekarang**. Nilai baru baru ada pada eksekusi berikutnya.

## Menambah 1 setelah set: cara yang salah

```jsx
setChosenCount(newCount);
setChosenCount(chosenCount + 1);
```

Harapannya `11`. Hasilnya (`step=batch-wrong`):

![Hasilnya 1, bukan 11](../../assets/img/bab10-batch-salah.png)

`chosenCount` masih `0`, jadi panggilan kedua menimpa `10` dengan `0 + 1`.

## Cara yang benar: bentuk fungsi

```jsx
setChosenCount(newCount);
setChosenCount((prevChosenCount) => prevChosenCount + 1);
```

React menjalankan pembaruan sesuai urutan dijadwalkan, dan memberi fungsi itu state **terbaru**. Hasil (`step=batch-fn`):

![Hasilnya 11](../../assets/img/bab10-batch-fungsi.png)

Karena itu, pembaruan yang bergantung pada state lama selalu memakai bentuk fungsi.

## Batching

Pada ketiga contoh, `<App /> rendered` hanya muncul **sekali** per klik **Set**, walau ada dua panggilan setter. React menggabungkannya.

## Ringkasan

- State baru tersedia pada render berikutnya, bukan di baris setelah setter.
- Gunakan bentuk fungsi bila nilai baru bergantung pada nilai lama.
- Beberapa pembaruan dalam satu fungsi menghasilkan satu render.
