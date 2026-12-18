# Routing di SPA

> **Sesuai video:** Section 22 · lecture 342 (Module Introduction) dan 343 (Routing: Multiple Pages in Single-Page App).

## Pengantar

Semua aplikasi demo sampai sekarang terjadi di **satu halaman**: antarmuka berubah menurut aksi pengguna, tetapi URL tidak pernah berubah. Itu salah satu ide inti React (*single page application*), tetapi ada harganya: kita kehilangan salah satu keunggulan terbesar web, yaitu **bisa menautkan ke sumber daya tertentu**. Semakin kompleks aplikasi, semakin kita ingin memberi URL yang langsung membuka bagian tertentu, tanpa memaksa pengguna selalu mulai dari halaman awal. Section ini mengajarkan cara mendapat keduanya: tetap SPA (tidak mengambil halaman baru dari backend setiap saat) **dan** punya URL berbeda untuk halaman berbeda.

## Apa itu routing

Di web, path setelah nama domain (misalnya `/welcome`, `/products`) menentukan isi halaman. Pada situs multi-halaman tradisional, setiap path memuat berkas HTML berbeda: ada HTTP request dan respons baru tiap pindah halaman. Itu bisa memutus alur pengguna, menimbulkan jeda, dan membuat pengalaman kurang mulus.

Pada SPA, hanya ada **satu request HTML awal**; sisanya JavaScript di sisi klien yang mengatur apa yang tampil. Meski begitu, kita bisa menghadirkan *ilusi* routing: **kode React di sisi klien memantau URL aktif dan, ketika URL berubah, menampilkan komponen yang berbeda.** Tidak ada berkas HTML baru yang diminta dari backend, tetapi URL tetap berbeda per "halaman". Itulah *client-side routing*.

## Isi section

- Apa itu client-side routing dan kenapa dipakai.
- Memakai **React Router** (paket routing paling populer untuk React).
- Nanti: mengambil dan mengirim data, dan bagaimana React Router menyederhanakannya.

## Ringkasan

- SPA biasa kehilangan kemampuan menautkan ke bagian tertentu karena URL tidak berubah.
- Client-side routing: kode React memantau URL dan menampilkan komponen sesuai path, tanpa request halaman baru.
- React Router adalah paket yang menyediakan ini.
