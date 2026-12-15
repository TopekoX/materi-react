# Semua Tentang Komponen

> **Sesuai video:** Section 3 · lecture 35 "It's All About Components! [Core Concept]" (+ lecture 34 pengantar section)

## Pengantar

Section ini membangun **satu aplikasi demo** dari nol: sebuah situs berisi konten statis sekaligus dinamis-interaktif. Sambil membangunnya kamu mempelajari fitur React paling penting, yaitu **komponen, JSX, props, cara menampilkan data, bereaksi terhadap event pengguna, dan state**. Tidak diperlukan pengetahuan React sebelumnya; cukup dasar JavaScript (lihat Bab 2).

Kalau harus memilih **satu** konsep inti React yang dipakai semua aplikasi, jawabannya adalah **komponen (components)**.

## Apa itu komponen?

Komponen adalah **blok bangunan yang berpotensi dipakai ulang**. Kamu membuatnya sendiri, lalu menggabungkannya untuk membentuk seluruh antarmuka pengguna. Aplikasi React pada akhirnya adalah **gabungan komponen**.

Ide memikirkan UI sebagai gabungan komponen tidak khas React. Buka situs mana pun dan kamu bisa mengenali blok-blok utamanya. Pada situs demo section ini, kamu bisa melihat **area header**, **item konsep utama (core concepts)**, dan **bagian tab interaktif** sebagai komponen. Kamu bisa mengenali lebih banyak atau lebih sedikit komponen, karena seberapa besar atau kecil sebuah komponen **ditentukan oleh pengembang**.

![Aplikasi demo React Essentials](../../assets/img/bab03-awal.png)

Sebuah komponen membungkus **kode HTML, kemungkinan CSS, dan logika JavaScript** yang dibutuhkan, dan gabungan itu mendefinisikan dan mengendalikan satu bagian UI.

## Kenapa komponen begitu populer? Empat alasan dari video

1. **UI kompleks dipecah menjadi bagian kecil yang mudah dikelola**, dan sebagian bisa dipakai ulang di banyak tempat. Contoh: item *core concept* dipakai **empat kali**, hanya dengan data berbeda, tetapi memakai markup, gaya, dan logika yang sama.
2. **Tanpa komponen** kamu akan mendapat file HTML besar yang sulit dinavigasi. Perubahan juga mungkin harus diterapkan di beberapa tempat sehingga rawan error. Dengan komponen, kode dipakai ulang dan perubahan cukup di **satu tempat**.
3. **Kode yang saling berkaitan disimpan berdekatan.** Tanpa komponen, markup ada di file HTML dan logika di file JavaScript sehingga kamu bolak-balik antar file dan mudah merusak sesuatu tanpa sadar (mengubah JavaScript yang seharusnya diikuti perubahan HTML).
4. **Separation of concerns**: komponen berbeda mengurus hal berbeda. Pada demo ada komponen yang bertugas menampilkan informasi dan ada yang bertugas berpindah tab dan menangani input. Makin kompleks proyek, makin berguna pola ini, juga untuk bekerja bersama banyak pengembang yang masing-masing menggarap area fitur sendiri.

Karena itu, sebagai developer React kamu akan membuat dan memakai **ratusan bahkan ribuan** komponen. Konsep ini juga ada di framework front-end lain (Angular, Vue, Svelte) dan bahkan di luar web, misalnya framework mobile seperti Flutter.

```mermaid
flowchart TD
    App --> Header
    App --> CC["Core Concepts"]
    App --> EX["Examples"]
    CC --> C1[CoreConcept] & C2[CoreConcept] & C3[CoreConcept] & C4[CoreConcept]
    EX --> T["TabButton ×4"]
```

Selanjutnya kita lihat komponen pertama dalam bentuk kode.

## Ringkasan

- Komponen = blok UI yang bisa dipakai ulang, membungkus HTML, CSS, dan logika.
- Manfaat: dipecah kecil, dipakai ulang, kode terkait berdekatan, separation of concerns.
- Aplikasi React = pohon komponen.
