# Menghindari Eksekusi dengan `memo()`

> **Sesuai video:** Section 13 · lecture 209 (Avoiding Component Function Executions with memo()).

## Pengantar

`memo()` adalah fungsi bawaan React yang **membungkus komponen**. Sebelum komponen itu dijalankan ulang karena induknya, React membandingkan props lama dengan props baru. Kalau sama, eksekusinya dilewati.

## Masalahnya

State `enteredNumber` berada di `App`. Setiap ketikan di input mengubah state itu, sehingga `App` dan **seluruh** komponen di bawahnya dijalankan lagi. Ketik `1` di *Set Counter* (`step=start`):

```text
<App /> rendered
- <Header /> rendered
- <Counter /> rendered
- - Calculating if is prime number
- - <IconButton /> rendered
- - - <MinusIcon /> rendered
- - <CounterOutput /> rendered
- - <IconButton /> rendered
- - - <PlusIcon /> rendered
```

![Satu ketikan menjalankan semua komponen](../../assets/img/bab10-ketik.png)

## Membungkus `Counter`

```jsx
import { useState, memo } from 'react';

const Counter = memo(function Counter({ initialCount }) {
  // isi komponen tetap sama
});

export default Counter;
```

- `memo` diimpor dari `react`.
- Hasil bungkusan disimpan dulu di konstanta bernama sama, baru diekspor. Menulis `export default memo(...)` langsung juga jalan, tetapi sebagian fitur mode development menjadi tidak bekerja baik.

## Output

Ketik `1` lagi (`step=memo`):

```text
<App /> rendered
- <Header /> rendered
```

![Dengan memo, Counter dan anaknya dilewati](../../assets/img/bab10-memo.png)

`initialCount` masih `0` (tombol **Set** belum ditekan), jadi `Counter` dilewati. Anak-anaknya otomatis ikut terlewati karena kode `Counter` tidak dijalankan.

## Yang perlu diperhatikan

- `memo` **hanya** menahan eksekusi yang dipicu induk. Perubahan state **internal** tetap merender komponen.
- Untuk objek dan array, "sama" berarti **objek yang persis sama di memori**.
- **Jangan bungkus semua komponen.** Membandingkan props juga ada biayanya. Kalau props hampir selalu berubah, kamu membayar pemeriksaan tanpa hasil.
- Pakai setinggi mungkin di pohon, di tempat yang benar-benar bisa mencegah render. Di aplikasi sekecil ini dampaknya tidak terukur.

## Ringkasan

- `memo` membandingkan props lama dan baru, lalu melewati eksekusi bila sama.
- Pakai dengan hemat.
