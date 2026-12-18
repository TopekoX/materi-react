# Pengantar dan Langkah-Langkah Deploy

> **Sesuai video:** Section 24 · lecture 401 (Module Introduction) dan 402 (Deployment Steps).

## Pengantar

Sepanjang kursus aplikasi hanya dibangun dan diuji **secara lokal**. Itu inti pekerjaan developer, tetapi pada akhirnya sebuah aplikasi React ingin dipublikasikan di **server sungguhan** agar bisa diakses pengguna di seluruh dunia. Section ini membahas langkah-langkah **deployment**, jebakan yang menanti, dan perbedaan **routing sisi server** dengan **routing sisi klien** serta mengapa itu penting.

## Langkah-langkah deploy

Berikut tahapan yang dilalui setiap kali Anda men-deploy atau men-deploy ulang aplikasi (lecture 402):

1. **Menulis kode.**
2. **Menguji kode** secara menyeluruh: coba berbagai hal, periksa penanganan galat. Pastikan yang dikirim adalah aplikasi yang siap dipakai.
3. **Mengoptimalkan.** Ada hal yang bisa dioptimalkan; yang terpenting konsep **lazy loading** (dibahas di sub-bab berikutnya).
4. **Membangun (build) untuk produksi.** Bukan menulis kode lagi, tetapi menjalankan **skrip** yang sudah ada di proyek untuk menghasilkan **bundel kode siap produksi**: disatukan dan dioptimalkan sekecil mungkin. Ini penting karena pengguna baru bisa berinteraksi setelah kode selesai dimuat; kode lebih sedikit berarti aplikasi lebih cepat.
5. **Mengunggah (deploy)** hasil build ke server. Ada banyak penyedia hosting; instruktur memberi contoh satu di section ini, tetapi aplikasi bisa di-deploy di mana saja.
6. **Mengonfigurasi** server atau penawaran penyedia hosting. Konfigurasi inilah yang perlu dipahami agar deploy benar.

```mermaid
flowchart LR
  A[Tulis kode] --> B[Uji]
  B --> C[Optimalkan: lazy loading]
  C --> D[Build produksi]
  D --> E[Unggah ke server]
  E --> F[Konfigurasi server]
```

## Aplikasi contoh

Untuk section ini disediakan aplikasi contoh baru (lampiran lecture 401): daftar **post blog dummy** dan halaman detail satu post. Sederhana, tetapi memakai routing (`react-router`), beberapa halaman, dan beberapa komponen. Aplikasinya sendiri tidak penting; fokusnya persiapan untuk deployment.

> **Di buku ini.** Aplikasi itu ada di `source/` sebagai demo `bab17` (`/bab17/s01/` kode awal, `/bab17/s02/` hasil akhir, dengan lazy loading). Kursus mengambil data dari `jsonplaceholder.typicode.com`; agar demo berjalan tanpa internet, buku memakai API tiruan `npm run server:bab17` (port 3002) dengan **10 post contoh buatan buku** (bukan data jsonplaceholder).

## Ringkasan

- Alur deploy: tulis → uji → optimalkan → build produksi → unggah → konfigurasi server.
- Build menghasilkan kode yang dioptimalkan sekecil mungkin; lebih sedikit kode berarti pengguna bisa berinteraksi lebih cepat.
- Konfigurasi server adalah bagian yang paling sering luput (dibahas di sub-bab terakhir).
