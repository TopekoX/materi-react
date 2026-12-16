# Debugging Aplikasi React

> **Sesuai video:** Section 7 · lecture 126–131

## Pengantar

Bug pasti muncul; yang membedakan adalah cara menemukannya. Bab ini mengikuti Section 7 kursus dengan proyek **Investment Calculator** yang sengaja diberi bug: membaca pesan error, memakai debugger browser, mengaktifkan StrictMode, dan mengenal React DevTools.

Demo: `cd source && npm install && npm run dev`, lalu buka `/?demo=bab06` (lihat tabel `?step=` di sub-bab pertama).

```mermaid
flowchart TD
    A[Ada yang salah] --> B{Ada pesan error?}
    B -->|Ya| C[Baca pesan + stack trace]
    B -->|Tidak| D[Persempit dengan logika]
    D --> E[Breakpoint di tab Sources]
    C --> F[Perbaiki]
    E --> F
    G[StrictMode] -->|memunculkan bug lebih awal| A
```

## Sub-bab

- [Pengantar Debugging & Proyek Awal](01-pengantar-proyek-awal.md)
- [Memahami Pesan Error React](02-memahami-pesan-error.md)
- [Debugger Browser & Breakpoint](03-debugger-dan-breakpoint.md)
- [React Strict Mode](04-strict-mode.md)
- [React Developer Tools](05-react-devtools.md)
- [Kode Lengkap](06-kode-lengkap.md)
