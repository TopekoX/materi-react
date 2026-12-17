# Di Balik Layar React & Optimasi

> **Sesuai video:** Section 13 · lecture 206 (Module Introduction).

## Pengantar

Selama ini kita menulis komponen, mengubah state, lalu layar berubah sendiri. Bab ini membuka apa yang terjadi di antaranya: **kapan** React menjalankan fungsi komponen, **kapan** DOM asli diubah, dan bagaimana state "menempel" pada komponen. Setelah paham, barulah kita memakai alat optimasi: `memo`, `useCallback`, `useMemo`, struktur komponen yang cerdas, `key`, dan MillionJS.

Semua dipelajari lewat satu proyek kecil bawaan kursus: aplikasi **Counter** berjudul *React - Behind The Scenes*. Setiap komponennya memanggil `log()`, sehingga konsol memperlihatkan komponen mana yang sedang dijalankan.

## Tentang demo di buku ini

Buka `/?demo=bab10&step=<tahap>` dari folder `source/`. Di bawah aplikasi ada panel tambahan (tidak ada di video):

- **Konsol**: salinan baris `console.log` yang sama, supaya tampak di tangkapan layar.
- **Perubahan DOM asli**: dicatat dengan `MutationObserver`, pengganti kedipan elemen di tab *Elements*.
- **Bersihkan log**: mengosongkan panel, seperti tombol *clear* di konsol.

Tampilan (warna, tanpa gambar logo) dibuat sendiri, sedangkan nama komponen, state, dan fungsinya mengikuti kode kursus.

## Sub-bab

- [React Membangun Component Tree](01-component-tree.md)
- [Menganalisis dengan Profiler](02-profiler.md)
- [Menghindari Eksekusi dengan `memo()`](03-memo.md)
- [Struktur yang Cerdas](04-struktur-yang-cerdas.md)
- [`useCallback()`](05-usecallback.md)
- [`useMemo()`](06-usememo.md)
- [Virtual DOM](07-virtual-dom.md)
- [Kenapa `key` Penting saat Mengelola State](08-key-dan-state.md)
- [`key` untuk Mereset Komponen](09-key-untuk-mereset.md)
- [State Scheduling & Batching](10-scheduling-batching.md)
- [Optimasi dengan MillionJS](11-millionjs.md)
- [Kode Lengkap](12-kode-lengkap.md)
