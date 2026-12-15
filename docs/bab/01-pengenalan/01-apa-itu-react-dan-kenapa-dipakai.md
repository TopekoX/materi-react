# Apa itu React dan Kenapa Dipakai?

React adalah alat untuk membuat tampilan (UI) website. Sebelum menulis kode, penting tahu **apa** itu React dan **kenapa** begitu banyak website memakainya. Bayangkan perbedaannya seperti membuka aplikasi di HP yang langsung bereaksi saat disentuh, dibanding website lama yang layarnya berkedip memuat ulang setiap kali kamu klik. Di sub-bab ini kamu akan memahami gambaran besarnya dulu, tanpa kode.


Menurut situs resmi **react.dev**, React adalah *library untuk antarmuka pengguna (UI) web dan native*. Dengan kata lain, React adalah library JavaScript yang tugasnya **membangun tampilan** (UI).

Perhatikan dua kata penting di sini:

- **Library**: kumpulan kode siap pakai yang kamu panggil dari programmu. React tidak mengatur seluruh aplikasimu (seperti framework penuh); ia fokus pada UI. Hal lain seperti routing atau pengambilan data ditambahkan lewat library lain.
- **JavaScript**: React ditulis dan dipakai dengan JavaScript, sehingga berjalan di browser.

## Kenapa orang memakainya?

Buka situs yang memakai React, misalnya Netflix. Saat berpindah antar bagian (tab film, serial, dll.) kamu akan merasakan:

- transisinya **mulus dan hampir instan**,
- tidak ada momen layar putih saat browser **memuat halaman baru dari server**,
- rasanya seperti aplikasi mobile, yang memang standarnya memberi respons instan.

## Bagaimana ini mungkin?

JavaScript berjalan di browser dan, setelah halaman selesai dimuat, ia **masih bisa membaca dan mengubah halaman itu**. Jadi ketika kamu klik tab "Movies", JavaScript bisa:

1. mengambil data film di latar belakang (tanpa meninggalkan halaman),
2. memperbarui bagian layar yang berubah saja.

```mermaid
flowchart LR
    subgraph Tradisional
    A1[Klik link] --> A2[Minta halaman ke server] --> A3[Server kirim HTML baru] --> A4[Seluruh halaman reload]
    end
    subgraph "Dengan React"
    B1[Klik tab] --> B2[JavaScript ambil data di latar belakang] --> B3[Hanya bagian yang berubah diperbarui]
    end
```

Pada diagram: jalur atas memuat ulang **semua** halaman setiap interaksi; jalur bawah hanya mengganti bagian yang perlu diganti.

Semua itu sebenarnya bisa ditulis dengan JavaScript murni, tetapi untuk aplikasi yang kompleks kodenya menjadi sangat rumit dan sulit dirawat. React menawarkan model berpikir yang lebih sederhana untuk pekerjaan yang sama.
