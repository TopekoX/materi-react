# Menambahkan Login

> **Sesuai video:** Section 23 · lecture 392 (Adding User Login).

## Pengantar

Untuk login, **hampir tidak ada yang perlu ditulis**: action yang dibuat untuk halaman autentikasi sudah mengirim request sesuai mode yang dipilih, dan backend punya route `login` yang menerima data yang sama.

## Mencobanya

Dengan memasukkan email dan password yang dipakai saat membuat pengguna lalu mengirim form dalam mode login, pengguna dialihkan: login berhasil. Dengan password yang salah, atau email yang tidak terdaftar, galat tampil di atas form (status 422/401 dikembalikan oleh action dan dirender oleh `AuthForm`).

### Output nyata

Login dengan password yang salah:

![Kredensial salah](../../assets/img/bab16-kredensial-salah.png)

Backend membalas 422 dengan `errors.credentials: 'Invalid email or password entered.'` dan `message: 'Invalid credentials.'`; keduanya tampil. Untuk email yang tidak ada backend membalas 401 dengan `message: 'Authentication failed.'`.

> Demo: `/bab16/s04/auth?mode=login` (pengguna harus dibuat dulu lewat signup; pengguna hilang saat server di-restart).

## Tanpa token, aplikasi gagal

Instruktur menunjukkan bahwa login "berhasil" tetapi belum berguna: menghapus acara membuat aplikasi **crash** karena request tidak punya token, sehingga backend menolaknya (belum diizinkan). Selain itu halaman error tidak tampil karena `MainNavigation` di dalamnya memakai fitur yang belum bisa dipakai di sana; ketika bagian itu dibuang, halaman error tampil. Di demo buku halaman error tampil dengan navigasi:

![Menyimpan tanpa token](../../assets/img/bab16-tanpa-token.png)

Gambar di atas diambil dengan menekan *Save* pada halaman edit (`/bab16/s04/events/e1/edit`) tanpa token: backend membalas 401, action melempar `json({ message: 'Could not save event.' }, { status: 500 })`, dan halaman error tampil. Menghapus lewat tombol *Delete* tidak diotomasi karena memakai `confirm` bawaan browser.

Langkah berikutnya: menyimpan token dan melampirkannya ke request.

## Ringkasan

- Login sudah bekerja karena action memilih endpoint sesuai `mode`.
- Kredensial salah → 422/401 yang ditampilkan di form.
- Tanpa token, request terlindungi (membuat/mengubah/menghapus acara) ditolak backend.
