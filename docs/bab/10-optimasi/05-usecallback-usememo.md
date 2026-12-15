# `useCallback` & `useMemo`

## Pengantar

Dua hook ini adalah "tempat penyimpanan" di dalam komponen, supaya sesuatu tidak dibuat atau dihitung ulang di setiap render:

| Hook | Menyimpan | Gunanya |
|---|---|---|
| `useCallback(fn, deps)` | sebuah **fungsi** | menjaga **referensi** fungsi tetap sama |
| `useMemo(() => nilai, deps)` | **hasil perhitungan** | menghindari perhitungan mahal yang diulang |

Keduanya hanya membuat ulang isinya bila nilai di `deps` (dependensi) berubah.

`useCallback` sudah kita lihat di Bab 9 untuk menstabilkan dependensi efek, dan di sub-bab 3 untuk membantu `memo`. Fokus sub-bab ini: **`useMemo`**, dan penyatuannya.

## `useMemo`: menghindari perhitungan berulang

Perhitungan "apakah angka ini prima?" cukup mahal untuk angka besar. Jika hasilnya tidak bergantung pada state lain, tidak perlu dihitung di setiap render.

```jsx
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
  return true;
}

function UseMemoDemo() {
  const [n, setN] = useState(0);
  const a = isPrime(1000003);                       // dihitung ulang tiap render
  const b = useMemo(() => isPrime(1000003), []);    // dihitung sekali
  // ...
}
```

### Pembahasan

- **`isPrime(1000003)` langsung di badan komponen.** Berjalan di **setiap render**, termasuk ketika yang berubah hanya `n` yang tidak berhubungan.
- **`useMemo(() => isPrime(1000003), [])`.** Argumen pertama: fungsi yang menghitung nilai. Argumen kedua: dependensi. Dengan `[]`, hasil dihitung sekali lalu **disimpan**; render berikutnya memakai hasil simpanan.
- **Dependensi.** Jika hitungannya bergantung pada props, masukkan di array, misalnya `useMemo(() => isPrime(initialCount), [initialCount])`. Hasil dihitung ulang hanya saat `initialCount` berubah.
- **Berbeda dengan `useEffect`.** `useMemo` menghasilkan **nilai** yang dipakai saat render; `useEffect` menjalankan **efek samping** setelah render.

### Output nyata

State tak terkait (`n`) diubah 3 kali (`/?demo=bab10-steps&step=usememo`):

![useMemo: 4 kali vs 1 kali](../../assets/img/bab10-usememo.png)

```text
tanpa useMemo : dihitung 4 kali
dengan useMemo: dihitung 1 kali
```

4 kali = 1 render awal + 3 render ulang. Dengan `useMemo` hanya 1 kali.

## `useCallback` bersama `memo`

```jsx
const Counter = memo(function Counter({ initialCount }) { /* ... */ });

const handleSetCount = useCallback((newCount) => {
  setChosenCount(newCount);
}, []);
```

- Di `Counter`, `handleIncrement` dan `handleDecrement` dibungkus `useCallback` dengan `[]` karena hanya memakai setter state (stabil).
- `setCounterChanges((prev) => [...])` memakai bentuk fungsi, sehingga fungsi tidak perlu membaca `counterChanges` dari luar, dan dependensinya tetap kosong.

## Peringatan: jangan berlebihan

- Keduanya **tidak gratis**: React harus menyimpan nilai dan membandingkan dependensi di setiap render.
- Gunakan `useMemo` bila perhitungannya **terbukti mahal** (ukur dengan Profiler); `1 + 1` tidak perlu dibungkus.
- Gunakan `useCallback` bila fungsi menjadi **dependensi efek** atau props pada komponen `memo`.
- Nilai di `useMemo` hanyalah **optimasi**, bukan jaminan: React boleh membuangnya dan menghitung ulang bila perlu. Kode harus tetap benar tanpa `useMemo`.

## Ringkasan

- `useCallback` menyimpan fungsi; `useMemo` menyimpan hasil hitungan.
- Hanya dihitung ulang saat dependensi berubah.
- Pakai bila terbukti perlu, biasanya bersama `memo` atau dependensi efek.
