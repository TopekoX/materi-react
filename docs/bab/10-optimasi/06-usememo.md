# `useMemo()`

> **Sesuai video:** Section 13 · lecture 212 (Understanding the useMemo() Hook).

## Pengantar

`useMemo` menyimpan **hasil sebuah perhitungan** supaya tidak diulang bila masukannya sama. Jangan tertukar:

| | Membungkus | Menghindari |
|---|---|---|
| `memo` | fungsi **komponen** | eksekusi komponen |
| `useMemo` | fungsi **biasa** di dalam komponen | perhitungan ulang |

## Masalahnya

Di log tadi, `Calculating if is prime number` muncul setiap **Increment**. Padahal `isPrime(initialCount)` hanya bergantung pada `initialCount`, yang tidak berubah. Untuk angka besar, perhitungan ini membuang waktu.

## Solusinya

```jsx
const initialCountIsPrime = useMemo(
  () => isPrime(initialCount),
  [initialCount]
);
```

- Argumen pertama adalah fungsi anonim yang **mengembalikan** hasil `isPrime`. React menjalankannya dan menyimpan hasilnya.
- Argumen kedua daftar dependensi. Fungsi diulang hanya bila `initialCount` berubah. Kalau array dikosongkan, editor memberi peringatan karena `initialCount` dipakai di dalamnya, dan hasilnya tidak akan pernah diperbarui.

## Output

Klik **Increment** (`step=usememo`):

```text
- <Counter /> rendered
- - <CounterOutput /> rendered
```

![isPrime tidak dihitung ulang](../../assets/img/bab10-usememo.png)

Baris perhitungan prima hilang. Ia muncul lagi hanya saat angka awal baru dikonfirmasi lewat **Set**.

## Jangan berlebihan

Seperti `memo`, `useMemo` punya biaya membandingkan dependensi. Pakai untuk perhitungan yang memang mahal dan sering bisa dihindari.

!!! info "Tambahan di luar video: React Compiler"
    Proyek React yang memakai **React Compiler** bisa melakukan banyak memoisasi ini secara otomatis. Demo di buku ini tidak memakainya.

## Ringkasan

- `useMemo(() => hitung(x), [x])` menghitung ulang hanya bila `x` berubah.
- Pakai dengan hemat.
