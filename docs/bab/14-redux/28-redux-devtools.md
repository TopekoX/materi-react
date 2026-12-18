# Redux DevTools dan Ringkasan

> **Sesuai video:** Section 21 · lecture 340 (Exploring the Redux DevTools) dan 341 (Summary).

## Pengantar

Pada aplikasi besar dengan banyak slice dan banyak action, sulit melacak error atau urutan action; kadang kita ingin melihat isi seluruh store tanpa membuka bagian-bagian UI. **Redux DevTools** membantu.

> **Catatan jujur.** Bagian ini murni berdasarkan penjelasan di video: saya tidak memasang ekstensi browser itu saat membuat buku ini, jadi tidak ada screenshot atau output sendiri. Panel "state + log action" di demo adalah pengganti sederhana buatan buku ini, bukan Redux DevTools.

## Memasang dan membuka

Cari "Redux DevTools"; tersedia sebagai **ekstensi browser** (Chrome dan lainnya) dan sebagai aplikasi mandiri. Instruktur lebih suka ekstensi browser. Tanpa Redux Toolkit perlu kode tambahan agar DevTools berfungsi; **dengan Redux Toolkit ia langsung bekerja**. Di tab penyamaran ia tidak punya akses ke ekstensi, jadi instruktur menjalankan aplikasi di tab biasa. Setelah terpasang, ada ikon Redux DevTools atau tab **Redux** di DevTools browser.

## Yang bisa dilihat

- **Daftar action** yang di-dispatch (di kiri). Saat reload terlihat `@@INIT` (action pertama otomatis yang memuat state awal) dan `replaceCart` (karena data diambil di awal).
- Menambah item ke keranjang menampilkan `addItemToCart` dan action notifikasi. `sendCartData` sendiri tidak tercatat, karena itu bukan objek action; yang tercatat adalah action-action yang di-dispatch di dalamnya.
- Klik sebuah action untuk melihat **payload** dan **`type` unik** yang dibuat Redux Toolkit (nama slice + nama method reducer).
- Tab **State** menampilkan state setelah action itu, dan tab **Diff** menunjukkan apa yang berubah (misalnya `totalQuantity` dari 6 ke 7, `changed` dari `false` ke `true`, dan kuantitas item pertama).
- **Time travel**: klik sebuah action lalu **Jump** untuk kembali ke state lama (notifikasi hilang, keranjang kembali ke 6 item) dan lompat maju lagi, untuk men-debug.

Instruktur menganjurkan Anda bermain-main dengan DevTools untuk memahami store dan perilaku Redux.

## Ringkasan Section 21 (lecture 341)

- Kita kembali berlatih Redux, lalu mempelajari konsep penting: **Redux, side effect, dan kode asinkron**.
- Kode async/side effect boleh ditaruh di **komponen** atau **action creator**; keduanya diperlihatkan.
- Contoh buruk (semua transformasi data di komponen) ditunjukkan sebagai pelajaran: gunakan **reducer** untuk transformasi data, dan simpan side effect/async di komponen atau action creator.
- Pindah dari komponen ke action creator membuat komponen ramping dan terfokus.
- Redux DevTools memudahkan memahami state dan debugging, termasuk time travel.
- Dengan bekal ini, Redux siap dipakai di aplikasi apa pun, termasuk yang memuat HTTP request atau kode async lain.

## Ringkasan

- Redux DevTools: daftar action, payload, state, diff, dan time travel; langsung bekerja dengan Redux Toolkit.
- Transformasi data di reducer, side effect di komponen atau action creator.
- Bab ini ditutup dengan halaman Kode Lengkap.
