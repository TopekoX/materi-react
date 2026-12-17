# Custom Hooks

> **Sesuai video:** Section 16 · lecture 245 (Module Introduction & Starting Project).

## Pengantar

**Custom hook** adalah fungsi buatan sendiri yang di dalamnya boleh memakai hook React (`useState`, `useEffect`, dan lainnya). Gunanya: logika yang berulang di beberapa komponen cukup ditulis **sekali**, lalu dipakai di mana saja. Komponen menjadi ramping dan fokus pada tampilan.

Bab ini mengikuti urutan video: melihat kode yang berulang, mengulang aturan hooks, lalu membangun `useFetch` sedikit demi sedikit.

## Tentang demo di buku ini

Proyek awalnya adalah **hasil akhir Bab 11** (PlacePicker), jadi selesaikan dulu bab itu. Backend-nya pun sama. Jalankan dua proses dari folder `source/`, di dua terminal:

```bash
npm run server:bab11   # backend tiruan di port 3000 (dipakai juga oleh bab ini)
npm run dev            # React (Vite)
```

Lalu buka `/?demo=bab12&step=<tahap>`. Perbedaan dengan video: backend ditulis sendiri (enam tempat, gambar SVG), lokasi disimulasikan (Jakarta), `StrictMode` tidak dipakai secara default, dan panel **REQUEST HTTP** adalah tambahan pengganti tab *Network*.

## Sub-bab

- [Proyek Awal: Kode yang Berulang](01-proyek-awal.md)
- [Aturan Hooks](02-aturan-hooks.md)
- [Mengapa Perlu Custom Hook](03-mengapa-custom-hook.md)
- [Membuat Custom Hook](04-membuat-custom-hook.md)
- [Mengelola & Mengembalikan State](05-state-dan-nilai-kembalian.md)
- [Mengekspos Fungsi dari Hook](06-mengekspos-fungsi.md)
- [Memakai Hook di Banyak Komponen](07-banyak-komponen.md)
- [Custom Hook yang Fleksibel](08-hook-yang-fleksibel.md)
- [Kode Lengkap](09-kode-lengkap.md)
