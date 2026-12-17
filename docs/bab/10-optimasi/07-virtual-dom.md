# Virtual DOM

> **Sesuai video:** Section 13 · lecture 213 (React Uses A Virtual DOM - Time To Explore It!).

## Pengantar

**Virtual DOM** adalah gambaran struktur halaman yang hanya hidup di memori. React membandingkan gambaran baru dengan yang lama untuk mengetahui bagian DOM asli mana yang perlu diubah, karena bekerja di memori jauh lebih murah daripada menyentuh DOM asli.

Jadi, **komponen dijalankan ulang tidak berarti DOM-nya dibuat ulang**.

## Alurnya

1. React menjalankan fungsi komponen dan menyusun component tree.
2. Dari situ diturunkan HTML yang seharusnya, disimpan sebagai **snapshot virtual DOM**.
3. Snapshot baru dibandingkan dengan snapshot **sebelumnya** (bukan dengan DOM asli).
4. Hanya perbedaannya yang diterapkan ke DOM asli.

```mermaid
flowchart LR
    A[Fungsi komponen dijalankan] --> B[Snapshot virtual DOM baru]
    B --> C{Bandingkan dengan snapshot lama}
    C -->|beda| D[Ubah bagian itu di DOM asli]
    C -->|sama| E[DOM tidak disentuh]
```

Saat pertama kali dimuat belum ada snapshot lama, jadi seluruhnya dimasukkan ke `<div id="root">`. Itu sebabnya *View page source* hanya menampilkan `div` kosong dan tag script, sedangkan tab *Elements* memperlihatkan DOM lengkap.

## Buktinya

Di video, instruktur membuka tab **Elements** dan mengklik **Increment**: elemen yang berkedip hanyalah `span` berisi angka. Paragraf dan tombol tidak berkedip, walau `Counter` mengembalikan semuanya.

Panel **Perubahan DOM asli** di demo mencatat hal yang sama:

```text
teks diubah : <span.counter-output> "1"
```

![Hanya teks di dalam span yang berubah](../../assets/img/bab10-increment.png)

Tujuh baris log komponen, tetapi hanya **satu** perubahan DOM.

## Ringkasan

- React membandingkan snapshot virtual DOM, lalu mengubah DOM asli seperlunya.
- Eksekusi komponen dan pembaruan DOM adalah dua hal berbeda.
