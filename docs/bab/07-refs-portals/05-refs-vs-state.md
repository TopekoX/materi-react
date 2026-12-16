# Refs vs State

> **Sesuai video:** Section 8 · lecture 137 "Refs vs State Values"

## Pengantar

Kalau ref bisa membaca nilai, kenapa state tidak dibuang saja dan langsung menampilkan `playerName.current.value`?

## Percobaan 1: error saat render pertama

```jsx
      <h2>Welcome {playerName.current.value}</h2>
```

**Console** (`/?demo=bab07&step=ref-crash`, hasil nyata):

```text
TypeError: Cannot read properties of undefined (reading 'value')
    at PlayerRefCrash (.../steps/PlayerRefCrash.jsx:27:26)
```

Saat render **pertama**, hubungan lewat prop `ref` belum dibuat, jadi `playerName.current` masih `undefined`.

## Percobaan 2: tidak error, tetapi tidak berubah

```jsx
      <h2>Welcome {playerName.current ? playerName.current.value : 'unknown entity'}</h2>
```

**Output** (`/?demo=bab07&step=ref-only`, ketik `Max`, tekan tombol):

![Judul tetap unknown entity](../../assets/img/bab07-ref-only.png)

Di sinilah perbedaan utamanya: **mengubah ref tidak membuat fungsi komponen dijalankan ulang**, sedangkan memperbarui state membuatnya dijalankan ulang.

## Kapan memakai yang mana

| | State | Ref |
|---|---|---|
| Mengubahnya merender ulang | Ya | Tidak |
| Untuk | nilai yang langsung tampil di UI | nilai di balik layar, atau akses elemen DOM |

Instruktur lalu mengembalikan state-nya, karena nama pemain memang harus tampil di UI.

## Ringkasan

- State untuk yang tampil di UI; ref untuk yang tidak perlu merender ulang.
