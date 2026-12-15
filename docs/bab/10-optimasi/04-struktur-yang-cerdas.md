# Struktur yang Cerdas

## Pengantar

Sebelum meraih `memo` atau `useCallback`, tanyakan dulu: **apakah struktur komponennya sudah tepat?** Sering kali masalah kinerja hilang hanya dengan memindahkan **state ke tempat yang lebih dekat dengan pemakainya**. Cara ini tanpa API tambahan, tanpa risiko, dan hasilnya terukur.

Masalah klasiknya: sebuah state yang berubah **sangat sering** (misalnya isi input yang diketik) berada di komponen **tinggi**, sehingga semua anak ikut dirender ulang di setiap ketukan, termasuk komponen yang tidak ada hubungannya dengan input itu.

Solusi: **isolasi state** di komponen kecil sendiri. Hanya komponen kecil itu yang dirender saat state berubah.

## Versi buruk: state di komponen induk

```jsx
function StructureBad() {
  const [value, setValue] = useState('');
  bump('App');
  return (
    <>
      <input value={value} onChange={(e) => setValue(e.target.value)} />
      <HeavyList />
    </>
  );
}
```

## Versi baik: state dipindah ke komponen kecil

```jsx
function InputBox() {
  const [value, setValue] = useState('');
  bump('InputBox');
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}

function StructureGood() {
  bump('App');
  return (
    <>
      <InputBox />
      <HeavyList />
    </>
  );
}
```

## Pembahasan

- **Versi buruk.** `value` hidup di komponen induk. Setiap ketukan → `setValue` → **induk dirender** → `HeavyList` (anak) **ikut dirender**, walau ia tidak peduli pada isi input.
- **Versi baik.** `value` pindah ke `InputBox`. Ketukan hanya merender `InputBox` (dan inputnya). Induk dan `HeavyList` tidak tersentuh karena tidak ada state mereka yang berubah.
- **Tanpa alat tambahan.** Tidak ada `memo`, `useCallback`, atau `useMemo`. Hanya letak state yang berubah.
- **Syarat.** Cara ini bekerja bila induk tidak membutuhkan nilai input untuk hal lain. Jika induk memang perlu (misalnya mengirim formulir), kirim nilainya hanya **saat dibutuhkan** (di submit), atau naikkan state seperlunya.

## Output nyata

Mengetik "Budi!" (5 ketukan) di tiap versi. Versi buruk (`/?demo=bab10-steps&step=structure-bad`):

![State di App: HeavyList ikut 6 render](../../assets/img/bab10-struktur-buruk.png)

```text
App       : 6
HeavyList : 6
```

Versi baik (`/?demo=bab10-steps&step=structure-good`):

![State di InputBox: HeavyList hanya 1 render](../../assets/img/bab10-struktur-baik.png)

```text
App       : 1
InputBox  : 6
HeavyList : 1
```

**Perbandingan:** `HeavyList` turun dari **6 render menjadi 1**. Jumlah render input tetap 6 (1 awal + 5 ketukan), karena itu memang pekerjaannya.

```mermaid
flowchart TD
    subgraph BURUK[Versi buruk]
      A1[App + state input] --> B1[input]
      A1 --> C1[HeavyList]
    end
    subgraph BAIK[Versi baik]
      A2[App] --> B2["InputBox (state di sini)"]
      A2 --> C2[HeavyList]
    end
```

## Ringkasan

- Letakkan state **sedekat mungkin** dengan komponen yang memakainya.
- State yang sering berubah paling baik diisolasi di komponen kecil.
- Optimasi struktur lebih sederhana dan aman daripada `memo`; coba ini terlebih dahulu.
