# Apa Itu Form dan Apa yang Sulit?

> **Sesuai video:** Section 17 · lecture 252 (Module Introduction & Starting Project) dan lecture 253 (What Are Forms & What's Tricky About Them?).

## Pengantar

Form adalah sekumpulan kolom isian (input) yang biasanya dipasangkan dengan label dan dibungkus elemen HTML `<form>`. Pengguna mengisinya, lalu menekan tombol untuk mengirim. Hampir semua aplikasi butuh form, jadi memahami bagian yang licin akan menghemat banyak waktu.

## Modul ini membahas apa

Pada lecture 252, instruktur menyebut bahwa form "sedikit lebih rumit daripada kelihatannya, tetapi mudah ditangani kalau sudah paham". Isi section:

1. apa yang sulit dari form dan input pengguna,
2. cara menangani submit form,
3. cara memvalidasi input (bagian yang biasanya paling sulit),
4. memakai fitur form dan validasi bawaan browser,
5. membuat solusi khas React sendiri untuk input dan validasi.

Semua dikerjakan pada proyek demo yang disediakan instruktur (versi lokal dan CodeSandbox). Untuk versi lokal: ekstrak, jalankan `npm install` sekali, lalu `npm run dev`.

## Dua pekerjaan utama sebuah form

Menurut lecture 253, form pada dasarnya soal dua hal:

1. **Menangani submit dan mengambil nilai** yang diisi pengguna. Bagian ini relatif mudah. Ada tiga caranya: state (two-way binding), ref, atau objek `FormData` bawaan browser.
2. **Memvalidasi** data dan menampilkan pesan kesalahan. Bagian inilah yang tricky, terutama bila ingin pengalaman pengguna yang baik.

## Tiga waktu untuk validasi

Instruktur memperkenalkan tiga pilihan beserta kelemahannya masing-masing:

| Kapan memvalidasi | Kelemahan |
|---|---|
| Pada **setiap ketikan** | pesan error bisa muncul **terlalu dini** |
| Saat input **kehilangan fokus** | pesan error bisa tampil **terlalu lama** |
| Saat form **di-submit** | pesan error bisa muncul **terlambat** |

Sepanjang section, ketiganya dicoba, lalu digabungkan supaya Anda bisa memilih yang paling cocok untuk aplikasi dan pengguna Anda.

## Ringkasan

- Form = kumpulan input + label di dalam `<form>`.
- Mengambil nilai itu mudah (state, ref, `FormData`); validasi itulah yang rumit.
- Tiga waktu validasi (ketikan, blur, submit) masing-masing punya kelemahan, dan bisa digabung.
