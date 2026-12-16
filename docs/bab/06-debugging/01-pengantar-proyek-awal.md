# Pengantar Debugging & Proyek Awal

> **Sesuai video:** Section 7 · lecture 126 "Module Introduction" dan 127 "The Starting Project"

## Pengantar

Semua developer suatu saat menulis kode yang berisi error dan bug. **Debugging** adalah kemampuan menemukan dan memperbaikinya secara efisien. Section ini membahas:

1. Membaca **pesan error** React agar benar-benar membantu.
2. Mencari **kesalahan logika** (tidak memunculkan pesan error) dengan developer tools dan debugger browser.
3. **Strict Mode** React: cara mengaktifkan dan alasannya.
4. **React DevTools**, ekstensi browser.

## Proyek awal

Proyeknya adalah **Investment Calculator** dari section latihan, yang sengaja diubah sedikit sehingga mengandung beberapa bug. Instruktur melampirkannya (lokal dan CodeSandbox). Kamu tetap bisa mengikuti walau melewati section latihan: aplikasinya hanya beberapa komponen, dengan state di satu komponen dan nilai turunan di komponen lain.

![Investment Calculator saat pertama dibuka](../../assets/img/bab06-awal.png)

Sekilas semuanya tampak benar. Bug-nya baru muncul saat dipakai.

!!! note "Versi buku ini"
    Berkas proyek instruktur (termasuk `investment.js` dan CSS) tidak saya miliki. Demo di `source/src/demos/bab06` adalah versi saya dengan bug yang sama seperti di video. Karena itu nomor baris pada pesan error berbeda dari video.

| URL | Keadaan |
|---|---|
| `/?demo=bab06&step=crash` | proyek awal: aplikasi crash bila durasi 0 |
| `/?demo=bab06&step=string` | crash sudah diperbaiki, masih ada bug logika |
| `/?demo=bab06&step=global` | bug array di luar komponen (tambahkan `&strict=1` untuk StrictMode) |
| `/?demo=bab06` | semua sudah diperbaiki |

## Ringkasan

- Proyek latihan debugging adalah Investment Calculator yang diberi bug.
