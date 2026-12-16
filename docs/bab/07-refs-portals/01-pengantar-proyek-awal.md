# Pengantar Refs & Portals dan Proyek Awal

> **Sesuai video:** Section 8 · lecture 132 "Module Introduction & Starting Project"

## Pengantar

**Refs** dan **Portals** adalah dua konsep React yang agak lanjutan. Tidak semua aplikasi membutuhkannya (demo sebelumnya tidak), tetapi keduanya bisa menyederhanakan banyak hal dan menyelesaikan masalah yang sulit diatasi tanpanya.

Yang akan dipelajari:

- **Refs**: akses langsung ke elemen DOM, menyimpan nilai yang tidak seharusnya menjadi state, dan membuat komponen yang membuka fungsi (API) untuk komponen lain.
- **Portals**: memisahkan tempat sebuah elemen dirender di DOM dari tempat ia dipakai di JSX.

## Proyek

Kita membuat permainan **tantangan waktu**: pemain memulai timer, menebak kapan waktunya habis, lalu menekan stop sebelum habis. Proyek awal (lokal atau CodeSandbox) berisi komponen `App` dan `Player` sederhana. Di awal, tombol *Set Name* belum melakukan apa pun.

![Tampilan akhir proyek: nama pemain dan empat tantangan](../../assets/img/bab07-awal.png)

!!! note "Versi buku ini"
    Berkas proyek instruktur tidak saya miliki. Demo `source/src/demos/bab07` adalah versi saya dengan struktur dan kode seperti di video; gaya CSS-nya buatan sendiri. Tambahkan `?step=` untuk melihat tiap tahap.

## Ringkasan

- Proyek bab ini: Timer Challenge, dibangun bertahap dengan state, ref, dan portal.
