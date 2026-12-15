# `memo()`

## Pengantar

Di sub-bab 1 kita lihat bahwa anak ikut dirender bersama induknya. **`memo`** adalah fungsi React untuk memutus kebiasaan itu: komponen yang dibungkus `memo` hanya dirender ulang jika **props-nya benar-benar berubah**. Jika props sama dengan render sebelumnya, React melewatinya dan memakai hasil lama.

Analogi: seorang pegawai yang menerima formulir yang sama persis dengan kemarin akan berkata "sudah saya kerjakan", lalu menyerahkan hasil kemarin, daripada mengerjakan ulang dari awal.

## Kode

```jsx
import { memo } from 'react';

const Memoized = memo(function Memoized() {
  bump('Memoized');
  return <span className="chip">memo</span>;
});

const MemoWithFn = memo(function MemoWithFn({ onClick, label }) {
  bump(label);
  return <span className="chip" onClick={onClick}>{label}</span>;
});
```

Dipakai di induk:

```jsx
function MemoDemo() {
  const [n, setN] = useState(0);
  const stable = useCallback(() => {}, []);

  return (
    <>
      <button onClick={() => setN((x) => x + 1)}>Ubah state induk</button>
      <Plain />
      <Memoized />
      <MemoWithFn label="memo+fungsi baru" onClick={() => {}} />
      <MemoWithFn label="memo+useCallback" onClick={stable} />
    </>
  );
}
```

## Pembahasan per bagian

- **`memo(komponen)`.** Mengembalikan versi komponen yang "mengingat" props terakhirnya. Sebelum merender, React membandingkan props baru dengan props lama secara **dangkal** (`===` untuk setiap props).
- **`Plain`.** Komponen biasa tanpa `memo`, sebagai pembanding.
- **`Memoized`.** Tanpa props sama sekali, jadi tidak pernah ada perbedaan → tidak pernah dirender ulang setelah yang pertama.
- **`MemoWithFn` dengan `onClick={() => {}}`.** Fungsi inline **dibuat baru di setiap render induk**, referensinya berbeda → dianggap props berubah → `memo` tidak membantu.
- **`MemoWithFn` dengan `useCallback`.** Fungsi `stable` selalu sama → props sama → render dilewati. Inilah alasan `useCallback` dan `memo` sering dipakai berpasangan (lihat sub-bab 5).

## Output nyata

Tombol *Ubah state induk* ditekan 3 kali (`/?demo=bab10-steps&step=memo`):

![Perbandingan jumlah render](../../assets/img/bab10-memo.png)

```text
Induk            : 4
Plain            : 4
Memoized         : 1
memo+fungsi baru : 4
memo+useCallback : 1
```

**Membaca hasil:**

| Komponen | Render | Penjelasan |
|---|---|---|
| Induk | 4 | state-nya sendiri berubah 3 kali |
| Plain | 4 | ikut induk |
| Memoized | **1** | props tidak berubah, dilewati |
| memo + fungsi baru | 4 | props `onClick` selalu referensi baru, `memo` sia-sia |
| memo + `useCallback` | **1** | referensi stabil, dilewati |

## Kapan memakai `memo`?

- **Pakai** untuk komponen yang **mahal** dirender atau sering dirender, dan yang propsnya jarang berubah. Idealnya di titik tinggi pohon, agar seluruh subpohon terlindungi.
- **Jangan** membungkus semua komponen. Perbandingan props pun punya biaya, dan komponen yang sering berubah propsnya tidak akan diuntungkan.
- **Tidak berguna** bila props berupa objek, array, atau fungsi yang dibuat ulang setiap render (kecuali distabilkan dengan `useMemo` / `useCallback`).
- Komponen `memo` tetap dirender ulang bila **state-nya sendiri** atau **context** yang dibacanya berubah. `memo` hanya mengecek props.

## Ringkasan

- `memo(Komponen)` melewati render jika props sama (perbandingan dangkal).
- Fungsi/objek baru di setiap render mengalahkan `memo`; stabilkan dengan `useCallback`/`useMemo`.
- Gunakan secukupnya, setelah mengukur.
