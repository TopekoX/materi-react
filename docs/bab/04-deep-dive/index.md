# Deep Dive: Komponen, State & Proyek Latihan

Bab ini memperdalam konsep esensial React dari Section 3, lalu mempraktikkannya lewat dua proyek. Isinya mengikuti **Section 4 ("React Essentials - Deep Dive")** dan **Section 5 ("Practice Project")** pada kursus, dengan urutan, contoh, dan penjelasan dari transkrip video instruktur.

Section 4 memperdalam cara kerja komponen (tanpa JSX, Fragment, memecah komponen, forwarded props, slot, tipe dinamis, default props), lalu membangun permainan **Tic-Tac-Toe** untuk memahami state secara matang: instance terisolasi, memperbarui state dengan benar, lifting state up, nilai turunan, dan kapan tidak mengangkat state. Section 5 adalah latihan: **Investment Calculator**, di mana kamu menerapkan komponen, state, list, dan konten bersyarat tanpa konsep baru.

**Catatan sumber.** Lecture 72 (`public/` vs `assets/`) dan lecture 97 (Summary Slides) tidak punya transkrip video; bagian dari lecture 72 ditandai sebagai tambahan. Berkas `investment.js`, CSS, dan gambar proyek latihan dari instruktur tidak saya miliki; di folder `source/` saya menulis versi sendiri dengan struktur komponen dan kode yang sama seperti di video (lihat catatan di halaman pengantar proyek latihan). Kode lengkap tiap proyek ada di halaman terakhir, dan demonya bisa dijalankan dari `source/`.

## Sub-bab

- [Pengantar Section & Kamu Tidak Harus Memakai JSX](01-modul-tanpa-jsx.md)
- [Bekerja dengan Fragment](02-fragment.md)
- [Kapan Sebaiknya Memecah Komponen?](03-kapan-memecah-komponen.md)
- [Memecah Komponen Berdasarkan Fitur & State](04-memecah-berdasarkan-fitur.md)
- [Masalah: Props Tidak Diteruskan ke Elemen Dalam](05-props-tidak-diteruskan.md)
- [Meneruskan Props ke Elemen Terbungkus](06-meneruskan-props.md)
- [Bekerja dengan Beberapa "Slot" JSX](07-beberapa-slot-jsx.md)
- [Mengatur Tipe Komponen secara Dinamis](08-tipe-komponen-dinamis.md)
- [Nilai Default untuk Props](09-nilai-default-props.md)
- [Menuju Proyek Berikutnya & Tidak Semua Konten Harus di Komponen](10-proyek-berikutnya-konten-di-luar-komponen.md)
- [Proyek Baru: Langkah Awal Tic-Tac-Toe](11-langkah-awal-tic-tac-toe.md)
- [Pengulangan Konsep: Memecah Komponen & Membuat Komponen Reusable](12-memecah-komponen-reusable.md)
- [Pengulangan Konsep: Bekerja dengan State](13-state-player.md)
- [Instance Komponen Bekerja Terisolasi](14-instance-terisolasi.md)
- [Konten Bersyarat & Cara yang Kurang Optimal Memperbarui State](15-konten-bersyarat-suboptimal.md)
- [Praktik Terbaik: Memperbarui State Berdasarkan State Sebelumnya](16-memperbarui-state-berdasarkan-state-lama.md)
- [User Input & Two-Way Binding](17-input-dua-arah.md)
- [Menampilkan List Multi-Dimensi](18-daftar-multidimensi.md)
- [Praktik Terbaik: Memperbarui State Objek secara Immutable](19-state-objek-immutable.md)
- [Lifting State Up](20-lifting-state-up.md)
- [Hindari State yang Beririsan!](21-hindari-state-beririsan.md)
- [Lebih Baik Pakai Nilai Turunan & Hindari State yang Tidak Perlu](22-nilai-turunan.md)
- [Menurunkan State dari Props](23-turunan-dari-props.md)
- [Berbagi State di Antar Komponen](24-berbagi-state.md)
- [Mengurangi Pengelolaan State & Mengenali State yang Tidak Perlu](25-kurangi-state.md)
- [Menonaktifkan Tombol Secara Kondisional](26-menonaktifkan-tombol.md)
- [Memindahkan Data ke File Terpisah](27-data-terpisah.md)
- [Mengangkat Nilai Turunan](28-angkat-nilai-turunan.md)
- [Menurunkan Nilai dari Nilai Turunan Lain](29-turunan-dari-turunan.md)
- [Layar "Game Over" & Memeriksa Seri](30-game-over-seri.md)
- [Kenapa Immutability Selalu Penting](31-kenapa-immutability-penting.md)
- [Kapan TIDAK Mengangkat State](32-kapan-tidak-lifting.md)
- [Alternatif untuk Lifting State Up](33-alternatif-lifting.md)
- [Penyempurnaan Akhir & Memperbaiki Komponen](34-penyempurnaan-akhir.md)
- [Proyek Latihan: Investment Calculator (Pengantar & Tantangan)](35-investment-pengantar.md)
- [Menambah Komponen Header](36-investment-header.md)
- [Memulai Komponen User Input](37-investment-user-input.md)
- [Menangani Event & Two-Way Binding](38-investment-events.md)
- [Lifting State Up (Investment Calculator)](39-investment-lifting.md)
- [Menghitung Nilai & Menangani Angka dengan Benar](40-investment-hitung-angka.md)
- [Menampilkan Hasil dalam List & Menurunkan Nilai Lain](41-investment-hasil-list.md)
- [Menampilkan Konten Secara Kondisional (Investment Calculator)](42-investment-bersyarat.md)
- [Kode Lengkap](43-kode-lengkap.md)
