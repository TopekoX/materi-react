# Refs & Portals

> **Sesuai video:** Section 8 · lecture 132–148

## Pengantar

Bab ini mengikuti Section 8 kursus: **refs** (akses langsung ke elemen DOM dan nilai yang tidak memicu render) dan **portals** (merender elemen di tempat lain di DOM). Keduanya dipraktikkan lewat permainan **Timer Challenge**.

Demo: `cd source && npm install && npm run dev`, lalu buka `/?demo=bab07`. Tahap video bisa dibuka dengan `&step=`.

```mermaid
flowchart LR
    A[State] -->|boros untuk baca input| B[Ref ke input]
    B --> C[Ref untuk ID timer]
    C --> D[Ref ke dialog]
    D --> E[useImperativeHandle]
    E --> F[Portal]
```

## Sub-bab

- [Pengantar Refs & Portals dan Proyek Awal](01-pengantar-proyek-awal.md)
- [Pengulangan: Input Pemain dengan State (Two-Way Binding)](02-input-pemain-dengan-state.md)
- [Mengenal Refs: Mengakses Elemen HTML](03-mengenal-refs.md)
- [Memanipulasi DOM Lewat Ref](04-memanipulasi-dom-lewat-ref.md)
- [Refs vs State](05-refs-vs-state.md)
- [Menambahkan Tantangan ke Proyek](06-menambahkan-tantangan.md)
- [Mengatur Timer & State](07-timer-dan-state.md)
- [Memakai Ref untuk Nilai Selain Elemen DOM](08-ref-untuk-nilai-selain-dom.md)
- [Menambahkan Komponen Modal](09-menambahkan-komponen-modal.md)
- [Meneruskan Ref ke Komponen Buatan Sendiri](10-meneruskan-ref-ke-komponen-sendiri.md)
- [Membuka API Komponen dengan useImperativeHandle](11-useimperativehandle.md)
- [Contoh Lain: Kapan Memakai Refs & State](12-kapan-memakai-refs-dan-state.md)
- [Berbagi State Antar Komponen](13-berbagi-state-ke-modal.md)
- [Menyempurnakan Result Modal](14-menyempurnakan-result-modal.md)
- [Memahami Portals](15-portals.md)
- [Kode Lengkap](16-kode-lengkap.md)
