# Cara yang Salah Memperbarui UI

> **Sesuai video:** Section 3 · lecture 52 "How NOT to Update the UI - A Look Behind The Scenes of React [Core Concept]"

## Pengantar

Kita sudah tahu tombol mana yang diklik. Kini kita ingin menampilkan konten berbeda. Pertama, coba cara yang tampak masuk akal tetapi **tidak bekerja**. Mempelajari kenapa tidak bekerja menjelaskan cara kerja React dan mengantar kita ke konsep **state**.

## Percobaan: variabel biasa

Tambahkan variabel `tabContent` di fungsi `App`, awalnya "Please click a button". Saat `handleSelect` dijalankan, kita ubah nilainya, lalu tampilkan di JSX dengan kurung kurawal.

```jsx
function App() {
  let tabContent = 'Please click a button';

  function handleSelect(selectedButton) {
    tabContent = selectedButton;
    console.log(tabContent);
  }

  return (
    <>
      {/* tombol-tombol */}
      {tabContent}
    </>
  );
}
```

Hasilnya: teks awal "Please click a button" tampil, tetapi **saat tombol ditekan, teks tidak berubah**. Pada console log di `handleSelect` kita lihat fungsinya jalan dan variabel diperbarui, **tetapi UI tidak berubah**.

![Teks di layar tetap, walau console mencatat perubahan](../../assets/img/bab03-s-wrong.png)

## Kenapa tidak berubah?

UI tidak berubah karena **fungsi komponen `App` tidak dijalankan lagi** hanya karena `handleSelect` berjalan. React membandingkan JSX yang dikembalikan dengan UI yang sedang tampil, dan memperbarui UI bila ada perbedaan. Tetapi JSX itu hanya dievaluasi saat fungsi komponen dijalankan, dan **secara bawaan React hanya menjalankan fungsi komponen satu kali**, ketika pertama kali ia ditemui di kode.

- `App` pertama kali ditemui di `index.jsx`, sehingga React menjalankan dan merendernya di sana.
- `TabButton` pertama kali ditemui saat `App` dirender, sehingga dijalankan saat itu.
- Setelah itu, tidak ada yang dijalankan ulang.

## Buktikan dengan console.log

Tambahkan `console.log('App component executing')` di dalam fungsi `App` dan `console.log('TabButton component executing')` di `TabButton`. Setelah memuat ulang:

```text
App component executing          ← 1 kali
TabButton component executing    ← 4 kali (ada 4 tombol)
```

`TabButton` dieksekusi empat kali karena ia ditemui empat kali di JSX, dan React menjalankan fungsinya tiap kali. Tetapi **saat tombol diklik, pesan-pesan itu tidak muncul lagi**; hanya log dari event handler yang muncul. Itu bukti fungsi komponen tidak dijalankan ulang, jadi memperbarui UI dengan variabel biasa tidak akan berhasil.

```mermaid
flowchart LR
    A["Klik tombol"] --> B["handleSelect mengubah variabel biasa"]
    B --> C["Fungsi App TIDAK dijalankan lagi"]
    C --> D["JSX tidak dievaluasi ulang → UI tetap"]
```

## Apa yang dibutuhkan?

Kita butuh cara **memberi tahu React bahwa fungsi komponen harus dijalankan lagi**. Itulah inti konsep **state**, yang dibahas di sub-bab berikutnya.

## Ringkasan

- Variabel biasa berubah, tetapi UI tidak, karena fungsi komponen tidak dieksekusi ulang.
- React hanya menjalankan fungsi komponen sekali per kemunculan, kecuali diminta lagi.
- Solusinya: state.
