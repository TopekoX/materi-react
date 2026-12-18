# Kenapa Redux?

> **Sesuai video:** Section 20 · lecture 302 (Module Introduction), 303 (Another Look At State In React Apps), 304 (Redux vs React Context).

## Pengantar

Redux adalah **sistem manajemen state untuk state lintas komponen atau seluruh aplikasi**. Sebelum memakainya, ada dua pertanyaan yang dijawab instruktur: *state jenis apa yang dikelola Redux*, dan *kalau sudah ada React Context, untuk apa Redux?*

## Tiga jenis state

Instruktur membagi state menjadi tiga jenis (bukan definisi baku, tetapi pembagian yang sering dipakai):

| Jenis | Artinya | Contoh | Biasanya dikelola dengan |
|---|---|---|---|
| **Lokal** | Memengaruhi satu komponen | Input pengguna per ketikan; tombol yang membuka/menutup detail | `useState`, atau `useReducer` bila lebih rumit |
| **Lintas komponen** | Memengaruhi beberapa komponen | Modal: pemicunya di luar modal, penutupnya di dalam modal | `useState`/`useReducer` + *prop drilling* (props dan fungsi dioper antar komponen) |
| **Seluruh aplikasi** | Memengaruhi hampir semua komponen | Status autentikasi: navbar berubah, banyak komponen menampilkan data berbeda | Sama, atau React Context |

Mengoper props dan fungsi pembaruan untuk dua jenis terakhir bisa merepotkan. Itulah sebabnya kursus memperkenalkan React Context. **Redux menyelesaikan masalah yang sama dengan Context.**

## Kenapa tidak cukup Context saja?

Instruktur menyebut dua kemungkinan kekurangan Context. Kata kuncinya *kemungkinan*: bila tidak berpengaruh pada aplikasi Anda, Anda tidak butuh Redux. Memakai keduanya sekaligus juga boleh (misalnya Redux untuk state global umum, Context untuk state tertentu).

1. **Setup dan pengelolaan bisa kompleks.** Pada aplikasi besar, Anda bisa punya banyak Context Provider bersarang (JSX yang menjorok dalam). Bila dijadikan satu Provider raksasa untuk autentikasi, tema, input, modal, dan lain-lain, Provider itu sendiri sulit dirawat. Masalah ini belum terasa di kursus karena aplikasinya belum sebesar itu.
2. **Performa.** Instruktur mengutip pernyataan seorang anggota tim React (akhir 2018) bahwa Context baru bagus untuk **pembaruan berfrekuensi rendah** (ganti tema, autentikasi), tetapi bukan pengganti penuh untuk propagasi state bergaya Flux pada data yang sering berubah. Redux adalah pustaka bergaya Flux. Instruktur mengakui tidak jelas persis apa arti "sering".

Untuk aplikasi kecil-menengah, dan bahkan banyak aplikasi besar, kedua hal ini mungkin tidak terasa. Tujuan kursus adalah mengajarkan React yang realistis, jadi Anda perlu tahu batasannya.

## Ringkasan

- Redux mengelola state **lintas komponen / seluruh aplikasi**; state lokal tetap cocok dengan `useState`.
- Redux dan Context menyelesaikan masalah yang sama; Redux menghindari kerumitan Provider yang menumpuk dan masalah performa pada state yang sering berubah.
- Keduanya boleh dipakai bersamaan; Redux menambah satu library ke aplikasi, jadi bukan selalu pilihan yang lebih baik.
