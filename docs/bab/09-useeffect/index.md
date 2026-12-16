# Side Effects & `useEffect`

> **Sesuai video:** Section 11 · lecture 178–193

## Pengantar

Bab ini mengikuti Section 11 kursus. Lewat aplikasi **PlacePicker**, kita mengenal **side effect**, kapan memakai **`useEffect`** (dan kapan tidak), dependensi, fungsi **cleanup**, serta **`useCallback`**.

Demo: `cd source && npm install && npm run dev`, lalu buka `/?demo=bab09`. Tahap video bisa dibuka dengan `&step=` (loop, redundant, open-prop, in-render, empty-deps, esc, no-cleanup, cleanup, function-deps, use-callback, interval-no-cleanup, interval). Data disimpan di `localStorage`; hapus kunci `selectedPlaces` untuk mengulang dari awal.

```mermaid
flowchart LR
    A[Side effect] --> B[useEffect]
    B --> C[Dependensi]
    C --> D[Cleanup]
    D --> E[useCallback]
```

## Sub-bab

- [Pengantar Section & Proyek Awal](01-pengantar-proyek.md)
- [Apa Itu Side Effect?](02-apa-itu-side-effect.md)
- [Masalah Side Effect: Infinite Loop](03-infinite-loop.md)
- [Menggunakan `useEffect`](04-memakai-useeffect.md)
- [Tidak Semua Side Effect Butuh `useEffect`](05-tidak-semua-butuh-useeffect.md)
- [Contoh Lain: `useEffect` Tidak Diperlukan](06-useeffect-tidak-diperlukan.md)
- [Menyiapkan Kasus Lain: Prop `open`](07-menyiapkan-kasus-lain.md)
- [Sinkronisasi dengan API Browser](08-sinkronisasi-dengan-api-browser.md)
- [Memahami Dependensi Efek](09-dependensi-efek.md)
- [Menyiapkan Masalah Timer](10-masalah-timer.md)
- [Fungsi Cleanup pada `useEffect`](11-fungsi-cleanup.md)
- [Masalah Dependensi Objek & Fungsi](12-dependensi-fungsi.md)
- [Hook `useCallback`](13-usecallback.md)
- [Contoh Cleanup Lain: Progress Bar](14-progress-bar.md)
- [Mengoptimalkan Pembaruan State](15-optimasi-state.md)
- [Kode Lengkap](16-kode-lengkap.md)
