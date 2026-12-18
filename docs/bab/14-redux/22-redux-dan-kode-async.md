# Redux dan Kode Asinkron

> **Sesuai video:** Section 21 · lecture 330 (*Using Firebase as a Backend*), 331 (Redux & Async Code), dan 332 (Frontend Code vs Backend Code). Lecture 330 berupa artikel tanpa transkrip, jadi tidak dibahas di sini.

## Pengantar

Aplikasi keranjang dari sub-bab sebelumnya kehilangan isinya setiap halaman dimuat ulang, karena keranjang tidak disimpan di mana pun. Tujuan berikutnya: **setiap keranjang berubah, kirim ke backend; saat aplikasi dimuat, ambil keranjang tersimpan dan tampilkan.** Bagaimana mengintegrasikan HTTP request ke aplikasi yang memakai Redux?

## Backend

Instruktur memakai **Firebase** sebagai backend: tidak perlu menulis kode backend, sehingga fokus tetap pada React. (Node.js adalah topik berbeda yang punya kursus tersendiri.) Dua jenis request yang dibutuhkan: **kirim/simpan** keranjang tiap berubah, dan **ambil** keranjang saat aplikasi dimuat.

> **Di demo buku ini** Firebase diganti server tiruan lokal (`npm run server:bab14`, port 3001) karena URL Firebase milik instruktur tidak dapat dipakai. Detailnya ada di sub-bab Mengambil Data.

## Jangan kirim request dari dalam reducer

Reducer harus murni dan sinkron. Maka **tidak boleh** menaruh `fetch` di akhir reducer setelah state diperbarui; itu melanggar ide Redux, **baik** efek itu sinkron **maupun** asinkron. Instruktur menyebut dua pilihan tempat:

- di **komponen** (abaikan Redux untuk bagian ini), atau
- di **action creator** (yang selama ini hanya dipakai secara tidak langsung).

Keduanya akan diperlihatkan agar Anda bisa memilih sendiri.

## Kode frontend vs backend

Ia mulai dengan skenario menaruh kode di komponen (`ProductItem`, di `addToCartHandler`). Ada masalah: yang dikirim ke Firebase adalah *data produk*, tetapi backend Firebase yang dipakai **tidak menjalankan logika apa pun**. Logika seperti "apakah produk sudah ada di keranjang, jika ya naikkan kuantitas, jika tidak tambahkan" hanya ada di reducer frontend, tidak dijalankan di Firebase. (Firebase punya layanan *functions* untuk kode sisi server; dan bila Anda membuat backend sendiri dengan Node.js atau PHP, Anda bebas menambah logika transformasi di sana. Tetapi itu di luar cakupan kursus.)

Konsekuensinya bergantung pada backend:

- Backend yang **melakukan banyak pekerjaan** (mentransformasi data): frontend bisa mengirim data mentah, lalu menyimpan respons yang sudah jadi ke Redux, sehingga reducer bisa sangat ramping (hanya menyimpan data dari backend).
- Backend yang **hanya menyimpan data apa adanya** (kasus kita): frontend harus melakukan transformasi, yaitu persis logika `addItemToCart` dan `removeItemFromCart`, lalu mengirim hasilnya, tanpa mengirimnya dari dalam reducer.

Itulah masalahnya: **di mana menaruh kode pengiriman** jika backend tidak membantu dan reducer terlarang? Dijawab di sub-bab berikut.

## Ringkasan

- Persoalan: sinkronkan keranjang dengan backend (kirim saat berubah, ambil saat dimuat).
- Jangan menaruh HTTP request (atau side effect apa pun) di reducer.
- Kode yang perlu ditulis di frontend bergantung pada seberapa banyak pekerjaan yang dilakukan backend.
