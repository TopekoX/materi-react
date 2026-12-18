# Deploy ke Static Site Host (Firebase Hosting)

> **Sesuai video:** Section 24 · lecture 406 (Deployment Example).

## Pengantar

Hasil build sudah siap; sekarang diunggah ke server. Hal terpenting: aplikasi React (SPA) adalah **situs statis**, hanya terdiri dari file HTML, CSS, dan JavaScript (dan mungkin gambar), **tanpa kode yang berjalan di server**. Semua kode di-*parse* dan dijalankan oleh browser pengunjung. Karena itu cukup **Static Site Host**, tanpa penyedia hosting yang menjalankan kode di server. Penyedia seperti itu memang ada, dan dibutuhkan untuk aplikasi *full-stack*, tetapi tidak untuk SPA murni. Mencari "deploy static site" menghasilkan banyak artikel dan penyedia.

## Langkah-langkah dengan Firebase Hosting

Untuk contoh, instruktur memakai **Firebase Hosting**, salah satu penyedia yang membuat hosting situs statis mudah (dokumentasi resminya tersedia). Dibutuhkan **akun Google**. Langkahnya:

1. Buat **proyek** di konsol Firebase (di video: "React deployment demo"; nama bebas; Google Analytics tidak perlu). Firebase menawarkan banyak layanan lain; yang dipakai hanya layanan hosting statis.
2. Buka **Build → Hosting** dan mulai; ada panduan langkah demi langkah.
3. Pasang alat Firebase di sistem lewat perintah yang ditampilkan (di macOS/Linux kadang butuh `sudo`).
4. **Login** dengan alat itu (`firebase login`), agar permintaan unggah terautentikasi ke akun dan proyek Anda.
5. Jalankan `firebase init` untuk menghubungkan proyek lokal dengan proyek Firebase. Jawaban yang dipilih instruktur:
   - Fitur: hanya **Hosting** (opsi konfigurasi berkas Firebase Hosting, bukan opsi GitHub Actions).
   - Proyek: **use an existing project**, lalu pilih proyek yang tadi dibuat.
   - Folder publik: **`build`** (bukan `public`), yaitu folder hasil build.
   - Konfigurasi sebagai *single-page app*: **Yes** (alasannya dibahas di sub-bab berikutnya).
   - Build/deploy otomatis: **No**.
   - Menimpa `build/index.html`: **No**.
   Ini menghasilkan dua berkas baru yang menghubungkan proyek ke Firebase dan menyimpan pengaturan hosting.
6. Unggah dengan **`firebase deploy`**; isi folder `build` diunggah, dan Firebase menampilkan **URL** situs. Membuka URL itu menampilkan situs yang sama seperti secara lokal, tetapi kini di web.

Setelah itu di konsol Firebase Anda bisa menambahkan **domain kustom**. Untuk menurunkan situs dari internet, jalankan `firebase hosting:disable` (instruktur memilih No).

Berkas `firebase.json` yang dihasilkan pada kode resmi (folder `23 Deployment/02-finished`):

```json
{
  "hosting": {
    "public": "build",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

- `"public": "build"`: folder yang diunggah.
- `"rewrites"`: aturan inilah hasil jawaban "Yes" pada pertanyaan *single-page app* (dijelaskan di sub-bab berikutnya).

> **Catatan jujur.** Langkah di bagian ini **tidak saya jalankan**: membutuhkan akun Google dan memublikasikan situs ke layanan pihak ketiga, jadi tidak ada output atau screenshot dari Firebase. Uraiannya murni dari video dan berkas resmi `firebase.json`. Tampilan konsol dan nama perintah Firebase dapat berubah sejak video dibuat; rujuk dokumentasi resmi. Di buku ini, build diuji dengan server statis kecil (`npm run serve:dist`), yang dibahas di sub-bab berikut.

## Ringkasan

- SPA = situs statis: cukup Static Site Host (HTML/CSS/JS), tidak perlu kode server.
- Alur Firebase: buat proyek → pasang alat → `firebase login` → `firebase init` (Hosting, folder hasil build, SPA = Yes) → `firebase deploy`.
- Unggah **isi** folder hasil build; domain kustom dapat ditambahkan di konsol.
